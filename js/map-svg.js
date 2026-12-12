// Bangladesh Map SVG Generator from GeoJSON
// Uses canonical HDX/BBS P-codes (adm2Pcode), cos(lat)-corrected projection,
// and lazy-loaded per-district historical details + bibliography citations.

let geojsonData = null;
let selectedDistrictPcode = null;
let sourcesCache = null;
const detailsCache = new Map();

// Load and render the map
async function initMap() {
  try {
    const response = await fetch('data/districts.geojson');
    geojsonData = await response.json();
    renderMap();
  } catch (error) {
    console.error('Error loading map data:', error);
  }
}

// Lazy-load canonical bibliography once
async function loadSourcesRegistry() {
  if (sourcesCache) return sourcesCache;
  try {
    const res = await fetch('data/sources.json');
    if (!res.ok) return {};
    const doc = await res.json();
    sourcesCache = doc.sources || {};
    return sourcesCache;
  } catch (err) {
    console.error('Error loading sources.json:', err);
    return {};
  }
}

// Lazy-load per-district detailed narratives and citations
async function loadDistrictDetails(adm2Pcode) {
  if (detailsCache.has(adm2Pcode)) {
    return detailsCache.get(adm2Pcode);
  }
  try {
    const res = await fetch(`data/details/${adm2Pcode}.json`);
    if (!res.ok) {
      detailsCache.set(adm2Pcode, null);
      return null;
    }
    const doc = await res.json();
    const sitesMap = doc.sites || {};
    detailsCache.set(adm2Pcode, sitesMap);
    return sitesMap;
  } catch (err) {
    console.error(`Error loading details for ${adm2Pcode}:`, err);
    detailsCache.set(adm2Pcode, null);
    return null;
  }
}

// Lookup district data by canonical adm2Pcode
function getDistrictByPcode(pcode) {
  return genocideData.districts.find(d => d.adm2Pcode === pcode);
}

// Calculate bounds and cos(lat) aspect factor for accurate equirectangular projection
function calculateBounds(features) {
  let minLon = Infinity, maxLon = -Infinity;
  let minLat = Infinity, maxLat = -Infinity;

  features.forEach(feature => {
    processCoords(feature.geometry.coordinates, (lon, lat) => {
      minLon = Math.min(minLon, lon);
      maxLon = Math.max(maxLon, lon);
      minLat = Math.min(minLat, lat);
      maxLat = Math.max(maxLat, lat);
    });
  });

  const padLon = (maxLon - minLon) * 0.025;
  const padLat = (maxLat - minLat) * 0.025;
  const midLat = (minLat + maxLat) / 2;
  const cosLat = Math.cos((midLat * Math.PI) / 180);

  return {
    minLon: minLon - padLon,
    maxLon: maxLon + padLon,
    minLat: minLat - padLat,
    maxLat: maxLat + padLat,
    cosLat
  };
}

// Project geographic coordinates to SVG coordinates preserving true geographic aspect ratio
function projectCoords(lon, lat, bounds, width, height) {
  const x = ((lon - bounds.minLon) / (bounds.maxLon - bounds.minLon)) * width;
  const y = height - ((lat - bounds.minLat) / (bounds.maxLat - bounds.minLat)) * height;
  return [x, y];
}

// Process nested coordinate arrays
function processCoords(coords, callback) {
  if (typeof coords[0] === 'number') {
    callback(coords[0], coords[1]);
  } else {
    coords.forEach(c => processCoords(c, callback));
  }
}

// Convert GeoJSON Polygon / MultiPolygon coordinates to SVG path
function coordsToPath(geometry, bounds, width, height) {
  const paths = [];

  function processRing(ring) {
    const points = ring.map(coord => {
      const [x, y] = projectCoords(coord[0], coord[1], bounds, width, height);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return `M ${points.join(' L ')} Z`;
  }

  function processPolygon(polygon) {
    polygon.forEach(ring => {
      paths.push(processRing(ring));
    });
  }

  if (geometry.type === 'Polygon') {
    processPolygon(geometry.coordinates);
  } else if (geometry.type === 'MultiPolygon') {
    geometry.coordinates.forEach(polygon => processPolygon(polygon));
  }

  return paths.join(' ');
}

function getDistrictLabel(props) {
  return currentLang === 'bn' ? (props.nameBn || props.name) : props.name;
}

// Render the SVG map
function renderMap() {
  const svg = document.getElementById('bangladesh-map');
  if (!svg || !geojsonData) return;

  const bounds = calculateBounds(geojsonData.features);
  const dLon = (bounds.maxLon - bounds.minLon) * bounds.cosLat;
  const dLat = bounds.maxLat - bounds.minLat;

  const height = 600;
  const width = Math.round(height * (dLon / dLat));
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

  svg.innerHTML = '';

  geojsonData.features.forEach(feature => {
    const props = feature.properties;
    const pcode = props.adm2Pcode;

    const pathData = coordsToPath(feature.geometry, bounds, width, height);

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathData);
    path.setAttribute('class', 'district');
    path.setAttribute('data-pcode', pcode);
    path.setAttribute('data-name', props.name);
    path.setAttribute('data-name-bn', props.nameBn || '');
    path.setAttribute('data-division', props.division);
    path.setAttribute('role', 'button');
    path.setAttribute('tabindex', '0');
    path.setAttribute('aria-pressed', 'false');
    path.setAttribute('aria-label', getDistrictLabel(props));

    path.addEventListener('click', () => selectDistrict(pcode, props));
    path.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectDistrict(pcode, props);
      }
    });
    path.addEventListener('mouseenter', (e) => showTooltip(e, props));
    path.addEventListener('mousemove', (e) => moveTooltip(e));
    path.addEventListener('mouseleave', hideTooltip);
    path.addEventListener('blur', hideTooltip);

    svg.appendChild(path);
  });

  if (!document.getElementById('tooltip')) {
    const tooltip = document.createElement('div');
    tooltip.id = 'tooltip';
    tooltip.className = 'map-tooltip';
    tooltip.setAttribute('role', 'tooltip');
    document.body.appendChild(tooltip);
  }
}

// Refresh accessible labels and active panel when switching languages
function refreshMapLanguage() {
  const svg = document.getElementById('bangladesh-map');
  if (svg) {
    svg.setAttribute(
      'aria-label',
      currentLang === 'bn'
        ? 'বাংলাদেশের মানচিত্র — যেকোনো জেলা নির্বাচন করুন'
        : 'Map of Bangladesh — select any district'
    );
  }

  document.querySelectorAll('.district').forEach(path => {
    const name = path.getAttribute('data-name');
    const nameBn = path.getAttribute('data-name-bn');
    path.setAttribute('aria-label', currentLang === 'bn' ? (nameBn || name) : name);
  });

  if (selectedDistrictPcode) {
    const district = getDistrictByPcode(selectedDistrictPcode);
    if (district) {
      showDistrictInfo(district);
    }
  }
}

// Show tooltip
function showTooltip(event, props) {
  const tooltip = document.getElementById('tooltip');
  if (!tooltip) return;
  tooltip.textContent = getDistrictLabel(props);
  moveTooltip(event);
  tooltip.classList.add('visible');
}

function moveTooltip(event) {
  const tooltip = document.getElementById('tooltip');
  if (!tooltip) return;
  tooltip.style.left = (event.clientX + 12) + 'px';
  tooltip.style.top = (event.clientY - 32) + 'px';
}

function hideTooltip() {
  const tooltip = document.getElementById('tooltip');
  if (tooltip) tooltip.classList.remove('visible');
}

// Select district and show info
function selectDistrict(pcode, props) {
  document.querySelectorAll('.district').forEach(d => {
    d.classList.remove('active');
    d.setAttribute('aria-pressed', 'false');
  });

  const selected = document.querySelector(`.district[data-pcode="${pcode}"]`);
  if (selected) {
    selected.classList.add('active');
    selected.setAttribute('aria-pressed', 'true');
  }

  selectedDistrictPcode = pcode;

  const district = getDistrictByPcode(pcode);
  if (district) {
    showDistrictInfo(district);
  } else {
    showPlaceholderInfo(props);
  }
}

// Format a single bibliographic citation cleanly in current language
function formatCitationText(cit, sources) {
  const src = sources[cit.sourceId] || {};
  const parts = [];
  const title = currentLang === 'bn'
    ? (src.titleBn || src.title || cit.sourceId)
    : (src.title || src.titleBn || cit.sourceId);
  parts.push(title);

  const author = currentLang === 'bn'
    ? (src.authorBn || src.editorBn || src.author || src.editor)
    : (src.author || src.editor || src.authorBn || src.editorBn);
  if (author) parts.push(author);

  if (cit.entryAuthorBn) {
    parts.push(currentLang === 'bn' ? `লেখক/সংগ্রাহক: ${cit.entryAuthorBn}` : `Entry: ${cit.entryAuthorBn}`);
  }
  if (cit.page) {
    parts.push(currentLang === 'bn' ? `পৃ. ${cit.page}` : `p. ${cit.page}`);
  }
  return parts.join(' — ');
}

// Build expandable <details> block for an enriched site
function buildSiteDetailsElement(site, detail, sources) {
  const detailsEl = document.createElement('details');
  detailsEl.className = 'site-details';

  const summaryEl = document.createElement('summary');
  summaryEl.className = 'site-details-toggle';
  const citCount = (detail.citations || []).length;
  const formattedCount = typeof toLocaleDigits === 'function' ? toLocaleDigits(citCount) : citCount;
  summaryEl.textContent = currentLang === 'bn'
    ? `বিস্তারিত ও তথ্যসূত্র (${formattedCount})`
    : `Historical Details & References (${citCount})`;
  detailsEl.appendChild(summaryEl);

  const body = document.createElement('div');
  body.className = 'site-details-body';

  const narrative = document.createElement('p');
  narrative.className = 'site-summary';
  narrative.textContent = currentLang === 'bn' ? detail.summaryBn : detail.summaryEn;
  body.appendChild(narrative);

  if (detail.casualties && detail.casualties.perSource && detail.casualties.perSource.length > 1) {
    const casNote = document.createElement('p');
    casNote.className = 'site-extra';
    const label = document.createElement('strong');
    label.textContent = currentLang === 'bn' ? 'সূত্রভেদে শহীদের হিসাব: ' : 'Casualty estimates by source: ';
    casNote.appendChild(label);
    const items = detail.casualties.perSource.map(ps => {
      const src = sources[ps.sourceId] || {};
      const sName = currentLang === 'bn' ? (src.titleBn || src.title || ps.sourceId) : (src.title || src.titleBn || ps.sourceId);
      return `${sName} (${ps.estimate})`;
    });
    casNote.appendChild(document.createTextNode(items.join(' • ')));
    body.appendChild(casNote);
  }

  if (detail.namedMartyrs && detail.namedMartyrs.length > 0) {
    const martyrs = document.createElement('p');
    martyrs.className = 'site-extra';
    const label = document.createElement('strong');
    label.textContent = currentLang === 'bn' ? 'নথিভুক্ত শহীদ: ' : 'Documented martyrs: ';
    martyrs.appendChild(label);
    martyrs.appendChild(document.createTextNode(detail.namedMartyrs.join(', ')));
    body.appendChild(martyrs);
  }

  if (detail.memorialStatus) {
    const status = document.createElement('p');
    status.className = 'site-extra';
    const label = document.createElement('strong');
    label.textContent = currentLang === 'bn' ? 'বর্তমান অবস্থা: ' : 'Site status: ';
    status.appendChild(label);
    status.appendChild(document.createTextNode(detail.memorialStatus));
    body.appendChild(status);
  }

  if (detail.citations && detail.citations.length > 0) {
    const refHeading = document.createElement('div');
    refHeading.className = 'site-refs-heading';
    refHeading.textContent = currentLang === 'bn' ? 'তথ্যসূত্র' : 'References';
    body.appendChild(refHeading);

    const refList = document.createElement('ul');
    refList.className = 'site-citations';

    detail.citations.forEach(cit => {
      const li = document.createElement('li');
      li.appendChild(document.createTextNode(formatCitationText(cit, sources)));

      if (cit.archiveUrl) {
        li.appendChild(document.createTextNode(' '));
        const link = document.createElement('a');
        link.href = cit.archiveUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'citation-link';
        link.textContent = currentLang === 'bn' ? '[আর্কাইভ ↗]' : '[Archive ↗]';
        li.appendChild(link);
      }
      refList.appendChild(li);
    });

    body.appendChild(refList);
  }

  detailsEl.appendChild(body);
  return detailsEl;
}

// Show district information (and lazily load rich details if available)
async function showDistrictInfo(district) {
  const infoDefault = document.getElementById('infoDefault');
  const infoContent = document.getElementById('infoContent');
  const districtName = document.getElementById('districtName');
  const siteCount = document.getElementById('siteCount');
  const sitesList = document.getElementById('sitesList');

  infoDefault.style.display = 'none';
  infoContent.style.display = 'block';

  districtName.textContent = currentLang === 'bn' ? district.nameBn : district.name;

  const divLabel = currentLang === 'bn' ? `${district.divisionBn} বিভাগ` : `${district.division} Division`;
  const formattedSiteCount = typeof toLocaleDigits === 'function' ? toLocaleDigits(district.siteCount) : district.siteCount;
  const countText = currentLang === 'bn'
    ? `${divLabel} • ${formattedSiteCount}টি বধ্যভূমি নথিভুক্ত`
    : `${divLabel} • ${district.siteCount} documented killing fields`;
  siteCount.textContent = countText;

  // Render immediate list first, then hydrate with lazy-loaded details
  const renderList = (detailsMap, sources) => {
    // Guard against stale async completion if user clicked another district
    if (selectedDistrictPcode !== district.adm2Pcode) return;

    sitesList.innerHTML = '';

    district.sites.forEach(site => {
      const siteItem = document.createElement('div');
      siteItem.className = 'site-item';

      const siteName = document.createElement('div');
      siteName.className = 'site-name';
      siteName.textContent = currentLang === 'bn' ? site.nameBn : site.name;
      siteItem.appendChild(siteName);

      const metaRow = document.createElement('div');
      metaRow.className = 'site-meta-row';

      if (site.upazila || site.upazilaBn) {
        const siteUpazila = document.createElement('span');
        siteUpazila.className = 'site-upazila';
        siteUpazila.textContent = currentLang === 'bn'
          ? (site.upazilaBn || site.upazila)
          : site.upazila;
        metaRow.appendChild(siteUpazila);
      }

      const dateDisplay = currentLang === 'bn' ? site.dateDisplayBn : site.dateDisplayEn;
      if (dateDisplay) {
        const dateEl = document.createElement('span');
        dateEl.className = 'site-date';
        dateEl.textContent = dateDisplay;
        metaRow.appendChild(dateEl);
      }

      if (metaRow.childElementCount > 0) {
        siteItem.appendChild(metaRow);
      }

      const upazilaLabel = currentLang === 'bn'
        ? (site.upazilaBn || site.upazila || '')
        : (site.upazila || '');
      const locText = (currentLang === 'bn' ? site.locationBn : site.location) || '';
      if (locText && locText.trim().toLowerCase() !== upazilaLabel.trim().toLowerCase()) {
        const siteLocation = document.createElement('div');
        siteLocation.className = 'site-location';
        siteLocation.textContent = locText;
        siteItem.appendChild(siteLocation);
      }

      const casDisplay = currentLang === 'bn' ? site.casualtiesDisplayBn : site.casualtiesDisplayEn;
      if (casDisplay || site.casualties) {
        const casualties = document.createElement('span');
        casualties.className = 'site-casualties';
        const formattedCas = typeof toLocaleDigits === 'function' ? toLocaleDigits(site.casualties) : site.casualties;
        casualties.textContent = casDisplay
          ? (currentLang === 'bn' ? `শহীদ: ${casDisplay}` : `Martyred: ${casDisplay}`)
          : (currentLang === 'bn' ? `${formattedCas} শহীদ` : `${site.casualties} martyred`);
        siteItem.appendChild(casualties);
      }

      if (site.hasDetails && detailsMap && detailsMap[site.id]) {
        siteItem.appendChild(buildSiteDetailsElement(site, detailsMap[site.id], sources || {}));
      }

      sitesList.appendChild(siteItem);
    });
  };

  const cachedDetails = detailsCache.get(district.adm2Pcode);
  renderList(cachedDetails || null, sourcesCache || {});

  if (district.enrichedCount > 0 && (!detailsCache.has(district.adm2Pcode) || !sourcesCache)) {
    const [detailsMap, sources] = await Promise.all([
      loadDistrictDetails(district.adm2Pcode),
      loadSourcesRegistry()
    ]);
    renderList(detailsMap, sources);
  }
}

// Placeholder for districts without site records
function showPlaceholderInfo(props) {
  const infoDefault = document.getElementById('infoDefault');
  const infoContent = document.getElementById('infoContent');
  const districtNameEl = document.getElementById('districtName');
  const siteCount = document.getElementById('siteCount');
  const sitesList = document.getElementById('sitesList');

  infoDefault.style.display = 'none';
  infoContent.style.display = 'block';

  districtNameEl.textContent = getDistrictLabel(props);
  siteCount.textContent = currentLang === 'bn'
    ? `${props.divisionBn} বিভাগ`
    : `${props.division} Division`;
  sitesList.innerHTML = `<p class="placeholder-text">${currentLang === 'bn'
      ? 'এই জেলার তথ্য শীঘ্রই যুক্ত হবে...'
      : 'Data for this district coming soon...'
    }</p>`;
}

// Deselect currently selected district
function deselectDistrict() {
  if (!selectedDistrictPcode) return;

  document.querySelectorAll('.district').forEach(d => {
    d.classList.remove('active');
    d.setAttribute('aria-pressed', 'false');
  });
  selectedDistrictPcode = null;

  const infoDefault = document.getElementById('infoDefault');
  const infoContent = document.getElementById('infoContent');

  if (infoDefault && infoContent) {
    infoDefault.style.display = 'block';
    infoContent.style.display = 'none';
  }
}

// Handle global clicks to deselect when clicking outside map and info panel
document.addEventListener('click', (e) => {
  const isDistrict = e.target.closest('.district');
  const isInfoPanel = e.target.closest('.info-panel');
  const isLangBtn = e.target.closest('.lang-btn');

  if (!isDistrict && !isInfoPanel && !isLangBtn) {
    deselectDistrict();
  }
});

// Initialize on load
document.addEventListener('DOMContentLoaded', initMap);
