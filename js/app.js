// Simple app initialization & bilingual UI helpers

let currentLang = 'bn'; // Default to Bangla

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function toLocaleDigits(value) {
  const str = String(value);
  if (currentLang !== 'bn') return str;
  return str.replace(/\d/g, d => BN_DIGITS[Number(d)]);
}

function updateHeaderAndStats() {
  const stats = typeof genocideData !== 'undefined' && genocideData.stats ? genocideData.stats : null;
  const totalDistricts = stats ? stats.totalDistricts : 64;
  const mappedUpazilas = stats ? stats.mappedUpazilas : 0;
  const documentedSites = stats ? stats.documentedSites : 0;

  const langBtn = document.getElementById('langToggle');
  const header = document.querySelector('.header h1');
  const subtitle = document.querySelector('.subtitle');
  const statLabels = document.querySelectorAll('.stat-label');
  const statDistricts = document.getElementById('statDistricts');
  const statUpazilas = document.getElementById('statUpazilas');
  const statSites = document.getElementById('statSites');
  const statMartyrs = document.getElementById('statMartyrs');
  const infoDefault = document.getElementById('infoDefault');

  if (statDistricts) statDistricts.textContent = toLocaleDigits(totalDistricts);
  if (statUpazilas) statUpazilas.textContent = toLocaleDigits(mappedUpazilas);
  if (statSites) statSites.textContent = toLocaleDigits(documentedSites);

  if (currentLang === 'en') {
    if (langBtn) langBtn.textContent = 'বাংলা';
    if (header) header.textContent = '1971 Genocide Map of Bangladesh';
    if (subtitle) subtitle.textContent = `${documentedSites} documented killing fields across ${totalDistricts} districts`;
    if (statMartyrs) statMartyrs.textContent = '1.5M+';
    if (statLabels[0]) statLabels[0].textContent = 'Districts';
    if (statLabels[1]) statLabels[1].textContent = 'Upazilas & Cities';
    if (statLabels[2]) statLabels[2].textContent = 'Documented Sites';
    if (statLabels[3]) statLabels[3].textContent = 'Martyrs (Killing Fields Est.)';

    if (infoDefault && infoDefault.style.display !== 'none') {
      infoDefault.innerHTML = '<p>Click any district on the map</p>';
    }
  } else {
    if (langBtn) langBtn.textContent = 'English';
    if (header) header.textContent = '১৯৭১ সালের গণহত্যার মানচিত্র';
    if (subtitle) subtitle.textContent = `বাংলাদেশের ${toLocaleDigits(totalDistricts)} জেলায় ${toLocaleDigits(documentedSites)}টি নথিভুক্ত বধ্যভূমি`;
    if (statMartyrs) statMartyrs.textContent = '১৫ লক্ষ+';
    if (statLabels[0]) statLabels[0].textContent = 'জেলা';
    if (statLabels[1]) statLabels[1].textContent = 'উপজেলা ও সিটি';
    if (statLabels[2]) statLabels[2].textContent = 'নথিভুক্ত বধ্যভূমি';
    if (statLabels[3]) statLabels[3].textContent = 'শহীদ (শুধু বধ্যভূমির হিসেবেই)';

    if (infoDefault && infoDefault.style.display !== 'none') {
      infoDefault.innerHTML = '<p>মানচিত্রে যেকোনো জেলায় ক্লিক করুন</p><p class="info-en" lang="en">Click any district on the map</p>';
    }
  }
}

document.addEventListener('DOMContentLoaded', function() {
  updateHeaderAndStats();

  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', toggleLanguage);
  }
});

function toggleLanguage() {
  currentLang = currentLang === 'bn' ? 'en' : 'bn';
  document.documentElement.lang = currentLang;

  updateHeaderAndStats();

  if (typeof refreshMapLanguage === 'function') {
    refreshMapLanguage();
  }
}
