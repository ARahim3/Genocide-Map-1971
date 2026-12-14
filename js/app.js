// App state, localization helpers, stats hydration, and toolbar keyboard fallback

let currentLang = 'bn'; // Default to Bangla

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function toLocaleDigits(value) {
  const str = String(value);
  if (currentLang !== 'bn') return str;
  return str.replace(/\d/g, d => BN_DIGITS[Number(d)]);
}

function updateStaticChrome() {
  const stats = typeof genocideData !== 'undefined' && genocideData.stats ? genocideData.stats : null;
  const totalDistricts = stats ? stats.totalDistricts : 64;
  const mappedUpazilas = stats ? stats.mappedUpazilas : 0;
  const documentedSites = stats ? stats.documentedSites : 0;
  const enrichedSites = stats ? stats.enrichedSites : 0;
  const verifiedCitations = stats ? stats.verifiedCitations : 0;

  const setTxt = (id, bn, en) => {
    const el = document.getElementById(id);
    if (el) el.textContent = currentLang === 'bn' ? bn : en;
  };
  const setAria = (id, bn, en) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('aria-label', currentLang === 'bn' ? bn : en);
  };

  // Document title, lang & landmark aria-labels
  document.documentElement.lang = currentLang;
  document.title = currentLang === 'bn'
    ? '১৯৭১ সালের গণহত্যার মানচিত্র | বাংলাদেশ'
    : '1971 Genocide Map of Bangladesh';

  setAria('searchControls', 'বধ্যভূমি অনুসন্ধান ও ফিল্টার', 'Search and filter killing fields');
  setAria('mapToolbar', 'মানচিত্রের স্তর ও দৃশ্য নিয়ন্ত্রণ', 'Map layers and view controls');
  setAria('tbGroupLayers', 'মানচিত্রের স্তর', 'Map layers');
  setAria('tbGroupBasemap', 'মানচিত্রের পটভূমি', 'Basemap style');
  setAria('tbGroupView', 'দৃশ্য', 'Map view');
  setAria('map', 'বাংলাদেশের ১৯৭১ সালের গণহত্যার ইন্টারঅ্যাক্টিভ মানচিত্র', 'Interactive 1971 Genocide Map of Bangladesh');
  setAria('infoPanel', 'বধ্যভূমির বিবরণ প্যানেল', 'Killing field details panel');
  setAria('panelBreadcrumb', 'অবস্থান নির্দেশিকা', 'Location breadcrumb');

  // Header
  const headerH1 = document.querySelector('.header h1');
  if (headerH1) {
    headerH1.textContent = currentLang === 'bn'
      ? '১৯৭১ সালের গণহত্যার মানচিত্র'
      : '1971 Genocide Map of Bangladesh';
  }
  setTxt(
    'headerSubtitle',
    `বাংলাদেশের ${toLocaleDigits(totalDistricts)} জেলায় ${toLocaleDigits(documentedSites)}টি নথিভুক্ত বধ্যভূমি`,
    `${documentedSites} documented killing fields across ${totalDistricts} districts`
  );
  setTxt('langToggle', 'English', 'বাংলা');
  setTxt('skipLink', 'মূল অংশে যান', 'Skip to main content');

  // Search & Filters
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.placeholder = currentLang === 'bn'
      ? 'বধ্যভূমি, উপজেলা বা জেলা খুঁজুন...'
      : 'Search killing field, upazila, or district...';
  }
  setTxt('searchLabel', 'বধ্যভূমি, উপজেলা বা জেলা খুঁজুন', 'Search killing field, upazila, or district');
  setTxt('divisionFilterLabel', 'বিভাগ নির্বাচন করুন', 'Filter by division');
  setTxt('categoryFilterLabel', 'ধরন নির্বাচন করুন', 'Filter by category');

  const catSelect = document.getElementById('categoryFilter');
  if (catSelect && catSelect.options.length >= 5) {
    const labels = currentLang === 'bn'
      ? ['সকল ধরন', 'বধ্যভূমি', 'গণহত্যা', 'গণকবর', 'নির্যাতনকেন্দ্র ও বধ্যভূমি']
      : ['All Categories', 'Killing Field', 'Massacre', 'Mass Grave', 'Torture & Killing Site'];
    labels.forEach((lbl, i) => { catSelect.options[i].textContent = lbl; });
  }

  setTxt(
    'citedOnlyBtn',
    `তথ্যসূত্রসহ (${toLocaleDigits(enrichedSites)})`,
    `With Citations (${enrichedSites})`
  );
  setTxt('clearFiltersBtn', 'রিসেট', 'Reset');

  // Toolbar & main-view return labels
  setTxt('togglePins', 'বধ্যভূমি পিন', 'Site Pins');
  setTxt('toggleUpazilas', 'উপজেলা সীমানা', 'Upazila Borders');
  setTxt('toggleChoropleth', 'জেলার ঘনত্ব', 'District Shading');
  setTxt('resetViewLabel', 'মূল দৃশ্য', 'Main View');
  setTxt('returnMainLabel', '← মূল মানচিত্রে ফিরুন', '← Main View');
  setTxt('panelBackLabel', 'মূল দৃশ্য', 'Main View');
  setTxt('panelToMapLabel', 'মানচিত্রে ফিরুন', 'Back to map');

  const basemapLabels = {
    archival: ['আর্কাইভ ম্যাপ', 'Archival Light'],
    osm: ['সড়ক ও নদী', 'Streets & Rivers'],
    clean: ['শুধু মানচিত্র', 'Clean Vector']
  };
  document.querySelectorAll('[data-basemap]').forEach(btn => {
    const key = btn.getAttribute('data-basemap');
    if (basemapLabels[key]) {
      btn.textContent = currentLang === 'bn' ? basemapLabels[key][0] : basemapLabels[key][1];
    }
  });

  // Legend
  setTxt('legendTitle', 'অবস্থানের নির্ভুলতা:', 'Pin accuracy:');
  setTxt('legendExact', 'নির্দিষ্ট স্থান', 'Exact landmark');
  setTxt('legendLocality', 'গ্রাম / এলাকা', 'Village / locality');
  setTxt('legendUpazila', 'উপজেলা পর্যায়', 'Upazila approx.');

  // Default panel: district chips read "name (sites with cited details / all documented sites)"
  setTxt('featuredHeading', 'জেলা অনুযায়ী বধ্যভূমি', 'Killing sites by district');
  setTxt(
    'featuredLegend',
    'সংখ্যা: তথ্যসূত্রসহ বিবরণ / মোট বধ্যভূমি',
    'Numbers: sites with cited details / all documented sites'
  );

  // Stats Bar
  const setNum = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = toLocaleDigits(val);
  };
  setNum('statDistricts', totalDistricts);
  setNum('statUpazilas', mappedUpazilas);
  setNum('statSites', documentedSites);
  setNum('statEnriched', enrichedSites);
  setNum('statCitations', verifiedCitations);

  const statLabels = document.querySelectorAll('.stat-label');
  const sl = currentLang === 'bn'
    ? ['জেলা', 'উপজেলা ও সিটি', 'নথিভুক্ত বধ্যভূমি', 'বিস্তারিত তথ্যসূত্রসহ', 'যাচাইকৃত তথ্যসূত্র']
    : ['Districts', 'Upazilas & Cities', 'Documented Sites', 'With Book Citations', 'Verified Citations'];
  sl.forEach((txt, i) => {
    if (statLabels[i]) statLabels[i].textContent = txt;
  });

  setTxt(
    'footerNote',
    'মানচিত্রের সীমানা: বাংলাদেশ পরিসংখ্যান ব্যুরো (BBS) / UN OCHA HDX COD-AB (CC BY-IGO) • ঐতিহাসিক তথ্যসূত্র প্রতিটি বধ্যভূমির বিবরণে যুক্ত রয়েছে।',
    'Boundaries: Bangladesh Bureau of Statistics (BBS) / UN OCHA HDX COD-AB (CC BY-IGO) • Historical references are cited inside each site record.'
  );
  // Under the counts: the map is a work in progress
  setTxt('projectNoteLead', 'চলমান কাজ।', 'Work in progress.');
  setTxt(
    'projectNoteText',
    'একজনের উদ্যোগে তৈরি এই মানচিত্রে নতুন তথ্যসূত্র, বধ্যভূমি ও সংশোধন ধাপে ধাপে যুক্ত হচ্ছে, তাই সংখ্যা ও বিবরণ হালনাগাদ হবে।',
    'This map is built by one person. New sources, sites and corrections are added step by step, so the numbers and details will be updated.'
  );
  setTxt('footerCreditLabel', 'তৈরি করেছেন', 'Made by');
  setTxt('osmCreditLabel', 'অবস্থান-তথ্য:', 'Locations:');
  setTxt('osmCreditLink', '© OpenStreetMap অবদানকারী', '© OpenStreetMap contributors');
}

// Roving tabindex fallback for role="toolbar" when native focusgroup is unsupported
function initToolbarFallback() {
  if ('focusGroup' in HTMLElement.prototype) return;

  document.querySelectorAll('[role="toolbar"]').forEach(bar => {
    const items = Array.from(bar.querySelectorAll('button'));
    if (!items.length) return;
    items.forEach((b, i) => { b.tabIndex = i === 0 ? 0 : -1; });

    bar.addEventListener('focusin', ({ target }) => {
      if (items.includes(target)) {
        items.forEach(b => { b.tabIndex = b === target ? 0 : -1; });
      }
    });

    bar.addEventListener('keydown', (e) => {
      const idx = items.indexOf(document.activeElement);
      if (idx === -1) return;
      const rtl = getComputedStyle(bar).direction === 'rtl';
      let next = null;
      if (e.key === 'ArrowRight') next = (idx + (rtl ? -1 : 1) + items.length) % items.length;
      else if (e.key === 'ArrowLeft') next = (idx + (rtl ? 1 : -1) + items.length) % items.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = items.length - 1;

      if (next !== null) {
        e.preventDefault();
        items[next].focus();
      }
    });
  });
}

function toggleLanguage() {
  currentLang = currentLang === 'bn' ? 'en' : 'bn';
  updateStaticChrome();
  if (typeof window.onMapLanguageChange === 'function') {
    window.onMapLanguageChange();
  }
}

// This script sits at the end of <body>, so the markup above is already parsed. Initialise right
// away rather than on DOMContentLoaded, which waits for the deferred CDN scripts (Leaflet).
(() => {
  updateStaticChrome();
  initToolbarFallback();

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', toggleLanguage);
  }
})();
