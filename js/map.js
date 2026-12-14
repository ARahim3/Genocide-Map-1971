// V2 Interactive Map — Leaflet + MarkerCluster + HDX ADM2/ADM3 + Lazy Details

(() => {
  const BD_BOUNDS = [[20.68, 88.00], [26.64, 92.68]];

  const state = {
    map: null,
    basemaps: {},
    activeBasemap: 'archival',
    districtsGeo: null,
    upazilasGeo: null,
    districtLayer: null,
    upazilaLayer: null,
    clusterLayer: null,
    clusterGroups: new Map(), // adm2Pcode → MarkerClusterGroup
    markersById: new Map(),
    allSites: [],
    districtsByPcode: new Map(),
    sourcesCache: null,
    detailsCache: new Map(),

    // Interactive filters & selection
    selectedDistrictPcode: null,
    selectedUpazilaPcode: null,
    highlightedSiteId: null,
    searchQuery: '',
    divisionFilter: '',
    categoryFilter: '',
    citedOnly: false,

    // Selection & view baseline
    initialZoom: 6.5,
    initialCenter: null,

    // Layer toggles
    showPins: true,
    showAllUpazilas: false,
    showChoropleth: true,

    // Resilience: map status overlay, tile-failure fallback & notice
    mapStatus: 'loading', // 'loading' | 'slow' | 'ready' | 'failed'
    mapNotice: null,
    tileHealth: { loads: 0, errors: 0 },
    failedBasemaps: new Set(),

    // What the panel shows ({ title, count }), for the phone peek bar; null on the overview
    panelSummary: null,

    // Place-name labels
    labelLayer: null,
    placeLabels: null,
  };

  // --- Layout & Motion Helpers ---

  // ≤ 980 px the panel stacks below the map (see css/style.css): never scroll the page away from
  // the map on a map tap there; the peek bar and the "back to map" button move between the two.
  const stackedLayoutQuery = window.matchMedia('(max-width: 980px)');
  const isStackedLayout = () => stackedLayoutQuery.matches;
  const hoverCapable = () => window.matchMedia('(hover: hover)').matches;

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  const scrollBehavior = () => (prefersReducedMotion() ? 'auto' : 'smooth');

  // --- Data & Lazy Loading Helpers ---

  // --- Search Text ---

  // Older English spellings people still search with (pre-2018 names, and Dacca from 1971).
  const DISTRICT_SEARCH_ALIASES = {
    Barishal: 'Barisal',
    Bogura: 'Bogra',
    Chapainababganj: 'Chapai Nawabganj Nawabganj',
    Chattogram: 'Chittagong',
    Cumilla: 'Comilla',
    Dhaka: 'Dacca',
    Jashore: 'Jessore',
    Jhalokati: 'Jhalakati Jhalakathi',
    Moulvibazar: 'Maulvibazar',
    Netrakona: 'Netrokona',
  };

  // One form for query and data: NFC (some Bangla keyboards type precomposed য় ড় ঢ়, which NFC
  // splits into য/ড/ঢ + ় as in our data), old-style ত্‍ as ৎ, no zero-width joiners, lower case,
  // and no spaces or punctuation, so "Rayer Bazar" finds "Rayerbazar" and "Coxs" finds "Cox's".
  function normalizeSearch(str) {
    return String(str || '')
      .normalize('NFC')
      .replace(/\u09A4\u09CD\u200D/g, '\u09CE')
      .replace(/[\u200C\u200D]/g, '')
      .toLowerCase()
      .replace(/[\s\-–—_.,;:'’"“”()]+/g, '');
  }

  function siteSearchText(site) {
    return [
      site.name, site.nameBn, site.district, site.districtBn, DISTRICT_SEARCH_ALIASES[site.district],
      site.upazila, site.upazilaBn, site.location, site.locationBn,
    ].map(normalizeSearch).join('|'); // '|' keeps fields from running into each other
  }

  function indexLocalData() {
    state.allSites = [];
    state.districtsByPcode.clear();

    (genocideData.districts || []).forEach(d => {
      state.districtsByPcode.set(d.adm2Pcode, d);
      (d.sites || []).forEach(s => {
        const site = {
          ...s,
          adm1Pcode: d.adm1Pcode,
          division: d.division,
          divisionBn: d.divisionBn,
          adm2Pcode: d.adm2Pcode,
          district: d.name,
          districtBn: d.nameBn,
        };
        site.searchText = siteSearchText(site);
        state.allSites.push(site);
      });
    });
  }

  async function loadSourcesRegistry() {
    if (state.sourcesCache) return state.sourcesCache;
    try {
      const res = await fetch('data/sources.json');
      if (!res.ok) return {};
      const doc = await res.json();
      state.sourcesCache = doc.sources || {};
      return state.sourcesCache;
    } catch (err) {
      console.error('Error loading sources.json:', err);
      return {};
    }
  }

  async function loadDistrictDetails(adm2Pcode) {
    if (state.detailsCache.has(adm2Pcode)) return state.detailsCache.get(adm2Pcode);
    try {
      const res = await fetch(`data/details/${adm2Pcode}.json`);
      if (!res.ok) {
        state.detailsCache.set(adm2Pcode, null);
        return null;
      }
      const doc = await res.json();
      const map = doc.sites || {};
      state.detailsCache.set(adm2Pcode, map);
      return map;
    } catch {
      state.detailsCache.set(adm2Pcode, null);
      return null;
    }
  }

  async function ensureUpazilasGeo() {
    if (state.upazilasGeo) return state.upazilasGeo;
    try {
      const res = await fetch('data/upazilas.geojson');
      state.upazilasGeo = await res.json();
      return state.upazilasGeo;
    } catch (err) {
      console.error('Error loading upazilas.geojson:', err);
      return null;
    }
  }

  // --- Map Styling Helpers ---

  // District count shading: one warm colour family, pale sand → crimson, so no district reads
  // as "green / fine". The counts reflect how well a district is documented, not the death toll.
  function choroplethFill(count) {
    const clean = state.activeBasemap === 'clean';
    if (count >= 15) return ['#8b0000', clean ? 0.55 : 0.36];
    if (count >= 10) return ['#a03426', clean ? 0.45 : 0.28];
    if (count >= 6) return ['#b8684e', clean ? 0.38 : 0.22];
    return ['#c99678', clean ? 0.3 : 0.16];
  }

  function styleDistrict(feature) {
    const pcode = feature.properties.adm2Pcode;
    const adm1 = feature.properties.adm1Pcode;
    const isSelected = state.selectedDistrictPcode === pcode;
    const isOutsideDiv = Boolean(state.divisionFilter && adm1 !== state.divisionFilter);
    if (isOutsideDiv && !isSelected) {
      return {
        fillColor: 'rgba(132, 148, 128, 0.14)',
        fillOpacity: 0.45,
        color: '#8f9a8e',
        weight: 0.7,
        opacity: 0.4,
      };
    }
    // Spotlight: with a district selected, it alone is clear (basemap and pins fully visible,
    // crimson outline) while every other district recedes under a light, colourless veil.
    if (state.selectedDistrictPcode) {
      return isSelected
        ? { fillColor: '#ffffff', fillOpacity: 0, color: '#8b0000', weight: 2.6, opacity: 1 }
        : { fillColor: '#f6f3ee', fillOpacity: 0.62, color: '#8c847c', weight: 0.8, opacity: 0.55 };
    }
    if (!state.showChoropleth) {
      return { fillColor: '#5c7d5b', fillOpacity: 0.06, color: '#435d42', weight: 1.0, opacity: 0.72 };
    }
    const d = state.districtsByPcode.get(pcode);
    const [fillColor, fillOpacity] = choroplethFill(d ? d.siteCount : 0);
    return { fillColor, fillOpacity, color: '#435d42', weight: 1.0, opacity: 0.72 };
  }

  function refreshMarkerIcon(siteId) {
    if (!siteId) return;
    const marker = state.markersById.get(siteId);
    const site = state.allSites.find(s => s.id === siteId);
    if (marker && site) {
      marker.setIcon(createSiteIcon(site));
    }
  }

  function setHighlightedSite(nextId) {
    const prevId = state.highlightedSiteId;
    state.highlightedSiteId = nextId;
    if (prevId && prevId !== nextId) refreshMarkerIcon(prevId);
    if (nextId) refreshMarkerIcon(nextId);
  }

  function styleUpazila(feature) {
    const ucode = feature.properties.adm3Pcode;
    const isSelected = state.selectedUpazilaPcode === ucode;
    return {
      fillColor: isSelected ? '#8b0000' : '#ffffff',
      fillOpacity: isSelected ? 0.18 : 0.02,
      color: isSelected ? '#8b0000' : '#5e5045',
      weight: isSelected ? 2.2 : 0.9,
      dashArray: isSelected ? null : '3 3',
      opacity: isSelected ? 0.95 : 0.7,
    };
  }

  function createSiteIcon(site) {
    const prec = site.precision || 'upazila';
    const rich = site.hasDetails ? ' site-pin--rich' : '';
    const active = state.highlightedSiteId === site.id ? ' site-pin--active' : '';
    const size = prec === 'exact' && site.hasDetails ? 17 : 14;
    return labeledDivIcon({
      className: 'site-pin-wrap',
      html: `<span class="site-pin site-pin--${prec}${rich}${active}"></span>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
    }, currentLang === 'bn'
      ? `${site.nameBn}, ${site.upazilaBn || site.upazila}`
      : `${site.name}, ${site.upazila}`);
  }

  function precisionLabel(prec) {
    if (currentLang === 'bn') {
      if (prec === 'exact') return 'নির্দিষ্ট স্থান';
      if (prec === 'locality') return 'গ্রাম / এলাকা';
      return 'উপজেলা পর্যায়';
    }
    if (prec === 'exact') return 'Exact landmark';
    if (prec === 'locality') return 'Village / locality';
    return 'Upazila approx.';
  }

  // --- Filtering Logic ---

  function hasActiveFilters() {
    return Boolean(
      normalizeSearch(state.searchQuery) ||
      state.divisionFilter ||
      state.categoryFilter ||
      state.citedOnly
    );
  }

  function getFilteredSites() {
    const q = normalizeSearch(state.searchQuery);
    return state.allSites.filter(s => {
      if (state.divisionFilter && s.adm1Pcode !== state.divisionFilter) return false;
      if (state.categoryFilter && s.category !== state.categoryFilter) return false;
      if (state.citedOnly && !s.hasDetails) return false;
      if (q && !s.searchText.includes(q)) return false;
      return true;
    });
  }

  // --- Map Layer Rendering ---

  // Basemaps in fallback order: if one tile server keeps failing, switch to the next.
  const BASEMAP_ORDER = ['archival', 'osm', 'clean'];

  function initBasemaps() {
    state.basemaps = {
      archival: L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri',
          maxNativeZoom: 16,
          maxZoom: 18,
        }
      ),
      osm: L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18,
      }),
      clean: null,
    };
    watchTileHealth('archival', state.basemaps.archival);
    watchTileHealth('osm', state.basemaps.osm);
    state.basemaps.archival.addTo(state.map);
  }

  // Count tile loads/errors for the active basemap. Repeated errors with (almost) nothing
  // loading means the tile server is unreachable or refusing us: fall back to the next one.
  function watchTileHealth(key, layer) {
    layer.on('tileload', () => {
      if (state.activeBasemap === key) state.tileHealth.loads += 1;
    });
    layer.on('tileerror', () => {
      if (state.activeBasemap !== key) return;
      const h = state.tileHealth;
      h.errors += 1;
      const failing = (h.loads === 0 && h.errors >= 4) || (h.errors >= 16 && h.errors > h.loads * 2);
      if (failing) fallBackFromBasemap(key);
    });
  }

  function fallBackFromBasemap(key) {
    state.failedBasemaps.add(key);
    const next = BASEMAP_ORDER.find(k => k !== key && !state.failedBasemaps.has(k)) || 'clean';
    setBasemap(next, { auto: true });
    showMapNotice(next === 'clean' ? 'tilesNone' : 'tiles');
  }

  function setBasemap(key, { auto = false } = {}) {
    if (!state.map || state.activeBasemap === key) return;
    // A basemap the user picks by hand gets a fresh chance even if it failed earlier.
    if (!auto) state.failedBasemaps.delete(key);
    state.tileHealth = { loads: 0, errors: 0 };
    const prev = state.basemaps[state.activeBasemap];
    if (prev && state.map.hasLayer(prev)) state.map.removeLayer(prev);
    state.activeBasemap = key;
    const next = state.basemaps[key];
    if (next) next.addTo(state.map);

    document.querySelectorAll('[data-basemap]').forEach(btn => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-basemap') === key ? 'true' : 'false');
    });
    if (state.districtLayer) state.districtLayer.setStyle(styleDistrict);
  }

  function renderDistrictLayer() {
    if (!state.map || !state.districtsGeo) return;
    if (state.districtLayer) state.map.removeLayer(state.districtLayer);

    state.districtLayer = L.geoJSON(state.districtsGeo, {
      style: styleDistrict,
      onEachFeature: (feature, layer) => {
        const props = feature.properties;
        const pcode = props.adm2Pcode;

        // Bind once with a content function (re-binding on mouseover closed the tooltip
        // Leaflet had just opened), so it always shows the current language.
        layer.bindTooltip(() => {
          const d = state.districtsByPcode.get(pcode);
          const nm = currentLang === 'bn' ? (props.nameBn || props.name) : props.name;
          const cnt = d ? d.siteCount : 0;
          return currentLang === 'bn'
            ? `${nm} (${toLocaleDigits(cnt)}টি বধ্যভূমি)`
            : `${nm} (${cnt} sites)`;
        }, { sticky: true, direction: 'top', offset: [0, -6] });

        layer.on('mouseover', () => {
          if (state.selectedDistrictPcode !== pcode) {
            layer.setStyle({ weight: 2.0, color: '#8b0000' });
          }
        });
        layer.on('mouseout', () => {
          state.districtLayer.resetStyle(layer);
        });
        layer.on('click', (e) => {
          L.DomEvent.stopPropagation(e);
          // On touch screens a tapped tooltip would linger; the peek bar shows the same name/count.
          if (!hoverCapable()) layer.closeTooltip();
          selectDistrict(pcode, true);
        });
      },
    }).addTo(state.map);
  }

  async function renderUpazilaLayer() {
    if (!state.map) return;
    if (state.upazilaLayer) {
      state.map.removeLayer(state.upazilaLayer);
      state.upazilaLayer = null;
    }

    renderPlaceLabels(); // selection changed: refresh labels now, upazila names once loaded
    if (!state.showAllUpazilas && !state.selectedDistrictPcode) return;

    const geo = await ensureUpazilasGeo();
    if (!geo) return;
    renderPlaceLabels();

    const features = state.showAllUpazilas
      ? geo.features
      : geo.features.filter(f => f.properties.adm2Pcode === state.selectedDistrictPcode);

    if (!features.length) return;

    state.upazilaLayer = L.geoJSON({ type: 'FeatureCollection', features }, {
      style: styleUpazila,
      onEachFeature: (feature, layer) => {
        const p = feature.properties;
        const ucode = p.adm3Pcode;
        const count = state.allSites.filter(s => s.adm3Pcode === ucode).length;
        const label = currentLang === 'bn' ? (p.nameBn || p.name) : p.name;
        const tipText = currentLang === 'bn'
          ? `${label} (${toLocaleDigits(count)}টি বধ্যভূমি)`
          : `${label} (${count} sites)`;
        layer.bindTooltip(tipText, { sticky: true, direction: 'top', offset: [0, -4] });

        layer.on('mouseover', () => {
          if (state.selectedUpazilaPcode !== ucode) {
            layer.setStyle({ weight: 1.8, color: '#8b0000', fillOpacity: 0.08 });
          }
        });
        layer.on('mouseout', () => {
          if (state.upazilaLayer) state.upazilaLayer.resetStyle(layer);
        });
        layer.on('click', (e) => {
          L.DomEvent.stopPropagation(e);
          if (!hoverCapable()) layer.closeTooltip();
          if (state.selectedDistrictPcode !== p.adm2Pcode) {
            selectDistrict(p.adm2Pcode, false, ucode);
          } else {
            state.selectedUpazilaPcode = state.selectedUpazilaPcode === ucode ? null : ucode;
            setHighlightedSite(null);
            renderUpazilaLayer();
            renderPanel();
          }
        });
      },
    }).addTo(state.map);
  }

  // --- Place-Name Labels ---
  // Subtle grey names with a white halo, like the basemap's own place names: districts from zoom
  // 7.5, the selected district's upazilas from 9.5. They sit on their own pane between the
  // shapes and the pins, take no pointer events, and are hidden from screen readers (the names
  // are in the panel and in each pin's label). A label never sits under a pin, a circle, a map
  // control or another label: it is nudged aside within its polygon, or hidden.

  const DISTRICT_LABEL_ZOOM = 7.5;
  const UPAZILA_LABEL_ZOOM = 9.5;
  const labelPointCache = new Map(); // adm2/adm3 P-code → { latlng, rings }

  // Pole of inaccessibility: the interior point farthest from the edges (a centroid can fall
  // outside a curved district). Grid search with a max-heap, after Mapbox's polylabel (ISC).
  function polylabel(rings, precision) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    rings[0].forEach(([x, y]) => {
      minX = Math.min(minX, x); minY = Math.min(minY, y);
      maxX = Math.max(maxX, x); maxY = Math.max(maxY, y);
    });
    const cellSize = Math.min(maxX - minX, maxY - minY);
    if (!cellSize) return [minX, minY];

    const makeCell = (x, y, h) => {
      const d = pointToRingsDistance(x, y, rings);
      return { x, y, h, d, max: d + h * Math.SQRT2 };
    };
    const heap = [];
    const push = c => {
      heap.push(c);
      let i = heap.length - 1;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (heap[parent].max >= heap[i].max) break;
        [heap[parent], heap[i]] = [heap[i], heap[parent]];
        i = parent;
      }
    };
    const pop = () => {
      const top = heap[0];
      const last = heap.pop();
      if (heap.length) {
        heap[0] = last;
        let i = 0;
        for (;;) {
          const l = 2 * i + 1, r = l + 1;
          let m = i;
          if (l < heap.length && heap[l].max > heap[m].max) m = l;
          if (r < heap.length && heap[r].max > heap[m].max) m = r;
          if (m === i) break;
          [heap[m], heap[i]] = [heap[i], heap[m]];
          i = m;
        }
      }
      return top;
    };

    const h = cellSize / 2;
    for (let x = minX; x < maxX; x += cellSize) {
      for (let y = minY; y < maxY; y += cellSize) push(makeCell(x + h, y + h, h));
    }
    let best = makeCell((minX + maxX) / 2, (minY + maxY) / 2, 0);
    while (heap.length) {
      const cell = pop();
      if (cell.d > best.d) best = cell;
      if (cell.max - best.d <= precision) continue;
      const q = cell.h / 2;
      push(makeCell(cell.x - q, cell.y - q, q));
      push(makeCell(cell.x + q, cell.y - q, q));
      push(makeCell(cell.x - q, cell.y + q, q));
      push(makeCell(cell.x + q, cell.y + q, q));
    }
    return [best.x, best.y];
  }

  // Signed distance from a point to a polygon's rings (positive inside).
  function pointToRingsDistance(x, y, rings) {
    let inside = false;
    let minSq = Infinity;
    rings.forEach(ring => {
      for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [ax, ay] = ring[i];
        const [bx, by] = ring[j];
        if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
        let dx = bx - ax, dy = by - ay, px = ax, py = ay;
        if (dx || dy) {
          const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
          px = ax + t * dx;
          py = ay + t * dy;
        }
        dx = x - px;
        dy = y - py;
        minSq = Math.min(minSq, dx * dx + dy * dy);
      }
    });
    return (inside ? 1 : -1) * Math.sqrt(minSq);
  }

  function ringArea(ring) {
    let a = 0;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      a += (ring[j][0] + ring[i][0]) * (ring[j][1] - ring[i][1]);
    }
    return Math.abs(a / 2);
  }

  // Label point of a (Multi)Polygon feature: polylabel of its largest part, computed on
  // longitudes scaled by cos(latitude) so the distances are roughly true.
  function featureLabelPoint(feature, key) {
    if (labelPointCache.has(key)) return labelPointCache.get(key);
    const g = feature.geometry;
    const polygons = g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates];
    const rings = polygons.reduce((a, b) => (ringArea(b[0]) > ringArea(a[0]) ? b : a));
    const lat0 = rings[0].reduce((sum, c) => sum + c[1], 0) / rings[0].length;
    const k = Math.cos((lat0 * Math.PI) / 180);
    const projected = rings.map(ring => ring.map(([lng, lat]) => [lng * k, lat]));
    const extent = Math.max(...projected[0].map(c => c[0])) - Math.min(...projected[0].map(c => c[0]));
    const [x, y] = polylabel(projected, Math.max(extent / 200, 0.0005));
    const entry = { latlng: [y, x / k], rings };
    labelPointCache.set(key, entry);
    return entry;
  }

  function insideRings(lng, lat, rings) {
    return pointToRingsDistance(lng, lat, rings) > 0;
  }

  // Screen boxes of the pins and circles currently drawn (final positions, even mid-animation:
  // MarkerCluster parks a layer's real position in _backupLatlng while it animates).
  function markerObstacles() {
    const boxes = [];
    const addBox = (latlng, size) => {
      const c = state.map.latLngToContainerPoint(latlng);
      boxes.push({ l: c.x - size / 2, r: c.x + size / 2, t: c.y - size / 2, b: c.y + size / 2 });
    };
    if (!state.clusterLayer) return boxes;
    state.clusterLayer.eachLayer(layer => {
      if (layer._featureGroup) {
        layer._featureGroup.eachLayer(item => {
          const latlng = item._backupLatlng || item.getLatLng();
          addBox(latlng, item.getChildCount ? clusterIconSize(item.getChildCount()) : 16);
        });
      } else {
        addBox(layer.getLatLng(), 16); // a district's lone pin
      }
    });
    return boxes;
  }

  function makePlaceLabel(latlng, text, kind) {
    return L.marker(latlng, {
      pane: 'placeLabels',
      interactive: false,
      keyboard: false,
      icon: L.divIcon({
        className: `place-label place-label--${kind}`,
        html: `<span aria-hidden="true">${escapeHtml(text)}</span>`,
        iconSize: null,
      }),
    });
  }

  // (Re)build the label set for the current language and selection, then lay it out.
  function renderPlaceLabels() {
    if (!state.map || !state.districtsGeo) return;
    if (!state.labelLayer) state.labelLayer = L.layerGroup().addTo(state.map);
    state.labelLayer.clearLayers();
    state.placeLabels = [];

    const add = (feature, key, text, kind, priority) => {
      const { latlng, rings } = featureLabelPoint(feature, key);
      const marker = makePlaceLabel(latlng, text, kind);
      state.labelLayer.addLayer(marker);
      state.placeLabels.push({ marker, key, kind, priority, rings, size: null });
    };

    state.districtsGeo.features.forEach(f => {
      const p = f.properties;
      const text = currentLang === 'bn' ? (p.nameBn || p.name) : p.name;
      // Bigger districts first; the selected one always wins.
      const priority = (p.adm2Pcode === state.selectedDistrictPcode ? 1e6 : 0) + (p.areaSqkm || 0);
      add(f, p.adm2Pcode, text, 'district', priority);
    });

    if (state.selectedDistrictPcode && state.upazilasGeo) {
      state.upazilasGeo.features
        .filter(f => f.properties.adm2Pcode === state.selectedDistrictPcode)
        .forEach(f => {
          const p = f.properties;
          const text = currentLang === 'bn' ? (p.nameBn || p.name) : p.name;
          add(f, p.adm3Pcode, text, 'upazila', 2e6 + (p.areaSqkm || 0));
        });
    }
    layoutPlaceLabels();
  }

  // Upazila names appear from zoom 9.5, or as soon as the selected district is framed (on a phone
  // the district view can settle just below 9.5).
  function upazilaLabelZoom() {
    const fit = state.selectedDistrictPcode ? districtFitZoom(state.selectedDistrictPcode) : null;
    return fit === null ? UPAZILA_LABEL_ZOOM : Math.min(UPAZILA_LABEL_ZOOM, fit - 0.01);
  }

  // Show the labels meant for this zoom. Each one tries its own spot, then a little above or
  // below it (still inside its polygon), avoiding pins, circles and higher-priority labels;
  // if nothing fits it stays hidden rather than half-covered.
  // Candidate offsets: [x in label widths, y in label heights]
  const LABEL_NUDGES = [[0, 0], [0, -1], [0, 1], [-0.6, 0], [0.6, 0], [0, -2], [0, 2], [-0.6, -1], [0.6, -1], [-0.6, 1], [0.6, 1], [0, -3], [0, 3]];

  function layoutPlaceLabels() {
    if (!state.map || !state.placeLabels) return;
    const zoom = state.map.getZoom();
    const upazilaZoom = upazilaLabelZoom();
    const blocked = markerObstacles();
    // Map chrome a label should not slide under, and the map's own edges (no clipped names)
    const mapRect = state.map.getContainer().getBoundingClientRect();
    document.querySelectorAll(
      '.leaflet-control-zoom, .leaflet-control-attribution, #returnMainBtn:not([hidden]), #mapPeek:not([hidden])'
    ).forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.width) blocked.push({ l: r.left - mapRect.left, r: r.right - mapRect.left, t: r.top - mapRect.top, b: r.bottom - mapRect.top });
    });
    const pad = 3;
    const fits = box => box.l >= 0 && box.t >= 0 && box.r <= mapRect.width && box.b <= mapRect.height;
    const overlaps = box => !fits(box) || blocked.some(o => box.l < o.r && box.r > o.l && box.t < o.b && box.b > o.t);
    [...state.placeLabels]
      .sort((a, b) => b.priority - a.priority)
      .forEach(label => {
        const el = label.marker.getElement();
        if (!el) return;
        const wanted = label.kind === 'upazila'
          ? zoom >= upazilaZoom
          : zoom >= DISTRICT_LABEL_ZOOM &&
            // once the selected district's upazilas are named, its own name steps aside
            !(zoom >= upazilaZoom && label.key === state.selectedDistrictPcode);
        let spot = null;
        if (wanted) {
          if (!label.size) {
            const span = el.firstElementChild;
            label.size = { w: span.offsetWidth, h: span.offsetHeight };
          }
          const { w, h } = label.size;
          const c = state.map.latLngToContainerPoint(label.marker.getLatLng());
          for (const [nx, ny] of LABEL_NUDGES) {
            const dx = nx * (w + 8);
            const dy = ny * (h + 4);
            const x = c.x + dx, y = c.y + dy;
            const box = { l: x - w / 2 - pad, r: x + w / 2 + pad, t: y - h / 2 - pad, b: y + h / 2 + pad };
            if (overlaps(box)) continue;
            if (dx || dy) {
              const ll = state.map.containerPointToLatLng([x, y]);
              if (!insideRings(ll.lng, ll.lat, label.rings)) continue;
            }
            spot = { box, dx, dy };
            break;
          }
        }
        if (spot) {
          blocked.push(spot.box);
          el.style.setProperty('--label-dx', `${spot.dx}px`);
          el.style.setProperty('--label-dy', `${spot.dy}px`);
        }
        el.classList.toggle('place-label--hidden', !spot);
      });
  }

  // Run after MarkerCluster has redrawn its circles for the new view (once per frame).
  let labelLayoutPending = false;
  function scheduleLabelLayout() {
    if (labelLayoutPending) return;
    labelLayoutPending = true;
    window.requestAnimationFrame(() => {
      labelLayoutPending = false;
      layoutPlaceLabels();
    });
  }

  function buildPopupHtml(site) {
    const title = currentLang === 'bn' ? site.nameBn : site.name;
    const upa = currentLang === 'bn' ? site.upazilaBn : site.upazila;
    const dist = currentLang === 'bn' ? site.districtBn : site.district;
    const dt = currentLang === 'bn' ? site.dateDisplayBn : site.dateDisplayEn;
    const cas = currentLang === 'bn' ? site.casualtiesDisplayBn : site.casualtiesDisplayEn;

    const metaParts = [`${upa}, ${dist}`];
    if (dt) metaParts.push(dt);
    if (cas) metaParts.push(currentLang === 'bn' ? `শহীদ: ${cas}` : `Martyred: ${cas}`);

    // Stacked layout: the site's card is below the map, so offer a way down to it.
    const detailsBtn = isStackedLayout()
      ? `<button type="button" class="map-popup-details" data-site-id="${escapeHtml(site.id)}">${
        currentLang === 'bn' ? 'বিস্তারিত' : 'Details'} <span aria-hidden="true">↓</span></button>`
      : '';

    return `
      <div class="map-popup">
        <div class="map-popup-title">${escapeHtml(title)}</div>
        <div class="map-popup-meta">${escapeHtml(metaParts.join(' • '))}</div>
        <div class="map-popup-prec">${escapeHtml(precisionLabel(site.precision))}</div>
        ${detailsBtn}
      </div>
    `;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --- Site Markers: one cluster group per district ---
  // Clustering never mixes pins from two districts. At country zoom each district collapses into
  // one circle (sized by its count); zoomed in, its pins split by distance as usual.

  const ONE_CIRCLE_PER_DISTRICT_ZOOM = 7; // MarkerCluster works on the rounded map zoom
  const CLUSTER_RADIUS = 42;

  function clusterRadius(zoom) {
    return zoom <= ONE_CIRCLE_PER_DISTRICT_ZOOM ? 10000 : CLUSTER_RADIUS;
  }

  // 20 px for 2 sites up to 28 px for ~50: small enough that the dense centre stays readable.
  function clusterIconSize(count) {
    return Math.round(18 + 2.6 * Math.log(count));
  }

  // Name + what activating the circle does: select its district first, zoom in after that.
  function clusterLabel(count, pcode) {
    const d = state.districtsByPcode.get(pcode);
    const selected = state.selectedDistrictPcode === pcode;
    return currentLang === 'bn'
      ? `${d ? d.nameBn : ''} জেলার ${toLocaleDigits(count)}টি বধ্যভূমি — ${selected ? 'কাছে থেকে দেখুন' : 'জেলাটি দেখুন'}`
      : `${count} sites in ${d ? d.name : ''} district — ${selected ? 'zoom in' : 'show this district'}`;
  }

  // Re-create the circles of districts whose selection changed, so their labels stay true.
  function refreshClusterLabels(...pcodes) {
    new Set(pcodes).forEach(pcode => {
      const group = pcode && state.clusterGroups.get(pcode);
      if (group) group.refreshClusters();
    });
  }

  // Same test MarkerCluster's own click handler uses (1.5.3 internals): a circle whose pins can't
  // be split by zooming (same spot, or already at max zoom) fans out ("spiderfies") instead.
  function clusterWillSpiderfy(cluster, group) {
    let bottom = cluster;
    while (bottom._childClusters.length === 1) bottom = bottom._childClusters[0];
    return bottom._zoom === group._maxZoom && bottom._childCount === cluster._childCount;
  }

  function districtFitZoom(pcode) {
    let zoom = null;
    if (state.districtLayer) {
      state.districtLayer.eachLayer(layer => {
        if (layer.feature && layer.feature.properties.adm2Pcode === pcode) {
          // Matches zoomToDistrict(): padding 30 px on each side, maxZoom 11
          zoom = Math.min(state.map.getBoundsZoom(layer.getBounds(), false, L.point(60, 60)), 11);
        }
      });
    }
    return zoom;
  }

  // A circle stands for (part of) one district. The first click selects that district, like
  // clicking the district itself; once it is selected, clicks zoom into the circle as before.
  function onClusterActivate(e, pcode, group) {
    if (e.type === 'clusterkeypress' && e.originalEvent && e.originalEvent.keyCode !== 13) return;
    const cluster = e.layer;
    const spiderfies = clusterWillSpiderfy(cluster, group); // MarkerCluster fans these out itself
    if (state.selectedDistrictPcode !== pcode) {
      const fitZoom = districtFitZoom(pcode);
      const fitWouldZoomOut = fitZoom !== null && fitZoom < state.map.getZoom() + 0.25;
      // Zoom to the district only when that zooms in; a closer view is kept.
      selectDistrict(pcode, !spiderfies && !fitWouldZoomOut);
      if (!fitWouldZoomOut || spiderfies) return;
    }
    if (!spiderfies) cluster.zoomToBounds({ padding: [24, 24] });
  }

  // Leaflet gives keyboard-focusable div icons role="button" but no name: add one.
  function labeledDivIcon(options, label) {
    const icon = L.divIcon(options);
    const createIcon = icon.createIcon;
    icon.createIcon = function (oldIcon) {
      const el = createIcon.call(this, oldIcon);
      el.setAttribute('aria-label', label);
      return el;
    };
    return icon;
  }

  function createClusterIcon(cluster, pcode) {
    const count = cluster.getChildCount();
    const size = clusterIconSize(count);
    // Proportional symbols: smaller circles stay on top of bigger ones (and pins on top of both).
    cluster.options.zIndexOffset = -1000 * count;
    return labeledDivIcon({
      html: `<div><span aria-hidden="true">${toLocaleDigits(count)}</span></div>`,
      className: 'marker-cluster-custom',
      iconSize: L.point(size, size),
    }, clusterLabel(count, pcode));
  }

  function createDistrictClusterGroup(pcode) {
    const group = L.markerClusterGroup({
      maxClusterRadius: clusterRadius,
      spiderfyOnMaxZoom: true,
      zoomToBoundsOnClick: false, // onClusterActivate decides: select the district, or zoom in
      showCoverageOnHover: false,
      animate: !prefersReducedMotion(),
      iconCreateFunction: cluster => createClusterIcon(cluster, pcode),
    });
    group.on('clusterclick clusterkeypress', e => onClusterActivate(e, pcode, group));
    // Circles that merged or split during a zoom animation have only now left or arrived.
    group.on('animationend', scheduleLabelLayout);
    // Hover name for the circle (the district polygon's own tooltip can't fire under a marker).
    // Hover-capable pointers only: on touch screens a tap would leave the tooltip behind.
    if (!hoverCapable()) return group;
    group.on('clustermouseover', e => {
      const cluster = e.layer;
      const d = state.districtsByPcode.get(pcode);
      const name = d ? (currentLang === 'bn' ? d.nameBn : d.name) : '';
      const count = cluster.getChildCount();
      const text = currentLang === 'bn'
        ? `${name} · ${toLocaleDigits(count)}টি বধ্যভূমি`
        : `${name} · ${count} sites`;
      cluster.bindTooltip(text, { direction: 'top', offset: [0, -clusterIconSize(count) / 2] }).openTooltip();
    });
    group.on('clustermouseout', e => e.layer.unbindTooltip());
    return group;
  }

  function renderMarkers() {
    if (!state.map) return;
    if (state.clusterLayer) {
      state.map.removeLayer(state.clusterLayer);
      state.clusterLayer = null;
    }
    state.clusterGroups.clear();
    state.markersById.clear();

    if (!state.showPins) return;

    const markersByDistrict = new Map();
    getFilteredSites().forEach(site => {
      if (!site.coordinates) return;
      const marker = L.marker([site.coordinates.lat, site.coordinates.lng], {
        icon: createSiteIcon(site),
      });
      marker.bindPopup(() => buildPopupHtml(site));
      marker.on('click', () => {
        focusSiteFromMap(site);
      });
      state.markersById.set(site.id, marker);
      if (!markersByDistrict.has(site.adm2Pcode)) markersByDistrict.set(site.adm2Pcode, []);
      markersByDistrict.get(site.adm2Pcode).push(marker);
    });

    state.clusterLayer = L.layerGroup();
    markersByDistrict.forEach((markers, pcode) => {
      // A lone pin needs no group. (MarkerCluster 1.5.3 also never draws a pin it could not
      // cluster at the lowest level when minZoom is fractional, as ours is.)
      if (markers.length === 1) {
        state.clusterLayer.addLayer(markers[0]);
        return;
      }
      const group = createDistrictClusterGroup(pcode);
      group.addLayers(markers);
      state.clusterGroups.set(pcode, group);
      state.clusterLayer.addLayer(group);
    });
    state.clusterLayer.addTo(state.map);
    scheduleLabelLayout(); // place names make room for the new pins
  }

  // --- Selection & Navigation ---

  function zoomToDistrict(pcode) {
    if (!state.districtLayer) return;
    state.districtLayer.eachLayer(layer => {
      if (layer.feature && layer.feature.properties.adm2Pcode === pcode) {
        state.map.fitBounds(layer.getBounds(), { padding: [30, 30], maxZoom: 11 });
      }
    });
  }

  function zoomToDivision(adm1Pcode) {
    if (!state.districtLayer || !adm1Pcode) return;
    const bounds = L.latLngBounds([]);
    state.districtLayer.eachLayer(layer => {
      if (layer.feature && layer.feature.properties.adm1Pcode === adm1Pcode) {
        bounds.extend(layer.getBounds());
      }
    });
    if (bounds.isValid()) {
      state.map.fitBounds(bounds, { padding: [24, 24], maxZoom: 10 });
    }
  }

  function selectDistrict(pcode, shouldZoom = true, upazilaPcode = null) {
    const dist = state.districtsByPcode.get(pcode);
    // If user clicked a district outside an active division filter, clear the division filter so sites show cleanly
    if (dist && state.divisionFilter && dist.adm1Pcode !== state.divisionFilter) {
      state.divisionFilter = '';
      const divSel = document.getElementById('divisionFilter');
      if (divSel) divSel.value = '';
      const clearBtn = document.getElementById('clearFiltersBtn');
      if (clearBtn) clearBtn.hidden = !hasActiveFilters();
      renderMarkers();
    }

    const prevPcode = state.selectedDistrictPcode;
    state.selectedDistrictPcode = pcode;
    state.selectedUpazilaPcode = upazilaPcode;
    setHighlightedSite(null);

    if (state.districtLayer) state.districtLayer.setStyle(styleDistrict);
    if (shouldZoom) zoomToDistrict(pcode);
    refreshClusterLabels(prevPcode, pcode);
    renderUpazilaLayer();
    const prevFocus = panelFocusSnapshot();
    renderPanel();
    restorePanelFocus(prevFocus);
    updateReturnMainVisibility();
  }

  async function focusSiteFromMap(site) {
    const prevPcode = state.selectedDistrictPcode;
    state.selectedDistrictPcode = site.adm2Pcode;
    state.selectedUpazilaPcode = null;
    setHighlightedSite(site.id);

    if (state.districtLayer) state.districtLayer.setStyle(styleDistrict);
    refreshClusterLabels(prevPcode, site.adm2Pcode);
    renderUpazilaLayer();
    await renderPanel(site.id);
    updateReturnMainVisibility();
  }

  function flyToSite(site) {
    if (!state.map) return;
    // Stacked layout: "Locate" is pressed in the panel below the map, so bring the map into view.
    if (isStackedLayout()) revealMap({ focus: false });
    setHighlightedSite(site.id);
    const zoom = site.precision === 'exact' ? 14 : site.precision === 'locality' ? 12 : 11;

    if (!state.showPins) {
      state.showPins = true;
      const btn = document.getElementById('togglePins');
      if (btn) btn.setAttribute('aria-pressed', 'true');
      renderMarkers();
    }

    const marker = state.markersById.get(site.id);
    const group = state.clusterGroups.get(site.adm2Pcode);
    const target = [site.coordinates.lat, site.coordinates.lng];
    const reveal = () => {
      state.map.setView(target, Math.max(state.map.getZoom(), zoom), { animate: true });
      marker.openPopup();
    };
    if (marker && group) {
      group.zoomToShowLayer(marker, reveal);
    } else if (marker) {
      reveal(); // a district's only pin is not in a cluster group
    } else {
      state.map.flyTo(target, zoom);
    }

    document.querySelectorAll('.site-item').forEach(el => {
      el.classList.toggle('site-item--highlighted', el.getAttribute('data-site-id') === site.id);
    });
  }

  function isAwayFromMainView() {
    if (
      state.selectedDistrictPcode ||
      state.selectedUpazilaPcode ||
      state.highlightedSiteId ||
      hasActiveFilters()
    ) {
      return true;
    }
    if (state.map && state.initialCenter) {
      const zDiff = Math.abs(state.map.getZoom() - state.initialZoom);
      const c = state.map.getCenter();
      const cDiff = Math.hypot(c.lat - state.initialCenter.lat, c.lng - state.initialCenter.lng);
      if (zDiff > 0.3 || cDiff > 0.4) return true;
    }
    return false;
  }

  function updateReturnMainVisibility() {
    const btn = document.getElementById('returnMainBtn');
    if (btn) btn.hidden = state.mapStatus !== 'ready' || !isAwayFromMainView();
  }

  function resetView(announce = false) {
    const hadFilters = hasActiveFilters();
    const prevPcode = state.selectedDistrictPcode;
    state.selectedDistrictPcode = null;
    state.selectedUpazilaPcode = null;
    setHighlightedSite(null);

    if (hadFilters) {
      state.searchQuery = '';
      state.divisionFilter = '';
      state.categoryFilter = '';
      state.citedOnly = false;
      const searchInput = document.getElementById('searchInput');
      const divSel = document.getElementById('divisionFilter');
      const catSel = document.getElementById('categoryFilter');
      const citedBtn = document.getElementById('citedOnlyBtn');
      const clearBtn = document.getElementById('clearFiltersBtn');
      if (searchInput) searchInput.value = '';
      if (divSel) divSel.value = '';
      if (catSel) catSel.value = '';
      if (citedBtn) citedBtn.setAttribute('aria-pressed', 'false');
      if (clearBtn) clearBtn.hidden = true;
      renderMarkers();
    }

    if (state.map) state.map.closePopup();
    if (state.districtLayer) state.districtLayer.setStyle(styleDistrict);
    if (!hadFilters) refreshClusterLabels(prevPcode); // with filters, renderMarkers() rebuilt them
    renderUpazilaLayer();
    if (state.map) state.map.fitBounds(BD_BOUNDS, { padding: [10, 10] });
    const prevFocus = panelFocusSnapshot();
    renderPanel();
    restorePanelFocus(prevFocus);
    updateReturnMainVisibility();

    if (announce) {
      const statusEl = document.getElementById('filterStatus');
      if (statusEl) {
        statusEl.textContent = currentLang === 'bn'
          ? 'মূল মানচিত্রে ফিরে যাওয়া হয়েছে'
          : 'Returned to main Bangladesh view';
      }
    }
  }

  // --- Side Panel Rendering (with Lazy-Loaded Citations) ---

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

  function buildSiteDetailsElement(detail, sources, autoOpen = false) {
    const detailsEl = document.createElement('details');
    detailsEl.className = 'site-details';
    if (autoOpen) detailsEl.open = true;

    const summaryEl = document.createElement('summary');
    summaryEl.className = 'site-details-toggle';
    const citCount = (detail.citations || []).length;
    summaryEl.textContent = currentLang === 'bn'
      ? `বিস্তারিত ও তথ্যসূত্র (${toLocaleDigits(citCount)})`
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

  function renderSiteCard(site, showDistrictInMeta, detailsMap, sources, autoExpandId) {
    const card = document.createElement('div');
    card.className = 'site-item';
    card.setAttribute('data-site-id', site.id);
    if (state.highlightedSiteId === site.id) {
      card.classList.add('site-item--highlighted');
    }

    const topRow = document.createElement('div');
    topRow.className = 'site-card-top';

    const titleEl = document.createElement('div');
    titleEl.className = 'site-name focus-target';
    titleEl.tabIndex = -1; // focused when a map popup's "details" button leads here
    titleEl.textContent = currentLang === 'bn' ? site.nameBn : site.name;
    topRow.appendChild(titleEl);

    const locateBtn = document.createElement('button');
    locateBtn.type = 'button';
    locateBtn.className = 'locate-btn';
    locateBtn.textContent = currentLang === 'bn' ? 'মানচিত্রে' : 'Locate';
    locateBtn.setAttribute(
      'aria-label',
      currentLang === 'bn'
        ? `মানচিত্রে ${site.nameBn} দেখুন`
        : `Locate ${site.name} on map`
    );
    locateBtn.addEventListener('click', () => flyToSite(site));
    topRow.appendChild(locateBtn);

    card.appendChild(topRow);

    const metaRow = document.createElement('div');
    metaRow.className = 'site-meta-row';

    const upaLabel = currentLang === 'bn' ? (site.upazilaBn || site.upazila) : site.upazila;
    const distLabel = currentLang === 'bn' ? (site.districtBn || site.district) : site.district;
    if (upaLabel) {
      const upaEl = document.createElement('span');
      upaEl.className = 'site-upazila';
      upaEl.textContent = showDistrictInMeta ? `${upaLabel}, ${distLabel}` : upaLabel;
      metaRow.appendChild(upaEl);
    }

    const dt = currentLang === 'bn' ? site.dateDisplayBn : site.dateDisplayEn;
    if (dt) {
      const dateEl = document.createElement('span');
      dateEl.className = 'site-date';
      dateEl.textContent = dt;
      metaRow.appendChild(dateEl);
    }

    const precEl = document.createElement('span');
    precEl.className = 'site-prec-pill';
    precEl.textContent = precisionLabel(site.precision);
    metaRow.appendChild(precEl);

    card.appendChild(metaRow);

    const locText = (currentLang === 'bn' ? site.locationBn : site.location) || '';
    if (locText && locText.trim().toLowerCase() !== (upaLabel || '').trim().toLowerCase()) {
      const locEl = document.createElement('div');
      locEl.className = 'site-location';
      locEl.textContent = locText;
      card.appendChild(locEl);
    }

    const casDisplay = currentLang === 'bn' ? site.casualtiesDisplayBn : site.casualtiesDisplayEn;
    if (casDisplay || site.casualties) {
      const casEl = document.createElement('span');
      casEl.className = 'site-casualties';
      casEl.textContent = casDisplay
        ? (currentLang === 'bn' ? `শহীদ: ${casDisplay}` : `Martyred: ${casDisplay}`)
        : (currentLang === 'bn' ? `${toLocaleDigits(site.casualties)} শহীদ` : `${site.casualties} martyred`);
      card.appendChild(casEl);
    }

    const detail = detailsMap && detailsMap[site.id];
    if (site.hasDetails && detail) {
      card.appendChild(buildSiteDetailsElement(detail, sources || {}, autoExpandId === site.id));
    }

    return card;
  }

  // Spelled-out meaning of a chip's "(cited/total)" numbers, for its tooltip and accessible name.
  function districtChipLabel(d) {
    const cited = d.enrichedCount;
    const total = d.siteCount;
    if (currentLang === 'bn') {
      const head = `${d.nameBn}: ${toLocaleDigits(total)}টি নথিভুক্ত বধ্যভূমি`;
      if (!cited) return `${head}, তথ্যসূত্রসহ বিবরণ এখনও যুক্ত হয়নি`;
      if (cited === total) return `${head}, ${total === 1 ? 'যার' : 'সবগুলোর'} তথ্যসূত্রসহ বিবরণ আছে`;
      return `${head}, এর ${toLocaleDigits(cited)}টির তথ্যসূত্রসহ বিবরণ আছে`;
    }
    const head = `${d.name}: ${total} documented ${total === 1 ? 'site' : 'sites'}`;
    if (!cited) return `${head}, no cited details yet`;
    if (cited === total) return `${head}, ${total === 1 ? 'with' : 'all with'} cited details`;
    return `${head}, ${cited} with cited details`;
  }

  // All 64 districts, most cited details first; one with none yet is shown muted, not hidden.
  function renderFeaturedDistricts() {
    const chips = document.getElementById('featuredChips');
    if (!chips) return;
    chips.innerHTML = '';

    const districts = [...genocideData.districts].sort((a, b) => b.enrichedCount - a.enrichedCount);

    districts.forEach(d => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = d.enrichedCount ? 'featured-chip' : 'featured-chip featured-chip--uncited';
      const nm = currentLang === 'bn' ? d.nameBn : d.name;
      btn.textContent = `${nm} (${toLocaleDigits(d.enrichedCount)}/${toLocaleDigits(d.siteCount)})`;
      const label = districtChipLabel(d);
      btn.title = label;
      btn.setAttribute('aria-label', label);
      btn.addEventListener('click', () => {
        selectDistrict(d.adm2Pcode, true);
        focusPanelHeading(); // also brings the new heading into view on phones
      });
      chips.appendChild(btn);
    });
  }

  async function renderPanel(scrollToSiteId = null) {
    const infoDefault = document.getElementById('infoDefault');
    const infoContent = document.getElementById('infoContent');
    const breadcrumb = document.getElementById('panelBreadcrumb');
    const headingEl = document.getElementById('districtName');
    const countEl = document.getElementById('siteCount');
    const upazilaChips = document.getElementById('upazilaChips');
    const sitesList = document.getElementById('sitesList');

    const filtersActive = hasActiveFilters();

    // Case 1: Overview (no district selected and no filters active)
    if (!state.selectedDistrictPcode && !filtersActive) {
      infoDefault.hidden = false;
      infoContent.hidden = true;
      renderFeaturedDistricts();
      state.panelSummary = null;
      updatePeekBar();
      return;
    }

    infoDefault.hidden = true;
    infoContent.hidden = false;
    breadcrumb.innerHTML = '';
    upazilaChips.innerHTML = '';
    upazilaChips.hidden = true;

    const filteredAll = getFilteredSites();
    let displaySites = [];
    let showDistrictInMeta = false;

    if (state.selectedDistrictPcode) {
      const district = state.districtsByPcode.get(state.selectedDistrictPcode);
      if (!district) return;

      // Breadcrumb: Bangladesh > District (> Upazila)
      const rootBtn = document.createElement('button');
      rootBtn.type = 'button';
      rootBtn.className = 'crumb-btn';
      rootBtn.textContent = currentLang === 'bn' ? 'বাংলাদেশ' : 'Bangladesh';
      rootBtn.addEventListener('click', () => resetView(true));
      breadcrumb.appendChild(rootBtn);
      breadcrumb.appendChild(document.createTextNode(' › '));

      if (state.selectedUpazilaPcode) {
        const distBtn = document.createElement('button');
        distBtn.type = 'button';
        distBtn.className = 'crumb-btn';
        distBtn.textContent = currentLang === 'bn' ? district.nameBn : district.name;
        distBtn.addEventListener('click', () => {
          state.selectedUpazilaPcode = null;
          renderUpazilaLayer();
          renderPanel();
          focusPanelHeading();
        });
        breadcrumb.appendChild(distBtn);
        const sampleSite = district.sites.find(s => s.adm3Pcode === state.selectedUpazilaPcode);
        const upaFeat = state.upazilasGeo
          ? state.upazilasGeo.features.find(f => f.properties.adm3Pcode === state.selectedUpazilaPcode)
          : null;
        const upaName = sampleSite
          ? (currentLang === 'bn' ? sampleSite.upazilaBn : sampleSite.upazila)
          : upaFeat
            ? (currentLang === 'bn' ? (upaFeat.properties.nameBn || upaFeat.properties.name) : upaFeat.properties.name)
            : state.selectedUpazilaPcode;
        breadcrumb.appendChild(document.createTextNode(` › ${upaName}`));
      } else {
        breadcrumb.appendChild(document.createTextNode(currentLang === 'bn' ? district.nameBn : district.name));
      }

      const distSites = filteredAll.filter(s => s.adm2Pcode === district.adm2Pcode);
      displaySites = state.selectedUpazilaPcode
        ? distSites.filter(s => s.adm3Pcode === state.selectedUpazilaPcode)
        : distSites;

      headingEl.textContent = currentLang === 'bn' ? district.nameBn : district.name;
      const upaSite = state.selectedUpazilaPcode && displaySites[0];
      state.panelSummary = {
        title: upaSite
          ? (currentLang === 'bn'
            ? `${upaSite.upazilaBn || upaSite.upazila}, ${district.nameBn}`
            : `${upaSite.upazila}, ${district.name}`)
          : headingEl.textContent,
        count: displaySites.length,
      };
      const divLabel = currentLang === 'bn' ? `${district.divisionBn} বিভাগ` : `${district.division} Division`;
      countEl.textContent = currentLang === 'bn'
        ? `${divLabel} • ${toLocaleDigits(displaySites.length)}টি বধ্যভূমি`
        : `${divLabel} • ${displaySites.length} killing fields`;

      // Build Upazila quick-filter pills for this district
      const upaMap = new Map();
      distSites.forEach(s => {
        if (!upaMap.has(s.adm3Pcode)) {
          upaMap.set(s.adm3Pcode, {
            pcode: s.adm3Pcode,
            name: s.upazila,
            nameBn: s.upazilaBn,
            count: 0,
          });
        }
        upaMap.get(s.adm3Pcode).count += 1;
      });

      if (upaMap.size > 1) {
        upazilaChips.hidden = false;
        const allBtn = document.createElement('button');
        allBtn.type = 'button';
        allBtn.className = 'upazila-chip';
        allBtn.setAttribute('aria-pressed', state.selectedUpazilaPcode ? 'false' : 'true');
        allBtn.textContent = currentLang === 'bn'
          ? `সকল (${toLocaleDigits(distSites.length)})`
          : `All (${distSites.length})`;
        allBtn.dataset.pcode = '';
        allBtn.addEventListener('click', () => {
          state.selectedUpazilaPcode = null;
          renderUpazilaLayer();
          renderPanel();
          refocusUpazilaChip('');
        });
        upazilaChips.appendChild(allBtn);

        Array.from(upaMap.values())
          .sort((a, b) => b.count - a.count)
          .forEach(u => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'upazila-chip';
            btn.setAttribute('aria-pressed', state.selectedUpazilaPcode === u.pcode ? 'true' : 'false');
            const nm = currentLang === 'bn' ? u.nameBn : u.name;
            btn.textContent = `${nm} (${toLocaleDigits(u.count)})`;
            btn.dataset.pcode = u.pcode;
            btn.addEventListener('click', () => {
              state.selectedUpazilaPcode = state.selectedUpazilaPcode === u.pcode ? null : u.pcode;
              renderUpazilaLayer();
              renderPanel();
              refocusUpazilaChip(u.pcode);
            });
            upazilaChips.appendChild(btn);
          });
      }
    } else {
      // Cross-Bangladesh search/filter results
      showDistrictInMeta = true;
      displaySites = filteredAll;
      headingEl.textContent = currentLang === 'bn' ? 'অনুসন্ধানের ফলাফল' : 'Filtered Results';
      countEl.textContent = currentLang === 'bn'
        ? `সারা বাংলাদেশে ${toLocaleDigits(displaySites.length)}টি বধ্যভূমি পাওয়া গেছে`
        : `${displaySites.length} matching killing fields across Bangladesh`;
      state.panelSummary = { title: headingEl.textContent, count: displaySites.length };
    }
    updatePeekBar();

    // Load any needed detail JSON files lazily
    const neededDistricts = Array.from(
      new Set(displaySites.filter(s => s.hasDetails).map(s => s.adm2Pcode))
    );
    let mergedDetails = {};
    let sources = state.sourcesCache || {};
    if (neededDistricts.length > 0) {
      const [loadedSources, ...detailMaps] = await Promise.all([
        loadSourcesRegistry(),
        ...neededDistricts.map(pcode => loadDistrictDetails(pcode)),
      ]);
      sources = loadedSources;
      detailMaps.forEach(dm => {
        if (dm) Object.assign(mergedDetails, dm);
      });
    }

    sitesList.innerHTML = '';
    if (!displaySites.length) {
      const empty = document.createElement('p');
      empty.className = 'placeholder-text';
      empty.textContent = currentLang === 'bn'
        ? 'এই ফিল্টারে কোনো বধ্যভূমি পাওয়া যায়নি।'
        : 'No matching killing fields found for this filter.';
      sitesList.appendChild(empty);
      return;
    }

    // Sort enriched sites first when viewing a district so verified citations shine immediately
    const ordered = [...displaySites].sort((a, b) => {
      if (a.id === scrollToSiteId) return -1;
      if (b.id === scrollToSiteId) return 1;
      if (a.hasDetails !== b.hasDetails) return a.hasDetails ? -1 : 1;
      return 0;
    });

    ordered.forEach(site => {
      sitesList.appendChild(
        renderSiteCard(site, showDistrictInMeta, mergedDetails, sources, scrollToSiteId)
      );
    });

    if (scrollToSiteId) {
      const targetEl = sitesList.querySelector(`[data-site-id="${CSS.escape(scrollToSiteId)}"]`);
      if (targetEl) scrollPanelToCard(targetEl);
    }
  }

  // --- Panel ↔ Map Navigation (focus, scrolling, phone peek bar) ---

  function focusPanelHeading() {
    const content = !document.getElementById('infoContent').hidden;
    const heading = document.getElementById(content ? 'districtName' : 'featuredHeading');
    if (heading) heading.focus();
  }

  // Remember a focused control inside the panel before a re-render…
  function panelFocusSnapshot() {
    const panel = document.getElementById('infoPanel');
    const el = document.activeElement;
    return panel && el && el !== panel && panel.contains(el) ? el : null;
  }

  // …and if the re-render removed or hid it, move focus to the panel heading, not <body>.
  function restorePanelFocus(prev) {
    if (!prev || (prev.isConnected && prev.getClientRects().length)) return;
    focusPanelHeading();
  }

  function refocusUpazilaChip(pcode) {
    const chip = document.querySelector(`#upazilaChips .upazila-chip[data-pcode="${CSS.escape(pcode || '')}"]`);
    if (chip) chip.focus();
  }

  // Desktop: the panel is its own scroller, so scroll only it to the card (the page stays put).
  // Stacked layout: don't move the page at all; the peek bar leads down to the card.
  function scrollPanelToCard(card) {
    if (isStackedLayout()) return;
    const panel = document.getElementById('infoPanel');
    const p = panel.getBoundingClientRect();
    const c = card.getBoundingClientRect();
    const margin = 12;
    let delta = 0;
    if (c.top < p.top + margin) delta = c.top - p.top - margin;
    else if (c.bottom > p.bottom - margin) delta = Math.min(c.bottom - p.bottom + margin, c.top - p.top - margin);
    if (delta) panel.scrollBy({ top: delta, behavior: scrollBehavior() });
  }

  // Scroll down to a site's card (or the panel heading), open its details and focus it.
  function revealSiteCard(siteId) {
    const card = siteId && document.querySelector(`#sitesList .site-item[data-site-id="${CSS.escape(siteId)}"]`);
    if (!card) {
      document.getElementById('infoPanel').scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      const content = !document.getElementById('infoContent').hidden;
      if (content) document.getElementById('districtName').focus({ preventScroll: true });
      return;
    }
    const details = card.querySelector('details');
    if (details) details.open = true;
    card.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    const name = card.querySelector('.site-name');
    if (name) name.focus({ preventScroll: true });
  }

  function revealMap({ focus = true } = {}) {
    const frame = document.querySelector('.map-frame');
    if (!frame) return;
    frame.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    const mapEl = document.getElementById('map');
    if (focus && mapEl && state.map) mapEl.focus({ preventScroll: true });
  }

  // Stacked layout: after a selection, a bar at the bottom of the map names it and leads down to
  // the panel ("টাঙ্গাইল · ৭টি বধ্যভূমি · বিস্তারিত দেখুন ↓"). Hidden once the panel is in view.
  let panelInView = false;

  function updatePeekBar() {
    const bar = document.getElementById('mapPeek');
    if (!bar) return;
    const summary = state.panelSummary;
    const hide = !(summary && isStackedLayout() && !panelInView && state.mapStatus === 'ready');
    if (bar.hidden !== hide) {
      bar.hidden = hide;
      scheduleLabelLayout(); // place names keep clear of the bar
    }
    if (!summary) return;
    const text = document.getElementById('mapPeekText');
    const cta = document.getElementById('mapPeekCta');
    if (text) {
      text.textContent = currentLang === 'bn'
        ? `${summary.title} · ${toLocaleDigits(summary.count)}টি বধ্যভূমি`
        : `${summary.title} · ${summary.count} ${summary.count === 1 ? 'site' : 'sites'}`;
    }
    if (cta) cta.textContent = currentLang === 'bn' ? 'বিস্তারিত দেখুন' : 'See details';
  }

  function initPanelNavigation() {
    const peek = document.getElementById('mapPeek');
    if (peek) peek.addEventListener('click', () => revealSiteCard(state.highlightedSiteId));
    const toMap = document.getElementById('panelToMapBtn');
    if (toMap) toMap.addEventListener('click', () => revealMap());

    const panel = document.getElementById('infoPanel');
    if (panel && 'IntersectionObserver' in window) {
      // "In view" once the panel's top reaches the upper 65% of the screen; a sliver of the
      // panel peeking in below the map still counts as out of view.
      new IntersectionObserver(entries => {
        panelInView = entries[entries.length - 1].isIntersecting;
        updatePeekBar();
      }, { rootMargin: '0px 0px -35% 0px' }).observe(panel);
    }
    stackedLayoutQuery.addEventListener('change', updatePeekBar);
  }

  // --- Controls Wiring ---

  function populateDivisionFilter() {
    const sel = document.getElementById('divisionFilter');
    if (!sel) return;
    const prev = sel.value;
    const seen = new Map();
    genocideData.districts.forEach(d => {
      if (!seen.has(d.adm1Pcode)) {
        seen.set(d.adm1Pcode, { pcode: d.adm1Pcode, en: d.division, bn: d.divisionBn });
      }
    });

    sel.innerHTML = '';
    const allOpt = document.createElement('option');
    allOpt.value = '';
    allOpt.textContent = currentLang === 'bn' ? 'সকল বিভাগ' : 'All Divisions';
    sel.appendChild(allOpt);

    Array.from(seen.values())
      .sort((a, b) => a.en.localeCompare(b.en))
      .forEach(div => {
        const opt = document.createElement('option');
        opt.value = div.pcode;
        opt.textContent = currentLang === 'bn' ? `${div.bn} বিভাগ` : `${div.en} Division`;
        sel.appendChild(opt);
      });

    sel.value = prev;
  }

  let statusTimer = null;
  function applyFilters() {
    const clearBtn = document.getElementById('clearFiltersBtn');
    if (clearBtn) clearBtn.hidden = !hasActiveFilters();

    renderMarkers();
    renderPanel();
    updateReturnMainVisibility();

    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      const statusEl = document.getElementById('filterStatus');
      if (!statusEl) return;
      const count = getFilteredSites().length;
      statusEl.textContent = currentLang === 'bn'
        ? `${toLocaleDigits(count)}টি বধ্যভূমি দেখানো হচ্ছে`
        : `Showing ${count} killing fields`;
    }, 350);
  }

  function wireControls() {
    const searchInput = document.getElementById('searchInput');
    let searchDebounce = null;
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        clearTimeout(searchDebounce);
        searchDebounce = setTimeout(() => {
          state.searchQuery = searchInput.value;
          applyFilters();
        }, 160);
      });
    }

    const divSel = document.getElementById('divisionFilter');
    if (divSel) {
      divSel.addEventListener('change', () => {
        state.divisionFilter = divSel.value;
        state.selectedDistrictPcode = null;
        state.selectedUpazilaPcode = null;
        setHighlightedSite(null);
        if (state.districtLayer) state.districtLayer.setStyle(styleDistrict);
        renderUpazilaLayer();
        if (state.divisionFilter) {
          zoomToDivision(state.divisionFilter);
        } else if (state.map) {
          state.map.fitBounds(BD_BOUNDS, { padding: [10, 10] });
        }
        applyFilters();
      });
    }

    const catSel = document.getElementById('categoryFilter');
    if (catSel) {
      catSel.addEventListener('change', () => {
        state.categoryFilter = catSel.value;
        applyFilters();
      });
    }

    const citedBtn = document.getElementById('citedOnlyBtn');
    if (citedBtn) {
      citedBtn.addEventListener('click', () => {
        state.citedOnly = !state.citedOnly;
        citedBtn.setAttribute('aria-pressed', state.citedOnly ? 'true' : 'false');
        applyFilters();
      });
    }

    const clearBtn = document.getElementById('clearFiltersBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.searchQuery = '';
        state.divisionFilter = '';
        state.categoryFilter = '';
        state.citedOnly = false;
        if (searchInput) searchInput.value = '';
        if (divSel) divSel.value = '';
        if (catSel) catSel.value = '';
        if (citedBtn) citedBtn.setAttribute('aria-pressed', 'false');
        if (state.districtLayer) state.districtLayer.setStyle(styleDistrict);
        if (!state.selectedDistrictPcode && state.map) {
          state.map.fitBounds(BD_BOUNDS, { padding: [10, 10] });
        }
        applyFilters();
      });
    }

    // Toolbar toggles
    const togglePins = document.getElementById('togglePins');
    if (togglePins) {
      togglePins.addEventListener('click', () => {
        state.showPins = !state.showPins;
        togglePins.setAttribute('aria-pressed', state.showPins ? 'true' : 'false');
        renderMarkers();
      });
    }

    const toggleUpazilas = document.getElementById('toggleUpazilas');
    if (toggleUpazilas) {
      toggleUpazilas.addEventListener('click', () => {
        state.showAllUpazilas = !state.showAllUpazilas;
        toggleUpazilas.setAttribute('aria-pressed', state.showAllUpazilas ? 'true' : 'false');
        renderUpazilaLayer();
      });
    }

    const toggleChoropleth = document.getElementById('toggleChoropleth');
    if (toggleChoropleth) {
      toggleChoropleth.addEventListener('click', () => {
        state.showChoropleth = !state.showChoropleth;
        toggleChoropleth.setAttribute('aria-pressed', state.showChoropleth ? 'true' : 'false');
        if (state.districtLayer) state.districtLayer.setStyle(styleDistrict);
      });
    }

    document.querySelectorAll('[data-basemap]').forEach(btn => {
      btn.addEventListener('click', () => {
        setBasemap(btn.getAttribute('data-basemap'));
      });
    });

    const resetViewBtn = document.getElementById('resetViewBtn');
    if (resetViewBtn) {
      resetViewBtn.addEventListener('click', () => resetView(true));
    }

    const returnMainBtn = document.getElementById('returnMainBtn');
    if (returnMainBtn) {
      returnMainBtn.addEventListener('click', () => {
        resetView(true);
        const mapEl = document.getElementById('map');
        if (mapEl && state.map) mapEl.focus({ preventScroll: true }); // the button hides itself
      });
    }

    const panelBackBtn = document.getElementById('panelBackBtn');
    if (panelBackBtn) {
      panelBackBtn.addEventListener('click', () => resetView(true));
    }

    // Global Esc shortcut to return to main Bangladesh overview from any view
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || e.ctrlKey || e.metaKey || e.altKey) return;
      const active = document.activeElement;
      if (active && active.tagName === 'SELECT') return;
      if (active && active.id === 'searchInput') {
        active.blur();
      }
      const hasOpenPopup = Boolean(state.map && state.map._popup && state.map._popup.isOpen());
      if (isAwayFromMainView() || hasOpenPopup) {
        e.preventDefault();
        resetView(true);
      }
    });
  }

  // --- Map Status Overlay & Notices ---

  // Honest wording only: we can tell that loading is slow or failed, not why.
  const MAP_STATUS_TEXT = {
    loading: {
      bn: ['মানচিত্র লোড হচ্ছে…', ''],
      en: ['Loading the map…', ''],
    },
    slow: {
      bn: ['স্বাভাবিকের চেয়ে বেশি সময় লাগছে।', 'ইন্টারনেট সংযোগ দেখে পেজটি রিফ্রেশ করুন।'],
      en: ['This is taking longer than usual.', 'Check your internet connection, then refresh the page.'],
    },
    failed: {
      bn: [
        'মানচিত্রটি লোড করা যায়নি।',
        'ইন্টারনেট সংযোগ দেখে পেজটি রিফ্রেশ করুন। জেলার তালিকা থেকে বধ্যভূমির বিবরণ এখনও দেখা যাবে।',
      ],
      en: [
        "The map couldn't be loaded.",
        'Check your internet connection, then refresh the page. You can still browse the sites from the district list.',
      ],
    },
  };

  const MAP_NOTICE_TEXT = {
    tiles: [
      'পটভূমির মানচিত্র লোড হচ্ছে না, তাই অন্য পটভূমি দেখানো হচ্ছে।',
      "Background map tiles aren't loading, so another background is shown.",
    ],
    tilesNone: [
      'পটভূমির মানচিত্র লোড হচ্ছে না, তাই শুধু সীমানা দেখানো হচ্ছে।',
      "Background map tiles aren't loading, so only the boundaries are shown.",
    ],
  };

  function renderMapStatus() {
    const box = document.getElementById('mapStatus');
    const mapEl = document.getElementById('map');
    const status = state.mapStatus;
    if (mapEl) {
      if (status === 'loading' || status === 'slow') mapEl.setAttribute('aria-busy', 'true');
      else mapEl.removeAttribute('aria-busy');
    }

    // Without a map, keep the district list usable and take the map-only controls out of the way.
    const failed = status === 'failed';
    const main = document.getElementById('main-content');
    if (main) main.classList.toggle('map-unavailable', failed);
    const toolbar = document.getElementById('mapToolbar');
    if (toolbar) toolbar.inert = failed;

    if (!box) return;
    box.hidden = status === 'ready';
    box.dataset.state = status;
    if (status === 'ready') return;

    const [title, detail] = MAP_STATUS_TEXT[status][currentLang === 'bn' ? 'bn' : 'en'];
    const titleEl = document.getElementById('mapStatusTitle');
    const detailEl = document.getElementById('mapStatusDetail');
    const reloadBtn = document.getElementById('mapStatusReload');
    if (titleEl) titleEl.textContent = title;
    if (detailEl) {
      detailEl.textContent = detail;
      detailEl.hidden = !detail;
    }
    if (reloadBtn) {
      reloadBtn.textContent = currentLang === 'bn' ? 'রিফ্রেশ করুন' : 'Refresh page';
      reloadBtn.hidden = status === 'loading';
    }
  }

  function setMapStatus(status) {
    // A late "slow" timer must not undo a finished (or failed) load.
    if (status === 'slow' && state.mapStatus !== 'loading') return;
    state.mapStatus = status;
    renderMapStatus();
    updateReturnMainVisibility();
    updatePeekBar();
  }

  let noticeTimer = null;
  function showMapNotice(key) {
    state.mapNotice = key;
    renderMapNotice();
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => {
      state.mapNotice = null;
      renderMapNotice();
    }, 9000);
  }

  function renderMapNotice() {
    const el = document.getElementById('mapNotice');
    if (!el) return;
    const texts = state.mapNotice && MAP_NOTICE_TEXT[state.mapNotice];
    el.textContent = texts ? texts[currentLang === 'bn' ? 0 : 1] : '';
  }

  // --- Map Libraries: unpkg first, identical jsDelivr copy (same SRI) as fallback ---

  const CDN_PRIMARY = 'https://unpkg.com/';
  const CDN_FALLBACK = 'https://cdn.jsdelivr.net/npm/';
  const CSS_RACE_MS = 8000;
  const SLOW_NOTICE_MS = 10000;

  function fallbackUrl(url) {
    return url && url.startsWith(CDN_PRIMARY) ? CDN_FALLBACK + url.slice(CDN_PRIMARY.length) : null;
  }

  function domReady() {
    return new Promise(resolve => {
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => resolve(), { once: true });
      } else {
        resolve();
      }
    });
  }

  function loadScript(src, integrity) {
    return new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = src;
      if (integrity) el.integrity = integrity;
      el.crossOrigin = 'anonymous';
      el.onload = () => resolve();
      el.onerror = () => reject(new Error(`Could not load ${src}`));
      document.head.appendChild(el);
    });
  }

  // The <link media="print" onload> tags never block the page. Wait for each one; if unpkg fails,
  // or is still pending after CSS_RACE_MS, add the jsDelivr copy right after it (same cascade
  // position, before css/style.css). Loading the same stylesheet twice is harmless.
  function ensureStylesheet(link) {
    return new Promise(resolve => {
      if (link.sheet && !link.dataset.failed) {
        link.media = 'all';
        resolve(true);
        return;
      }
      let primary = link.dataset.failed ? 'failed' : 'pending';
      let backup = 'none';
      let raceTimer = null;
      const settle = () => {
        if (primary === 'ok' || backup === 'ok') {
          clearTimeout(raceTimer);
          resolve(true);
        } else if (primary === 'failed' && backup !== 'pending') {
          resolve(false);
        }
      };
      const startBackup = () => {
        const href = fallbackUrl(link.href);
        if (backup !== 'none' || !href) return;
        backup = 'pending';
        const alt = document.createElement('link');
        alt.rel = 'stylesheet';
        alt.href = href;
        alt.integrity = link.integrity;
        alt.crossOrigin = 'anonymous';
        alt.addEventListener('load', () => { backup = 'ok'; settle(); });
        alt.addEventListener('error', () => { backup = 'failed'; settle(); });
        link.after(alt);
      };
      link.addEventListener('load', () => {
        primary = 'ok';
        link.media = 'all';
        settle();
      });
      link.addEventListener('error', () => {
        primary = 'failed';
        startBackup();
        settle();
      });
      if (primary === 'failed') {
        startBackup();
        settle();
      } else {
        raceTimer = setTimeout(startBackup, CSS_RACE_MS);
      }
    });
  }

  // Scripts only fall back on failure (never race): two Leaflet copies on one page would clash.
  async function ensureLibScripts() {
    const libs = [
      { name: 'leaflet', ready: () => Boolean(window.L && window.L.map) },
      { name: 'markercluster', ready: () => Boolean(window.L && window.L.markerClusterGroup) },
    ];
    for (const lib of libs) {
      if (lib.ready()) continue;
      const tag = document.querySelector(`script[data-map-lib="${lib.name}"]`);
      const src = tag && fallbackUrl(tag.src);
      if (!src) return false;
      try {
        await loadScript(src, tag.integrity);
      } catch (err) {
        console.error(err);
        return false;
      }
      if (!lib.ready()) return false;
    }
    return true;
  }

  async function ensureMapLibraries() {
    const links = Array.from(document.querySelectorAll('link[data-map-lib]'));
    const cssReady = Promise.all(links.map(ensureStylesheet)).then(r => r.every(Boolean));
    await domReady(); // the deferred unpkg scripts have run (or failed) by now
    const [cssOk, jsOk] = await Promise.all([cssReady, ensureLibScripts()]);
    return cssOk && jsOk;
  }

  // Hook for app.js language toggle
  window.onMapLanguageChange = () => {
    populateDivisionFilter();
    renderDistrictLayer();
    renderUpazilaLayer();
    renderMarkers();
    renderPanel();
    renderMapStatus();
    renderMapNotice();
    updateReturnMainVisibility();
  };

  // --- Bootstrap ---

  // Search, filters and the district list work without the map (or before it arrives).
  function initUi() {
    indexLocalData();
    populateDivisionFilter();
    renderFeaturedDistricts();
    wireControls();

    const reloadBtn = document.getElementById('mapStatusReload');
    if (reloadBtn) reloadBtn.addEventListener('click', () => window.location.reload());
    initPanelNavigation();
  }

  function createMap() {
    state.map = L.map('map', {
      zoomControl: true,
      zoomSnap: 0.25,
      zoomDelta: 0.5,
      minZoom: 6.25,
      maxZoom: 17,
      maxBounds: [[19.5, 86.5], [27.8, 94.2]],
      maxBoundsViscosity: 0.7,
    });

    initBasemaps();
    state.map.fitBounds(BD_BOUNDS, { padding: [10, 10] });
    state.initialZoom = state.map.getZoom();
    state.initialCenter = state.map.getCenter();
    state.map.on('moveend zoomend', updateReturnMainVisibility);

    // Place names: their own pane above the district shapes (400) and below the pins (600)
    const labelPane = state.map.createPane('placeLabels');
    labelPane.style.zIndex = 450;
    labelPane.style.pointerEvents = 'none';
    state.map.on('zoomend moveend', scheduleLabelLayout);
    state.map.on('popupopen', e => {
      const btn = e.popup.getElement() && e.popup.getElement().querySelector('.map-popup-details');
      if (btn) btn.addEventListener('click', () => revealSiteCard(btn.dataset.siteId));
    });
  }

  // Apply anything chosen from the panel while the map was still loading.
  function syncMapToState() {
    if (state.districtLayer) state.districtLayer.setStyle(styleDistrict);
    if (state.selectedDistrictPcode) zoomToDistrict(state.selectedDistrictPcode);
    else if (state.divisionFilter) zoomToDivision(state.divisionFilter);
    renderUpazilaLayer();
    updateReturnMainVisibility();
  }

  async function initMap() {
    setTimeout(() => setMapStatus('slow'), Math.max(0, SLOW_NOTICE_MS - performance.now()));

    if (!(await ensureMapLibraries())) {
      setMapStatus('failed');
      return;
    }
    try {
      createMap();
    } catch (err) {
      console.error('Error creating the map:', err);
      state.map = null;
      setMapStatus('failed');
      return;
    }

    try {
      const res = await fetch('data/districts.geojson');
      if (!res.ok) throw new Error(`districts.geojson: HTTP ${res.status}`);
      state.districtsGeo = await res.json();
      renderDistrictLayer();
    } catch (err) {
      console.error('Error loading district boundaries:', err);
      renderMarkers();
      setMapStatus('failed');
      return;
    }
    renderMarkers();
    syncMapToState();
    setMapStatus('ready');
  }

  initUi();
  initMap();
})();
