// AUTO-GENERATED from data/sites.json, data/details/*.json, and data/admin-lookup.json
// Do not edit by hand — update data/sites.json or data/details/ and run:
//   python3 scripts/validate_and_build.py

const genocideData = {
  "metadata": {
    "schemaVersion": "1.0.0",
    "adminBoundarySource": "UN OCHA HDX COD-AB (Bangladesh Bureau of Statistics / BBS)",
    "datasetSlug": "cod-ab-bgd",
    "totalSites": 822,
    "precisionLevels": {
      "exact": "Verified specific landmark, memorial, building, bridge, ghat, or institution",
      "locality": "Verified village, union, neighborhood, bazar, or town locality",
      "upazila": "Upazila or City Corporation headquarters/centroid (sub-location approximate)"
    },
    "enrichedSites": 704
  },
  "intro": {
    "title": "Scars of a Nation: Mapping the 1971 Killing Fields of Bangladesh",
    "titleBn": "জাতির ক্ষত: ১৯৭১ সালের গণহত্যার মানচিত্র",
    "description": "Every corner of Bangladesh bears the scars of 1971. This interactive map documents 550+ mass killing sites across all 64 districts where the Pakistani military and their collaborators committed genocide during the Liberation War.",
    "descriptionBn": "বাংলাদেশের প্রতিটি কোণ ১৯৭১ সালের ক্ষত বহন করে। এই ইন্টারঅ্যাক্টিভ মানচিত্র ৬৪টি জেলা জুড়ে ৫৫০+ বধ্যভূমি নথিভুক্ত করে যেখানে মুক্তিযুদ্ধের সময় পাকিস্তানি সেনাবাহিনী এবং তাদের সহযোগীরা গণহত্যা চালিয়েছিল।"
  },
  "stats": {
    "totalDistricts": 64,
    "documentedSites": 822,
    "enrichedSites": 704,
    "mappedUpazilas": 272,
    "precisionBreakdown": {
      "exact": 73,
      "locality": 232,
      "upazila": 517
    },
    "estimatedCasualties": "1.5M+",
    "coverage": "100% of Bangladesh"
  },
  "districts": [
    {
      "id": 1,
      "adm2Pcode": "BGD.002.006",
      "bbsCode": "BD2022",
      "adm1Pcode": "BGD.002",
      "name": "Cox's Bazar",
      "nameBn": "কক্সবাজার",
      "division": "Chattogram",
      "divisionBn": "চট্টগ্রাম",
      "centroid": {
        "lng": 92.09296,
        "lat": 21.55527
      },
      "siteCount": 9,
      "enrichedCount": 9,
      "sites": [
        {
          "id": "coxs-bazar-rest-house-killing-field",
          "name": "Rest House (Baharchhara) Torture Camp & Killing Field",
          "nameBn": "রেস্ট হাউস (বাহারছড়া) নির্যাতনকেন্দ্র ও বধ্যভূমি",
          "location": "Old Sea Beach Rest House ground (now 17 ECB compound), Baharchhara & beachfront (Kolatoli, Motel 1–2), Cox's Bazar Sadar",
          "locationBn": "পুরনো সি বিচ রেস্ট হাউস ময়দান (বর্তমানে ১৭ ইসিবি সংরক্ষিত এলাকা), বাহারছড়া ও সমুদ্রতীর (কলাতলী, মোটেল ১–২), কক্সবাজার সদর",
          "adm3Pcode": "BGD.002.006.002",
          "upazila": "Coxs Bazar Sadar",
          "upazilaBn": "কক্সবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 21.45564,
            "lng": 92.01249
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 500,
          "casualtiesDisplayBn": "৫০০+ জন (কলাতলী, বাহারছড়া ও রেস্ট হাউস গণকবর; কূপে ১১ ও স্টোররুমে ৭ লাশ)",
          "casualtiesDisplayEn": "500+ (3 beachfront mass graves; plus 11 skeletons in well & 7 bodies in storeroom)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (আট মাসব্যাপী দখলদারিত্বকালে)",
          "dateDisplayEn": "1971 (during 8-month occupation)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "daily-bangla-1972-02-19",
            "songramernotebook"
          ]
        },
        {
          "id": "coxs-bazar-teknaf-killing-field",
          "name": "Teknaf (Pallanpara, Naitong Hill & Cantonment) Killing Field",
          "nameBn": "টেকনাফ (পল্লানপাড়া, নাইট্যং পাহাড় ও সেনা ক্যাম্প) বধ্যভূমি ও গণকবর",
          "location": "Pallanpara at the foot of Naitong Hill (behind Teknaf Upazila Health Complex / west of Upazila Parishad), Jalil Well & Teknaf Army Camp area, Teknaf",
          "locationBn": "পল্লানপাড়া, নাইট্যং পাহাড়ের পাদদেশ (টেকনাফ উপজেলা স্বাস্থ্য কমপ্লেক্সের পেছনে ও উপজেলা পরিষদের পশ্চিমে), জলিল কূয়া ও টেকনাফ সেনা ক্যাম্প এলাকা, টেকনাফ",
          "adm3Pcode": "BGD.002.006.008",
          "upazila": "Teknaf",
          "upazilaBn": "টেকনাফ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 20.86846,
            "lng": 92.29875
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 28,
          "casualtiesDisplayBn": "২৮–১১৫+ জন (পল্লানপাড়ায় ২৮ লাশ; সেনানিবাসের সামনে ৭৭–১১৫ নরকঙ্কাল)",
          "casualtiesDisplayEn": "28–115+ (28 bodies at Pallanpara; 77–115 skeletons near Teknaf camp)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (১৮ ডিসেম্বর ১৯৭১-এ পল্লানপাড়া বধ্যভূমি আবিষ্কৃত)",
          "dateDisplayEn": "1971 (Pallanpara killing field discovered 18 December 1971)",
          "sources": [
            "gyankosh-vol5",
            "biswas-2000",
            "hasan-2001",
            "daily-bangla-1972-02-19",
            "songramernotebook",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "coxs-bazar-maheshkhali-killing-field",
          "name": "Maheshkhali Adinath Hill Killing Fields",
          "nameBn": "মহেশখালী আদিনাথ পাহাড় বধ্যভূমি",
          "location": "Three spots on Adinath Temple Hill (Moijjar Ghona, Mahanta Ghona & Motghona), Maheshkhali",
          "locationBn": "আদিনাথ মন্দির সংলগ্ন পাহাড়ের ৩টি স্থান (মইজ্ঞার ঘোনা, মহন্ত ঘোনা ও মোতঘোনা), মহেশখালী",
          "adm3Pcode": "BGD.002.006.005",
          "upazila": "Maheshkhali",
          "upazilaBn": "মহেশখালী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 21.528118,
            "lng": 91.974811
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অগণিত নারী-পুরুষ",
          "casualtiesDisplayEn": "Uncounted civilians (men & women)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "coxs-bazar-moddhom-nuniachhara",
          "name": "Moddhom Nuniachhara (Fishery Ghat) & Adjacent Killing Fields",
          "nameBn": "মধ্যম নুনিয়াছড়া (ফিশারি ঘাট) ও পার্শ্ববর্তী বধ্যভূমি",
          "location": "Moddhom Nuniachhara Fishery Ghat (plus nearby Fadnar Deil in Kutubdia Para & Golar Jura at the edge of Uttar Nuniachhara), Cox's Bazar Sadar",
          "locationBn": "মধ্যম নুনিয়াছড়া ফিশারি ঘাট (এবং শহরতলির কুতুবদিয়া পাড়ার ফদনার ডেইল ও উত্তর নুনিয়াছড়ার শেষ সীমানা গোলার জুড়া), কক্সবাজার সদর",
          "adm3Pcode": "BGD.002.006.002",
          "upazila": "Coxs Bazar Sadar",
          "upazilaBn": "কক্সবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 21.45564,
            "lng": 92.01249
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 6,
          "casualtiesDisplayBn": "অন্তত ৬ জন মুক্তিযোদ্ধা (মধ্যম নুনিয়াছড়া ফিশারি ঘাটে ৬ জনসহ পার্শ্ববর্তী স্থানে আরও কয়েকজন)",
          "casualtiesDisplayEn": "At least 6 freedom fighters (6 at Moddhom Nuniachhara Fishery Ghat plus others nearby)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "coxs-bazar-scout-bhaban-killing-field",
          "name": "Bangladesh Scout Bhaban Killing Field & Mass Grave",
          "nameBn": "বাংলাদেশ স্কাউট ভবন বধ্যভূমি ও গণকবর",
          "location": "AKM Mozammel Haque Road near Cox's Bazar Airport (former 1971 EPR HQ, now Muktijoddha Complex), Cox's Bazar Sadar",
          "locationBn": "এ কে এম মোজাম্মেল হক সড়ক, কক্সবাজার বিমানবন্দরের নিকটবর্তী (১৯৭১-এর ইপিআর সদর দপ্তর, বর্তমানে মুক্তিযোদ্ধা কমপ্লেক্স), কক্সবাজার সদর",
          "adm3Pcode": "BGD.002.006.002",
          "upazila": "Coxs Bazar Sadar",
          "upazilaBn": "কক্সবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 21.45564,
            "lng": 92.01249
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মুক্তিযোদ্ধা ও প্রগতিশীল মানুষ",
          "casualtiesDisplayEn": "Multiple freedom fighters & progressive civilians",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "coxs-bazar-dakshin-baharchhara-radar-station",
          "name": "Dakshin Baharchhara Radar Station Killing Field",
          "nameBn": "দক্ষিণ বাহারছড়া রাডার স্টেশন সংলগ্ন বধ্যভূমি",
          "location": "Foot of Dakshin Baharchhara Radar Station, Cox's Bazar Sadar",
          "locationBn": "দক্ষিণ বাহারছড়া রাডার স্টেশনের পাদদেশ, কক্সবাজার সদর",
          "adm3Pcode": "BGD.002.006.002",
          "upazila": "Coxs Bazar Sadar",
          "upazilaBn": "কক্সবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 21.45564,
            "lng": 92.01249
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 50,
          "casualtiesDisplayBn": "অর্ধশতাধিক মানুষ (পরিচয় অজ্ঞাত)",
          "casualtiesDisplayEn": "Over 50 (unidentified)",
          "date": "1971-05-06",
          "dateDisplayBn": "৬ মে – ৬ ডিসেম্বর ১৯৭১-এর পূর্ব পর্যন্ত",
          "dateDisplayEn": "6 May – before 6 December 1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "coxs-bazar-uttar-nuniachhara-mosque-mass-grave",
          "name": "Uttar Nuniachhara Mosque Mass Grave",
          "nameBn": "উত্তর নুনিয়ারছড়া মসজিদ গণকবর",
          "location": "Mosque cemetery adjacent to Baharchhara killing field & CCDB office area, Uttar Nuniachhara (near Bankkhali estuary), Cox's Bazar Sadar",
          "locationBn": "উত্তর নুনিয়ারছড়া মসজিদের কবরস্থান ও বর্তমান সিসিডিবি কার্যালয় সংলগ্ন এলাকা (বাঁকখালী নদীর মোহনা), কক্সবাজার সদর",
          "adm3Pcode": "BGD.002.006.002",
          "upazila": "Coxs Bazar Sadar",
          "upazilaBn": "কক্সবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 21.45564,
            "lng": 92.01249
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 9,
          "casualtiesDisplayBn": "অসংখ্য (ইপিআর সদস্য ও ছাত্রনেতাসহ অন্তত ৯ শহীদের নাম জানা)",
          "casualtiesDisplayEn": "Multiple (at least 9 named martyrs including EPR personnel & students)",
          "date": "1971-05-05",
          "dateDisplayBn": "৫ মে ১৯৭১ ও তৎপরবর্তী",
          "dateDisplayEn": "5 May 1971 and aftermath",
          "sources": [
            "gyankosh-vol1"
          ]
        },
        {
          "id": "coxs-bazar-teknaf-health-complex-killing-field",
          "name": "Teknaf Health Complex Adjacent Killing Field & Mass Grave",
          "nameBn": "টেকনাফ স্বাস্থ্য কমপ্লেক্স সংলগ্ন বধ্যভূমি ও গণকবর",
          "location": "In front of old Teknaf hospital / Teknaf Thana (presently Eidgah Maidan), Teknaf",
          "locationBn": "পুরাতন হাসপাতালের সামনে (থানার সামনে), বর্তমান ঈদগাহ ময়দান, টেকনাফ",
          "adm3Pcode": "BGD.002.006.008",
          "upazila": "Teknaf",
          "upazilaBn": "টেকনাফ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 20.86846,
            "lng": 92.29875
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 7,
          "casualtiesDisplayBn": "৭ জনের অধিক মুক্তিযোদ্ধা ও নিরীহ মানুষ",
          "casualtiesDisplayEn": "Over 7 freedom fighters & civilians",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (২৫ ফেব্রুয়ারি ১৯৭২-এ হাড়গোড় ও কঙ্কাল সংগ্রহ ও দাফন)",
          "dateDisplayEn": "1971 (remains collected and buried 25 February 1972)",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "coxs-bazar-gorokghata-bazar-killing-field",
          "name": "Gorokghata Bazar Killing Field",
          "nameBn": "গোরকঘাটা বাজার বধ্যভূমি",
          "location": "Beside the small tidal canal inside Gorokghata Bazar (later converted into a fish market), Maheshkhali",
          "locationBn": "গোরকঘাটা বাজারের ভেতরের ছোট জোয়ার-ভাটার খালের পাড় (পরবর্তীতে মাছ বাজার), মহেশখালী",
          "adm3Pcode": "BGD.002.006.005",
          "upazila": "Maheshkhali",
          "upazilaBn": "মহেশখালী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 21.53985,
            "lng": 91.95537
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 8,
          "casualtiesDisplayBn": "অন্তত ৮ জন হিন্দু সওদাগর ও তাঁদের কর্মচারী",
          "casualtiesDisplayEn": "At least 8 Hindu merchants & their employees",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 2,
      "adm2Pcode": "BGD.003.005",
      "bbsCode": "BD3048",
      "adm1Pcode": "BGD.003",
      "name": "Kishoreganj",
      "nameBn": "কিশোরগঞ্জ",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 90.96371,
        "lat": 24.40109
      },
      "siteCount": 14,
      "enrichedCount": 14,
      "sites": [
        {
          "id": "kishoreganj-baroitola-massacre",
          "name": "Baroitola Massacre",
          "nameBn": "বড়ইতলা গণহত্যা",
          "location": "Baroitola village beside the Kishoreganj–Bhairab railway line, Karshakarial Union, Kishoreganj Sadar",
          "locationBn": "কিশোরগঞ্জ–ভৈরব রেললাইনের পাশে বড়ইতলা গ্রাম, কর্শাকড়িয়াইল ইউনিয়ন, কিশোরগঞ্জ সদর",
          "adm3Pcode": "BGD.003.005.008",
          "upazila": "Kishoreganj Sadar",
          "upazilaBn": "কিশোরগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.41738,
            "lng": 90.77716
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 365,
          "casualtiesDisplayBn": "৩৬৫ জন নিহত, দেড় শতাধিক আহত (এক প্রত্যক্ষদর্শীর মতে সাড়ে ৩শ’)",
          "casualtiesDisplayEn": "365 killed, over 150 wounded (one eyewitness recalls about 350)",
          "date": "1971-10-13",
          "dateDisplayBn": "১৩ অক্টোবর ১৯৭১",
          "dateDisplayEn": "13 October 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "kishoreganj-hosenpur-kurighat-killing-field",
          "name": "Hosenpur Kurighat Killing Field",
          "nameBn": "হোসেনপুর কুড়িঘাট বধ্যভূমি",
          "location": "Kurighat on the Brahmaputra bank, west of Hossainpur Degree College, Hossainpur",
          "locationBn": "ব্রহ্মপুত্র নদের তীরে কুড়িঘাট, হোসেনপুর ডিগ্রী কলেজের পশ্চিম পাশে, হোসেনপুর",
          "adm3Pcode": "BGD.003.005.004",
          "upazila": "Hossainpur",
          "upazilaBn": "হোসেনপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.422887,
            "lng": 90.652279
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 150,
          "casualtiesDisplayBn": "প্রায় ১৫০ জন নারী-পুরুষ",
          "casualtiesDisplayEn": "About 150 men and women",
          "date": "1971-08-16",
          "dateDisplayBn": "১৬ আগস্ট ১৯৭১ (রাত)",
          "dateDisplayEn": "16 August 1971 (night)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "kishoreganj-itna-boyra-killing-field",
          "name": "Itna Boyra Killing Field",
          "nameBn": "ইটনা বয়রা বধ্যভূমি",
          "location": "Boyra, Joysiddhi area, haor region of Itna",
          "locationBn": "বয়রা, জয়সিদ্ধ এলাকা, হাওর অধ্যুষিত ইটনা",
          "adm3Pcode": "BGD.003.005.005",
          "upazila": "Itna",
          "upazilaBn": "ইটনা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52696,
            "lng": 91.09704
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ (সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Many people (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "kishoreganj-sholmara-killing-field",
          "name": "Sholmara Bridge Killing Field",
          "nameBn": "শোলমারা বধ্যভূমি",
          "location": "Sholmara bridge over the Annar canal, Mohinanda Bhadrapara near Khirdganj Bazar, Mohinanda Union, Kishoreganj Sadar",
          "locationBn": "অন্নার খালের ওপর শোলমারা সেতু, মহিনন্দ ভদ্রপাড়া, ক্ষিরদ্গঞ্জ বাজার সংলগ্ন, মহিনন্দ ইউনিয়ন, কিশোরগঞ্জ সদর",
          "adm3Pcode": "BGD.003.005.008",
          "upazila": "Kishoreganj Sadar",
          "upazilaBn": "কিশোরগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.41738,
            "lng": 90.77716
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 10,
          "casualtiesDisplayBn": "অনেক মানুষ (আগস্টের এক দিনে ১০ জন; ৯ অজ্ঞাত শহীদের গণকবর)",
          "casualtiesDisplayEn": "Many people (10 on one day in August; mass grave of 9 unidentified martyrs)",
          "date": "1971-08",
          "dateDisplayBn": "আগস্ট ১৯৭১ (৯ মাস জুড়ে বিভিন্ন সময়ে)",
          "dateDisplayEn": "August 1971 (and at other times during the war)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "kishoreganj-panaullahchar-algar",
          "name": "Panaullahchar-Algar Ferry Ghat Massacre & Mass Grave",
          "nameBn": "পানাউল্লাহরচর-আলগড়া খেয়াঘাট গণহত্যা ও গণকবর",
          "location": "Panaullahchar–Algar ferry ghat on the Brahmaputra, Shibpur Union, Bhairab",
          "locationBn": "ব্রহ্মপুত্রের তীরে পানাউল্লাহরচর–আলগড়া খেয়াঘাট, শিবপুর ইউনিয়ন, ভৈরব",
          "adm3Pcode": "BGD.003.005.003",
          "upazila": "Bhairab",
          "upazilaBn": "ভৈরব",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.05677,
            "lng": 90.98002
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 500,
          "casualtiesDisplayBn": "পাঁচ শতাধিক (মতান্তরে ৬/৭শ)",
          "casualtiesDisplayEn": "More than 500 (other accounts 600–700)",
          "date": "1971-04-14",
          "dateDisplayBn": "১৪ এপ্রিল ১৯৭১ (পহেলা বৈশাখ)",
          "dateDisplayEn": "14 April 1971 (Pohela Boishakh)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "kishoreganj-siddheshwari-kalibari-ghat-killing-field",
          "name": "Siddheshwari Kalibari Ghat Killing Field",
          "nameBn": "সিদ্ধেশ্বরী কালীবাড়িঘাট বধ্যভূমি",
          "location": "Kalibari Ghat on the Narsunda River beside the Kishoreganj–Nikli road, 200 m south-west of Kishoreganj railway station, Kishoreganj Sadar",
          "locationBn": "নরসুন্দা নদীর কালীবাড়িঘাট, কিশোরগঞ্জ-নিকলী সড়কের পাশে, কিশোরগঞ্জ রেলস্টেশন থেকে ২০০ মিটার দক্ষিণ-পশ্চিমে, কিশোরগঞ্জ সদর",
          "adm3Pcode": "BGD.003.005.008",
          "upazila": "Kishoreganj Sadar",
          "upazilaBn": "কিশোরগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.42642,
            "lng": 90.78863
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক নিরীহ মানুষ (চল্লিশজনের বেশি শনাক্ত)",
          "casualtiesDisplayEn": "More than 100 unarmed people (over 40 identified)",
          "date": "1971",
          "dateDisplayBn": "জুন – নভেম্বর ১৯৭১",
          "dateDisplayEn": "June – November 1971",
          "sources": [
            "gyankosh-vol10"
          ]
        },
        {
          "id": "kishoreganj-jashodal-killing-field",
          "name": "Jashodal Killing Field (Narsunda Bridge)",
          "nameBn": "যশোদল বধ্যভূমি",
          "location": "Bridge over the Narsunda River near Jubed Bepari's house, beside the former National Sugar Mills and Kishoreganj Textile Mills, Jashodal village, Jashodal Union, Kishoreganj Sadar",
          "locationBn": "নরসুন্দা নদীর ওপর ব্রিজ, জুবেদ বেপারীর বাড়ির কাছে, ন্যাশনাল সুগার মিলস ও কিশোরগঞ্জ টেক্সটাইল মিলস সংলগ্ন, যশোদল গ্রাম, যশোদল ইউনিয়ন, কিশোরগঞ্জ সদর",
          "adm3Pcode": "BGD.003.005.008",
          "upazila": "Kishoreganj Sadar",
          "upazilaBn": "কিশোরগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.41738,
            "lng": 90.77716
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 8,
          "casualtiesDisplayBn": "৮ জন (তিন দফায়)",
          "casualtiesDisplayEn": "8 people (in three rounds)",
          "date": "1971",
          "dateDisplayBn": "আগস্ট – অক্টোবর ১৯৭১",
          "dateDisplayEn": "August – October 1971",
          "sources": [
            "gyankosh-vol8"
          ]
        },
        {
          "id": "kishoreganj-manikkhali-mondolbhog-mass-grave",
          "name": "Manikkhali–Mondolbhog Mass Grave",
          "nameBn": "মানিকখালি-মণ্ডলভোগ গণকবর",
          "location": "Near Manikkhali railway station, signal point and Mondolbhog rail bridge, Chandpur Union, Katiadi",
          "locationBn": "মানিকখালি রেলস্টেশন, সিগন্যাল পয়েন্ট ও মণ্ডলভোগ রেলসেতুর নিকট, চাঁদপুর ইউনিয়ন, কটিয়াদী",
          "adm3Pcode": "BGD.003.005.007",
          "upazila": "Katiadi",
          "upazilaBn": "কটিয়াদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.297937,
            "lng": 90.84649
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 32,
          "casualtiesDisplayBn": "আনুমানিক ৩২–৩৮ জন (তিন দফায় ২০-২৫, ৫ ও ৭-৮ জনের লাশ)",
          "casualtiesDisplayEn": "About 32–38 people (bodies left in three batches of 20–25, 5 and 7–8)",
          "date": "1971-07",
          "dateDisplayBn": "জুলাই – আগস্ট ১৯৭১",
          "dateDisplayEn": "July – August 1971",
          "sources": [
            "gyankosh-vol8"
          ]
        },
        {
          "id": "kishoreganj-manipurghat-killing-field",
          "name": "Manipurghat Killing Field",
          "nameBn": "মণিপুরঘাট বধ্যভূমি",
          "location": "Manipurghat on the Narsunda River (former bridge site), 1 km south of Barabazar, Kishoreganj town, Kishoreganj Sadar",
          "locationBn": "নরসুন্দা নদীর মণিপুরঘাট, বড়বাজার থেকে এক কিলোমিটার দক্ষিণে, কিশোরগঞ্জ শহর, কিশোরগঞ্জ সদর",
          "adm3Pcode": "BGD.003.005.008",
          "upazila": "Kishoreganj Sadar",
          "upazilaBn": "কিশোরগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.42642,
            "lng": 90.78863
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 12,
          "casualtiesDisplayBn": "অন্তত ১২ জন (৪ জন শনাক্ত)",
          "casualtiesDisplayEn": "At least 12 people (4 identified)",
          "date": "1971",
          "dateDisplayBn": "জুন – নভেম্বর ১৯৭১",
          "dateDisplayEn": "June – November 1971",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "kishoreganj-boropul-killing-field",
          "name": "Boropul (Boro Pul Bridge) Killing Field",
          "nameBn": "বড়পুল বধ্যভূমি",
          "location": "Boropul bridge on the Kishoreganj–Mymensingh highway near the Police Lines, Latibabad Union, Kishoreganj Sadar",
          "locationBn": "কিশোরগঞ্জ-ময়মনসিংহ মহাসড়কের বড়পুল ব্রিজ, পুলিশ লাইন্স সংলগ্ন, লতিবাবাদ ইউনিয়ন, কিশোরগঞ্জ সদর",
          "adm3Pcode": "BGD.003.005.008",
          "upazila": "Kishoreganj Sadar",
          "upazilaBn": "কিশোরগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.469065,
            "lng": 90.770761
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 35,
          "casualtiesDisplayBn": "৩৫ জন (চার দফায়)",
          "casualtiesDisplayEn": "35 people (in four rounds)",
          "date": "1971",
          "dateDisplayBn": "জুলাই – অক্টোবর ১৯৭১",
          "dateDisplayEn": "July – October 1971",
          "sources": [
            "gyankosh-vol6",
            "gyankosh-vol2"
          ]
        },
        {
          "id": "kishoreganj-katabaria-boro-dighirpar-mass-grave",
          "name": "Katabaria Boro Dighirpar Mass Grave",
          "nameBn": "কাটাবাড়িয়া বড়দিঘিরপাড় গণকবর",
          "location": "East bank of the Boro Dighi pond near the cremation ghat, Katabaria village, Latibabad Union, Kishoreganj Sadar",
          "locationBn": "বড়দিঘির পূর্বপাড়, চিতাশাল বা শ্মশানঘাটের কাছে, কাটাবাড়িয়া গ্রাম, লতিবাবাদ ইউনিয়ন, কিশোরগঞ্জ সদর",
          "adm3Pcode": "BGD.003.005.008",
          "upazila": "Kishoreganj Sadar",
          "upazilaBn": "কিশোরগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.41738,
            "lng": 90.77716
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 13,
          "casualtiesDisplayBn": "১৩ জন (অক্টোবরে ৭ ও নভেম্বরে ৬ জন)",
          "casualtiesDisplayEn": "13 people (7 in October, 6 in November)",
          "date": "1971-10",
          "dateDisplayBn": "অক্টোবর – নভেম্বর ১৯৭১",
          "dateDisplayEn": "October – November 1971",
          "sources": [
            "gyankosh-vol2",
            "gyankosh-vol6"
          ]
        },
        {
          "id": "kishoreganj-nilganj-bridge-killing-field",
          "name": "Nilganj Bridge Killing Field",
          "nameBn": "নীলগঞ্জ ব্রিজ বধ্যভূমি",
          "location": "Nilganj Bridge over the Narsunda River at the end of Nilganj Bazar, about 8 km east of Kishoreganj town, Maijhthapan Union, Kishoreganj Sadar",
          "locationBn": "নীলগঞ্জ বাজারের শেষ মাথায় নরসুন্দা নদীর ওপর নীলগঞ্জ ব্রিজ, কিশোরগঞ্জ শহর থেকে প্রায় ৮ কিলোমিটার পূর্বে, মাইজথাপন ইউনিয়ন, কিশোরগঞ্জ সদর",
          "adm3Pcode": "BGD.003.005.008",
          "upazila": "Kishoreganj Sadar",
          "upazilaBn": "কিশোরগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.440638,
            "lng": 90.784517
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 30,
          "casualtiesDisplayBn": "প্রায় ৩০ জন",
          "casualtiesDisplayEn": "About 30 people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (বিভিন্ন সময়ে)",
          "dateDisplayEn": "1971 (at various times)",
          "sources": [
            "gyankosh-vol5"
          ]
        },
        {
          "id": "kishoreganj-gochihata-dhuldia-rail-bridge-killing-field",
          "name": "Gochihata–Dhuldia Rail Bridge Killing Field",
          "nameBn": "গচিহাটা-ধূলদিয়া রেলসেতু বধ্যভূমি",
          "location": "Dhuldia railway bridge immediately north of Gochihata railway station (Pakistan Army and Razakar camp), Katiadi",
          "locationBn": "গচিহাটা রেলস্টেশনের লাগোয়া উত্তর পাশের ধূলদিয়া রেলসেতু (পাকবাহিনী ও রাজাকার ক্যাম্প সংলগ্ন), কটিয়াদী",
          "adm3Pcode": "BGD.003.005.007",
          "upazila": "Katiadi",
          "upazilaBn": "কটিয়াদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.2503,
            "lng": 90.79622
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 250,
          "casualtiesDisplayBn": "আড়াই শতাধিক (জ্ঞানকোষ); মুক্তিযুদ্ধ কোষ মতে অসংখ্য",
          "casualtiesDisplayEn": "More than 250 (Encyclopedia); countless per Muktijuddho Kosh",
          "date": "1971",
          "dateDisplayBn": "জুন – সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "June – September 1971",
          "sources": [
            "gyankosh-vol3",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kishoreganj-katiadi-girls-school-killing-field",
          "name": "Katiadi Thana Sadar Girls' School Killing Field",
          "nameBn": "কটিয়াদী থানা সদর বালিকা বিদ্যালয় বধ্যভূমি",
          "location": "Bank of the Brahmaputra in front of the girls' high school and sub-registry office, Katiadi thana sadar, Katiadi",
          "locationBn": "কটিয়াদী থানা সদরের বালিকা বিদ্যালয় ও সাব রেজিস্ট্রি অফিসের সামনে ব্রহ্মপুত্র নদের তীর, কটিয়াদী",
          "adm3Pcode": "BGD.003.005.007",
          "upazila": "Katiadi",
          "upazilaBn": "কটিয়াদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.2503,
            "lng": 90.79622
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অনেক মানুষ (২৭ জুলাই ৫ জন নামধারীসহ আরো ১৪-১৫ জন; ২৫ আগস্ট ৭ জন)",
          "casualtiesDisplayEn": "Many people (27 July: 5 named victims and 14–15 others; 25 August: 7)",
          "date": "1971-07-27",
          "dateDisplayBn": "২৭ জুলাই ও ২৫ আগস্ট ১৯৭১",
          "dateDisplayEn": "27 July and 25 August 1971",
          "sources": [
            "gyankosh-vol2"
          ]
        }
      ]
    },
    {
      "id": 3,
      "adm2Pcode": "BGD.007.003",
      "bbsCode": "BD5549",
      "adm1Pcode": "BGD.007",
      "name": "Kurigram",
      "nameBn": "কুড়িগ্রাম",
      "division": "Rangpur",
      "divisionBn": "রংপুর",
      "centroid": {
        "lng": 89.66931,
        "lat": 25.7417
      },
      "siteCount": 31,
      "enrichedCount": 31,
      "sites": [
        {
          "id": "kurigram-kurigram-jail",
          "name": "Kurigram Jail Killing Field & Mass Grave",
          "nameBn": "কুড়িগ্রাম জেলখানা বধ্যভূমি ও গণকবর",
          "location": "Open ground east and north of Kurigram Jail (outer boundary), Kurigram town; the jail staff killed on 7 April near the C&B rest house behind the circuit house were buried here",
          "locationBn": "কুড়িগ্রাম জেলখানার বহির্বাউন্ডারির পূর্ব ও উত্তর দিকের ফাঁকা জমি, কুড়িগ্রাম শহর; ৭ এপ্রিল সার্কিট হাউজের পেছনের সিএন্ডবি রেস্ট হাউজের পাশে নিহত জেলকর্মীদের এখানে কবর দেওয়া হয়",
          "adm3Pcode": "BGD.007.003.005",
          "upazila": "Kurigram Sadar",
          "upazilaBn": "কুড়িগ্রাম সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.804249,
            "lng": 89.63296
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 5,
          "casualtiesDisplayBn": "৭ এপ্রিল জেল ইনচার্জসহ ৫-৬ জন জেলকর্মী; পরে আরও বহু বাঙালি",
          "casualtiesDisplayEn": "5–6 jail staff on 7 April, including the jail in-charge; many more Bengalis later",
          "date": "1971-04-07",
          "dateDisplayBn": "৭ এপ্রিল ১৯৭১ (জেলকর্মী হত্যা); পরবর্তী মাসগুলোতে আরও হত্যাকাণ্ড",
          "dateDisplayEn": "7 April 1971 (killing of jail staff); further killings in later months",
          "sources": [
            "gyankosh-vol2",
            "abraham-uttar-ranangane",
            "songramernotebook"
          ]
        },
        {
          "id": "kurigram-circuit-house-killing-field",
          "name": "Circuit House Killing Field & Torture Centre",
          "nameBn": "সার্কিট হাউজ বধ্যভূমি ও নির্যাতন কেন্দ্র",
          "location": "Kurigram Circuit House, Kurigram town",
          "locationBn": "কুড়িগ্রাম সার্কিট হাউজ, কুড়িগ্রাম শহর",
          "adm3Pcode": "BGD.007.003.005",
          "upazila": "Kurigram Sadar",
          "upazilaBn": "কুড়িগ্রাম সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.82442,
            "lng": 89.65523
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 14,
          "casualtiesDisplayBn": "পলাশবাড়ি থেকে আনা ১৪-১৫ জন (এছাড়া ৭ এপ্রিল সামনে ৫ কারারক্ষী নিহত)",
          "casualtiesDisplayEn": "14–15 brought from Palashbari (plus 5 jail guards shot in front on 7 April)",
          "date": "1971-04-07",
          "dateDisplayBn": "৭ এপ্রিল ১৯৭১ (কারারক্ষী হত্যা); ১৪ এপ্রিল থেকে নির্যাতন কেন্দ্র",
          "dateDisplayEn": "7 April 1971 (jail guards shot); torture centre from 14 April",
          "sources": [
            "muktijuddho-kosh-vol2",
            "hasan-2001",
            "biswas-2000"
          ]
        },
        {
          "id": "kurigram-hatiar-dagarkuti",
          "name": "Hatiar Dagarkuti Killing Field (Hatia Massacre)",
          "nameBn": "হাতিয়ার দাগারকুটি বধ্যভূমি (হাতিয়া গণহত্যা)",
          "location": "Canal bank at Dagarkuti village, Hatia union, Ulipur (original site eroded by the Brahmaputra; memorial now at the Hatia Union Parishad compound)",
          "locationBn": "দাগারকুটি গ্রামের খালের পাড়, হাতিয়া ইউনিয়ন, উলিপুর (মূল স্থান ব্রহ্মপুত্রের ভাঙনে বিলীন; বর্তমানে হাতিয়া ইউনিয়ন পরিষদ চত্বরে স্মৃতিসৌধ)",
          "adm3Pcode": "BGD.007.003.009",
          "upazila": "Ulipur",
          "upazilaBn": "উলিপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.679927,
            "lng": 89.700407
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 7,
          "casualties": 662,
          "casualtiesDisplayBn": "৬৬২–৭৬৪ জন (সূত্রভেদে ৬৬২, ৬৯৭ বা প্রায় ৭৬৪)",
          "casualtiesDisplayEn": "662–764 (662, 697 or about 764 depending on source)",
          "date": "1971-11-13",
          "dateDisplayBn": "১৩ নভেম্বর ১৯৭১ (২৩ রমজান)",
          "dateDisplayEn": "13 November 1971 (23 Ramadan)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "hasan-2001",
            "songramernotebook",
            "biswas-2000",
            "muktijuddho-kosh-vol4",
            "daily-sangbad-1999-11-13",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-food-office-killing-field",
          "name": "Food Office Killing Field",
          "nameBn": "ফুড অফিস বধ্যভূমি",
          "location": "Kurigram Food Office, Kurigram town",
          "locationBn": "কুড়িগ্রাম ফুড অফিস, কুড়িগ্রাম শহর",
          "adm3Pcode": "BGD.007.003.005",
          "upazila": "Kurigram Sadar",
          "upazilaBn": "কুড়িগ্রাম সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.82442,
            "lng": 89.65523
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অজ্ঞাত (স্থানীয়দের মতে খনন করলে কঙ্কাল পাওয়া যেতে পারে)",
          "casualtiesDisplayEn": "Unknown (locals say skeletons may still be found)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "hasan-2001",
            "biswas-2000",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kurigram-riverview-high-school",
          "name": "Riverview High School Killing Field & Army Camp",
          "nameBn": "রিভারভিউ হাইস্কুল বধ্যভূমি ও সেনা ক্যাম্প",
          "location": "Riverview High School, near the Chandmari on the Dharla, Kurigram town",
          "locationBn": "রিভারভিউ হাইস্কুল, ধরলা তীরের চানমারীর নিকটে, কুড়িগ্রাম শহর",
          "adm3Pcode": "BGD.007.003.005",
          "upazila": "Kurigram Sadar",
          "upazilaBn": "কুড়িগ্রাম সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.82442,
            "lng": 89.65523
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "hasan-2001",
            "biswas-2000",
            "muktijuddho-kosh-vol2",
            "gyankosh-vol3",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-co-office-killing-field",
          "name": "Bhurungamari CO Office Killing Field & Mass Grave",
          "nameBn": "ভুরুঙ্গামারী সিও অফিস বধ্যভূমি ও গণকবর",
          "location": "Circle Officer (Development) office compound (now thana parishad office), west of the upazila HQ on the south side of the road towards Baghbhandar, Bhurungamari",
          "locationBn": "সার্কেল অফিসার (ডেভেলপমেন্ট)-এর কার্যালয় প্রাঙ্গণ (বর্তমান থানা পরিষদ কার্যালয়), উপজেলা সদরের পশ্চিমে বাঘভাণ্ডারমুখী রাস্তার দক্ষিণ দিকে, ভুরুঙ্গামারী",
          "adm3Pcode": "BGD.007.003.001",
          "upazila": "Bhurungamari",
          "upazilaBn": "ভুরুঙ্গামারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.11046,
            "lng": 89.66385
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক (প্রায় ১০০ জনের হাড় ও খুলি; ড্রেনে আরও ১৫টি কংকাল)",
          "casualtiesDisplayEn": "100+ (remains of about 100 found; 15 more skeletons in the drain)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol7",
            "hasan-2001",
            "biswas-2000",
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-judge-court-pond",
          "name": "Judge Court Pond Killing Field",
          "nameBn": "জজ কোর্ট পুকুর বধ্যভূমি",
          "location": "Bank of the pond in front of Kurigram Judge Court, Kurigram town",
          "locationBn": "কুড়িগ্রাম জজকোর্টের সামনের পুকুর পাড়, কুড়িগ্রাম শহর",
          "adm3Pcode": "BGD.007.003.005",
          "upazila": "Kurigram Sadar",
          "upazilaBn": "কুড়িগ্রাম সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.82442,
            "lng": 89.65523
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "hasan-2001",
            "biswas-2000",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kurigram-dakbangla-mass-grave",
          "name": "Ulipur Dakbangla Mass Grave & Torture Centre",
          "nameBn": "উলিপুর ডাকবাংলো গণকবর ও নির্যাতন কেন্দ্র",
          "location": "Around the Ulipur Dak Bungalow beside the railway line and Ulipur railway station, Ulipur thana HQ",
          "locationBn": "রেললাইনের ধারে উলিপুর ডাকবাংলো ও উলিপুর রেলস্টেশনের আশপাশ, উলিপুর থানা সদর",
          "adm3Pcode": "BGD.007.003.009",
          "upazila": "Ulipur",
          "upazilaBn": "উলিপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.65588,
            "lng": 89.6191
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অজ্ঞাত (৮-১০টি গণকবর আবিষ্কৃত)",
          "casualtiesDisplayEn": "Unknown (8–10 mass graves found)",
          "date": "1971-04",
          "dateDisplayBn": "২৪ এপ্রিল ১৯৭১ থেকে",
          "dateDisplayEn": "From 24 April 1971",
          "sources": [
            "regional-history-bd-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-mondoler-hat-killing-field",
          "name": "Mondoler Hat Killing Field",
          "nameBn": "মণ্ডলের হাট বধ্যভূমি",
          "location": "Mondoler Hat, Ulipur (Buraburi per S. M. Abraham's district list)",
          "locationBn": "মণ্ডলের হাট, উলিপুর (এসএম আব্রাহামের জেলা তালিকা অনুযায়ী বুড়াবুড়ি)",
          "adm3Pcode": "BGD.007.003.009",
          "upazila": "Ulipur",
          "upazilaBn": "উলিপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.65588,
            "lng": 89.6191
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 21,
          "casualtiesDisplayBn": "২১ জন",
          "casualtiesDisplayEn": "21",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "hasan-2001",
            "biswas-2000",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-char-berubari-killing-field",
          "name": "Char Berubari Killing Field (Berubari School)",
          "nameBn": "চর বেরুবাড়ি বধ্যভূমি (বেরুবাড়ি স্কুল)",
          "location": "Char Berubari school ground and behind Berubari Government Primary School, near Berubari bazar on the Dudhkumar river, Nageshwari",
          "locationBn": "চর বেরুবাড়ী স্কুল মাঠ ও বেরুবাড়ি সরকারি প্রাথমিক বিদ্যালয়ের পেছন, বেরুবাড়ি বাজারের কাছে, দুধকুমার নদী, নাগেশ্বরী",
          "adm3Pcode": "BGD.007.003.006",
          "upazila": "Nageshwari",
          "upazilaBn": "নাগেশ্বরী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.952221,
            "lng": 89.748188
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 18,
          "casualtiesDisplayBn": "২০-২৫ জন গ্রামবাসী (১৯ নভেম্বর); অন্য বিবরণে ১৮ জন",
          "casualtiesDisplayEn": "20–25 villagers (19 November); another account: 18",
          "date": "1971-11-19",
          "dateDisplayBn": "১৯ নভেম্বর ১৯৭১ (অন্য বিবরণে অক্টোবরের শেষে)",
          "dateDisplayEn": "19 November 1971 (another account: late October)",
          "sources": [
            "regional-history-bd-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-nageshwari-thana-school",
          "name": "Nageshwari Thana School Killing Field & Mass Grave",
          "nameBn": "নাগেশ্বরী থানা স্কুল বধ্যভূমি ও গণকবর",
          "location": "Beside Nageshwari school next to Nageshwari bazar, near the Shaheed Minar, close to Nageshwari thana HQ",
          "locationBn": "নাগেশ্বরী বাজারের পাশে নাগেশ্বরী স্কুলের পাশে, শহীদ মিনারের কাছে, নাগেশ্বরী থানা সদরের অদূরে",
          "adm3Pcode": "BGD.007.003.006",
          "upazila": "Nageshwari",
          "upazilaBn": "নাগেশ্বরী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.9681,
            "lng": 89.68958
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 36,
          "casualtiesDisplayBn": "অন্তত ৩৬ জন",
          "casualtiesDisplayEn": "At least 36",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (এক বিবরণে ৬ জুন, অন্য বিবরণে নভেম্বর)",
          "dateDisplayEn": "1971 (6 June in one account, November in another)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "hasan-2001",
            "biswas-2000",
            "songramernotebook",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-kodalkathi-killing-field",
          "name": "Kodalkathi Killing Field & Mass Grave (Shankar Madhabpur)",
          "nameBn": "কোদালকাঠি বধ্যভূমি ও গণকবর (শংকর মাধবপুর)",
          "location": "Shankar Madhabpur village on a Brahmaputra island, Kodalkathi union, Rajibpur (in Roumari thana in older accounts)",
          "locationBn": "ব্রহ্মপুত্র নদের দ্বীপে শংকর মাধবপুর গ্রাম, কোদালকাঠি ইউনিয়ন, রাজিবপুর (পুরোনো বিবরণে রৌমারী থানা)",
          "adm3Pcode": "BGD.007.003.002",
          "upazila": "Rajibpur",
          "upazilaBn": "চর রাজিবপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.476173,
            "lng": 89.776012
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 50,
          "casualtiesDisplayBn": "অর্ধশতাধিক গ্রামবাসী (৪৩ জনের নাম); এছাড়া ২০০-৩০০ মুক্তিযোদ্ধার গণকবর",
          "casualtiesDisplayEn": "50+ villagers (43 named); plus a mass grave of 200–300 freedom fighters",
          "date": "1971-10-25",
          "dateDisplayBn": "২৫ অক্টোবর ১৯৭১",
          "dateDisplayEn": "25 October 1971",
          "sources": [
            "hasan-2001",
            "biswas-2000",
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-kathalbari-killing-field",
          "name": "Kathalbari Killing Field & Massacre Site",
          "nameBn": "কাঁঠালবাড়ী বধ্যভূমি ও গণহত্যা",
          "location": "Kathalbari Bazar and surrounding villages (Fakirpara, Pramaniktari, Sannyasi, Khamar, Shibram, Sardarpara), Kathalbari union, 8 km from Kurigram town",
          "locationBn": "কাঁঠালবাড়ী বাজার ও আশেপাশের গ্রাম (ফকিরপাড়া, প্রামাণিকটারী, সন্ন্যাসী, খামার, শিবরাম, সর্দারপাড়া), কাঁঠালবাড়ী ইউনিয়ন, কুড়িগ্রাম শহর থেকে ৮ কিমি দূরে",
          "adm3Pcode": "BGD.007.003.005",
          "upazila": "Kurigram Sadar",
          "upazilaBn": "কুড়িগ্রাম সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.828131,
            "lng": 89.601225
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 35,
          "casualtiesDisplayBn": "৩৫ জন (৯ জুন)",
          "casualtiesDisplayEn": "35 (on 9 June)",
          "date": "1971-06-09",
          "dateDisplayBn": "৯ জুন ১৯৭১ (এর আগে-পরে আরও হত্যাকাণ্ড)",
          "dateDisplayEn": "9 June 1971 (further killings before and after)",
          "sources": [
            "gyankosh-vol2",
            "abraham-uttar-ranangane",
            "songramernotebook"
          ]
        },
        {
          "id": "kurigram-chilmari-balabari",
          "name": "Chilmari Balabari Railway Station Killing Field & Mass Grave",
          "nameBn": "চিলমারী বালাবাড়ি রেলস্টেশন বধ্যভূমি ও গণকবর",
          "location": "Balabari railway station and nearby Balabari railway bridge (both 1971 army camps), Chilmari",
          "locationBn": "বালাবাড়ি রেলস্টেশন ও নিকটবর্তী বালাবাড়ি রেলওয়ে ব্রিজ (দুটিতেই ’৭১-এ সেনা ক্যাম্প), চিলমারী",
          "adm3Pcode": "BGD.007.003.003",
          "upazila": "Chilmari",
          "upazilaBn": "চিলমারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.584174,
            "lng": 89.668087
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 13,
          "casualtiesDisplayBn": "বহু (১৪ আগস্ট ১৩ জন; হাটিথানা ও আশপাশের ২০ জনের বেশি নাম উল্লেখিত)",
          "casualtiesDisplayEn": "Many (13 on 14 August; 20+ named from Hatithana and nearby villages)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (১৪ আগস্ট ১৩ গ্রামবাসী হত্যা)",
          "dateDisplayEn": "1971 (13 villagers killed on 14 August)",
          "sources": [
            "gyankosh-vol6",
            "abraham-uttar-ranangane",
            "songramernotebook"
          ]
        },
        {
          "id": "kurigram-belgacha-killing-field",
          "name": "Belgacha Killing Field",
          "nameBn": "বেলগাছা বধ্যভূমি",
          "location": "Dactorpara, Belgacha union, Kurigram Sadar",
          "locationBn": "ডাক্তারপাড়া, বেলগাছা ইউনিয়ন, কুড়িগ্রাম সদর",
          "adm3Pcode": "BGD.007.003.005",
          "upazila": "Kurigram Sadar",
          "upazilaBn": "কুড়িগ্রাম সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.784881,
            "lng": 89.613556
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 7,
          "casualtiesDisplayBn": "৭ জন",
          "casualtiesDisplayEn": "7",
          "date": "1971-04-14",
          "dateDisplayBn": "১৪ এপ্রিল ১৯৭১",
          "dateDisplayEn": "14 April 1971",
          "sources": [
            "songramernotebook",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-rajarhat-thatmari",
          "name": "Rajarhat Thatmari Bridge Killing Field & Torture Centre",
          "nameBn": "রাজারহাট ঠাটমারী ব্রিজ বধ্যভূমি ও নির্যাতনকেন্দ্র",
          "location": "Thatmari railway bridge beside the Solla bil drain, about 1 km west of Rajarhat upazila HQ, between Rajarhat and Togoraihat stations on the Tista–Kurigram line; memorial between the rail and road bridges",
          "locationBn": "রাজারহাট উপজেলা সদর থেকে প্রায় ১ কিমি পশ্চিমে সল্লা বিলের ড্রেনের পাশে ঠাটমারী রেল ব্রিজ, তিস্তা-কুড়িগ্রাম রেললাইনে রাজারহাট-টগরাইহাট স্টেশনের মাঝে; রেলব্রিজ ও রোড ব্রিজের মাঝখানে স্মৃতিসৌধ",
          "adm3Pcode": "BGD.007.003.007",
          "upazila": "Rajarhat",
          "upazilaBn": "রাজারহাট",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.79674,
            "lng": 89.54466
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "বহু (শতাধিক নারীসহ; ১৬ ডিসেম্বরের পর ৭টি খুলি উদ্ধার)",
          "casualtiesDisplayEn": "Many (including 100+ women; 7 skulls found after 16 December)",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল–ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April–December 1971",
          "sources": [
            "gyankosh-vol4",
            "abraham-uttar-ranangane",
            "songramernotebook"
          ]
        },
        {
          "id": "kurigram-bhurungamari-bimal-member-bari-mass-grave",
          "name": "Bimal Member's House Mass Grave (Debpara)",
          "nameBn": "বিমল মেম্বারের বাড়ি গণকবর (দেবপাড়া)",
          "location": "Crossroads under a banyan tree in front of Bimal Chandra Deb Member's house, Debpara, Dewaner Khamar area, 2 km south of the CO office, Joymonirhat union, Bhurungamari",
          "locationBn": "বিমল চন্দ্র দেব মেম্বারের বাড়ির সম্মুখস্থ চৌমোহনীর বটগাছের নিচে, দেবপাড়া, দেওয়ানের খামার এলাকা, সিও অফিস থেকে ২ কিমি দক্ষিণে, জয়মনিরহাট ইউনিয়ন, ভুরুঙ্গামারী",
          "adm3Pcode": "BGD.007.003.001",
          "upazila": "Bhurungamari",
          "upazilaBn": "ভুরুঙ্গামারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.11046,
            "lng": 89.66385
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 7,
          "casualtiesDisplayBn": "৭ জন",
          "casualtiesDisplayEn": "7",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (স্বাধীনতার ৭ মাস পর দেহাবশেষ গণকবরে দাফন)",
          "dateDisplayEn": "1971 (remains buried in a mass grave seven months after liberation)",
          "sources": [
            "gyankosh-vol7",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-bhurungamari-bus-stand-mass-grave",
          "name": "Bhurungamari Bus Stand Mass Grave",
          "nameBn": "ভুরুঙ্গামারী বাস স্ট্যান্ড গণকবর",
          "location": "East side of the road from the upazila HQ towards Sonahat, Bhurungamari",
          "locationBn": "উপজেলা সদর থেকে সোনাহাটমুখী রাস্তার পূর্বদিকে, ভুরুঙ্গামারী",
          "adm3Pcode": "BGD.007.003.001",
          "upazila": "Bhurungamari",
          "upazilaBn": "ভুরুঙ্গামারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.108918,
            "lng": 89.673826
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 25,
          "casualtiesDisplayBn": "২৫-৩০ জনের দেহাবশেষ",
          "casualtiesDisplayEn": "Remains of 25–30 people",
          "date": "1971",
          "dateDisplayBn": "জুন–নভেম্বর ১৯৭১",
          "dateDisplayEn": "June–November 1971",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "kurigram-bhurungamari-pilot-school-mass-grave",
          "name": "Bhurungamari Pilot School Mass Grave",
          "nameBn": "ভুরুঙ্গামারী পাইলট স্কুল গণকবর",
          "location": "About 2 acres north-east of Bhurungamari hat, half a kilometre from the CO office (Bhurungamari Pilot High School ground)",
          "locationBn": "ভুরুঙ্গামারী হাটের উত্তর-পূর্ব দিকে প্রায় ২ একর জমি, সিও অফিস থেকে অর্ধ কিলোমিটার দূরে (ভুরুঙ্গামারী পাইলট উচ্চ বিদ্যালয় মাঠ)",
          "adm3Pcode": "BGD.007.003.001",
          "upazila": "Bhurungamari",
          "upazilaBn": "ভুরুঙ্গামারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.11046,
            "lng": 89.66385
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "কয়েকশ",
          "casualtiesDisplayEn": "Several hundred",
          "date": "1971",
          "dateDisplayBn": "২৮ মে – ১৪ নভেম্বর ১৯৭১",
          "dateDisplayEn": "28 May – 14 November 1971",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "kurigram-bhurungamari-college-mor-mass-grave",
          "name": "Bhurungamari College Mor Mass Grave",
          "nameBn": "ভুরুঙ্গামারী কলেজ মোড় গণকবর",
          "location": "About 3.30 acres near the Bhurungamari upazila administrative building, behind the college pond and office building",
          "locationBn": "ভুরুঙ্গামারী উপজেলার প্রশাসনিক ভবনের অদূরে প্রায় ৩.৩০ একর জমি, কলেজের পুকুর ও অফিস বিল্ডিংয়ের পেছনে",
          "adm3Pcode": "BGD.007.003.001",
          "upazila": "Bhurungamari",
          "upazilaBn": "ভুরুঙ্গামারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.11046,
            "lng": 89.66385
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 30,
          "casualtiesDisplayBn": "৩০টির বেশি খুলি পাওয়া যায়",
          "casualtiesDisplayEn": "30+ skulls found",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (ছিট পাইকেরছড়ার হত্যাকাণ্ড সেপ্টেম্বর-অক্টোবর)",
          "dateDisplayEn": "1971 (Chhit Paikerchhara killing in September–October)",
          "sources": [
            "gyankosh-vol7",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-bhurungamari-aftab-mollar-bari-mass-grave",
          "name": "Aftab Mollar Bari Mass Grave",
          "nameBn": "আফতাব মোল্লার বাড়ি গণকবর",
          "location": "3 km south of the upazila HQ beside the chatal east of the lane to Nabab Ali Chowdhury's house on the Bhurungamari–Kurigram road, Bhurungamari",
          "locationBn": "উপজেলা সদর থেকে ৩ কিমি দক্ষিণে, ভুরুঙ্গামারী-কুড়িগ্রাম সড়কে নবাব আলী চৌধুরীর বাড়ির মূল রাস্তার পূর্বে চাতালের পাশে, ভুরুঙ্গামারী",
          "adm3Pcode": "BGD.007.003.001",
          "upazila": "Bhurungamari",
          "upazilaBn": "ভুরুঙ্গামারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.11046,
            "lng": 89.66385
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 30,
          "casualtiesDisplayBn": "অন্তত ৩০ জনের হাড়গোড়",
          "casualtiesDisplayEn": "Remains of at least 30 people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "kurigram-dewaner-khamar-mass-grave",
          "name": "Dewaner Khamar Mass Grave",
          "nameBn": "দেওয়ানের খামার গণকবর",
          "location": "One acre south-east of Bhurungamari hat, near the Circle Officer's office, Bhurungamari",
          "locationBn": "ভুরুঙ্গামারী হাটের দক্ষিণ-পূর্ব দিকে সার্কেল অফিসারের কার্যালয়ের অদূরে ১ একর জমি, ভুরুঙ্গামারী",
          "adm3Pcode": "BGD.007.003.001",
          "upazila": "Bhurungamari",
          "upazilaBn": "ভুরুঙ্গামারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.11046,
            "lng": 89.66385
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 150,
          "casualtiesDisplayBn": "অন্তত ১৫০ জনের হাড়গোড়",
          "casualtiesDisplayEn": "Remains of at least 150 people",
          "date": "1971",
          "dateDisplayBn": "২৮ মে – ১৪ নভেম্বর ১৯৭১",
          "dateDisplayEn": "28 May – 14 November 1971",
          "sources": [
            "gyankosh-vol4",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-palashbari-massacre",
          "name": "Palashbari Massacre Site",
          "nameBn": "পলাশবাড়ি বধ্যভূমি ও গণহত্যা",
          "location": "Edge of Palashbari village, Kurigram (upazila not stated in source; placed by the post's Kurigram-town context, Dharla bank and Harikesh bridge)",
          "locationBn": "পলাশবাড়ি গ্রামের এক প্রান্তে, কুড়িগ্রাম (সূত্রে উপজেলা উল্লেখ নেই; কুড়িগ্রাম শহর, ধরলা তীর ও হরিকেশের সেতুর উল্লেখের ভিত্তিতে)",
          "adm3Pcode": "BGD.007.003.005",
          "upazila": "Kurigram Sadar",
          "upazilaBn": "কুড়িগ্রাম সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.82442,
            "lng": 89.65523
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 11,
          "casualtiesDisplayBn": "গর্তে ১১ জন (১০ জন পলাশবাড়ির); আরও কয়েকজন অন্যত্র",
          "casualtiesDisplayEn": "11 in the pit (10 from Palashbari); others killed elsewhere",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (কুড়িগ্রাম শহর দখলের পর)",
          "dateDisplayEn": "1971 (after the fall of Kurigram town)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kurigram-byaparipara-killing-field",
          "name": "Byaparipara Killing Field",
          "nameBn": "ব্যাপারীপাড়া বধ্যভূমি",
          "location": "Bamboo grove and drain east of the Chilmari–Kurigram railway line at Byaparipara, just west of Kurigram Jail, Kurigram town",
          "locationBn": "কুড়িগ্রাম জেলখানার ঠিক পশ্চিমে ব্যাপারীপাড়া, চিলমারী-কুড়িগ্রাম রেললাইনের পূর্বদিকে বাঁশঝাড় ও ড্রেন, কুড়িগ্রাম শহর",
          "adm3Pcode": "BGD.007.003.005",
          "upazila": "Kurigram Sadar",
          "upazilaBn": "কুড়িগ্রাম সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.82442,
            "lng": 89.65523
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "বহু (অসংখ্য হাড়গোড় পাওয়া যায়)",
          "casualtiesDisplayEn": "Many (numerous remains found)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol7",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-chandmari-killing-field",
          "name": "Chandmari Killing Field (Chandmari Graveyard)",
          "nameBn": "চানমারী (চাঁদমারী) বধ্যভূমি",
          "location": "Brick-walled firing range (chandmari) at the former Satish Park on the west bank of the Dharla, near the Dharla ferry ghat, old Kurigram town; now Chandmari graveyard",
          "locationBn": "ধরলা নদীর পশ্চিম পাড়ে অধুনালুপ্ত সতীশ পার্কের চানমারী, ধরলা পারাপারের ঘাটের কাছে, পুরাতন কুড়িগ্রাম শহর; বর্তমানে চানমারী গোরস্তান",
          "adm3Pcode": "BGD.007.003.005",
          "upazila": "Kurigram Sadar",
          "upazilaBn": "কুড়িগ্রাম সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.82442,
            "lng": 89.65523
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "শত শত",
          "casualtiesDisplayEn": "Hundreds",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (৬ ডিসেম্বর কুড়িগ্রাম মুক্ত হওয়ার পর কঙ্কাল দাফন)",
          "dateDisplayEn": "1971 (skeletons buried after Kurigram's liberation on 6 December)",
          "sources": [
            "gyankosh-vol3",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-thanapara-killing-field",
          "name": "Thanapara Well Killing Field",
          "nameBn": "থানাপাড়া বধ্যভূমি (কুয়া)",
          "location": "Well of the old thana building (Sanjib Koronjai's house) beside his godown army camp, Thanapara, old Kurigram town",
          "locationBn": "থানাপাড়ায় সঞ্জীব করঞ্জাইয়ের বাড়ির (পুরাতন থানা) কুয়া, পাশের গোডাউনে পাকবাহিনীর ক্যাম্প, পুরাতন কুড়িগ্রাম শহর",
          "adm3Pcode": "BGD.007.003.005",
          "upazila": "Kurigram Sadar",
          "upazilaBn": "কুড়িগ্রাম সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.82442,
            "lng": 89.65523
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অনেক",
          "casualtiesDisplayEn": "Many",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-chilmari-thana-mass-grave",
          "name": "Chilmari Thana Mass Grave",
          "nameBn": "চিলমারী থানা সংলগ্ন গণকবর",
          "location": "Beside Chilmari police station (thana), Chilmari",
          "locationBn": "চিলমারী থানার পাশে, চিলমারী",
          "adm3Pcode": "BGD.007.003.003",
          "upazila": "Chilmari",
          "upazilaBn": "চিলমারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.58506,
            "lng": 89.66224
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য",
          "casualtiesDisplayEn": "Countless",
          "date": "1971-10",
          "dateDisplayBn": "১৯৭১ (বিশেষত ১৭ অক্টোবর চিলমারী যুদ্ধের পর)",
          "dateDisplayEn": "1971 (especially after the battle of Chilmari on 17 October)",
          "sources": [
            "gyankosh-vol3",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-chilmari-ghat-railway-station-killing-field",
          "name": "Chilmari Ghat (River Port) & Railway Station Killing Field",
          "nameBn": "চিলমারী ঘাট (বন্দর) ও রেলস্টেশন বধ্যভূমি",
          "location": "1971 Chilmari river-port ghat (jute godown camps) and nearby Chilmari railway station with its canal and roadside ponds; the 1971 ghat lay well south of today's ghat, now inside the Brahmaputra",
          "locationBn": "’৭১-এর চিলমারী নদীবন্দর ঘাট (পাট গুদামে ক্যাম্প) ও নিকটবর্তী চিলমারী রেলস্টেশন, স্টেশনের পাশের ক্যানেল ও রেললাইনের পাশের ডোবা; তখনকার ঘাট বর্তমান ঘাটের বেশ দক্ষিণে, এখন ব্রহ্মপুত্রের গর্ভে",
          "adm3Pcode": "BGD.007.003.003",
          "upazila": "Chilmari",
          "upazilaBn": "চিলমারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.5723,
            "lng": 89.679343
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "শত শত (৩০ জনের বেশি নাম উল্লেখিত)",
          "casualtiesDisplayEn": "Hundreds (30+ victims named)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (বিশেষত ১৭ অক্টোবর চিলমারী যুদ্ধের পর)",
          "dateDisplayEn": "1971 (especially after the battle of Chilmari on 17 October)",
          "sources": [
            "gyankosh-vol3",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-nilur-khamar-killing-field",
          "name": "Nilur Khamar Killing Field",
          "nameBn": "নীলুর খামার বধ্যভূমি",
          "location": "Bamboo grove on the bank of Dhorka bil beside Nilur Khamar village, 1 km west of the Bhurungamari road, Nageshwari",
          "locationBn": "নীলুর খামার গ্রামের পাশে ঢড়কা বিলের তীরের বাঁশঝাড়, ভুরুঙ্গামারী সড়ক থেকে ১ কিমি পশ্চিমে, নাগেশ্বরী",
          "adm3Pcode": "BGD.007.003.006",
          "upazila": "Nageshwari",
          "upazilaBn": "নাগেশ্বরী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.9681,
            "lng": 89.68958
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "প্রায় ৭৯ জন (প্রত্যক্ষদর্শীদের বিবরণ অনুযায়ী)",
          "casualtiesDisplayEn": "About 79 (per eyewitness accounts)",
          "date": "1971-11-18",
          "dateDisplayBn": "১৮ নভেম্বর ১৯৭১ (২৬ রমজান)",
          "dateDisplayEn": "18 November 1971 (26 Ramadan)",
          "sources": [
            "songramernotebook",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-hasnabad-mass-grave",
          "name": "Hasnabad Massacre Site & Mass Grave",
          "nameBn": "হাসনাবাদ গণহত্যা ও গণকবর",
          "location": "Hasnabad, Nageshwari (Dakshin Byaparihat per S. M. Abraham's district list)",
          "locationBn": "হাসনাবাদ, নাগেশ্বরী (এসএম আব্রাহামের জেলা তালিকা অনুযায়ী দক্ষিণ ব্যাপারীহাট)",
          "adm3Pcode": "BGD.007.003.006",
          "upazila": "Nageshwari",
          "upazilaBn": "নাগেশ্বরী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.917444,
            "lng": 89.680059
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 29,
          "casualtiesDisplayBn": "২৯ জন (১৬ নভেম্বর); ২৭ মে আরও ২৮ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "29 (16 November); 28 freedom fighters on 27 May",
          "date": "1971-11-16",
          "dateDisplayBn": "১৬ নভেম্বর ১৯৭১ (এর আগে ২৭ মে চণ্ডিপুরে অ্যামবুশ)",
          "dateDisplayEn": "16 November 1971 (earlier ambush at Chandipur on 27 May)",
          "sources": [
            "songramernotebook",
            "gyankosh-vol7",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "kurigram-joymonirhat-mosque-mass-grave",
          "name": "Joymonirhat Mosque Mass Grave (Raiganj battle martyrs)",
          "nameBn": "জয়মনিরহাট মসজিদ গণকবর (রায়গঞ্জ যুদ্ধের শহীদ)",
          "location": "In front of Joymonirhat mosque (upazila not stated in this post; Joymonirhat union is placed in Bhurungamari by the Encyclopedia entry and S. M. Abraham's list); battle at Raiganj, Nageshwari thana",
          "locationBn": "জয়মনিরহাট মসজিদের সামনে (এই সূত্রে উপজেলা উল্লেখ নেই; জ্ঞানকোষ ও এসএম আব্রাহামের তালিকায় জয়মনিরহাট ভুরুঙ্গামারীর অন্তর্গত); যুদ্ধ নাগেশ্বরী থানার রায়গঞ্জে",
          "adm3Pcode": "BGD.007.003.001",
          "upazila": "Bhurungamari",
          "upazilaBn": "ভুরুঙ্গামারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.11046,
            "lng": 89.66385
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 6,
          "casualtiesDisplayBn": "৬ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "6 freedom fighters",
          "date": "1971-11-20",
          "dateDisplayBn": "২০ নভেম্বর ১৯৭১ (ঈদের দিন)",
          "dateDisplayEn": "20 November 1971 (Eid day)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        }
      ]
    },
    {
      "id": 4,
      "adm2Pcode": "BGD.002.005",
      "bbsCode": "BD2019",
      "adm1Pcode": "BGD.002",
      "name": "Cumilla",
      "nameBn": "কুমিল্লা",
      "division": "Chattogram",
      "divisionBn": "চট্টগ্রাম",
      "centroid": {
        "lng": 90.97811,
        "lat": 23.58781
      },
      "siteCount": 23,
      "enrichedCount": 23,
      "sites": [
        {
          "id": "cumilla-mainamati-cantonment-killing-field",
          "name": "Mainamati Cantonment Killing Field & Mass Graves",
          "nameBn": "ময়নামতি সেনানিবাস বধ্যভূমি ও গণকবর",
          "location": "Inside Mainamati Cantonment (near Brigade Office, southern field pits, three eastern ponds & 118 Field Workshop area), Cumilla Adarsha Sadar",
          "locationBn": "ময়নামতি সেনানিবাসের ভেতরে (ব্রিগেড অফিসের পাশে কুলগাছতলা, দক্ষিণ মাঠের গর্ত, পূর্বদিকের তিনটি ডোবা ও ১১৮ ফিল্ড ওয়ার্কশপ এলাকা), কুমিল্লা আদর্শ সদর",
          "adm3Pcode": "BGD.002.005.010",
          "upazila": "Adarsha Sadar",
          "upazilaBn": "কুমিল্লা আদর্শ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.479136,
            "lng": 91.119998
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 2000,
          "casualtiesDisplayBn": "কয়েক হাজার (২৯ মার্চই ৩০০+ জন)",
          "casualtiesDisplayEn": "Several thousand (300+ on 29 March alone)",
          "date": "1971-03-29",
          "dateDisplayBn": "২৯ মার্চ ১৯৭১ থেকে মুক্তিযুদ্ধকালীন",
          "dateDisplayEn": "From 29 March 1971 onwards",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "cumilla-laksam-cigarette-factory",
          "name": "Laksam Cigarette Factory (Chandpur Tobacco Co.) Torture Camp & Killing Field",
          "nameBn": "লাকসাম সিগারেট কারখানা বধ্যভূমি",
          "location": "Walled two-story Chandpur Tobacco Company cigarette factory, southwest of Laksam Railway Junction, Laksam",
          "locationBn": "লাকসাম জংশনের দক্ষিণ-পশ্চিমে দেয়ালঘেরা দ্বিতল সিগারেট কারখানা (চাঁদপুর টোব্যাকো কোম্পানি), লাকসাম",
          "adm3Pcode": "BGD.002.005.011",
          "upazila": "Laksam",
          "upazilaBn": "লাকসাম",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.2467,
            "lng": 91.1283
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক নারীসহ অসংখ্য বাঙালি",
          "casualtiesDisplayEn": "Countless victims (including 100+ abducted women killed)",
          "date": "1971-04-15",
          "dateDisplayBn": "১৫ এপ্রিল – ডিসেম্বর ১৯৭১ (নয় মাসজুড়ে)",
          "dateDisplayEn": "15 April – December 1971 (nine months)",
          "sources": [
            "dalilpatra-vol8",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "cumilla-beltoli-killing-field",
          "name": "Beltoli (Laksam Railway Junction) Killing Field",
          "nameBn": "বেলতলি বধ্যভূমি (লাকসাম রেলওয়ে জংশন সংলগ্ন)",
          "location": "Beltoli, adjacent to the World War II bunker east of the cabin south of Laksam Railway Junction, Laksam",
          "locationBn": "বেলতলি, লাকসাম রেলওয়ে জংশনের দক্ষিণে কেবিন বরাবর পূর্বদিকে দ্বিতীয় বিশ্বযুদ্ধের বাঙ্কার সংলগ্ন, লাকসাম",
          "adm3Pcode": "BGD.002.005.011",
          "upazila": "Laksam",
          "upazilaBn": "লাকসাম",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.23626,
            "lng": 91.11983
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 14,
          "casualtiesDisplayBn": "সহস্রাধিক (বৃহত্তর কুমিল্লার সর্ববৃহৎ বধ্যভূমি ও গণকবর)",
          "casualtiesDisplayEn": "Over 1,000 (largest killing field & mass grave in Greater Comilla)",
          "date": "1971-04-15",
          "dateDisplayBn": "১৫ এপ্রিল – ১১ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "15 April – 11 December 1971",
          "sources": [
            "gyankosh-vol7",
            "muktijuddho-kosh-vol2",
            "daily-janakantha-1999-10-17"
          ]
        },
        {
          "id": "cumilla-dhananjoys-khondokar-house",
          "name": "Dhananjoy Khondokar Bari Massacre & Mass Grave",
          "nameBn": "ধনাঞ্জয় খন্দকার বাড়ি গণহত্যা ও গণকবর",
          "location": "Dhananjoy village (Khondokar Bari), Amratali / Panchthubi area, Cumilla Adarsha Sadar",
          "locationBn": "ধনাঞ্জয় গ্রাম (খন্দকার বাড়ি), আমড়াতলি / পাঁচথুবি এলাকা, কুমিল্লা আদর্শ সদর",
          "adm3Pcode": "BGD.002.005.010",
          "upazila": "Adarsha Sadar",
          "upazilaBn": "কুমিল্লা আদর্শ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.499928,
            "lng": 91.179423
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 28,
          "casualtiesDisplayBn": "২৮–৩৬ জন",
          "casualtiesDisplayEn": "28–36",
          "date": "1971-09-11",
          "dateDisplayBn": "১১ সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "11 September 1971",
          "sources": [
            "daily-rupashi-bangla-1997-11-07",
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "cumilla-mudaffarganj-nagaripara",
          "name": "Mudaffarganj Nagaripara (Karmakar Bari) Mass Grave",
          "nameBn": "মুদাফফরগঞ্জের নগরীপাড়া গণকবর",
          "location": "Karmakar Bari & roadside 500 yards away near a banyan tree, Nagaripara, Mudaffarganj, Laksam",
          "locationBn": "কর্মকার বাড়ি ও ৫০০ গজ দূরে বটগাছ সংলগ্ন সড়ক, নগরীপাড়া, মুদাফফরগঞ্জ, লাকসাম",
          "adm3Pcode": "BGD.002.005.011",
          "upazila": "Laksam",
          "upazilaBn": "লাকসাম",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.23626,
            "lng": 91.11983
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 10,
          "casualtiesDisplayBn": "১০ জন পুরুষ নিহত (ও ১ কিশোরী অপহৃত)",
          "casualtiesDisplayEn": "10 men killed (1 girl abducted)",
          "date": "1971-11-28",
          "dateDisplayBn": "২৮ নভেম্বর ১৯৭১",
          "dateDisplayEn": "28 November 1971",
          "sources": [
            "daily-rupashi-bangla-1998-12-01"
          ]
        },
        {
          "id": "cumilla-homna-killing-field",
          "name": "Homna Killing Field & Mass Grave (Ganesh Nath's Pond / Homna College)",
          "nameBn": "হোমনা বধ্যভূমি ও গণকবর (গণেশ নাথের পুকুরপাড় / হোমনা কলেজ প্রাঙ্গণ)",
          "location": "Former Ganesh Nath's pond bank (now filled in for Homna College), west of Old Dakbangla on Homna–Srimati Road, Homna Sadar",
          "locationBn": "সাবেক গণেশ নাথের পুকুরপাড় (বর্তমানে ভরাটকৃত হোমনা কলেজ প্রাঙ্গণ), পুরাতন ডাকবাংলোর পশ্চিমে হোমনা-শ্রীমতি সড়ক, হোমনা সদর",
          "adm3Pcode": "BGD.002.005.009",
          "upazila": "Homna",
          "upazilaBn": "হোমনা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.68247,
            "lng": 90.7801
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 700,
          "casualtiesDisplayBn": "আনুমানিক ৭০০–৮০০ জন",
          "casualtiesDisplayEn": "Approx. 700–800",
          "date": "1971-07",
          "dateDisplayBn": "জুলাই – সেপ্টেম্বর ১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "July – September 1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol3",
            "muktijuddho-kosh-vol2",
            "daily-rupashi-bangla-1998-12-15",
            "songramernotebook"
          ]
        },
        {
          "id": "cumilla-rasulpur-dishabondor-killing-field",
          "name": "Rasulpur (Fakirbari) Killing Field",
          "nameBn": "রসুলপুর (ফকিরবাড়ি) বধ্যভূমি",
          "location": "Bhangra Camp / Bari adjacent to Rasulpur Railway Station (formerly Fakirhat), Amratali Union, 8 km north of Cumilla town, Adarsha Sadar",
          "locationBn": "রসুলপুর রেলস্টেশন (পূর্বনাম ফকিরহাট) সংলগ্ন ভ্যাংরা ক্যাম্প/বাড়ি, আমড়াতলী, কুমিল্লা শহর থেকে ৮ কিমি উত্তরে, আদর্শ সদর",
          "adm3Pcode": "BGD.002.005.010",
          "upazila": "Adarsha Sadar",
          "upazilaBn": "কুমিল্লা আদর্শ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.516586,
            "lng": 91.165818
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 40,
          "casualtiesDisplayBn": "শতাধিক (রাজাপুরের ১৭ জন কর্মকারসহ)",
          "casualtiesDisplayEn": "Over 100 (including 17 Karmakars abducted from Rajapur)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১ থেকে মুক্তিযুদ্ধকালীন",
          "dateDisplayEn": "From April 1971 onwards",
          "sources": [
            "gyankosh-vol6",
            "muktijuddho-kosh-vol2",
            "hossain-mofizuler-nijer-khora-kobore",
            "songramernotebook"
          ]
        },
        {
          "id": "cumilla-haratoli-mass-grave",
          "name": "Haratoli Mass Grave",
          "nameBn": "হাড়াতলি গণকবর",
          "location": "Haratoli village, Laksam Thana (1971)",
          "locationBn": "হাড়াতলি গ্রাম, লাকসাম থানা (১৯৭১)",
          "adm3Pcode": "BGD.002.005.011",
          "upazila": "Laksam",
          "upazilaBn": "লাকসাম",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.23626,
            "lng": 91.11983
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 5,
          "casualtiesDisplayBn": "৫ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "5 freedom fighters",
          "date": "1971-11-21",
          "dateDisplayBn": "২১ নভেম্বর ১৯৭১",
          "dateDisplayEn": "21 November 1971",
          "sources": [
            "hridoy-mukti-songrame-cumilla",
            "islam-dabanal-1983"
          ]
        },
        {
          "id": "cumilla-betiyara-mass-grave",
          "name": "Betiyara Mass Grave (NAP–CPB–Chhatra Union Guerrillas)",
          "nameBn": "বেতিয়ারা গণকবর",
          "location": "Betiyara village, Jagannathdighi Union, beside Dhaka–Chattogram Highway, Chauddagram",
          "locationBn": "বেতিয়ারা গ্রাম, জগন্নাথদিঘি ইউনিয়ন, ঢাকা-চট্টগ্রাম মহাসড়কের পাশে, চৌদ্দগ্রাম",
          "adm3Pcode": "BGD.002.005.005",
          "upazila": "Chauddagram",
          "upazilaBn": "চৌদ্দগ্রাম",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.114263,
            "lng": 91.336386
          },
          "precision": "exact",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 9,
          "casualtiesDisplayBn": "৯ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "9 freedom fighters",
          "date": "1971-11-11",
          "dateDisplayBn": "১১ নভেম্বর ১৯৭১",
          "dateDisplayEn": "11 November 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "cumilla-harikhola-bridge-killing-field",
          "name": "Harikhola Bridge Killing Field",
          "nameBn": "হাড়িখোলা ব্রিজ বধ্যভূমি",
          "location": "Harikhola Bridge on Dhaka-Chattogram Highway, 2 km west of Chandina Bus Station (near Usha Jute Mill), Chandina",
          "locationBn": "হাড়িখোলা ব্রিজ, ঢাকা-চট্টগ্রাম মহাসড়কের চান্দিনা বাস স্টেশন থেকে ২ কিলোমিটার পশ্চিমে (উষা জুট মিলের পাশে), চান্দিনা",
          "adm3Pcode": "BGD.002.005.004",
          "upazila": "Chandina",
          "upazilaBn": "চান্দিনা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.48838,
            "lng": 91.00781
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 200,
          "casualtiesDisplayBn": "কয়েকশ (অনির্দিষ্ট; আলফু মিয়া, এক নৌকা শরণার্থী ও ঢাবির ৩ ছাত্রসহ)",
          "casualtiesDisplayEn": "Several hundred (exact count unknown; including Alfu Mia, a boatload of refugees, and 3 DU students)",
          "date": "1971-05",
          "dateDisplayBn": "মে – নভেম্বর ১৯৭১ (২০ অক্টোবর ঢাবির ৩ ছাত্র নিহত)",
          "dateDisplayEn": "May – November 1971 (3 DU students killed on 20 October)",
          "sources": [
            "gyankosh-vol10"
          ]
        },
        {
          "id": "cumilla-rupban-mura-killing-field",
          "name": "Rupban Kanyar Mura (Rupban Mura) Killing Field & Mass Grave",
          "nameBn": "রূপবান কন্যার মুড়া বধ্যভূমি ও গণকবর",
          "location": "Rupban Kanyar Mura, west of Kotbari and south of the former EPR camp, Kotbari (Ward 24), Cumilla City Corporation",
          "locationBn": "রূপবান কন্যার মুড়া, কোটবাড়ির পশ্চিমে ও সাবেক ইপিআর ক্যাম্পের দক্ষিণে, কোটবাড়ি, কুমিল্লা সিটি কর্পোরেশন",
          "adm3Pcode": "BGD.002.005.018",
          "upazila": "Cumilla City Corporation",
          "upazilaBn": "কুমিল্লা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.43553,
            "lng": 91.18549
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 1200,
          "casualtiesDisplayBn": "প্রায় ১,২০০+ (স্বাধীনতার পর প্রথম পর্যায়ে প্রায় ১,২০০ কঙ্কাল উদ্ধার)",
          "casualtiesDisplayEn": "~1,200+ (~1,200 skeletons recovered in the first phase after liberation)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকাল)",
          "dateDisplayEn": "1971 (Liberation War period)",
          "sources": [
            "gyankosh-vol9",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "cumilla-manra-mass-grave",
          "name": "Manra Mass Grave",
          "nameBn": "মানরা গণকবর",
          "location": "Munshi Bari, Manra village, Hasnabad Union, Manoharganj",
          "locationBn": "মুন্সি বাড়ি, মানরা গ্রাম, হাসনাবাদ ইউনিয়ন, মনোহরগঞ্জ",
          "adm3Pcode": "BGD.002.005.013",
          "upazila": "Manoharganj",
          "upazilaBn": "মনোহরগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.16197,
            "lng": 91.05716
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 13,
          "casualtiesDisplayBn": "১৩ জন",
          "casualtiesDisplayEn": "13",
          "date": "1971-09-13",
          "dateDisplayBn": "১৩ সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "13 September 1971",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "cumilla-mainamati-cantonment-gate-mass-grave",
          "name": "Mainamati Cantonment Gate Mass Grave",
          "nameBn": "ময়নামতি সেনানিবাস গেইট গণকবর",
          "location": "Beside the main entrance gate of Mainamati Cantonment, Adarsha Sadar",
          "locationBn": "ময়নামতি সেনানিবাসের প্রবেশদ্বারের মূল ফটকের পাশে, কুমিল্লা আদর্শ সদর",
          "adm3Pcode": "BGD.002.005.010",
          "upazila": "Adarsha Sadar",
          "upazilaBn": "কুমিল্লা আদর্শ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.479136,
            "lng": 91.119998
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 24,
          "casualtiesDisplayBn": "২৪ জন (১৬ জন সামরিক কর্মকর্তা-সদস্য ও ৮ জন বেসামরিক)",
          "casualtiesDisplayEn": "24 (16 military officers/personnel and 8 civilians)",
          "date": "1971-03-25",
          "dateDisplayBn": "২৫–২৬ মার্চ ১৯৭১",
          "dateDisplayEn": "25–26 March 1971",
          "sources": [
            "gyankosh-vol7",
            "gaffar-2016"
          ]
        },
        {
          "id": "cumilla-bailpur-korpati-muktijoddha-bazar-mass-grave",
          "name": "Bailpur-Korpati Muktijoddha Bazar Mass Grave",
          "nameBn": "বৈলপুর-করপার্টি মুক্তিযোদ্ধা বাজার গণকবর",
          "location": "Three-road junction of Muktijoddha Bazar on Bailpur (Munshirhat Union) & Korpati (Kankapait Union) border, 4 km west of Chauddagram Thana",
          "locationBn": "বৈলপুর (মুন্সিরহাট ইউনিয়ন) ও করপাটি (কনকাপৈত ইউনিয়ন) সীমান্তের মুক্তিযোদ্ধা বাজার তিন রাস্তার মোড়, চৌদ্দগ্রাম থানা থেকে ৪ কিমি পশ্চিমে",
          "adm3Pcode": "BGD.002.005.005",
          "upazila": "Chauddagram",
          "upazilaBn": "চৌদ্দগ্রাম",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.22477,
            "lng": 91.31349
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 6,
          "casualtiesDisplayBn": "৬ জন শহীদ মুক্তিযোদ্ধা (গণকবরে সমাহিত) ও অসংখ্য নিরীহ গ্রামবাসী",
          "casualtiesDisplayEn": "6 martyred freedom fighters (buried in mass grave) plus numerous local villagers",
          "date": "1971-12-03",
          "dateDisplayBn": "৩–৪ ডিসেম্বর ১৯৭১ (রাত)",
          "dateDisplayEn": "Night of 3–4 December 1971",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "cumilla-bijoypur-bridge-killing-field",
          "name": "Bijoypur Bridge Killing Field",
          "nameBn": "বিজয়পুর ব্রিজ বধ্যভূমি",
          "location": "Bijoypur Bridge over Gungaijuri Khal on Cumilla-Chandpur Road, Barpara Union, Sadar Dakkhin",
          "locationBn": "বিজয়পুর ব্রিজ (গুংগাইজুরি খালের ওপর), কুমিল্লা-চাঁদপুর সড়ক, বারপাড়া ইউনিয়ন, সদর দক্ষিণ",
          "adm3Pcode": "BGD.002.005.006",
          "upazila": "Sadar Dakkhin",
          "upazilaBn": "সদর দক্ষিণ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.381909,
            "lng": 91.160593
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 13,
          "casualtiesDisplayBn": "বহু নিরস্ত্র মানুষ (২০১১ সালের স্মৃতিদেয়ালে ১৩ শহীদের নাম লিপিবদ্ধ ছিল)",
          "casualtiesDisplayEn": "Numerous civilians (13 martyrs' names were inscribed on a 2011 memorial wall)",
          "date": "1971-05-25",
          "dateDisplayBn": "মে – আগস্ট ১৯৭১ (২৫ মে ও জুন–আগস্টে ব্যাপক গণহত্যা)",
          "dateDisplayEn": "May – August 1971 (25 May & widespread June–August massacres)",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "cumilla-parikot-killing-field",
          "name": "Parikot Killing Field",
          "nameBn": "পরিকোট বধ্যভূমি",
          "location": "Parikot village (bridge over Dakatia River & Bhuiyan Pukur bank), southeast of Bangodda Bazar, Bangodda Union, Nangalkot",
          "locationBn": "পরিকোট গ্রাম (ব্রিজ সংলগ্ন ভূঁইয়াপুকুর পাড় ও ডাকাতিয়া নদী), বাঙ্গড্ডা বাজারের দক্ষিণ-পূর্বে, বাঙ্গড্ডা ইউনিয়ন, নাঙ্গলকোট",
          "adm3Pcode": "BGD.002.005.016",
          "upazila": "Nangalkot",
          "upazilaBn": "নাঙ্গলকোট",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.220191,
            "lng": 91.249339
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 30,
          "casualtiesDisplayBn": "৩০+ জন (মুক্তিযোদ্ধা সংসদের তালিকায় ৩০ জন চিহ্নিত; আরও বহু অজ্ঞাতনামা)",
          "casualtiesDisplayEn": "30+ (30 identified on Bangodda Muktijoddha Sangsad list; total unknown)",
          "date": "1971-06-14",
          "dateDisplayBn": "১৪ জুন – ১১ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "14 June – 11 December 1971",
          "sources": [
            "gyankosh-vol5"
          ]
        },
        {
          "id": "cumilla-dishabondo-killing-field",
          "name": "Dishabondo Killing Field",
          "nameBn": "দিশাবন্দ বধ্যভূমি",
          "location": "Dishabondo (North & West Para), adjacent to Cumilla Airport, Ward 20, Cumilla City Corporation",
          "locationBn": "দিশাবন্দ (উত্তর ও পশ্চিম পাড়া), কুমিল্লা বিমানবন্দর সংলগ্ন, ২০নং ওয়ার্ড, কুমিল্লা সিটি কর্পোরেশন",
          "adm3Pcode": "BGD.002.005.018",
          "upazila": "Cumilla City Corporation",
          "upazilaBn": "কুমিল্লা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.43553,
            "lng": 91.18549
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মুক্তিযোদ্ধা ও নিরস্ত্র মানুষ (সঠিক সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Numerous freedom fighters and civilians (exact count unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকাল)",
          "dateDisplayEn": "1971 (Liberation War period)",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "cumilla-kather-pul-sahapara-killing-field",
          "name": "Kather Pul Sahapara Killing Field",
          "nameBn": "কাঠের পুল সাহাপাড়া বধ্যভূমি",
          "location": "Western bank of canal 300 yards northeast of Chandina Thana beside Dhaka–Chattogram Highway, Kather Pul Sahapara, Chandina",
          "locationBn": "চান্দিনা থানা থেকে ৩০০ গজ উত্তর-পূর্বে ঢাকা-চট্টগ্রাম মহাসড়ক সংলগ্ন খালের পশ্চিম পাড়, কাঠের পুল সাহাপাড়া, চান্দিনা",
          "adm3Pcode": "BGD.002.005.004",
          "upazila": "Chandina",
          "upazilaBn": "চান্দিনা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.48838,
            "lng": 91.00781
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 200,
          "casualtiesDisplayBn": "কয়েকশ নারী-পুরুষ ও মুক্তিযোদ্ধা (১০ জনের পরিচয় সংগৃহীত)",
          "casualtiesDisplayEn": "Several hundred civilians & freedom fighters (10 identified)",
          "date": "1971-07-07",
          "dateDisplayBn": "মে – নভেম্বর ১৯৭১ (৭ জুলাই বিশেষ হত্যাকাণ্ড)",
          "dateDisplayEn": "May – November 1971 (7 July major massacre)",
          "sources": [
            "gyankosh-vol2"
          ]
        },
        {
          "id": "cumilla-debidwar-mass-grave",
          "name": "Debidwar Mass Grave (Primary Teachers' Association Office)",
          "nameBn": "দেবিদ্বার গণকবর (প্রাথমিক শিক্ষক সমিতি কার্যালয় সংলগ্ন)",
          "location": "Adjacent to Primary Teachers' Welfare Association office, Debidwar Upazila Sadar, Debidwar",
          "locationBn": "প্রাথমিক শিক্ষক কল্যাণ সমিতি কার্যালয় সংলগ্ন, দেবিদ্বার উপজেলা সদর, দেবিদ্বার",
          "adm3Pcode": "BGD.002.005.008",
          "upazila": "Debidwar",
          "upazilaBn": "দেবিদ্বার",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.60016,
            "lng": 90.98744
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 19,
          "casualtiesDisplayBn": "১৯–২১ জন",
          "casualtiesDisplayEn": "19–21",
          "date": "1971-09-17",
          "dateDisplayBn": "১৭ সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "17 September 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "cumilla-hasanpur-pukurpar-mass-grave",
          "name": "Hasanpur Pukurpar Mass Grave",
          "nameBn": "হাসানপুর পুকুরপাড় গণকবর",
          "location": "Hasanpur Pukurpar, Mokra (Maukara) Union, Nangalkot",
          "locationBn": "হাসানপুর পুকুরপাড়, মোকড়া (মৌকরা) ইউনিয়ন, নাঙ্গলকোট",
          "adm3Pcode": "BGD.002.005.016",
          "upazila": "Nangalkot",
          "upazilaBn": "নাঙ্গলকোট",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.135506,
            "lng": 91.237261
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত সংখ্যক শহীদ",
          "casualtiesDisplayEn": "Unknown number of victims",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "cumilla-muzaffarganj-mass-grave",
          "name": "Muzaffarganj (Mudaffarganj) Mass Grave",
          "nameBn": "মুজাফফরগঞ্জ গণকবর",
          "location": "Muzaffarganj (Mudaffarganj), Laksam",
          "locationBn": "মুজাফফরগঞ্জ (মুদাফফরগঞ্জ), লাকসাম",
          "adm3Pcode": "BGD.002.005.011",
          "upazila": "Laksam",
          "upazilaBn": "লাকসাম",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.26984,
            "lng": 91.04599
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 37,
          "casualtiesDisplayBn": "৩৭–৪১ জন (বাড়িতে ৩৭ জন ও ৪ বালিকা নির্যাতনের পর হত্যা)",
          "casualtiesDisplayEn": "37–41 (37 killed in raid + 4 abducted girls murdered)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "cumilla-harang-mass-grave",
          "name": "Harang Mass Grave",
          "nameBn": "হাড়ং গণকবর",
          "location": "Beside freedom fighter Abdul Mannan Bhuiyan's house, Harang village, Chandina",
          "locationBn": "মুক্তিযোদ্ধা আব্দুল মান্নান ভূঁইয়ার বাড়ির পাশে, হাড়ং গ্রাম, চান্দিনা",
          "adm3Pcode": "BGD.002.005.004",
          "upazila": "Chandina",
          "upazilaBn": "চান্দিনা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.48838,
            "lng": 91.00781
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 19,
          "casualtiesDisplayBn": "১৯+ জন (১৮ জন মুক্তিযোদ্ধা, আব্দুল মান্নান ভূঁইয়ার মা ও অন্যান্য)",
          "casualtiesDisplayEn": "19+ (18 freedom fighters, Abdul Mannan Bhuiyan's mother & others)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "regional-history-bd-vol3"
          ]
        },
        {
          "id": "cumilla-narayanpur-mass-grave",
          "name": "Narayanpur Mass Grave (Payalgachha)",
          "nameBn": "নারায়ণপুর গণকবর (পয়ালগাছা)",
          "location": "Narayanpur village, Payalgachha Union, Barura",
          "locationBn": "নারায়ণপুর গ্রাম, পয়ালগাছা ইউনিয়ন, বরুড়া",
          "adm3Pcode": "BGD.002.005.001",
          "upazila": "Barura",
          "upazilaBn": "বরুড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.285761,
            "lng": 90.998792
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 5,
          "casualtiesDisplayBn": "৫–৬ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "5–6 freedom fighters",
          "date": "1971-09-18",
          "dateDisplayBn": "১৮ সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "18 September 1971",
          "sources": [
            "hridoy-mukti-songrame-cumilla",
            "biswas-2000",
            "hasan-2001"
          ]
        }
      ]
    },
    {
      "id": 5,
      "adm2Pcode": "BGD.004.006",
      "bbsCode": "BD4050",
      "adm1Pcode": "BGD.004",
      "name": "Kushtia",
      "nameBn": "কুষ্টিয়া",
      "division": "Khulna",
      "divisionBn": "খুলনা",
      "centroid": {
        "lng": 88.93354,
        "lat": 24.00782
      },
      "siteCount": 15,
      "enrichedCount": 15,
      "sites": [
        {
          "id": "kushtia-police-line-killing-field",
          "name": "Police Line Killing Field",
          "nameBn": "পুলিশলাইন বধ্যভূমি",
          "location": "Kushtia Police Line and the nearby railway line, Kushtia",
          "locationBn": "কুষ্টিয়া পুলিশ লাইন ও পার্শ্ববর্তী রেললাইন, কুষ্টিয়া",
          "adm3Pcode": "BGD.004.006.005",
          "upazila": "Kushtia Sadar",
          "upazilaBn": "কুষ্টিয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.77317,
            "lng": 89.06137
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত; বহু সন্দেহভাজন বাঙালি",
          "casualtiesDisplayEn": "Unknown; many suspected Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-sangbad-1993-05-21"
          ]
        },
        {
          "id": "kushtia-roxy-cinema-alley",
          "name": "Roxy Cinema Alley (Roxy Bazar Lane) Killing Field",
          "nameBn": "রক্সি সিনেমা গলি (রক্সি বাজারের গলি) বধ্যভূমি",
          "location": "Roxy Cinema Hall lane, Kushtia town",
          "locationBn": "রক্সি সিনেমা হলের গলি, কুষ্টিয়া শহর",
          "adm3Pcode": "BGD.004.006.005",
          "upazila": "Kushtia Sadar",
          "upazilaBn": "কুষ্টিয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.77317,
            "lng": 89.06137
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "daily-sangbad-1993-05-21"
          ]
        },
        {
          "id": "kushtia-gorai-river-char",
          "name": "Gorai River Char Killing Field",
          "nameBn": "গড়াই নদীর চর বধ্যভূমি",
          "location": "Sandbar (char) of the Gorai River beside Roxy Cinema, Kushtia town",
          "locationBn": "রক্সি সিনেমা হলের পাশে গড়াই নদীর চর, কুষ্টিয়া শহর",
          "adm3Pcode": "BGD.004.006.005",
          "upazila": "Kushtia Sadar",
          "upazilaBn": "কুষ্টিয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.77317,
            "lng": 89.06137
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত; বহু বন্দি",
          "casualtiesDisplayEn": "Unknown; many captives",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "daily-sangbad-1993-05-21"
          ]
        },
        {
          "id": "kushtia-housing-estate-killing-field",
          "name": "Housing Estate (Housing Colony) Killing Field",
          "nameBn": "হাউজিং এস্টেট (হাউজিং কলোনি) বধ্যভূমি",
          "location": "Bihari-dominated Housing Estate incl. Housing Colony, outskirts of Kushtia town",
          "locationBn": "বিহারি-অধ্যুষিত হাউজিং এস্টেট ও হাউজিং কলোনি, কুষ্টিয়া শহরতলি",
          "adm3Pcode": "BGD.004.006.005",
          "upazila": "Kushtia Sadar",
          "upazilaBn": "কুষ্টিয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.89255,
            "lng": 89.1385
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 8,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত; বহু নারী-পুরুষ",
          "casualtiesDisplayEn": "Unknown; many men and women",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "daily-sangbad-1993-05-21"
          ]
        },
        {
          "id": "kushtia-station-road-warehouse",
          "name": "Station Road Warehouse (Godown No. 1) Killing Field",
          "nameBn": "স্টেশন রোড মালগুদাম (১ নং মালগুদাম) বধ্যভূমি",
          "location": "Goods warehouse No. 1, Station Road, Kushtia",
          "locationBn": "স্টেশন রোডের ১ নং মালগুদাম, কুষ্টিয়া",
          "adm3Pcode": "BGD.004.006.005",
          "upazila": "Kushtia Sadar",
          "upazilaBn": "কুষ্টিয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.77317,
            "lng": 89.06137
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত; বহু বাঙালি",
          "casualtiesDisplayEn": "Unknown; many Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "daily-sangbad-1993-05-21",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kushtia-mahashashan-killing-field",
          "name": "Mahashashan (Cremation Ground) Killing Field",
          "nameBn": "মহাশ্মশান বধ্যভূমি",
          "location": "Kushtia Mahashashan (main cremation ground) area",
          "locationBn": "কুষ্টিয়া মহাশ্মশান এলাকা",
          "adm3Pcode": "BGD.004.006.005",
          "upazila": "Kushtia Sadar",
          "upazilaBn": "কুষ্টিয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.77317,
            "lng": 89.06137
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত; বহু বাঙালি",
          "casualtiesDisplayEn": "Unknown; many Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kushtia-jewel-aluminum-factory",
          "name": "Jewel Aluminum Factory Killing Field",
          "nameBn": "জুয়েল অ্যালুমিনিয়াম ফ্যাক্টরি বধ্যভূমি",
          "location": "Tamarind tree inside Jewel Aluminium Factory, bank of the Gorai River, Kushtia",
          "locationBn": "জুয়েল অ্যালুমিনিয়াম ফ্যাক্টরির ভেতরের তেঁতুলগাছ, গড়াই নদীর ধার, কুষ্টিয়া",
          "adm3Pcode": "BGD.004.006.005",
          "upazila": "Kushtia Sadar",
          "upazilaBn": "কুষ্টিয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.77317,
            "lng": 89.06137
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত; কোহিনূর বেকারির মালিক ও তাঁর পরিবারসহ বহু বাঙালি",
          "casualtiesDisplayEn": "Unknown; many Bengalis, including the Kohinoor Bakery owner and his family",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kushtia-rajar-pukur-killing-field",
          "name": "Rajar Pukur (Bazar Pukur) Adjacent Area Killing Field",
          "nameBn": "রাজার পুকুর (বাজার পুকুর) সংলগ্ন বধ্যভূমি",
          "location": "Area adjacent to Rajar Pukur / Bazar Pukur pond, Kushtia (upazila not stated in source)",
          "locationBn": "রাজার পুকুর / বাজার পুকুরের পার্শ্ববর্তী এলাকা, কুষ্টিয়া (উপজেলা সূত্রে উল্লেখ নেই)",
          "adm3Pcode": "BGD.004.006.005",
          "upazila": "Kushtia Sadar",
          "upazilaBn": "কুষ্টিয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.77317,
            "lng": 89.06137
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kushtia-akkas-mca-house-killing-field",
          "name": "Azizur Rahman Akkas MCA's House Killing Field (Courtpara)",
          "nameBn": "আজিজুর রহমান আক্কাস এমসিএর বাড়ি বধ্যভূমি (কোর্টপাড়া)",
          "location": "House of Azizur Rahman Akkas MCA, Courtpara, Kushtia town",
          "locationBn": "আজিজুর রহমান আক্কাস এমসিএর বাড়ি, কোর্টপাড়া, কুষ্টিয়া শহর",
          "adm3Pcode": "BGD.004.006.005",
          "upazila": "Kushtia Sadar",
          "upazilaBn": "কুষ্টিয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.77317,
            "lng": 89.06137
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kushtia-bittipara-killing-field",
          "name": "Bittipara Union Parishad Camp Killing Field",
          "nameBn": "বিত্তিপাড়া বধ্যভূমি",
          "location": "Union Parishad office (army camp), Bittipara Bazar, beside the Kushtia–Jhenaidah highway, ~15 km from Kushtia town (upazila not stated in source)",
          "locationBn": "বিত্তিপাড়া বাজারের ইউনিয়ন পরিষদ অফিস (সেনা ক্যাম্প), কুষ্টিয়া–ঝিনাইদহ মহাসড়কের পাশে, কুষ্টিয়া শহর থেকে ১৫ কিলোমিটার (উপজেলা সূত্রে উল্লেখ নেই)",
          "adm3Pcode": "BGD.004.006.005",
          "upazila": "Kushtia Sadar",
          "upazilaBn": "কুষ্টিয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.792378,
            "lng": 89.110974
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "কথিত আছে, হাজারেরও অধিক মানুষ",
          "casualtiesDisplayEn": "Reportedly more than 1,000 people (oral account)",
          "date": "1971",
          "dateDisplayBn": "যুদ্ধের মাঝামাঝি সময় থেকে (১৯৭১)",
          "dateDisplayEn": "From mid-war (1971)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kushtia-hosnabad-tahsil-killing-field",
          "name": "Hosnabad Tahsil Office Camp Killing Field",
          "nameBn": "হোসনাবাদ তহশিল বধ্যভূমি",
          "location": "Hosnabad Tahsil Office (army camp), Daulatpur",
          "locationBn": "হোসনাবাদ তহসিল অফিস (সেনা ক্যাম্প), দৌলতপুর",
          "adm3Pcode": "BGD.004.006.002",
          "upazila": "Daulatpur",
          "upazilaBn": "দৌলতপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.00333,
            "lng": 88.87651
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 20,
          "casualtiesDisplayBn": "২০ থেকে ২৫ জন",
          "casualtiesDisplayEn": "20–25",
          "date": "1971-07-26",
          "dateDisplayBn": "২৬ জুলাই ১৯৭১",
          "dateDisplayEn": "26 July 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kushtia-byangari-math-killing-field",
          "name": "Byangari Field (Dharmadah) Killing Field",
          "nameBn": "ব্যাংগাড়ি মাঠ বধ্যভূমি",
          "location": "Byangari field, Dharmadah village, Daulatpur",
          "locationBn": "ধর্মদহ গ্রামের ব্যাংগাড়ি মাঠ, দৌলতপুর",
          "adm3Pcode": "BGD.004.006.002",
          "upazila": "Daulatpur",
          "upazilaBn": "দৌলতপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.00333,
            "lng": 88.87651
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 6,
          "casualtiesDisplayBn": "৬ জন (যুদ্ধের পর রাজাকারদের হাতে নিহত)",
          "casualtiesDisplayEn": "6 (killed by Razakars after the battle)",
          "date": "1971-11",
          "dateDisplayBn": "নভেম্বর ১৯৭১ (১১ নভেম্বর রাতের যুদ্ধের পর ভোরে)",
          "dateDisplayEn": "November 1971 (dawn after the battle on the night of 11 November)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kushtia-pragpur-high-school-mass-grave",
          "name": "Pragpur High School Massacre & Mass Grave",
          "nameBn": "প্রাগপুর হাইস্কুল সংলগ্ন গণহত্যা ও গণকবর",
          "location": "Beside Pragpur High School field, near Byangari field, Daulatpur (upazila not stated in source)",
          "locationBn": "প্রাগপুর হাইস্কুল মাঠের পাশে, ব্যাংগাড়ি মাঠের নিকটে, দৌলতপুর (উপজেলা সূত্রে উল্লেখ নেই)",
          "adm3Pcode": "BGD.004.006.002",
          "upazila": "Daulatpur",
          "upazilaBn": "দৌলতপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.0077,
            "lng": 88.767844
          },
          "precision": "exact",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 7,
          "casualtiesDisplayBn": "অন্তত ৭ জন (নামসহ উল্লেখিত); মোট সংখ্যা অজ্ঞাত",
          "casualtiesDisplayEn": "At least 7 named victims; total unknown",
          "date": "1971-11",
          "dateDisplayBn": "নভেম্বর ১৯৭১ (ব্যাংগাড়ি যুদ্ধের পরদিন)",
          "dateDisplayEn": "November 1971 (the day after the Byangari battle)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kushtia-daulatpur-upazila-parishad-mass-grave",
          "name": "Daulatpur Upazila Parishad Mass Grave",
          "nameBn": "দৌলতপুর উপজেলা পরিষদ গণকবর",
          "location": "Pond bank behind the Daulatpur Upazila Parishad compound, Daulatpur",
          "locationBn": "দৌলতপুর উপজেলা পরিষদ চত্বরের পেছনের পুকুরপাড়, দৌলতপুর",
          "adm3Pcode": "BGD.004.006.002",
          "upazila": "Daulatpur",
          "upazilaBn": "দৌলতপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.00333,
            "lng": 88.87651
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 10,
          "casualtiesDisplayBn": "অনেক গ্রামবাসী (১০ জনের নাম জানা গেছে)",
          "casualtiesDisplayEn": "Many villagers (10 identified by name)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিলের মাঝামাঝি, ১৯৭১",
          "dateDisplayEn": "Mid-April 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "kushtia-goalgram-massacre",
          "name": "Goalgram Massacre (Azahar Ali Faraji's House)",
          "nameBn": "গোয়াল গ্রাম বধ্যভূমি",
          "location": "House of Azahar Ali Faraji, Goalgram, Daulatpur",
          "locationBn": "আজাহার আলী ফরাজীর বাড়ি, গোয়ালগ্রাম, দৌলতপুর",
          "adm3Pcode": "BGD.004.006.002",
          "upazila": "Daulatpur",
          "upazilaBn": "দৌলতপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.00333,
            "lng": 88.87651
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 17,
          "casualtiesDisplayBn": "১৭ জন",
          "casualtiesDisplayEn": "17",
          "date": "1971-09-06",
          "dateDisplayBn": "৬ সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "6 September 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        }
      ]
    },
    {
      "id": 6,
      "adm2Pcode": "BGD.002.008",
      "bbsCode": "BD2046",
      "adm1Pcode": "BGD.002",
      "name": "Khagrachhari",
      "nameBn": "খাগড়াছড়ি",
      "division": "Chattogram",
      "divisionBn": "চট্টগ্রাম",
      "centroid": {
        "lng": 91.96554,
        "lat": 23.24577
      },
      "siteCount": 1,
      "enrichedCount": 1,
      "sites": [
        {
          "id": "khagrachhari-telang-tanga-killing-field",
          "name": "Telang Tanga Killing Field",
          "nameBn": "তেলাং তাঙ্গা বধ্যভূমি",
          "location": "Telang Tanga area, Mahalchhari upazila (hill-area mass grave)",
          "locationBn": "তেলাং তাঙ্গা এলাকা, মহালছড়ি উপজেলা (পাহাড়ি এলাকার গণকবর)",
          "adm3Pcode": "BGD.002.008.005",
          "upazila": "Mahalchhari",
          "upazilaBn": "মহালছড়ি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.93601,
            "lng": 92.02941
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 3,
          "casualtiesDisplayBn": "৩ জন",
          "casualtiesDisplayEn": "3",
          "date": "1971-05-13",
          "dateDisplayBn": "১৩ মে ১৯৭১",
          "dateDisplayEn": "13 May 1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 7,
      "adm2Pcode": "BGD.004.005",
      "bbsCode": "BD4047",
      "adm1Pcode": "BGD.004",
      "name": "Khulna",
      "nameBn": "খুলনা",
      "division": "Khulna",
      "divisionBn": "খুলনা",
      "centroid": {
        "lng": 89.47955,
        "lat": 22.79813
      },
      "siteCount": 35,
      "enrichedCount": 35,
      "sites": [
        {
          "id": "khulna-railway-station-killing-field",
          "name": "Railway Station Killing Field",
          "nameBn": "রেলস্টেশন বধ্যভূমি",
          "location": "Khulna Railway Station and the railway line area, centre of Khulna city",
          "locationBn": "খুলনা শহরের কেন্দ্রস্থলে রেলস্টেশন ও রেললাইনের বিস্তীর্ণ এলাকা",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.821694,
            "lng": 89.5564
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "বহু বাঙালি (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many Bengalis (number unknown)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল – মে ১৯৭১",
          "dateDisplayEn": "April – May 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "dalilpatra-vol8",
            "daily-bangla-1972-02-15"
          ]
        },
        {
          "id": "khulna-rail-colony-pond",
          "name": "Rail Colony Pond Killing Field",
          "nameBn": "রেল কলোনি সংলগ্ন ডোবা বধ্যভূমি",
          "location": "Large pond in front of the Ashiani Hotel, adjacent to the Rail Colony, Khulna city",
          "locationBn": "খুলনা শহর, রেল কলোনি সংলগ্ন আশিয়ানি হোটেলের সামনের বড় ডোবা",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.84905,
            "lng": 89.53413
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "বহু বাঙালি (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many Bengalis (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "dalilpatra-vol8",
            "daily-sangbad-1972-02-15"
          ]
        },
        {
          "id": "khulna-forest-ghat-killing-field",
          "name": "Forest Ghat Killing Field",
          "nameBn": "ফরেস্ট ঘাট বধ্যভূমি",
          "location": "Forest Ghat behind the Judge Court (behind the District Judge's residence), riverbank, Khulna city",
          "locationBn": "খুলনা শহর, জজকোর্টের পেছনে (জেলা জজের বাসার ঠিক পেছনে) ফরেস্ট ঘাট, নদীতীর",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.814623,
            "lng": 89.570418
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "প্রতি রাতে অন্তত ২০ জন বলে ধারণা করা হয় (মোট সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Believed to be at least 20 per night (total unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "dalilpatra-vol8",
            "daily-bangla-1972-02-12"
          ]
        },
        {
          "id": "khulna-gallamari-killing-field",
          "name": "Gallamari (Khulna Radio Station) Killing Field",
          "nameBn": "গল্লামারি বধ্যভূমি (খুলনা বেতারকেন্দ্র)",
          "location": "Gallamari, west of Khulna city, about 1.5 miles from the city centre; Khulna Radio Station building (now old administrative building of Khulna University), Gallamari beel and riverbank",
          "locationBn": "গল্লামারী, খুলনা শহরের পশ্চিমে, শহরের কেন্দ্রস্থল থেকে প্রায় দেড় মাইল; খুলনা বেতারকেন্দ্র ভবন (বর্তমান খুলনা বিশ্ববিদ্যালয়ের পুরনো প্রশাসনিক ভবন), গল্লামারী বিল ও নদীতীর",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.800395,
            "lng": 89.541152
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "হাজার হাজার মানুষ (সঠিক সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Thousands of people (exact number unknown)",
          "date": "1971",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "March – December 1971",
          "sources": [
            "gyankosh-vol3",
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "khulna-custom-ghat-killing-field",
          "name": "Custom Ghat (Customs Ghat) Killing Field",
          "nameBn": "কাষ্টমঘাট (কাস্টমস ঘাট) বধ্যভূমি",
          "location": "Customs Ghat on the bank of the Rupsha River, in front of the Pakistani army headquarters, Khulna city",
          "locationBn": "খুলনা শহর, রূপসা নদীর তীরে কাস্টমস ঘাট, পাকিস্তানিদের সদর দপ্তরের সামনে",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.84905,
            "lng": 89.53413
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অজানা সংখ্যক বাঙালি",
          "casualtiesDisplayEn": "Unknown number of Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-bangla-1972-01-29"
          ]
        },
        {
          "id": "khulna-crescent-jute-mill",
          "name": "Crescent Jute Mill Killing Field",
          "nameBn": "ক্রিসেন্ট জুট মিল বধ্যভূমি",
          "location": "Crescent Jute Mill, Khalishpur, on a bend of the Bhairab River (jute godown, riverside quarters)",
          "locationBn": "ক্রিসেন্ট জুট মিল, খালিশপুর, ভৈরব নদীর বাঁকে (পাটের গুদাম ও নদীসংলগ্ন কোয়ার্টার)",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.866285,
            "lng": 89.547161
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualtiesDisplayBn": "অসংখ্য মানুষ (সঠিক সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Countless people (exact number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-bangla-1972-01-29",
            "daily-bangla-1972-02-12"
          ]
        },
        {
          "id": "khulna-kantapur-killing-field",
          "name": "Kantapur (Chilmari) Killing Field",
          "nameBn": "কান্তপুর (চিলমারী) বধ্যভূমি",
          "location": "Chilmari, Kantapur, on the outskirts of Khulna city (upazila not stated in source; existing Rupsha assignment kept)",
          "locationBn": "কান্তপুরের চিলমারী, খুলনা শহরের উপকণ্ঠ (সূত্রে উপজেলা উল্লেখ নেই; পূর্বের রূপসা নির্ধারণ বহাল)",
          "adm3Pcode": "BGD.004.005.008",
          "upazila": "Rupsa",
          "upazilaBn": "রূপসা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.81903,
            "lng": 89.60782
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "বহু নরনারী (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many men and women (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (১৯৭২-এ বধ্যভূমি আবিষ্কৃত)",
          "dateDisplayEn": "1971 (site found in 1972)",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-01-29"
          ]
        },
        {
          "id": "khulna-charerhat-killing-field",
          "name": "Charerhat Killing Field (launch passengers massacre)",
          "nameBn": "চরেরহাট বধ্যভূমি",
          "location": "Charerhat, on the riverbank across from Khulna city, on the launch route from Daulatpur",
          "locationBn": "চরেরহাট, খুলনা শহরের অপর পাড়ে নদীতীর, দৌলতপুর থেকে খুলনাগামী লঞ্চপথে",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.850819,
            "lng": 89.554472
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 500,
          "casualtiesDisplayBn": "প্রায় ৫০০ জন",
          "casualtiesDisplayEn": "About 500",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১",
          "dateDisplayEn": "April 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "mia-mahanagari-khulna",
            "daily-bangla-1972-02-17"
          ]
        },
        {
          "id": "khulna-platinum-jute-mill",
          "name": "Platinum Jute Mill Killing Field",
          "nameBn": "প্লাটিনাম জুট মিল বধ্যভূমি",
          "location": "Platinum Jute Mill (mill boiler), Khulna city",
          "locationBn": "প্লাটিনাম জুট মিল (মিলের বয়লার), খুলনা শহর",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.861325,
            "lng": 89.548023
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 56,
          "casualtiesDisplayBn": "অন্তত ৫৬ জন",
          "casualtiesDisplayEn": "At least 56",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "khulna-newsprint-mill",
          "name": "Newsprint Mill Killing Field & Mass Grave",
          "nameBn": "নিউজপ্রিন্ট মিল বধ্যভূমি ও গণকবর",
          "location": "Khulna Newsprint Mill and its colony, Khalishpur, beside PNS Titumir naval base on the Bhairab River",
          "locationBn": "খালিশপুর, খুলনা নিউজপ্রিন্ট মিল ও মিল কলোনি, ভৈরব নদীতীরে নৌঘাঁটি পিএনএস তিতুমীরের পাশে",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.860421,
            "lng": 89.54441
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 7,
          "casualtiesDisplayBn": "বহু শ্রমিক (একদিনেই প্রায় শখানেক বলে উল্লেখ)",
          "casualtiesDisplayEn": "Many workers (about a hundred on one day, per one account)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মার্চ-পরবর্তী)",
          "dateDisplayEn": "1971 (after March)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-bangla-1972-01-10",
            "daily-bangla-1972-02-03",
            "daily-purbodesh-1972-01-29"
          ]
        },
        {
          "id": "khulna-chuknagar-massacre",
          "name": "Chuknagar Massacre Site",
          "nameBn": "চুকনগর বধ্যভূমি (চুকনগর গণহত্যা)",
          "location": "Chuknagar, on the bank of the Bhadra River, about 32 km west of Khulna city, Dumuria thana",
          "locationBn": "চুকনগর, ভদ্রা নদীর তীরে, খুলনা শহর থেকে প্রায় ৩২ কিলোমিটার পশ্চিমে, ডুমুরিয়া থানা",
          "adm3Pcode": "BGD.004.005.003",
          "upazila": "Dumuria",
          "upazilaBn": "ডুমুরিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.840709,
            "lng": 89.296211
          },
          "precision": "exact",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 10000,
          "casualtiesDisplayBn": "আনুমানিক ৬,০০০–১০,০০০ জন নিহত বলে ধারণা করা হয়",
          "casualtiesDisplayEn": "Estimated 6,000–10,000 killed",
          "date": "1971-05-20",
          "dateDisplayBn": "২০ মে ১৯৭১",
          "dateDisplayEn": "20 May 1971",
          "note": "Considered one of the largest single-day massacres",
          "sources": [
            "mia-bagerhater-itihas-v2",
            "hasan-2001",
            "muktijuddho-kosh-vol2",
            "biswas-muktijuddhe-khulna-o-chuadanga",
            "mia-mahanagari-khulna"
          ]
        },
        {
          "id": "khulna-sholua-bazar-killing-field",
          "name": "Sholua Bazar Killing Field",
          "nameBn": "শলুয়া বাজার বধ্যভূমি",
          "location": "Sholua Bazar, Rangpur village, near Daulatpur (upazila not stated in source; existing Dumuria assignment kept)",
          "locationBn": "শলুয়া বাজার, রংপুর গ্রাম, দৌলতপুরের কাছে (সূত্রে উপজেলা উল্লেখ নেই; পূর্বের ডুমুরিয়া নির্ধারণ বহাল)",
          "adm3Pcode": "BGD.004.005.003",
          "upazila": "Dumuria",
          "upazilaBn": "ডুমুরিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.868069,
            "lng": 89.479122
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য বাঙালি (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Countless Bengalis (number unknown)",
          "date": "1971-04",
          "dateDisplayBn": "১ বৈশাখ ১৩৭৮ বঙ্গাব্দ (এপ্রিল ১৯৭১)",
          "dateDisplayEn": "1 Baishakh 1378 BS (April 1971)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "khulna-azgara-killing-field",
          "name": "Azgara Killing Field",
          "nameBn": "আজগড়া বধ্যভূমি",
          "location": "Azgara, about 3 km north of Khulna city (upazila not stated in source; existing Rupsha assignment kept)",
          "locationBn": "আজগড়া, খুলনা শহর থেকে প্রায় ৩ কিলোমিটার উত্তরে (সূত্রে উপজেলা উল্লেখ নেই; পূর্বের রূপসা নির্ধারণ বহাল)",
          "adm3Pcode": "BGD.004.005.008",
          "upazila": "Rupsa",
          "upazilaBn": "রূপসা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.81903,
            "lng": 89.60782
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য মানুষ (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Countless people (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "sindaini-ekattorer-khulnar-gonokobor-o-badhyabhumi"
          ]
        },
        {
          "id": "khulna-sener-bazar-killing-field",
          "name": "Sener Bazar Killing Field",
          "nameBn": "সেনের বাজার বধ্যভূমি",
          "location": "Sener Bazar, Rupsha upazila, across the river from the Jail Ghat, about 3 km from Khulna city",
          "locationBn": "রূপসা উপজেলার সেনের বাজার, খুলনা শহরের জেলখানা ঘাটের অপর পারে, শহর থেকে ৩ কিলোমিটার দূরে",
          "adm3Pcode": "BGD.004.005.008",
          "upazila": "Rupsa",
          "upazilaBn": "রূপসা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.821241,
            "lng": 89.569085
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "বহু মানুষ (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many people (number unknown)",
          "date": "1971-05-01",
          "dateDisplayBn": "১ মে ১৯৭১",
          "dateDisplayEn": "1 May 1971",
          "sources": [
            "sindaini-ekattorer-khulnar-gonokobor-o-badhyabhumi"
          ]
        },
        {
          "id": "khulna-paikgacha-killing-field",
          "name": "Paikgacha Killing Field (Silemanpur, Solua Muchipara, Baroari Bazar)",
          "nameBn": "পাইকগাছা বধ্যভূমি",
          "location": "Various places in Paikgachha thana, including Silemanpur, Solua Muchipara and Baroari Bazar",
          "locationBn": "পাইকগাছা থানার বিভিন্ন স্থান — সিলেমানপুর, সলুয়ার মুচিপাড়া ও বারোয়াড়ি বাজার",
          "adm3Pcode": "BGD.004.005.006",
          "upazila": "Paikgachha",
          "upazilaBn": "পাইকগাছা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.58935,
            "lng": 89.31897
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ (গুরুপদর পরিবারের ৫ জনসহ)",
          "casualtiesDisplayEn": "Many people (including 5 members of Gurupada's family)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "sindaini-ekattorer-khulnar-gonokobor-o-badhyabhumi"
          ]
        },
        {
          "id": "khulna-helipad-killing-field",
          "name": "Helipad (Helipad by Circuit House) Killing Field",
          "nameBn": "হেলিপোর্ট বধ্যভূমি",
          "location": "Helipad in front of the Judge Court, adjacent to the Circuit House, Khulna city",
          "locationBn": "খুলনা শহর, সার্কিট হাউসসংলগ্ন জজকোর্টের সামনের হেলিপোর্ট",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.81357,
            "lng": 89.57027
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "বহু মানুষ (একবারে ১০ জনকে হত্যার বিবরণসহ)",
          "casualtiesDisplayEn": "Many people (including one recorded killing of 10)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-peoples-jute-mill-killing-field",
          "name": "People's Jute Mill Massacre & Killing Field",
          "nameBn": "পিপলস জুট মিল গণহত্যা ও বধ্যভূমি",
          "location": "People's Jute Mill, Khalishpur, on the Bhairab River, Khulna city",
          "locationBn": "খালিশপুর, ভৈরব নদীতীরে পিপলস জুট মিল, খুলনা শহর",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.860421,
            "lng": 89.54441
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অজানা সংখ্যক শ্রমিক-কর্মচারী ও পরিবারের সদস্য",
          "casualtiesDisplayEn": "Unknown number of workers, staff and family members",
          "date": "1971-03-26",
          "dateDisplayBn": "২৬ মার্চ ১৯৭১ থেকে",
          "dateDisplayEn": "From 26 March 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-station-road-godown-mass-grave",
          "name": "Station Road (Rail Road) Godown Mass Grave",
          "nameBn": "স্টেশন রোড (রেল রোড) গুদাম গণকবর",
          "location": "Abandoned godown on Station Road / Rail Road near the railway station and rail colony, Khulna city",
          "locationBn": "খুলনা শহর, রেলস্টেশন ও রেল কলোনির কাছে স্টেশন রোড/রেল রোডের পরিত্যক্ত গুদাম",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.84905,
            "lng": 89.53413
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "বহু মানুষ (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many people (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (বিমান হামলার সময়কাল)",
          "dateDisplayEn": "1971 (during the period of air raids)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-shikarpara-killing-field",
          "name": "Shikarpara Killing Field",
          "nameBn": "শিকারপাড়া বধ্যভূমি",
          "location": "Shikarpara area, near the railway station, Khulna city",
          "locationBn": "খুলনা শহর, রেলস্টেশনের আশপাশের শিকারপাড়া এলাকা",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.84905,
            "lng": 89.53413
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "বহু মানুষ (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many people (number unknown)",
          "date": "1971",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১ (যুদ্ধের নয় মাস)",
          "dateDisplayEn": "March – December 1971 (nine months of war)",
          "sources": [
            "biswas-2000",
            "daily-bangla-1972-01-29",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-ferighat-killing-field",
          "name": "Ferry Ghat (Ferighat) Killing Field",
          "nameBn": "ফেরিঘাট বধ্যভূমি",
          "location": "Ferry ghat area, Khulna city",
          "locationBn": "খুলনা শহর, ফেরিঘাট এলাকা",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.801754,
            "lng": 89.581474
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অজানা সংখ্যক লঞ্চ-স্টিমারযাত্রী",
          "casualtiesDisplayEn": "Unknown number of launch and steamer passengers",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "dalilpatra-vol8",
            "daily-sangbad-1972-02-15",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-goalkhali-killing-field",
          "name": "Goalkhali Killing Field",
          "nameBn": "গোয়ালখালী বধ্যভূমি",
          "location": "Goalkhali village, Khalishpur, north of the BDR sub-sector HQ and Navy Colony, Khulna city",
          "locationBn": "খালিশপুরের গোয়ালখালী গ্রাম, বিডিআর সাব-সেক্টর হেডকোয়ার্টার ও নেভি কলোনির উত্তর পাশে, খুলনা শহর",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.854851,
            "lng": 89.533453
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "বহু মানুষ (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many people (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "khulna-khalishpur-water-tank-killing-field",
          "name": "Khalishpur Housing Water Tank Killing Field",
          "nameBn": "খালিশপুর হাউজিং পানির ট্যাঙ্ক বধ্যভূমি",
          "location": "Open ground around the water tank west of the old zamindar house beside Bhashani Bidyapith, Khalishpur Housing, Khulna city",
          "locationBn": "খুলনা শহর, খালিশপুর হাউজিং, ভাসানী বিদ্যাপীঠের পাশে পুরানো জমিদার বাড়ির পশ্চিমের মাঠে পানির ট্যাঙ্ক ও আশপাশ",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.84905,
            "lng": 89.53413
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "বহু মানুষ (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many people (number unknown)",
          "date": "1971-03",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১ (২৮ মার্চের পর)",
          "dateDisplayEn": "March – December 1971 (after 28 March)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-goalpara-power-house-mass-grave",
          "name": "Goalpara Power House Mass Grave",
          "nameBn": "গোয়ালপাড়া পাওয়ার হাউজ গণকবর",
          "location": "Gate of Goalpara Power House (power station west of People's Jute Mills), Khalishpur, Khulna city",
          "locationBn": "খুলনা শহর, খালিশপুর, গোয়ালপাড়া পাওয়ার হাউজ (পিপলস জুট মিলসের পশ্চিমের বিদ্যুৎকেন্দ্র) গেট",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.818928,
            "lng": 89.558175
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বেশ কিছু অজ্ঞাতপরিচয় ব্যক্তি",
          "casualtiesDisplayEn": "A number of unidentified people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (ডিসেম্বরে মুক্তির পর কঙ্কাল উদ্ধার)",
          "dateDisplayEn": "1971 (remains found after liberation in December)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-khalishpur-sromik-moydan-pond",
          "name": "Khalishpur Sromik Moydan Pond Killing Field",
          "nameBn": "খালিশপুর শ্রমিক ময়দান ডোবা বধ্যভূমি",
          "location": "Abandoned pond beside Khalishpur Sromik Moydan (workers' ground), Khalishpur, Khulna city",
          "locationBn": "খুলনা শহর, খালিশপুর শ্রমিক ময়দানের পাশের পরিত্যক্ত ডোবা",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.860421,
            "lng": 89.54441
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Countless (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-notun-rastar-mor-massacre",
          "name": "Notun Rastar Mor Killing Site",
          "nameBn": "নতুন রাস্তার মোড় গণহত্যা ও গণকবর",
          "location": "Notun Rastar Mor, beside the Jashore–Khulna road at the junction of Khalishpur and Pabla, Khulna city",
          "locationBn": "খুলনা শহর, যশোর-খুলনা সড়কের পাশে খালিশপুর ও পাবলার সংযোগস্থলে নতুন রাস্তার মোড়",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.862746,
            "lng": 89.52998
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজানা সংখ্যক বাসযাত্রী ও পথচারী",
          "casualtiesDisplayEn": "Unknown number of bus passengers and passers-by",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-pabla-duck-farm-mass-grave",
          "name": "Pabla Government Duck Breeding Farm Mass Grave",
          "nameBn": "পাবলা সরকারি হাঁস প্রজনন খামার গণকবর",
          "location": "Pabla Government Duck Breeding Farm (army camp), south side of the Jashore–Khulna highway near Notun Rastar Mor, Pabla (upazila not stated in source; city corporation assigned provisionally)",
          "locationBn": "পাবলা সরকারি হাঁস প্রজনন খামার (সেনাক্যাম্প), যশোর-খুলনা মহাসড়কের দক্ষিণ পাশে, নতুন রাস্তার মোড়ের সন্নিকটে (সূত্রে উপজেলা উল্লেখ নেই; সিটি কর্পোরেশন অস্থায়ীভাবে নির্ধারিত)",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.84905,
            "lng": 89.53413
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অজানা সংখ্যক মানুষ",
          "casualtiesDisplayEn": "Unknown number of people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-daulatpur-bazar-ghat-killing-field",
          "name": "Daulatpur Bazar Ghat (Panchashi Bhaban) Torture Centre & Killing Field",
          "nameBn": "দৌলতপুর বাজার ঘাট নির্যাতন কেন্দ্র ও বধ্যভূমি",
          "location": "Daulatpur Bazar kheya ghat beside the Panchashi Bhaban (Razakar camp), Bhairab riverbank, Daulatpur thana, Khulna city",
          "locationBn": "খুলনা মহানগরীর দৌলতপুর থানা, ভৈরব নদীতীরে দৌলতপুর বাজারের খেয়াঘাট, পানচাষী ভবনের (রাজাকার ক্যাম্প) পাশে",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.87127,
            "lng": 89.52571
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অজানা (কোনো পরিসংখ্যান নেই)",
          "casualtiesDisplayEn": "Unknown (no count exists)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (২৯ জুলাই বাবর ও জাকিরকে অপহরণ)",
          "dateDisplayEn": "1971 (Babar and Zakir abducted on 29 July)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-durjanimahal-massacre",
          "name": "Durjanimahal Massacre Site",
          "nameBn": "দুর্জনীমহল বধ্যভূমি",
          "location": "Durjanimahal, Khulna (upazila not stated in source; city corporation assigned provisionally)",
          "locationBn": "দুর্জনীমহল, খুলনা (সূত্রে উপজেলা উল্লেখ নেই; সিটি কর্পোরেশন অস্থায়ীভাবে নির্ধারিত)",
          "adm3Pcode": "BGD.004.005.010",
          "upazila": "Khulna City Corporation",
          "upazilaBn": "খুলনা সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.84905,
            "lng": 89.53413
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু নারী, পুরুষ ও শিশু (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many men, women and children (number unknown)",
          "date": "1971-05-07",
          "dateDisplayBn": "৭ মে ১৯৭১",
          "dateDisplayEn": "7 May 1971",
          "sources": [
            "sindaini-ekattorer-khulnar-gonokobor-o-badhyabhumi"
          ]
        },
        {
          "id": "khulna-sholgatia-killing-field",
          "name": "Sholgatia (Panchanan Tala Cremation Ground) Killing Field",
          "nameBn": "শোলগাতিয়া বধ্যভূমি (পঞ্চানন তলা মহাশ্মশান)",
          "location": "Beside Panchanan Tala Mahashmashan (cremation ground), north of the Sholgatia ferry on the Bhadra River, Rudaghara union, Dumuria",
          "locationBn": "ডুমুরিয়া উপজেলার রুদাঘরা ইউনিয়ন, শোলগাতিয়া, ভদ্রা নদীর খেয়ার উত্তরে পঞ্চানন তলা মহাশ্মশান-সংলগ্ন স্থান",
          "adm3Pcode": "BGD.004.005.003",
          "upazila": "Dumuria",
          "upazilaBn": "ডুমুরিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.80633,
            "lng": 89.41773
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 27,
          "casualtiesDisplayBn": "বহু মানুষ; ২৭ জনের নাম জানা গেছে",
          "casualtiesDisplayEn": "Many people; 27 identified by name",
          "date": "1971-07-14",
          "dateDisplayBn": "১৪ জুলাই ১৯৭১ (জুন – নভেম্বর ১৯৭১ জুড়ে হত্যাকাণ্ড)",
          "dateDisplayEn": "14 July 1971 (killings from June to November 1971)",
          "sources": [
            "gyankosh-vol10"
          ]
        },
        {
          "id": "khulna-pipraile-charabari-ghat-killing-field",
          "name": "Pipraile Charabari Ghat Killing Field",
          "nameBn": "পিঁপরাইল চারাবাড়ি ঘাট বধ্যভূমি",
          "location": "Charabari Ghat on Pipraile canal near the Jamira Bazar Razakar camp, beside Pipraile village, Union No. 3, Phultala",
          "locationBn": "ফুলতলা উপজেলার ৩নং ইউনিয়ন, পিঁপরাইল গ্রামের পাশে পিঁপরাইল খালের চারাবাড়ি ঘাট, জামিরা বাজার রাজাকার ক্যাম্পের কাছে",
          "adm3Pcode": "BGD.004.005.007",
          "upazila": "Phultala",
          "upazilaBn": "ফুলতলা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.97355,
            "lng": 89.47457
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 100,
          "casualtiesDisplayBn": "শত শত মানুষ; একটি ঘটনাতেই শতাধিক যুবক",
          "casualtiesDisplayEn": "Hundreds; over 100 young men in a single massacre",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১ (ধামালিয়ার যুবকদের হত্যা আগস্ট-পরবর্তী)",
          "dateDisplayEn": "April – December 1971 (Dhamalia youths killed after August)",
          "sources": [
            "gyankosh-vol5",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-atra-mass-grave",
          "name": "Atra (Alim Jute Mills / Srinath School) Mass Grave",
          "nameBn": "আটরা বধ্যভূমি ও গণকবর",
          "location": "Abandoned plot by a former date-palm grove south of Atra Srinath Secondary School, inside the Alim Jute Mills area, Atra industrial area beside the Khulna–Jashore road, Phultala",
          "locationBn": "ফুলতলা, খুলনা-যশোর রোড-সংলগ্ন আটরা শিল্প এলাকা, আলীম জুট মিলস এলাকার ভেতরে আটরা শ্রীনাথ মাধ্যমিক বিদ্যালয়ের দক্ষিণে খেজুর বাগানের পাশের পরিত্যক্ত স্থান",
          "adm3Pcode": "BGD.004.005.007",
          "upazila": "Phultala",
          "upazilaBn": "ফুলতলা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.935539,
            "lng": 89.488392
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 30,
          "casualtiesDisplayBn": "প্রায় ৩০ জন (গণকবরে); এলাকায় আরও বহু",
          "casualtiesDisplayEn": "About 30 (in the mass grave); many more in the area",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol1"
          ]
        },
        {
          "id": "khulna-deyara-massacre",
          "name": "Deyara Massacre & Mass Grave",
          "nameBn": "দেয়াড়া গণহত্যা ও গণকবর",
          "location": "Deyara village, Dighalia thana",
          "locationBn": "দিঘলিয়া থানার দেয়াড়া গ্রাম",
          "adm3Pcode": "BGD.004.005.004",
          "upazila": "Dighalia",
          "upazilaBn": "দিঘলিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.99083,
            "lng": 89.56713
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 9,
          "casualtiesDisplayBn": "৯ জন (আজিম বিহারিসহ)",
          "casualtiesDisplayEn": "9 (including Azim Bihari)",
          "date": "1971-08",
          "dateDisplayBn": "আগস্ট ১৯৭১ (মাসের শেষ দিকে)",
          "dateDisplayEn": "Late August 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-nikeripara-mosque-mass-grave",
          "name": "Nikeripara Mosque Mass Grave (Barakpur Razakar Camp)",
          "nameBn": "নিকেরীপাড়া মসজিদ গণকবর (বারাকপুর রাজাকার ক্যাম্প)",
          "location": "Beside Nikeripara Mosque, Dighalia thana, across the Bhairab from Khalishpur/Daulatpur (Razakar camp at Barakpur village)",
          "locationBn": "দিঘলিয়া থানা, খালিশপুর ও দৌলতপুরের বিপরীতে ভৈরব নদীর অপর তীর, নিকেরীপাড়া মসজিদের পাশে (রাজাকার ক্যাম্প বারাকপুর গ্রামে)",
          "adm3Pcode": "BGD.004.005.004",
          "upazila": "Dighalia",
          "upazilaBn": "দিঘলিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.91887,
            "lng": 89.51902
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 6,
          "casualtiesDisplayBn": "৬-৭ জন অজ্ঞাতপরিচয় ব্যক্তি",
          "casualtiesDisplayEn": "6–7 unidentified people",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিলের শেষ দিক, ১৯৭১",
          "dateDisplayEn": "Late April 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-ranai-bakultala-killing-field",
          "name": "Ranai Bakultala Killing Field",
          "nameBn": "রাণাই বকুলতলা বধ্যভূমি",
          "location": "Bakultala, Ranai village, beside the Kharnia–Shahapur road on the bank of the Bhadra River, Dumuria thana",
          "locationBn": "ডুমুরিয়া থানা, খর্ণিয়া-শাহাপুর সড়কের পাশে ভদ্রা নদীর তীরে রাণাই গ্রামের বকুলতলা",
          "adm3Pcode": "BGD.004.005.003",
          "upazila": "Dumuria",
          "upazilaBn": "ডুমুরিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.80633,
            "lng": 89.41773
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজানা (নিহত সকলের পরিচয় উদ্ধার হয়নি)",
          "casualtiesDisplayEn": "Unknown (not all victims identified)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মে মাসের পর)",
          "dateDisplayEn": "1971 (after May)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "khulna-kharnia-kheyaghat-killing-field",
          "name": "Kharnia Kheyaghat Killing Field",
          "nameBn": "খর্ণিয়া খেয়াঘাট বধ্যভূমি",
          "location": "Kharnia kheyaghat (ferry ghat), Dumuria thana",
          "locationBn": "ডুমুরিয়া থানা, খর্ণিয়া খেয়াঘাট",
          "adm3Pcode": "BGD.004.005.003",
          "upazila": "Dumuria",
          "upazilaBn": "ডুমুরিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.80633,
            "lng": 89.41773
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজানা (নিহত সকলের পরিচয় উদ্ধার হয়নি)",
          "casualtiesDisplayEn": "Unknown (not all victims identified)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মে মাসের পর)",
          "dateDisplayEn": "1971 (after May)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        }
      ]
    },
    {
      "id": 8,
      "adm2Pcode": "BGD.007.002",
      "bbsCode": "BD5532",
      "adm1Pcode": "BGD.007",
      "name": "Gaibandha",
      "nameBn": "গাইবান্ধা",
      "division": "Rangpur",
      "divisionBn": "রংপুর",
      "centroid": {
        "lng": 89.53137,
        "lat": 25.30649
      },
      "siteCount": 15,
      "enrichedCount": 15,
      "sites": [
        {
          "id": "gaibandha-stadium-killing-field",
          "name": "Helal Park Killing Field & Torture Centre (Gaibandha Stadium)",
          "nameBn": "হেলাল পার্ক বধ্যভূমি ও নির্যাতনকেন্দ্র (গাইবান্ধা স্টেডিয়াম)",
          "location": "Helal Park — present Shah Abdul Hamid Stadium and the Kafil Shah godown to its south, 350 m south of Dakbangla Road, Gaibandha town",
          "locationBn": "হেলাল পার্ক — বর্তমান শাহ আব্দুল হামিদ স্টেডিয়াম ও এর দক্ষিণে কফিল শাহের গুদাম, ডাকবাংলো রোড থেকে ৩৫০ মিটার দক্ষিণে, গাইবান্ধা শহর",
          "adm3Pcode": "BGD.007.002.002",
          "upazila": "Gaibandha Sadar",
          "upazilaBn": "গাইবান্ধা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.324551,
            "lng": 89.544166
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 8,
          "casualties": 500,
          "casualtiesDisplayBn": "৫০০-এর বেশি (একটি স্থানীয় সংকলনে হাজারেরও বেশি)",
          "casualtiesDisplayEn": "500+ (one local compilation: over 1,000)",
          "date": "1971",
          "dateDisplayBn": "১৭ এপ্রিল – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "17 April – December 1971",
          "sources": [
            "gyankosh-vol10",
            "abraham-uttar-ranangane",
            "muktijuddho-kosh-vol2",
            "gaibandha-foundation-itihas-o-oitijhya",
            "rahman-ekattore-gaibandha",
            "haq-amar-upolobdhite-muktijuddhe-gaibandha"
          ]
        },
        {
          "id": "gaibandha-saghata-sujalpur",
          "name": "Sujalpur Primary School Ground Killing Field",
          "nameBn": "সুজালপুর প্রাইমারি স্কুল মাঠ বধ্যভূমি",
          "location": "Sujalpur Government Primary School ground (the madrasa ground in 1971), Sujalpur, Saghata",
          "locationBn": "সুজালপুর সরকারি প্রাথমিক বিদ্যালয় মাঠ (১৯৭১-এ মাদ্রাসা মাঠ), সুজালপুর, সাঘাটা",
          "adm3Pcode": "BGD.007.002.006",
          "upazila": "Saghata",
          "upazilaBn": "সাঘাটা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.11736,
            "lng": 89.57392
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 6,
          "casualtiesDisplayBn": "৬–৮ জন",
          "casualtiesDisplayEn": "6–8",
          "date": "1971-12-06",
          "dateDisplayBn": "৬ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "6 December 1971",
          "sources": [
            "songramernotebook",
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "gaibandha-kamarjani-killing-field",
          "name": "Kamarjani Bazar Killing Field & Mass Grave",
          "nameBn": "কামারজানি বাজার বধ্যভূমি ও গণকবর",
          "location": "Kamarjani Bazar, right-hand side of the road entering from Dariapur (now a sawmill); 1971 army camp at Kamarjani High School, Brahmaputra bank",
          "locationBn": "কামারজানি বাজার, দাড়িয়াপুর হয়ে বাজারে ঢোকার পথে ডান ধারে (বর্তমানে কাঠ চেরাই কল); ’৭১-এ কামারজানি হাইস্কুলে সেনা ক্যাম্প, ব্রহ্মপুত্র নদের তীর",
          "adm3Pcode": "BGD.007.002.002",
          "upazila": "Gaibandha Sadar",
          "upazilaBn": "গাইবান্ধা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.364973,
            "lng": 89.650038
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অসংখ্য (মে মাসে এক দিনে মুক্তিযোদ্ধা তোফাজ্জেল হোসেনসহ ১০ জন)",
          "casualtiesDisplayEn": "Countless (10, including freedom fighter Tofazzel Hossain, on one day in May)",
          "date": "1971-05",
          "dateDisplayBn": "মে ১৯৭১ থেকে (ক্যাম্প স্থাপনের পর)",
          "dateDisplayEn": "From May 1971 (after the camp was set up)",
          "sources": [
            "songramernotebook",
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "gaibandha-gobindaganj-katakhali",
          "name": "Katakhali Bridge Killing Field & Mass Grave",
          "nameBn": "কাটাখালী ব্রিজ বধ্যভূমি ও গণকবর",
          "location": "Beside Katakhali Bridge over the Karatoya on the Rangpur–Bogura highway, near Gobindaganj upazila HQ",
          "locationBn": "গোবিন্দগঞ্জ উপজেলা সদরের নিকটে রংপুর-বগুড়া মহাসড়কে করতোয়া নদীর ওপর কাটাখালী ব্রিজের পাশে",
          "adm3Pcode": "BGD.007.002.003",
          "upazila": "Gobindaganj",
          "upazilaBn": "গোবিন্দগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.174184,
            "lng": 89.389486
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 500,
          "casualtiesDisplayBn": "প্রায় ৫০০-এর বেশি (স্বাধীনতার পর শতাধিক মাথার খুলি পাওয়া যায়)",
          "casualtiesDisplayEn": "About 500+ (over 100 skulls found after liberation)",
          "date": "1971",
          "dateDisplayBn": "২৭ মার্চ – ১১ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "27 March – 11 December 1971",
          "sources": [
            "gyankosh-vol2",
            "abraham-uttar-ranangane",
            "songramernotebook"
          ]
        },
        {
          "id": "gaibandha-fulchhari-killing-field",
          "name": "Fulchhari Killing Field & Mass Grave",
          "nameBn": "ফুলছড়ি বধ্যভূমি ও গণকবর",
          "location": "West bank of the Brahmaputra beside the 1971 army camp at the TTDC complex and CO (Development) office near Tistamukh Ghat, Fulchhari thana HQ",
          "locationBn": "ফুলছড়ি থানা সদরে তিস্তামুখ ঘাটের নিকটবর্তী টিটিডিসি কমপ্লেক্স ও সার্কেল অফিসার (উন্নয়ন)-এর কার্যালয়ের সেনা ক্যাম্পের পাশে, ব্রহ্মপুত্র নদের পশ্চিম তীর",
          "adm3Pcode": "BGD.007.002.001",
          "upazila": "Fulchhari",
          "upazilaBn": "ফুলছড়ি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.31607,
            "lng": 89.6128
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 1000,
          "casualtiesDisplayBn": "সহস্রাধিক",
          "casualtiesDisplayEn": "1,000+",
          "date": "1971",
          "dateDisplayBn": "১৮ এপ্রিল – ২ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "18 April – 2 December 1971",
          "sources": [
            "gyankosh-vol6",
            "abraham-uttar-ranangane",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "gaibandha-fulchhari-railway-mass-grave",
          "name": "Fulchhari Railway Line Mass Grave",
          "nameBn": "ফুলছড়ি রেললাইন গণকবর",
          "location": "Beside the railway line, Fulchhari",
          "locationBn": "রেললাইনের ধারে, ফুলছড়ি",
          "adm3Pcode": "BGD.007.002.001",
          "upazila": "Fulchhari",
          "upazilaBn": "ফুলছড়ি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.31607,
            "lng": 89.6128
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 300,
          "casualtiesDisplayBn": "প্রায় ৩০০–৪০০ জন",
          "casualtiesDisplayEn": "About 300–400",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "gaibandha-ramchandrapur-killing-field",
          "name": "Ramchandrapur Killing Field",
          "nameBn": "রামচন্দ্রপুর বধ্যভূমি",
          "location": "Ramchandrapur, Palashbari (upazila as given in S. M. Abraham's district list)",
          "locationBn": "রামচন্দ্রপুর, পলাশবাড়ী (এস এম আব্রাহামের জেলা তালিকা অনুযায়ী)",
          "adm3Pcode": "BGD.007.002.004",
          "upazila": "Palashbari",
          "upazilaBn": "পলাশবাড়ী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.2757,
            "lng": 89.35385
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য (৫৬ জন সংখ্যালঘু শহিদের আংশিক নামতালিকা)",
          "casualtiesDisplayEn": "Countless (partial list of 56 minority victims)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "gaibandha-sundarganj-co-office-killing-field",
          "name": "Sundarganj CO Office Camp & Thana Killing Field",
          "nameBn": "সুন্দরগঞ্জ সিও অফিস ও থানা বধ্যভূমি",
          "location": "Circle Officer (Development) office camp, Sundarganj thana HQ; burials at nearby Goyaler Ghat and at the site of the present Shaheed Minar",
          "locationBn": "সুন্দরগঞ্জ থানা সদরে সার্কেল অফিসার (উন্নয়ন)-এর কার্যালয়ের ক্যাম্প; পার্শ্ববর্তী গোয়ালের ঘাট ও বর্তমান শহীদ মিনারের স্থলে মাটিচাপা",
          "adm3Pcode": "BGD.007.002.007",
          "upazila": "Sundarganj",
          "upazilaBn": "সুন্দরগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.56697,
            "lng": 89.52277
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 100,
          "casualtiesDisplayBn": "কমপক্ষে ১০০ থেকে ৫ শতাধিক",
          "casualtiesDisplayEn": "At least 100 to 500+",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – নভেম্বর ১৯৭১ (অক্টোবরের পর চেয়ারম্যান-মেম্বার হত্যা)",
          "dateDisplayEn": "April – November 1971 (chairmen and members killed after October)",
          "sources": [
            "gyankosh-vol10",
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "gaibandha-lalchamar-killing-field",
          "name": "Lal Chamar Embankment Killing Field",
          "nameBn": "লাল চামার বধ্যভূমি",
          "location": "Under the embankment at Lal Chamar, Brahmaputra–Teesta confluence, Sundarganj",
          "locationBn": "ব্রহ্মপুত্র-তিস্তার মোহনায় লাল চামার নামক স্থানে বাঁধের নিচে, সুন্দরগঞ্জ",
          "adm3Pcode": "BGD.007.002.007",
          "upazila": "Sundarganj",
          "upazilaBn": "সুন্দরগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.56697,
            "lng": 89.52277
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য",
          "casualtiesDisplayEn": "Countless",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "gaibandha-saghata-wapda-embankment-killing-field",
          "name": "Saghata High School WAPDA Embankment Killing Field",
          "nameBn": "সাঘাটা হাইস্কুল সংলগ্ন ওয়াপদা বাঁধ বধ্যভূমি",
          "location": "East and west sides of the WAPDA embankment in front of Saghata High School, Saghata",
          "locationBn": "সাঘাটা হাইস্কুলের সামনে ওয়াপদা বাঁধের পূর্ব ও পশ্চিম পাশ, সাঘাটা",
          "adm3Pcode": "BGD.007.002.006",
          "upazila": "Saghata",
          "upazilaBn": "সাঘাটা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.11736,
            "lng": 89.57392
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অজ্ঞাত (চারটি মাথার খুলি পাওয়া গেছে)",
          "casualtiesDisplayEn": "Unknown (four skulls recovered)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "gaibandha-bonarpara-locoshed-killing-field",
          "name": "Bonarpara Locoshed Killing Field & Mass Graves",
          "nameBn": "বোনারপাড়া লোকোশেড বধ্যভূমি ও গণকবর",
          "location": "Bonarpara railway locoshed (steam-engine boilers), Bonarpara, Saghata",
          "locationBn": "বোনারপাড়া লোকোশেড (স্টিম ইঞ্জিনের বয়লার), বোনারপাড়া, সাঘাটা",
          "adm3Pcode": "BGD.007.002.006",
          "upazila": "Saghata",
          "upazilaBn": "সাঘাটা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.167549,
            "lng": 89.52076
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত (বহু বাঙালি)",
          "casualtiesDisplayEn": "Unknown (many Bengalis)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (৫ ডিসেম্বর বিহারিরা পালিয়ে যায়)",
          "dateDisplayEn": "1971 (perpetrators fled on 5 December)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "gaibandha-palashbari-dakbungalow-killing-field",
          "name": "Palashbari R&H Dak Bungalow Camp & Killing Field",
          "nameBn": "পলাশবাড়ী ডাকবাংলো বধ্যভূমি ও নির্যাতন কেন্দ্র",
          "location": "Roads & Highways Department Dak Bungalow, Palashbari thana HQ",
          "locationBn": "সড়ক ও জনপথ বিভাগের ডাকবাংলো, পলাশবাড়ী থানা সদর",
          "adm3Pcode": "BGD.007.002.004",
          "upazila": "Palashbari",
          "upazilaBn": "পলাশবাড়ী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.281173,
            "lng": 89.353001
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত (তালিকায় ২০টি গণহত্যার উল্লেখ)",
          "casualtiesDisplayEn": "Unknown (20 massacre incidents listed)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "gaibandha-chak-gayeshpur-mass-grave",
          "name": "Chak Gayeshpur Martyrs' Graves",
          "nameBn": "চক গয়েশপুর গণকবর",
          "location": "Village graveyard in the field east of the Gaibandha–Sadullapur road, Chak Gayeshpur, Ballamjhar Union, Gaibandha Sadar",
          "locationBn": "গাইবান্ধা-সাদুল্লাপুর সড়কের পূর্ব পাশে মাঠের গ্রাম্য গোরস্তান, চক গয়েশপুর, বল্লমঝার ইউনিয়ন, গাইবান্ধা সদর",
          "adm3Pcode": "BGD.007.002.002",
          "upazila": "Gaibandha Sadar",
          "upazilaBn": "গাইবান্ধা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.38122,
            "lng": 89.55972
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 2,
          "casualtiesDisplayBn": "২ জন মুক্তিযোদ্ধা; আরও অনেক শহীদের কবর",
          "casualtiesDisplayEn": "2 freedom fighters; graves of many other martyrs",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (নান্দিনার যুদ্ধের পর)",
          "dateDisplayEn": "1971 (after the battle of Nandina)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "gaibandha-kaiyarhat-mass-grave",
          "name": "Kaiyarhat Mass Grave",
          "nameBn": "কাইয়ারহাট গণকবর",
          "location": "Beside the crossroads south of Kaiyarhat, half a kilometre from the 1971 army camp, Fulchhari",
          "locationBn": "কাইয়ারহাটের দক্ষিণপাশে চৌরাস্তার পাশে, ক্যাম্প থেকে আধা কিলোমিটার দূরে, ফুলছড়ি",
          "adm3Pcode": "BGD.007.002.001",
          "upazila": "Fulchhari",
          "upazilaBn": "ফুলছড়ি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.31607,
            "lng": 89.6128
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "gaibandha-tulsighat-mass-grave",
          "name": "Tulsighat Martyrs' Graves",
          "nameBn": "তুলসীঘাট গণকবর",
          "location": "Near Tulsighat BSCIC industrial estate on the Gaibandha–Palashbari road, Gaibandha Sadar",
          "locationBn": "গাইবান্ধা-পলাশবাড়ী সড়কে তুলসীঘাট বিসিক শিল্প নগরীর সন্নিকটে, গাইবান্ধা সদর",
          "adm3Pcode": "BGD.007.002.002",
          "upazila": "Gaibandha Sadar",
          "upazilaBn": "গাইবান্ধা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.38122,
            "lng": 89.55972
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 3,
          "casualtiesDisplayBn": "৩ জন",
          "casualtiesDisplayEn": "3",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        }
      ]
    },
    {
      "id": 9,
      "adm2Pcode": "BGD.003.003",
      "bbsCode": "BD3033",
      "adm1Pcode": "BGD.003",
      "name": "Gazipur",
      "nameBn": "গাজীপুর",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 90.45452,
        "lat": 24.10465
      },
      "siteCount": 10,
      "enrichedCount": 10,
      "sites": [
        {
          "id": "gazipur-tongi-killing-field",
          "name": "Tongi BSCIC (Pesoscar Factory Field) Massacre",
          "nameBn": "টঙ্গী গণহত্যা ও গণকবর (বিসিক)",
          "location": "Pesoscar factory field, BSCIC area east of Tongi railway station; victims buried in BSCIC graveyard, Tongi",
          "locationBn": "টঙ্গী রেলস্টেশনের পুবে বিসিক এলাকার পেসোসকার কারখানার মাঠ; বিসিক কবরস্থানে দাফন, টঙ্গী",
          "adm3Pcode": "BGD.003.003.006",
          "upazila": "Gazipur City Corporation",
          "upazilaBn": "গাজীপুর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.894209,
            "lng": 90.412484
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "কয়েকজন শ্রমিক ও এলাকাবাসী (নাম উল্লেখিত)",
          "casualtiesDisplayEn": "Several workers and residents (named)",
          "date": "1971-03-27",
          "dateDisplayBn": "২৭ মার্চ ১৯৭১",
          "dateDisplayEn": "27 March 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "gazipur-arichpur-killing-field",
          "name": "Arichpur Massacre",
          "nameBn": "আরিচপুর গণহত্যা",
          "location": "Arichpur, Tongi; victims buried in BSCIC graveyard",
          "locationBn": "আরিচপুর, টঙ্গী; বিসিক কবরস্থানে দাফন",
          "adm3Pcode": "BGD.003.003.006",
          "upazila": "Gazipur City Corporation",
          "upazilaBn": "গাজীপুর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.890238,
            "lng": 90.403206
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "প্রায় ৩০ জন গ্রামবাসী (স্থানীয় পৌর কমিশনার ও প্রধান শিক্ষকের বিবরণ অনুযায়ী)",
          "casualtiesDisplayEn": "About 30 villagers (per a local municipal commissioner and head teacher)",
          "date": "1971-04-17",
          "dateDisplayBn": "১৭ এপ্রিল ১৯৭১",
          "dateDisplayEn": "17 April 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "gazipur-sripur-killing-field",
          "name": "Sreepur Muktijoddha Rahmat Ali College Killing Field",
          "nameBn": "শ্রীপুর মুক্তিযোদ্ধা রহমত আলী কলেজ বধ্যভূমি",
          "location": "Low ground south of the Honours building, Sreepur Muktijoddha Rahmat Ali College (Sreepur University College), Sreepur",
          "locationBn": "শ্রীপুর মুক্তিযোদ্ধা রহমত আলী কলেজের (শ্রীপুর বিশ্ববিদ্যালয় কলেজ) অনার্স ভবনের দক্ষিণ পাশের নিচু জায়গা, শ্রীপুর",
          "adm3Pcode": "BGD.003.003.005",
          "upazila": "Sreepur",
          "upazilaBn": "শ্রীপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.19888,
            "lng": 90.4782
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "কয়েক শত মানুষ (সকলের পরিচয় জানা যায়নি)",
          "casualtiesDisplayEn": "Several hundred people (not all identified)",
          "date": "1971-06-17",
          "dateDisplayBn": "১৭ জুন – ১০ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "17 June – 10 December 1971",
          "sources": [
            "gyankosh-vol10",
            "songramernotebook"
          ]
        },
        {
          "id": "gazipur-isarkandi-mass-grave",
          "name": "Isarkandi Massacre",
          "nameBn": "ইছরকান্দি গণহত্যা",
          "location": "Isarkandi village, Gazipur Sadar",
          "locationBn": "ইছরকান্দি গ্রাম, গাজীপুর সদর",
          "adm3Pcode": "BGD.003.003.001",
          "upazila": "Gazipur Sadar",
          "upazilaBn": "গাজীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.12393,
            "lng": 90.38695
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বেশ কিছু হতাহত (অধিকাংশ হিন্দু ধর্মাবলম্বী)",
          "casualtiesDisplayEn": "A number killed and wounded (mostly Hindu)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (এক রাতে; তারিখ অনুল্লেখিত)",
          "dateDisplayEn": "1971 (one night; date not stated)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "gazipur-joydebpur-rajbari",
          "name": "Joydebpur Rajbari Torture Centre & Killing Field",
          "nameBn": "জয়দেবপুর রাজবাড়ি গণহত্যা, বধ্যভূমি ও নির্যাতন কেন্দ্র",
          "location": "Bhawal Rajbari and surroundings, incl. pond and low ground on its east side beside the present Judge Court, Joydebpur",
          "locationBn": "ভাওয়াল রাজবাড়ি ও আশপাশ (পুব পাশে বর্তমান জজকোর্ট সংলগ্ন পুকুর ও নিচু ভূমি), জয়দেবপুর",
          "adm3Pcode": "BGD.003.003.006",
          "upazila": "Gazipur City Corporation",
          "upazilaBn": "গাজীপুর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.001111,
            "lng": 90.424722
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "৯ এপ্রিলে শতাধিক (স্থানীয় মুক্তিযোদ্ধার বিবরণ); এছাড়া পরবর্তীকালে অসংখ্য",
          "casualtiesDisplayEn": "Over a hundred on 9 April (local freedom fighter's account); countless others later",
          "date": "1971-04-09",
          "dateDisplayBn": "৯ এপ্রিল ১৯৭১ (গণহত্যা); পরবর্তীতে নির্যাতন ও হত্যাকেন্দ্র",
          "dateDisplayEn": "9 April 1971 (massacre); later a torture and killing centre",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "gazipur-kaliganj-killing-field",
          "name": "Khalapara Killing Field (National Jute Mill)",
          "nameBn": "খলাপাড়া বধ্যভূমি (ন্যাশনাল জুট মিল)",
          "location": "Beside National Jute Mill, Jamalpur, Kaliganj",
          "locationBn": "ন্যাশনাল জুট মিলের পাশে, জামালপুর, কালীগঞ্জ",
          "adm3Pcode": "BGD.003.003.003",
          "upazila": "Kaliganj",
          "upazilaBn": "কালীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.92151,
            "lng": 90.56522
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 104,
          "casualtiesDisplayBn": "১০৪ জন কর্মকর্তা-কর্মচারী (একই বিবরণে ১০৬ জনকে ধরে এনে হত্যার কথাও আছে)",
          "casualtiesDisplayEn": "104 mill officers and employees (the same account also says 106 were rounded up and killed)",
          "date": "1971-12-01",
          "dateDisplayBn": "১ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "1 December 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "gazipur-kapasia-killing-field",
          "name": "Barun Daspara Killing Field",
          "nameBn": "বরুন দাসপাড়া বধ্যভূমি",
          "location": "Jungle at Daspara, Barun village, Kapasia",
          "locationBn": "বরুন গ্রামের দাসপাড়া এলাকার জঙ্গল, কাপাসিয়া",
          "adm3Pcode": "BGD.003.003.004",
          "upazila": "Kapasia",
          "upazilaBn": "কাপাসিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.11192,
            "lng": 90.5663
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত (জঙ্গলে কঙ্কাল পাওয়া যায়)",
          "casualtiesDisplayEn": "Unknown (skeletal remains found)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "gazipur-satkhamair-mass-grave",
          "name": "Satkhamair Mass Grave",
          "nameBn": "সাতখামাইর গণকবর",
          "location": "Land of Ershad Ali, Satkhamair village, Sreepur",
          "locationBn": "এরশাদ আলীর জমি, সাতখামাইর গ্রাম, শ্রীপুর",
          "adm3Pcode": "BGD.003.003.005",
          "upazila": "Sreepur",
          "upazilaBn": "শ্রীপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.19888,
            "lng": 90.4782
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "সাতখামাইর গ্রামের কয়েকজন (নাম উল্লেখিত)",
          "casualtiesDisplayEn": "Several villagers of Satkhamair (named)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (তারিখ অনুল্লেখিত)",
          "dateDisplayEn": "1971 (date not stated)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "gazipur-tongi-teshis-torture-camp",
          "name": "TESIS (TIC) Army Camp, Tongi",
          "nameBn": "টেশিস (টিআইসি) নির্যাতন ও হত্যাকেন্দ্র, টঙ্গী",
          "location": "Telephone Shilpa Sangstha (TESIS, then TIC), Tongi",
          "locationBn": "টেলিফোন শিল্প সংস্থা (টেশিস, তৎকালীন টিআইসি), টঙ্গী",
          "adm3Pcode": "BGD.003.003.006",
          "upazila": "Gazipur City Corporation",
          "upazilaBn": "গাজীপুর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.891184,
            "lng": 90.4007
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অজ্ঞাতসংখ্যক সাধারণ মানুষ ও নারী",
          "casualtiesDisplayEn": "Unknown number of civilians and women",
          "date": "1971-03-27",
          "dateDisplayBn": "২৭ মার্চ – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "27 March – December 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "gazipur-morkun-killing-field",
          "name": "Morkun Killing Field",
          "nameBn": "মরকুন বধ্যভূমি",
          "location": "Morkun area, Tongi",
          "locationBn": "মরকুন এলাকা, টঙ্গী",
          "adm3Pcode": "BGD.003.003.006",
          "upazila": "Gazipur City Corporation",
          "upazilaBn": "গাজীপুর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.90033,
            "lng": 90.421096
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অনেক বাঙালি",
          "casualtiesDisplayEn": "Many Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "daily-sangbad-1993-12-26"
          ]
        }
      ]
    },
    {
      "id": 10,
      "adm2Pcode": "BGD.003.004",
      "bbsCode": "BD3035",
      "adm1Pcode": "BGD.003",
      "name": "Gopalganj",
      "nameBn": "গোপালগঞ্জ",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 89.92659,
        "lat": 22.99938
      },
      "siteCount": 5,
      "enrichedCount": 5,
      "sites": [
        {
          "id": "gopalganj-joy-bangla-pond",
          "name": "Joy Bangla Pond Killing Field",
          "nameBn": "জয়বাংলা পুকুর বধ্যভূমি",
          "location": "Pond beside Gopalganj Sadar Upazila Parishad (1971 CO office 'mini cantonment' of the Pakistan Army), Gopalganj Sadar",
          "locationBn": "গোপালগঞ্জ সদর উপজেলা পরিষদ সংলগ্ন পুকুর (১৯৭১-এ সিও অফিসের 'মিনি ক্যান্টনমেন্ট'), গোপালগঞ্জ সদর",
          "adm3Pcode": "BGD.003.004.001",
          "upazila": "Gopalganj Sadar",
          "upazilaBn": "গোপালগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.00499,
            "lng": 89.83032
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "শত শত মানুষ (জ্ঞানকোষে ৩৬ জন ও মুক্তিযুদ্ধ কোষে ২৮টি ক্রমিকে শহীদের পরিচয় উল্লিখিত)",
          "casualtiesDisplayEn": "Hundreds of people (36 victims named in the Gyankosh entry; 28 numbered entries of identified victims in Muktijuddho Kosh)",
          "date": "1971",
          "dateDisplayBn": "৩০ এপ্রিল – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "30 April – December 1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "gopalganj-bhatiapara-mass-grave",
          "name": "Bhatiapara Railway Station Mass Grave",
          "nameBn": "ভাটিয়াপাড়া গণকবর",
          "location": "Beside Bhatiapara railway station (Pakistan Army base at the Bhatiapara wireless station), Kashiani",
          "locationBn": "ভাটিয়াপাড়া রেল স্টেশন সংলগ্ন (ভাটিয়াপাড়া ওয়্যারলেস স্টেশনে পাকবাহিনীর ঘাঁটি), কাশিয়ানী",
          "adm3Pcode": "BGD.003.004.002",
          "upazila": "Kashiani",
          "upazilaBn": "কাশিয়ানী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.21353,
            "lng": 89.710106
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাতপরিচয় শত শত মানুষ (মুক্তিযোদ্ধা কমান্ডারদের ভাষ্য)",
          "casualtiesDisplayEn": "Hundreds of unidentified people (per freedom-fighter commanders)",
          "date": "1971",
          "dateDisplayBn": "মে – ডিসেম্বর ১৯৭১ (মে মাসে ঘাঁটি স্থাপন)",
          "dateDisplayEn": "May – December 1971 (base set up in May)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "gopalganj-bonbari-killing-field",
          "name": "Bonbari (Bairagir Bhita) Killing Field",
          "nameBn": "বনবাড়ি (বৈরাগীর ভিটা) বধ্যভূমি",
          "location": "Bairagir Bhita, Bonbari village, Bahugram union, Muksudpur",
          "locationBn": "বৈরাগীর ভিটা, বনবাড়ি গ্রাম, বহুগ্রাম ইউনিয়ন, মুকসুদপুর",
          "adm3Pcode": "BGD.003.004.004",
          "upazila": "Muksudpur",
          "upazilaBn": "মুকসুদপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.31469,
            "lng": 89.86968
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 23,
          "casualtiesDisplayBn": "১৭ মে ২৩ জন; পরে আরও অন্তত ২৫ জন (স্থানীয় শিক্ষক গোবিন্দ চন্দ্র বিশ্বাসের ভাষ্য)",
          "casualtiesDisplayEn": "23 on 17 May; at least 25 more later (per local teacher Gobinda Chandra Biswas)",
          "date": "1971-05-17",
          "dateDisplayBn": "১৭ মে ১৯৭১ (পরবর্তীতেও হত্যাকাণ্ড)",
          "dateDisplayEn": "17 May 1971 (with further killings afterwards)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "gopalganj-kolabari-killing-field",
          "name": "Kolabari Massacre Site & Killing Field",
          "nameBn": "কলাবাড়ি বধ্যভূমি",
          "location": "Kolabari area, Kotalipara",
          "locationBn": "কলাবাড়ি এলাকা, কোটালীপাড়া",
          "adm3Pcode": "BGD.003.004.003",
          "upazila": "Kotalipara",
          "upazilaBn": "কোটালীপাড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.99201,
            "lng": 90.00035
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 200,
          "casualtiesDisplayBn": "প্রায় ২০০ নিরীহ গ্রামবাসী",
          "casualtiesDisplayEn": "About 200 unarmed villagers",
          "date": "1971-10-12",
          "dateDisplayBn": "১২ অক্টোবর ১৯৭১",
          "dateDisplayEn": "12 October 1971",
          "sources": [
            "daily-sangbad-1993-10-12",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2",
            "gyankosh-vol9"
          ]
        },
        {
          "id": "gopalganj-ruthiyarpar-mass-grave",
          "name": "Ruthiyarpar Mass Grave",
          "nameBn": "রুথিয়ারপাড় গণকবর",
          "location": "Ruthiyar Par village, north edge of Sheorabari Beel, on the eastern border of Gopalganj Sadar thana, Kotalipara",
          "locationBn": "রুথিয়ার পাড় গ্রাম, শেওড়াবাড়ি বিলের উত্তর প্রান্ত, গোপালগঞ্জ সদর থানার পূর্ব সীমান্ত, কোটালীপাড়া",
          "adm3Pcode": "BGD.003.004.003",
          "upazila": "Kotalipara",
          "upazilaBn": "কোটালীপাড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.99201,
            "lng": 90.00035
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "কয়েকজন শহীদ মুক্তিযোদ্ধাসহ বহু সাধারণ মানুষ",
          "casualtiesDisplayEn": "Several martyred freedom fighters and many civilians",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (১২ অক্টোবর কলাবাড়ি গণহত্যার শহীদদেরও এখানে সমাহিত করা হয়)",
          "dateDisplayEn": "1971 (including victims of the 12 October Kolabari massacre)",
          "sources": [
            "gyankosh-vol9"
          ]
        }
      ]
    },
    {
      "id": 11,
      "adm2Pcode": "BGD.002.004",
      "bbsCode": "BD2015",
      "adm1Pcode": "BGD.002",
      "name": "Chattogram",
      "nameBn": "চট্টগ্রাম",
      "division": "Chattogram",
      "divisionBn": "চট্টগ্রাম",
      "centroid": {
        "lng": 91.97134,
        "lat": 22.29865
      },
      "siteCount": 42,
      "enrichedCount": 41,
      "sites": [
        {
          "id": "chattogram-pahartali-killing-field",
          "name": "Pahartali Killing Field",
          "nameBn": "পাহাড়তলী বধ্যভূমি",
          "location": "Opposite BTV Chattogram Centre & USTC (Foy's Lake/Khulshi), Wireless Colony & Punjabi Lane (Shaheed Lane), Pahartali",
          "locationBn": "বিটিভি চট্টগ্রাম কেন্দ্র ও ইউএসটিসি-র বিপরীতে (ফয়জ লেক/খুলশী), ওয়্যারলেস কলোনি ও পাঞ্জাবী লেন (শহীদ লেন), পাহাড়তলী",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.375794,
            "lng": 91.785793
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 7,
          "casualties": 11000,
          "casualtiesDisplayBn": "১১,০০০+ (একটি গর্ত থেকেই প্রায় ১১,০০০ মাথার খুলি উদ্ধার)",
          "casualtiesDisplayEn": "11,000+ (~11,000 skulls recovered from a single pit)",
          "date": "1971-03-03",
          "dateDisplayBn": "৩ মার্চ – ডিসেম্বর ১৯৭১ (৫ এপ্রিল ও ১০ নভেম্বর ভয়াবহ গণহত্যা)",
          "dateDisplayEn": "3 March – December 1971 (major massacres on 5 April & 10 November)",
          "sources": [
            "gyankosh-vol5",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-ambagan-killing-field",
          "name": "Ambagan Killing Field & Mass Grave",
          "nameBn": "আমবাগান বধ্যভূমি ও গণকবর",
          "location": "Chattogram Railway Workshop, Shahjahan Field & railside water tank, Ambagan, Pahartali",
          "locationBn": "চট্টগ্রাম রেলওয়ে ওয়ার্কশপ, শাহজাহান মাঠ ও রেললাইনের পাশের পানির ট্যাংক, আমবাগান, পাহাড়তলী",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.354328,
            "lng": 91.801386
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অসংখ্য নিরস্ত্র বাঙালি (পানির ট্যাংক থেকে অসংখ্য দেহাবশেষ উদ্ধার)",
          "casualtiesDisplayEn": "Countless civilians (numerous remains recovered from railside water tank)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল – নভেম্বর ১৯৭১",
          "dateDisplayEn": "April – November 1971",
          "sources": [
            "gyankosh-vol1",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-foys-lake-killing-field",
          "name": "Foy's Lake Killing Field",
          "nameBn": "ফয়জ লেক বধ্যভূমি",
          "location": "Foy's Lake (adjacent to Punjabi Lane), Pahartali, Chattogram City",
          "locationBn": "ফয়জ লেক (তৎকালীন পাঞ্জাবি লেনের পাশে), পাহাড়তলী, চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.373526,
            "lng": 91.787963
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 2000,
          "casualtiesDisplayBn": "হাজার হাজার নারী-পুরুষ (দেশের অন্যতম বৃহত্তম বধ্যভূমি)",
          "casualtiesDisplayEn": "Thousands of men & women (one of Bangladesh's largest killing fields)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-shershah-colony",
          "name": "Shershah Colony Killing Field",
          "nameBn": "শেরশাহ কলোনি বধ্যভূমি",
          "location": "Shershah Colony, Bayezid Bostami area, Chattogram City",
          "locationBn": "শেরশাহ কলোনি, বায়েজিদ বোস্তামী এলাকা, চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.383324,
            "lng": 91.814252
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অনির্ধারিত (প্রামাণ্য গ্রন্থে বধ্যভূমি হিসেবে চিহ্নিত)",
          "casualtiesDisplayEn": "Unquantified (documented killing field)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-chandgaon-killing-field",
          "name": "Chandgaon Killing Field",
          "nameBn": "চাঁদগাঁও বধ্যভূমি",
          "location": "Chandgaon area, Chattogram City",
          "locationBn": "চাঁদগাঁও এলাকা, চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.378659,
            "lng": 91.846789
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অনির্ধারিত (প্রামাণ্য গ্রন্থে বধ্যভূমি হিসেবে চিহ্নিত)",
          "casualtiesDisplayEn": "Unquantified (documented killing field)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-lalkhan-bazar",
          "name": "Lalkhan Bazar Killing Field & Mass Grave",
          "nameBn": "লালখান বাজার বধ্যভূমি ও গণকবর",
          "location": "Lalkhan Bazar, High Level Road, Ispahani Mor & western hill area, Chattogram",
          "locationBn": "লালখান বাজার, হাই লেভেল রোড, ইস্পাহানি মোড় ও পশ্চিম পাহাড় এলাকা, চট্টগ্রাম",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.351258,
            "lng": 91.821404
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 2000,
          "casualtiesDisplayBn": "কয়েক হাজার",
          "casualtiesDisplayEn": "Several thousand",
          "date": "1971-03-30",
          "dateDisplayBn": "৩০ মার্চ – ডিসেম্বর ১৯৭১ (৩০ মার্চ গণহত্যা শুরু)",
          "dateDisplayEn": "30 March – December 1971 (massacre began 30 March)",
          "sources": [
            "gyankosh-vol9",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-halishahar-killing-field",
          "name": "Halishahar Killing Field & Mass Grave",
          "nameBn": "হালিশহর বধ্যভূমি ও গণকবর",
          "location": "B-Block Trade School, Jan Mohammad Dighi, Railway Line & Madhyam Nathpara, Halishahar",
          "locationBn": "বি-ব্লক ট্রেড স্কুল, জান মোহাম্মদ দিঘি, রেললাইন ও মধ্যম নাথপাড়া, হালিশহর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.36248,
            "lng": 91.82552
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 79,
          "casualtiesDisplayBn": "৭৯ জন (৪০ জন ইপিআর সদস্যসহ)",
          "casualtiesDisplayEn": "79 (including 40 EPR personnel)",
          "date": "1971-03-30",
          "dateDisplayBn": "৩০ মার্চ – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "30 March – December 1971",
          "sources": [
            "gyankosh-vol10",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-kalurghat-killing-field",
          "name": "Kalurghat Railway Bridge Killing Field",
          "nameBn": "কালুরঘাট রেলসেতু বধ্যভূমি",
          "location": "Kalurghat Rail-cum-Road Bridge over Karnaphuli River (Chandgaon–Boalkhali crossing)",
          "locationBn": "কালুরঘাট রেল ও সড়ক সেতু, কর্ণফুলী নদী (চাঁদগাঁও–বোয়ালখালী সংযোগস্থল)",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.396,
            "lng": 91.8845
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "বহু সাধারণ মানুষ (হিন্দু ধর্মাবলম্বী ও মুক্তিযুদ্ধের সমর্থক)",
          "casualtiesDisplayEn": "Numerous civilians (targeted Hindus & pro-liberation travelers)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-circuit-house-killing-field",
          "name": "Chattogram Circuit House Torture Center & Killing Field",
          "nameBn": "চট্টগ্রাম সার্কিট হাউজ নির্যাতনকেন্দ্র ও বধ্যভূমি",
          "location": "Chattogram Circuit House, Kazir Dewri, Chattogram City",
          "locationBn": "চট্টগ্রাম সার্কিট হাউজ, কাজীর দেউড়ি, চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.348617,
            "lng": 91.824632
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "অসংখ্য নিরস্ত্র বাঙালি (সংলগ্ন গর্তে অসংখ্য মাথার খুলি উদ্ধার)",
          "casualtiesDisplayEn": "Countless civilians (numerous skulls found in adjacent pits)",
          "date": "1971-05",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১ (মে–জুন থেকে তিনটি শাখায় নির্যাতনকেন্দ্র)",
          "dateDisplayEn": "April – December 1971 (three torture wings operating from May–June)",
          "sources": [
            "gyankosh-vol3",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13",
            "daily-janakantha-1999-12-12"
          ]
        },
        {
          "id": "chattogram-mirsarai-killing-field",
          "name": "Mirsarai Killing Fields & Mass Graves",
          "nameBn": "মীরসরাই থানা সংলগ্ন বধ্যভূমি",
          "location": "Loharpul, Hinguli Bridge, Tachhi Miar Pul, Karerhat–Feni River banks & Feni Rail Bridge south end, Mirsarai",
          "locationBn": "লোহারপুল, হিঙ্গুলী ব্রিজ, তছি মিয়ার পুল, করেরহাট–ফেনী নদীর পাড় ও ফেনী রেলসেতুর দক্ষিণ অংশ, মীরসরাই",
          "adm3Pcode": "BGD.002.004.009",
          "upazila": "Mirsarai",
          "upazilaBn": "মীরসরাই",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.920768,
            "lng": 91.546283
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 7,
          "casualties": 200,
          "casualtiesDisplayBn": "শত শত মুক্তিযোদ্ধা ও সাধারণ মানুষ",
          "casualtiesDisplayEn": "Hundreds of freedom fighters & civilians",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April – December 1971",
          "sources": [
            "gyankosh-vol8",
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol3",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-sitakunda-hill",
          "name": "Sitakunda Hill Killing Field",
          "nameBn": "সীতাকুণ্ড পাহাড় বধ্যভূমি",
          "location": "Sitakunda Hill (Chandranath Hill area), Sitakunda",
          "locationBn": "সীতাকুণ্ড পাহাড় (চন্দ্রনাথ পাহাড় এলাকা), সীতাকুণ্ড",
          "adm3Pcode": "BGD.002.004.015",
          "upazila": "Sitakunda",
          "upazilaBn": "সীতাকুন্ড",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.6336,
            "lng": 91.676
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 2000,
          "casualtiesDisplayBn": "হাজার হাজার (মীরসরাই ও সীতাকুণ্ড মিলে স্থানীয়দের ধারণামতে ১৫–২৫ হাজার)",
          "casualtiesDisplayEn": "Thousands (15,000–25,000 locally estimated across Mirsarai & Sitakunda combined)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-jhautola-killing-field",
          "name": "Jhautola Killing Field",
          "nameBn": "ঝাউতলা বধ্যভূমি",
          "location": "Jhautola hilly area & septic tanks, Pahartali–Khulshi, Chattogram City",
          "locationBn": "ঝাউতলা পাহাড়ি এলাকা ও সেপটিক ট্যাঙ্ক, চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.35833,
            "lng": 91.804142
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অসংখ্য বাঙালি (সেপটিক ট্যাঙ্ক ও পাহাড়ি ঝোপঝাড়ে বহু নরকঙ্কাল উদ্ধার)",
          "casualtiesDisplayEn": "Countless Bengalis (many human skeletons found in septic tanks & hill bushes)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-nasirabad-killing-field",
          "name": "Nasirabad Killing Field",
          "nameBn": "নাছিরাবাদ বধ্যভূমি",
          "location": "Nasirabad hilly area, Chattogram City",
          "locationBn": "নাসিরাবাদ পাহাড়ি এলাকা, চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.372639,
            "lng": 91.815322
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অসংখ্য বাঙালি (পাহাড়ি এলাকায় বহু নরকঙ্কালের অস্তিত্ব নথিবদ্ধ)",
          "casualtiesDisplayEn": "Countless Bengalis (numerous human skeletons reported in hilly areas)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-shibnath-hill",
          "name": "Shibnath Hill Killing Field",
          "nameBn": "শিবনাথ পাহাড় বধ্যভূমি",
          "location": "Shibnath Hill area, Sitakunda",
          "locationBn": "শিবনাথ পাহাড় এলাকা, সীতাকুণ্ড",
          "adm3Pcode": "BGD.002.004.015",
          "upazila": "Sitakunda",
          "upazilaBn": "সীতাকুন্ড",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.61804,
            "lng": 91.65866
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 2000,
          "casualtiesDisplayBn": "কয়েক হাজার বাঙালি",
          "casualtiesDisplayEn": "Several thousand Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-jorarganj-killing-field",
          "name": "Jorarganj Killing Field",
          "nameBn": "জোরারগঞ্জ বধ্যভূমি",
          "location": "Jorarganj & Wireless area, Mirsarai",
          "locationBn": "জোরারগঞ্জ ও ওয়্যারলেস এলাকা, মীরসরাই",
          "adm3Pcode": "BGD.002.004.009",
          "upazila": "Mirsarai",
          "upazilaBn": "মীরসরাই",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.89367,
            "lng": 91.53447
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "হাজার হাজার (প্রতিদিন ৫০–১০০ জনকে হত্যা)",
          "casualtiesDisplayEn": "Thousands (50–100 executed daily)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "daily-purbodesh-1972-02-13"
          ]
        },
        {
          "id": "chattogram-west-hinguli",
          "name": "West Hinguli Killing Field",
          "nameBn": "পশ্চিম হিঙ্গুলী বধ্যভূমি",
          "location": "Dark jungle-surrounded pond in West Hinguli (near Feni River rail bridge), Mirsarai",
          "locationBn": "পশ্চিম হিঙ্গুলী গ্রামের জঙ্গলঘেরা পুকুর (ফেনী নদীর রেলসেতু সংলগ্ন), মীরসরাই",
          "adm3Pcode": "BGD.002.004.009",
          "upazila": "Mirsarai",
          "upazilaBn": "মীরসরাই",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.9011,
            "lng": 91.532869
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 83,
          "casualtiesDisplayBn": "৮৩ জন (৮৩টি নরকঙ্কাল উদ্ধার)",
          "casualtiesDisplayEn": "83 (83 human skeletons recovered)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (৩ মে ১৯৭২-এ ৮৩টি নরকঙ্কাল উদ্ধার)",
          "dateDisplayEn": "1971 (83 skeletons recovered on 3 May 1972)",
          "sources": [
            "regional-history-bd-vol3",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2",
            "daily-bangla-1972-05-05"
          ]
        },
        {
          "id": "chattogram-dampara-killing-field",
          "name": "Dampara (Garibullah Shah Mazar) Killing Field & Mass Grave",
          "nameBn": "দামপাড়া (গরীবউল্লাহ্ শাহ্ মাজার) বধ্যভূমি ও গণকবর",
          "location": "Beside Garibullah Shah Mazar, Zakir Hossain Road (1 km north of Dampara Police Outpost), Chattogram City",
          "locationBn": "গরীবউল্লাহ্ শাহ্ মাজার সংলগ্ন, জাকির হোসেন রোড (দামপাড়া পুলিশ ফাঁড়ির ১ কিমি উত্তরে), চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.36248,
            "lng": 91.82552
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 7,
          "casualties": 40000,
          "casualtiesDisplayBn": "প্রায় ৪০,০০০ বাঙালি",
          "casualtiesDisplayEn": "~40,000 Bengalis",
          "date": "1971-03-30",
          "dateDisplayBn": "৩০ মার্চ – ডিসেম্বরের প্রথম সপ্তাহ ১৯৭১",
          "dateDisplayEn": "30 March – early December 1971",
          "sources": [
            "gyankosh-vol3",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-bangla-1972-02-03"
          ]
        },
        {
          "id": "chattogram-panchlaish-killing-field",
          "name": "Panchlaish Thana Dumping Depot Mass Grave",
          "nameBn": "পাঁচলাইশ থানা ডাম্পিং ডিপো গণকবর",
          "location": "Near Panchlaish Thana (present-day Sugandha Residential Area), Chattogram City",
          "locationBn": "পাঁচলাইশ থানার সন্নিকটে (বর্তমান সুগন্ধা আবাসিক এলাকা), চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.36248,
            "lng": 91.82552
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 500,
          "casualtiesDisplayBn": "৫০০+ জন (পাঁচ শতাধিক; শত শত নরকঙ্কাল উদ্ধার)",
          "casualtiesDisplayEn": "500+ (hundreds of skeletons & skulls recovered)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (স্বাধীনতার পরপরই আবিষ্কৃত)",
          "dateDisplayEn": "1971 (discovered immediately after liberation)",
          "sources": [
            "gyankosh-vol5",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-bangla-1972-02-07"
          ]
        },
        {
          "id": "chattogram-kamantila-killing-field",
          "name": "Kamantila Killing Field",
          "nameBn": "কামানটিলা বধ্যভূমি",
          "location": "Kamantila (northeast side of Patenga International Airport runway, near Shilpara), Patenga, Chattogram City",
          "locationBn": "কামানটিলা (পতেঙ্গা আন্তর্জাতিক বিমানবন্দর রানওয়ের উত্তর-পূর্ব পাশে, শীলপাড়া সংলগ্ন), পতেঙ্গা, চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.36248,
            "lng": 91.82552
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 38,
          "casualtiesDisplayBn": "৩৮+ জন (শীল সম্প্রদায়ের ৩৮ জনসহ আশপাশের বহু নিরপরাধ বাঙালি)",
          "casualtiesDisplayEn": "38+ (38 members of the Shil community plus additional victims buried here)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (৫–৭ ডিসেম্বর ১৯৯৯ বিমানবন্দর সম্প্রসারণকালে পুনরাবিষ্কৃত)",
          "dateDisplayEn": "1971 (rediscovered & excavated 5–7 December 1999)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "hasan-2001"
          ]
        },
        {
          "id": "chattogram-borpukurpara-mass-grave",
          "name": "Borpukurpara Mass Grave",
          "nameBn": "বড়পুকুরপাড় গণকবর",
          "location": "Borpukur Ghat & Borpukurpara, Banigram, Banshkhali",
          "locationBn": "বড়পুকুর ঘাট ও বড়পুকুরপাড়, বাণীগ্রাম, বাঁশখালী",
          "adm3Pcode": "BGD.002.004.002",
          "upazila": "Banshkhali",
          "upazilaBn": "বাঁশখালী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.127278,
            "lng": 91.917302
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 18,
          "casualtiesDisplayBn": "১৮ জন",
          "casualtiesDisplayEn": "18",
          "date": "1971-05-19",
          "dateDisplayBn": "১৯ মে ১৯৭১",
          "dateDisplayEn": "19 May 1971",
          "sources": [
            "regional-history-bd-vol3"
          ]
        },
        {
          "id": "chattogram-nathpara-killing-field",
          "name": "Nathpara Killing Field",
          "nameBn": "নাথপাড়া বধ্যভূমি",
          "location": "Banshkhali",
          "locationBn": "বাঁশখালী",
          "adm3Pcode": "BGD.002.004.002",
          "upazila": "Banshkhali",
          "upazilaBn": "বাঁশখালী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.00849,
            "lng": 91.94783
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "chattogram-shakpura-killing-field",
          "name": "Shakpura Village Killing Field & Mass Grave",
          "nameBn": "শাকপুরা গ্রাম বধ্যভূমি ও গণকবর",
          "location": "Shakpura village, Boalkhali",
          "locationBn": "শাকপুরা গ্রাম, বোয়ালখালী",
          "adm3Pcode": "BGD.002.004.003",
          "upazila": "Boalkhali",
          "upazilaBn": "বোয়ালখালী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.355996,
            "lng": 91.913684
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 150,
          "casualtiesDisplayBn": "১৫০ জন",
          "casualtiesDisplayEn": "150",
          "date": "1971-04-20",
          "dateDisplayBn": "২০ এপ্রিল ১৯৭১",
          "dateDisplayEn": "20 April 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4"
          ]
        },
        {
          "id": "chattogram-unoshottoor-para",
          "name": "Unoshottoor Para Killing Field & Mass Grave",
          "nameBn": "ঊনসত্তর পাড়া বধ্যভূমি ও গণকবর",
          "location": "Satish Mahajan's pond bank, Unoshottoor Para, Pahartali Union, Raozan",
          "locationBn": "সতীশ মহাজনের পুকুরপাড়, ঊনসত্তর পাড়া, পাহাড়তলী ইউনিয়ন, রাউজান",
          "adm3Pcode": "BGD.002.004.012",
          "upazila": "Raozan",
          "upazilaBn": "রাউজান",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.52771,
            "lng": 91.92076
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 70,
          "casualtiesDisplayBn": "৭০+ জন",
          "casualtiesDisplayEn": "70+",
          "date": "1971-04-13",
          "dateDisplayBn": "১৩ এপ্রিল ১৯৭১",
          "dateDisplayEn": "13 April 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "chattogram-shankha-river-char-killing-field",
          "name": "Shankha River Char Killing Field",
          "nameBn": "শঙ্খনদীর চর বধ্যভূমি",
          "location": "Shankha River char south of Dohazari Bridge, Dohazari, Chandanaish",
          "locationBn": "দোহাজারী ব্রিজের দক্ষিণাংশের পূর্ব ও পশ্চিম দিকের শঙ্খনদীর চর, দোহাজারী, চন্দনাইশ",
          "adm3Pcode": "BGD.002.004.004",
          "upazila": "Chandanaish",
          "upazilaBn": "চন্দনাইশ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.160928,
            "lng": 92.066035
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 500,
          "casualtiesDisplayBn": "পাঁচ শতাধিক",
          "casualtiesDisplayEn": "500+",
          "date": "1971-04-22",
          "dateDisplayBn": "২২ এপ্রিল – ডিসেম্বরের দ্বিতীয় সপ্তাহ ১৯৭১",
          "dateDisplayEn": "22 April – mid-December 1971",
          "sources": [
            "gyankosh-vol9"
          ]
        },
        {
          "id": "chattogram-dohazari-bridge-killing-field",
          "name": "Dohazari Bridge (Shankha River) Killing Field",
          "nameBn": "দোহাজারী ব্রিজ (শঙ্খ সেতু) বধ্যভূমি",
          "location": "Dohazari Bridge over Shankha River on Chattogram–Cox's Bazar (Arakan) Road, Dohazari, Chandanaish",
          "locationBn": "দোহাজারী ব্রিজ, শঙ্খ নদী (চট্টগ্রাম–কক্সবাজার আরাকান সড়ক), দোহাজারী, চন্দনাইশ",
          "adm3Pcode": "BGD.002.004.004",
          "upazila": "Chandanaish",
          "upazilaBn": "চন্দনাইশ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.160928,
            "lng": 92.066035
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক",
          "casualtiesDisplayEn": "100+",
          "date": "1971-04-22",
          "dateDisplayBn": "২২ এপ্রিল – ডিসেম্বরের প্রথম সপ্তাহ ১৯৭১",
          "dateDisplayEn": "22 April – early December 1971",
          "sources": [
            "gyankosh-vol9",
            "gyankosh-vol4"
          ]
        },
        {
          "id": "chattogram-rangunia-college-dighi-killing-field",
          "name": "Rangunia College Dighir Par Killing Field & Mass Grave",
          "nameBn": "রাঙ্গুনিয়া কলেজ দিঘির পাড় বধ্যভূমি ও গণকবর",
          "location": "Rangunia College campus & adjacent pond bank, Rangunia",
          "locationBn": "রাঙ্গুনিয়া কলেজ প্রাঙ্গণ ও কলেজের দিঘির পাড়, রাঙ্গুনিয়া",
          "adm3Pcode": "BGD.002.004.011",
          "upazila": "Rangunia",
          "upazilaBn": "রাঙ্গুনিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.46934,
            "lng": 92.05624
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু নিরস্ত্র নারী-পুরুষ (স্বাধীনতার পর অগণিত হাড়গোড় ও মাথার খুলি উদ্ধার)",
          "casualtiesDisplayEn": "Numerous civilians & women (countless skulls and bones discovered after liberation)",
          "date": "1971-04-14",
          "dateDisplayBn": "১৪ এপ্রিল – ডিসেম্বর ১৯৭১ (১৫ এপ্রিল ও ১৪ জুন ব্যাপক গণহত্যা)",
          "dateDisplayEn": "14 April – December 1971 (major raids on 15 April & 14 June)",
          "sources": [
            "gyankosh-vol9"
          ]
        },
        {
          "id": "chattogram-roisyar-mar-ghat-killing-field",
          "name": "Roisyar Mar Ghat Killing Field",
          "nameBn": "রইস্যার মা-র ঘাট বধ্যভূমি",
          "location": "Roisyar Mar Ghat on Raikhali Khal near Gomdandi (Upazila Sadar), Boalkhali",
          "locationBn": "রইস্যার মা-র ঘাট, রাইখালী খাল, গোমদণ্ডী (উপজেলা সদর সংলগ্ন), বোয়ালখালী",
          "adm3Pcode": "BGD.002.004.003",
          "upazila": "Boalkhali",
          "upazilaBn": "বোয়ালখালী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.37174,
            "lng": 91.9095
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু সাধারণ মানুষ (প্রতিদিন ২০–৩০ জন হত্যা; স্বাধীনতার পর অগণিত খুলি ও হাড়গোড় উদ্ধার)",
          "casualtiesDisplayEn": "Numerous civilians (20–30 reportedly killed daily; countless skulls and bones found after liberation)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol9"
          ]
        },
        {
          "id": "chattogram-banshkhali-degree-college-mass-grave",
          "name": "Banshkhali Degree College Mass Grave",
          "nameBn": "বাঁশখালী ডিগ্রি কলেজ গণকবর",
          "location": "Hillside adjacent to Banshkhali Degree College, Banshkhali",
          "locationBn": "বাঁশখালী ডিগ্রি কলেজ সংলগ্ন পাহাড়, বাঁশখালী",
          "adm3Pcode": "BGD.002.004.002",
          "upazila": "Banshkhali",
          "upazilaBn": "বাঁশখালী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.00849,
            "lng": 91.94783
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 15,
          "casualtiesDisplayBn": "৩০–৩৫ জন অপহৃত ও নিহত (১৫ জন এই গণকবরে সমাহিত ও চিহ্নিত)",
          "casualtiesDisplayEn": "30–35 abducted & shot (15 identified martyrs buried in this mass grave)",
          "date": "1971-10",
          "dateDisplayBn": "অক্টোবর ১৯৭১ (অক্টোবরের মাঝামাঝি)",
          "dateDisplayEn": "Mid-October 1971",
          "sources": [
            "gyankosh-vol6",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "chattogram-patiya-pti-killing-field",
          "name": "Patiya PTI Killing Field & Mass Grave",
          "nameBn": "পটিয়া পিটিআই বধ্যভূমি ও গণকবর",
          "location": "Patiya Primary Teachers Training Institute (PTI) compound, Patiya",
          "locationBn": "পটিয়া প্রাইমারি টিচার্স ট্রেনিং ইনস্টিটিউট (পিটিআই) প্রাঙ্গণ, পটিয়া",
          "adm3Pcode": "BGD.002.004.010",
          "upazila": "Patiya",
          "upazilaBn": "পটিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.29906,
            "lng": 91.97765
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 15,
          "casualtiesDisplayBn": "বহু নিরস্ত্র বাঙালি (২২ আগস্ট ১৫ জনকে পিটিআই প্রাঙ্গণে হত্যা)",
          "casualtiesDisplayEn": "Numerous civilians (15 executed on PTI grounds on 22 August among many killed secretly)",
          "date": "1971-08-22",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১ (২২ আগস্ট ১৫ জনকে হত্যা)",
          "dateDisplayEn": "April – December 1971 (mass execution of 15 on 22 August)",
          "sources": [
            "gyankosh-vol5"
          ]
        },
        {
          "id": "chattogram-patiya-college-killing-field",
          "name": "Patiya College Killing Field",
          "nameBn": "পটিয়া কলেজ বধ্যভূমি",
          "location": "Science Building (southeast of main building), Patiya College, Patiya",
          "locationBn": "পটিয়া কলেজের মূল ভবনের দক্ষিণ-পূর্বে বিজ্ঞান ভবন, পটিয়া",
          "adm3Pcode": "BGD.002.004.010",
          "upazila": "Patiya",
          "upazilaBn": "পটিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.292114,
            "lng": 91.981595
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 4,
          "casualtiesDisplayBn": "বহু নিরস্ত্র বাঙালি (সেপ্টেম্বরের শেষ সপ্তাহে ৪ জন বন্দিসহ)",
          "casualtiesDisplayEn": "Many civilians (including 4 detainees shot in late September)",
          "date": "1971-09",
          "dateDisplayBn": "১৯৭১ (সেপ্টেম্বরের শেষ সপ্তাহে অন্তত ৪ জন বন্দিকে হত্যা)",
          "dateDisplayEn": "1971 (at least 4 detainees executed in late September)",
          "sources": [
            "gyankosh-vol5"
          ]
        },
        {
          "id": "chattogram-dohazari-cnb-office",
          "name": "Dohazari C&B Office Killing Field",
          "nameBn": "দোহাজারী সিএন্ডবি অফিস বধ্যভূমি",
          "location": "Dohazari C&B (PWD) Office compound, Dohazari, Chandanaish",
          "locationBn": "দোহাজারী সিএন্ডবি অফিস প্রাঙ্গণ, দোহাজারী, চন্দনাইশ",
          "adm3Pcode": "BGD.002.004.004",
          "upazila": "Chandanaish",
          "upazilaBn": "চন্দনাইশ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.160928,
            "lng": 92.066035
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 300,
          "casualtiesDisplayBn": "৩০০+ জন (তিন শতাধিক)",
          "casualtiesDisplayEn": "300+ (over three hundred)",
          "date": "1971-04-22",
          "dateDisplayBn": "২২ এপ্রিল – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "22 April – December 1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "chattogram-tulatali-mass-grave",
          "name": "Tulatali Killing Field & Mass Grave",
          "nameBn": "তুলাতলী বধ্যভূমি ও গণকবর",
          "location": "Tulatali (just south of C&B Office godown), Dohazari Union, Chandanaish",
          "locationBn": "তুলাতলী (সিএন্ডবি অফিসের গোডাউনের দক্ষিণে), দোহাজারী ইউনিয়ন, চন্দনাইশ",
          "adm3Pcode": "BGD.002.004.004",
          "upazila": "Chandanaish",
          "upazilaBn": "চন্দনাইশ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.160545,
            "lng": 92.066771
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 100,
          "casualtiesDisplayBn": "১০০+ জন (শতাধিক; প্রত্যক্ষদর্শী ২৬ জনকে নিজ চোখে দেখেন)",
          "casualtiesDisplayEn": "100+ (over a hundred; eyewitness Ali Akbar personally saw 26 killed)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April – December 1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "chattogram-marine-academy-killing-field",
          "name": "Chattogram Marine Academy & Bandar Village Killing Field",
          "nameBn": "চট্টগ্রাম মেরিন একাডেমি বধ্যভূমি",
          "location": "Bangladesh Marine Academy & adjacent Bandar village, foot of Deang Hill, Karnaphuli estuary, Anwara",
          "locationBn": "চট্টগ্রাম মেরিন একাডেমি ও সংলগ্ন বন্দর গ্রাম, দেয়াঙ পাহাড়ের পাদদেশ, কর্ণফুলী মোহনা, আনোয়ারা",
          "adm3Pcode": "BGD.002.004.001",
          "upazila": "Anwara",
          "upazilaBn": "আনোয়ারা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.22515,
            "lng": 91.90222
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 212,
          "casualtiesDisplayBn": "২১২+ জন (২০ মে বন্দর গ্রামে ২১২ জনসহ ঘাটে অগণিত মানুষ)",
          "casualtiesDisplayEn": "212+ (212 killed in Bandar village on 20 May, plus countless at the ghat)",
          "date": "1971-05-20",
          "dateDisplayBn": "২০ মে ১৯৭১ (বন্দর গ্রামে ২১২ জন নিহত) ও মুক্তিযুদ্ধকালব্যাপী",
          "dateDisplayEn": "20 May 1971 (212 killed in Bandar village) & throughout 1971",
          "sources": [
            "gyankosh-vol3"
          ]
        },
        {
          "id": "chattogram-apollo-pharmacy-mass-grave",
          "name": "Behind Apollo Pharmacy Killing Field & Mass Grave",
          "nameBn": "এ্যাপোলো ঔষধের দোকানের পেছনের বধ্যভূমি ও গণকবর",
          "location": "Behind Apollo Pharmacy, opposite Chittagong Medical College, Panchlaish, Chattogram City",
          "locationBn": "চট্টগ্রাম মেডিকেল কলেজের সামনে এ্যাপোলো ঔষধের দোকানের পেছনে, পাঁচলাইশ, চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.359352,
            "lng": 91.831285
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 35,
          "casualtiesDisplayBn": "৩৫+ জন (এপ্রিল মাসে ৩৫ জনকে হত্যা ও দাফন)",
          "casualtiesDisplayEn": "35+ (35 executed and buried in April 1971)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১",
          "dateDisplayEn": "April 1971",
          "sources": [
            "gyankosh-vol1"
          ]
        },
        {
          "id": "chattogram-sholashahar-cda-market-killing-field",
          "name": "Sholashahar CDA Market Killing Field",
          "nameBn": "ষোলশহর সিডিএ মার্কেটের পাশের বধ্যভূমি",
          "location": "Beside CDA Market, Sholashahar, Chattogram City",
          "locationBn": "ষোলশহর সিডিএ মার্কেটের পাশে, চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.36248,
            "lng": 91.82552
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 200,
          "casualtiesDisplayBn": "শত শত (শত শত নরকঙ্কাল ও মাথার খুলি উদ্ধার)",
          "casualtiesDisplayEn": "Hundreds (hundreds of skeletons and skulls discovered)",
          "date": "1971-12",
          "dateDisplayBn": "১৯৭১ (অনেকেই ডিসেম্বরের প্রথম দিকে নিহত)",
          "dateDisplayEn": "1971 (many believed killed in early December)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "chattogram-bhattacharya-bari-killing-field",
          "name": "Bhattacharya Bari Killing Field",
          "nameBn": "ভট্টাচার্য বাড়ি বধ্যভূমি",
          "location": "Pond bank in front of Bhattacharya Bari (zamindar house), Chhanhara & Alamdar Para, Patiya",
          "locationBn": "ভট্টাচার্য বাড়ির (জমিদার বাড়ি) সামনের পুকুরপাড়, ছনহরা ও আলমদার পাড়া, পটিয়া",
          "adm3Pcode": "BGD.002.004.010",
          "upazila": "Patiya",
          "upazilaBn": "পটিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.29906,
            "lng": 91.97765
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 8,
          "casualtiesDisplayBn": "৮ জন",
          "casualtiesDisplayEn": "8",
          "date": "1971-05",
          "dateDisplayBn": "৩ জ্যৈষ্ঠ ১৩৭৮ বঙ্গাব্দ (মে ১৯৭১)",
          "dateDisplayEn": "3 Joishtho 1378 BS (mid-May 1971)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "chattogram-banigram-hill-killing-field",
          "name": "Banigram Hill Killing Field & Mass Grave",
          "nameBn": "বাণীগ্রাম পাহাড় বধ্যভূমি ও গণকবর",
          "location": "Banigram Hill, Banshkhali",
          "locationBn": "বাণীগ্রাম পাহাড়, বাঁশখালী",
          "adm3Pcode": "BGD.002.004.002",
          "upazila": "Banshkhali",
          "upazilaBn": "বাঁশখালী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.127278,
            "lng": 91.917302
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 18,
          "casualtiesDisplayBn": "১৮–২২ জন (বিমানবাহিনীর সার্জেন্ট মহিউর আলমসহ)",
          "casualtiesDisplayEn": "18–22 (plus Air Force Sgt. Mohiur Alam buried here)",
          "date": "1971-12",
          "dateDisplayBn": "ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "December 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "chattogram-pomra-mass-grave",
          "name": "Pomra Mass Grave",
          "nameBn": "পোমরা গণকবর",
          "location": "Behind Pomra Forest Beat (victims abducted from Madhuram Talukdar Para, north of Shantir Hat), Pomra Union, Rangunia",
          "locationBn": "পোমরা বনবিটের পেছনে (শান্তির হাটের উত্তরে মধুরাম তালুকদার পাড়া সংলগ্ন), পোমরা ইউনিয়ন, রাঙ্গুনিয়া",
          "adm3Pcode": "BGD.002.004.011",
          "upazila": "Rangunia",
          "upazilaBn": "রাঙ্গুনিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.453964,
            "lng": 92.018989
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 13,
          "casualtiesDisplayBn": "১৩ জন (জীবন্ত মাটিচাপা)",
          "casualtiesDisplayEn": "13 (buried alive)",
          "date": "1971-09-14",
          "dateDisplayBn": "১৪ সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "14 September 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "chattogram-dampara-police-lines-mass-grave",
          "name": "Dampara Police Lines Mass Grave",
          "nameBn": "দামপাড়া পুলিশ লাইন গণকবর",
          "location": "Dampara Police Lines, Dampara, Chattogram City",
          "locationBn": "দামপাড়া পুলিশ লাইন, দামপাড়া, চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.35224,
            "lng": 91.822839
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য বন্দি ও শহীদ পুলিশ সদস্য (চট্টগ্রাম জেলায় ৭৩ পুলিশ সদস্য শহীদ ও ২৪ জন নিখোঁজ)",
          "casualtiesDisplayEn": "Numerous captives & police martyrs (73 police martyred & 24 missing across Chattogram district)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "chattogram-cantonment-killing-field",
          "name": "Chattogram Cantonment Mass Graves & Killing Fields",
          "nameBn": "চট্টগ্রাম সেনানিবাস বধ্যভূমি ও গণকবর",
          "location": "East Bengal Regimental Centre (EBRC) & Chattogram Cantonment compound, Bayezid, Chattogram City",
          "locationBn": "ইস্ট বেঙ্গল রেজিমেন্টাল সেন্টার (ইবিআরসি) ও চট্টগ্রাম সেনানিবাস অভ্যন্তর, বায়েজিদ, চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.410078,
            "lng": 91.81424
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualtiesDisplayBn": "প্রায় ২,৫০০ নিরস্ত্র বাঙালি সৈনিকের অধিকাংশ ও আশপাশের অসংখ্য মানুষ (মোট সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Majority of ~2,500 unarmed Bengali EBRC recruits plus countless civilians (exact total unknown)",
          "date": "1971-03-25",
          "dateDisplayBn": "২৫ মার্চ ১৯৭১ ও মুক্তিযুদ্ধকালব্যাপী",
          "dateDisplayEn": "25 March 1971 & throughout the Liberation War",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13",
            "daily-bangla-1972-05-14"
          ]
        },
        {
          "id": "chattogram-chhuti-khan-dighi-mass-grave",
          "name": "Chhuti Khan Dighi Mass Grave",
          "nameBn": "ছুটি খাঁ দিঘি গণকবর",
          "location": "Bank of Chhuti Khan Dighi, Mirsarai",
          "locationBn": "ছুটি খাঁ দিঘির পাড়, মীরসরাই",
          "adm3Pcode": "BGD.002.004.009",
          "upazila": "Mirsarai",
          "upazilaBn": "মীরসরাই",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.89367,
            "lng": 91.53447
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "বহু নিরীহ মানুষ (নির্দিষ্ট সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Numerous civilians (exact toll unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (এপ্রিল পরবর্তী মুক্তিযুদ্ধকালে)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "regional-history-bd-vol3",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "chattogram-port-colony-killing-field",
          "name": "Port Colony Killing Field",
          "nameBn": "পোর্ট কলোনি বধ্যভূমি",
          "location": "Port Colony area, Bandar, Chattogram City",
          "locationBn": "পোর্ট কলোনি এলাকা, বন্দর, চট্টগ্রাম মহানগর",
          "adm3Pcode": "BGD.002.004.016",
          "upazila": "Chattogram City Corporation",
          "upazilaBn": "চট্টগ্রাম সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.321701,
            "lng": 91.786683
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 150,
          "casualtiesDisplayBn": "প্রায় ১৫০ জন বাঙালি নর-নারী",
          "casualtiesDisplayEn": "~150 Bengali men & women",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13"
          ]
        }
      ]
    },
    {
      "id": 12,
      "adm2Pcode": "BGD.002.003",
      "bbsCode": "BD2013",
      "adm1Pcode": "BGD.002",
      "name": "Chandpur",
      "nameBn": "চাঁদপুর",
      "division": "Chattogram",
      "divisionBn": "চট্টগ্রাম",
      "centroid": {
        "lng": 90.74231,
        "lat": 23.26635
      },
      "siteCount": 10,
      "enrichedCount": 10,
      "sites": [
        {
          "id": "chandpur-barstation-killing-field",
          "name": "Boro Station (Railway Station) Slaughterhouse & Killing Field",
          "nameBn": "বড়স্টেশন (রেলওয়ে স্টেশন) বধ্যভূমি ও কসাইখানা",
          "location": "Boro Station Molhead, banks of Meghna River, Chandpur Sadar",
          "locationBn": "বড়স্টেশন মোলহেড, মেঘনা নদীর তীর, চাঁদপুর সদর",
          "adm3Pcode": "BGD.002.003.001",
          "upazila": "Chandpur Sadar",
          "upazilaBn": "চাঁদপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.226,
            "lng": 90.642
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 7,
          "casualties": 5000,
          "casualtiesDisplayBn": "প্রায় ৫,০০০ (চাঁদপুর শহর ও বড়স্টেশন বধ্যভূমিতে)",
          "casualtiesDisplayEn": "~5,000 (Chandpur town & Boro Station complex)",
          "date": "1971-04-10",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১ (১০ এপ্রিল সান্ধ্য আইন ও গণহত্যা শুরু)",
          "dateDisplayEn": "April – December 1971 (curfew & massacres from 10 April)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-13",
            "gyankosh-vol6"
          ]
        },
        {
          "id": "chandpur-katakhali-bazar",
          "name": "Katakhali Bazar",
          "nameBn": "কাটাখালী বাজার",
          "location": "Haimchar",
          "locationBn": "হাইমচর",
          "adm3Pcode": "BGD.002.003.003",
          "upazila": "Haimchar",
          "upazilaBn": "হাইমচর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.09585,
            "lng": 90.66271
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 1,
          "casualtiesDisplayBn": "মুক্তিযোদ্ধা মুকবল পাটওয়ারী ও অন্যান্য নিরস্ত্র বাঙালি",
          "casualtiesDisplayEn": "Freedom fighter Mukbol Patwari & other victims",
          "date": "1971-08-14",
          "dateDisplayBn": "১৪ আগস্ট ১৯৭১",
          "dateDisplayEn": "14 August 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chandpur-dakbangla-killing-field",
          "name": "Dakbangla Killing Field",
          "nameBn": "ডাকবাংলো বধ্যভূমি",
          "location": "West Bazar Dakbangla beside Dakatia River, Faridganj",
          "locationBn": "পশ্চিম বাজার ডাকবাংলো, ডাকাতিয়া নদীর তীর, ফরিদগঞ্জ",
          "adm3Pcode": "BGD.002.003.002",
          "upazila": "Faridganj",
          "upazilaBn": "ফরিদগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.12829,
            "lng": 90.7548
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 200,
          "casualtiesDisplayBn": "শত শত নারী-পুরুষ",
          "casualtiesDisplayEn": "Hundreds of civilians",
          "sources": [
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "chandpur-nasirkot-killing-field",
          "name": "Nasirkot High School Killing Field",
          "nameBn": "নাসিরকোর্ট উচ্চ বিদ্যালয় বধ্যভূমি",
          "location": "Nasirkot High School grounds, Hajiganj",
          "locationBn": "নাসিরকোর্ট উচ্চ বিদ্যালয় প্রাঙ্গণ, হাজীগঞ্জ",
          "adm3Pcode": "BGD.002.003.004",
          "upazila": "Hajiganj",
          "upazilaBn": "হাজীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.316001,
            "lng": 90.785961
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 9,
          "casualtiesDisplayBn": "৯ জন",
          "casualtiesDisplayEn": "9",
          "date": "1971-11",
          "dateDisplayBn": "নভেম্বর ১৯৭১ (শেষদিক)",
          "dateDisplayEn": "Late November 1971",
          "sources": [
            "biswas-2000"
          ]
        },
        {
          "id": "chandpur-meher-rail-station",
          "name": "Meher Rail Station",
          "nameBn": "মেহের রেলস্টেশন",
          "location": "Shahrasti",
          "locationBn": "শাহরাস্তি",
          "adm3Pcode": "BGD.002.003.008",
          "upazila": "Shahrasti",
          "upazilaBn": "শাহরাস্তি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.245199,
            "lng": 90.943317
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 20,
          "casualtiesDisplayBn": "২০–২৫+ জন (একই গণকবরে ২০–২৫ জন ও আশপাশে আরও বহু)",
          "casualtiesDisplayEn": "20–25+ (20–25 in one mass pit, plus repeated executions)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chandpur-chandrakandi-mass-grave",
          "name": "Chandrakandi Mass Grave",
          "nameBn": "চন্দ্রাকান্দি গণকবর",
          "location": "Matlab North",
          "locationBn": "মতলব উত্তর",
          "adm3Pcode": "BGD.002.003.007",
          "upazila": "Matlab Uttar",
          "upazilaBn": "মতলব উত্তর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.474784,
            "lng": 90.627725
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 4,
          "casualtiesDisplayBn": "৪ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "4 freedom fighters",
          "date": "1971-09-13",
          "dateDisplayBn": "১৩ সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "13 September 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chandpur-prasannapur-mass-grave",
          "name": "Prasannapur Mass Grave",
          "nameBn": "প্রসন্নপুর গণকবর",
          "location": "Nazim Ali Bepari Bari beside Bairagi Bari, Prasannapur, Rayshree Dakshin, Shahrasti",
          "locationBn": "বৈরাগী বাড়ি সংলগ্ন নাজিম আলী ব্যাপারী বাড়ি, প্রসন্নপুর, রায়শ্রী দক্ষিণ, শাহরাস্তি",
          "adm3Pcode": "BGD.002.003.008",
          "upazila": "Shahrasti",
          "upazilaBn": "শাহরাস্তি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.198117,
            "lng": 90.979562
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 8,
          "casualtiesDisplayBn": "৮ জন",
          "casualtiesDisplayEn": "8",
          "date": "1971-12-08",
          "dateDisplayBn": "৮ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "8 December 1971",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "chandpur-ahammadnagar-mass-grave",
          "name": "Ahammadnagar (Khilabazar–Kaithara) Mass Grave",
          "nameBn": "আহম্মদনগর (খিলাবাজার–কাইথড়া) গণকবর",
          "location": "West Bhuiyan Bari graveyard, Ahammadnagar (formerly Khilabazar & Kaithara), Shahrasti",
          "locationBn": "পশ্চিম ভূঁইয়া বাড়ি কবরস্থান, আহম্মদনগর (খিলাবাজার ও কাইথড়া), শাহরাস্তি",
          "adm3Pcode": "BGD.002.003.008",
          "upazila": "Shahrasti",
          "upazilaBn": "শাহরাস্তি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.22903,
            "lng": 90.95034
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 25,
          "casualtiesDisplayBn": "২৫ জন",
          "casualtiesDisplayEn": "25",
          "date": "1971-12-08",
          "dateDisplayBn": "৮ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "8 December 1971",
          "sources": [
            "gyankosh-vol1"
          ]
        },
        {
          "id": "chandpur-chitoshi-kheya-ghat-kakoia-bridge",
          "name": "Chitoshi Kheya Ghat & Kakoia Bridge Killing Field",
          "nameBn": "চিতোষী খেয়াঘাট ও কাকৈয়া ব্রিজ বধ্যভূমি",
          "location": "Chitoshi Kheya Ghat & Kakoia Bridge near Chitoshi Rail Station (Dakatia River), Shahrasti",
          "locationBn": "চিতোষী স্টেশন সংলগ্ন চিতোষী খেয়াঘাট ও কাকৈয়া ব্রিজ (ডাকাতিয়া নদী), শাহরাস্তি",
          "adm3Pcode": "BGD.002.003.008",
          "upazila": "Shahrasti",
          "upazilaBn": "শাহরাস্তি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.22903,
            "lng": 90.95034
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 1000,
          "casualtiesDisplayBn": "হাজার হাজার নারী-পুরুষ ও শিশু",
          "casualtiesDisplayEn": "Thousands of men, women & children",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "chandpur-mokimabad-wetland-killing-field",
          "name": "Mokimabad Wetland Killing Field & Mass Grave",
          "nameBn": "মকিমাবাদের জলাভূমি বধ্যভূমি ও গণকবর",
          "location": "Mokimabad wetland on the northern bank of Dakatia River, Hajiganj",
          "locationBn": "ডাকাতিয়া নদীর উত্তর তীরে মকিমাবাদের জলাভূমি, হাজীগঞ্জ",
          "adm3Pcode": "BGD.002.003.004",
          "upazila": "Hajiganj",
          "upazilaBn": "হাজীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.25129,
            "lng": 90.85261
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 300,
          "casualtiesDisplayBn": "প্রায় ৩০০ জন (প্রায় ৩০০ মাথার খুলি ও হাড় উদ্ধার)",
          "casualtiesDisplayEn": "~300 (~300 human skulls & scattered bones found)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        }
      ]
    },
    {
      "id": 13,
      "adm2Pcode": "BGD.006.005",
      "bbsCode": "BD5070",
      "adm1Pcode": "BGD.006",
      "name": "Chapainababganj",
      "nameBn": "চাঁপাইনবাবগঞ্জ",
      "division": "Rajshahi",
      "divisionBn": "রাজশাহী",
      "centroid": {
        "lng": 88.26556,
        "lat": 24.72414
      },
      "siteCount": 20,
      "enrichedCount": 20,
      "sites": [
        {
          "id": "chapainababganj-shamshanghat-killing-field",
          "name": "Shamshanghat Killing Field",
          "nameBn": "শ্মশানঘাট বধ্যভূমি",
          "location": "NW edge of Chapainawabganj town, banks of Mahananda River, Chapainawabganj Sadar",
          "locationBn": "চাঁপাইনবাবগঞ্জ শহরের উত্তর-পশ্চিম প্রান্তে মহানন্দা নদীর তীরে, চাঁপাইনবাবগঞ্জ সদর",
          "adm3Pcode": "BGD.006.005.004",
          "upazila": "Chapainawabganj Sadar",
          "upazilaBn": "চাঁপাইনবাবগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.51496,
            "lng": 88.24639
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 200,
          "casualtiesDisplayBn": "শত শত (নির্দিষ্ট তিন ঘটনায় ৭৫+ সহ)",
          "casualtiesDisplayEn": "Hundreds (incl. 75+ in dated executions)",
          "date": "1971-04-19",
          "dateDisplayBn": "১৯ এপ্রিল – আগস্ট ১৯৭১ (১৬–১৮ জুন ও ৪–৫ আগস্টের গণহত্যাসহ)",
          "dateDisplayEn": "19 April – August 1971 (incl. 16–18 June & 4–5 August massacres)",
          "sources": [
            "gyankosh-vol10",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "chapainababganj-rehaichar-killing-field",
          "name": "Rehaichar Killing Field & Mass Grave",
          "nameBn": "রেহাইচর বধ্যভূমি ও গণকবর",
          "location": "Rehaichar, banks of Mahananda River (1 km from Shamshanghat), Chapainawabganj Sadar",
          "locationBn": "রেহাইচর, মহানন্দা নদীর তীর (শ্মশানঘাট থেকে ১ কিমি দূরে), চাঁপাইনবাবগঞ্জ সদর",
          "adm3Pcode": "BGD.006.005.004",
          "upazila": "Chapainawabganj Sadar",
          "upazilaBn": "চাঁপাইনবাবগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.596512,
            "lng": 88.257575
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য সাধারণ মানুষ ও মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "Countless civilians & freedom fighters",
          "sources": [
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "chapainababganj-barogharia-mass-grave",
          "name": "Barogharia Mass Grave",
          "nameBn": "বারোঘরিয়া গণকবর",
          "location": "In front of Zamindar Kachari Bari (near Barogharia UP), Barogharia, Chapainawabganj Sadar",
          "locationBn": "বারোঘরিয়া ইউনিয়ন পরিষদ সংলগ্ন জমিদার কাচারী বাড়ির সামনে, চাঁপাইনবাবগঞ্জ সদর",
          "adm3Pcode": "BGD.006.005.004",
          "upazila": "Chapainawabganj Sadar",
          "upazilaBn": "চাঁপাইনবাবগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.602165,
            "lng": 88.253671
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অগণিত মানুষ (প্রায় এক বিঘা আয়তনের গণকবরে)",
          "casualtiesDisplayEn": "Countless victims (in ~1-bigha mass grave)",
          "date": "1971-04-19",
          "dateDisplayBn": "১৯ এপ্রিল ১৯৭১ থেকে (মুক্তিযুদ্ধ চলাকালে)",
          "dateDisplayEn": "From 19 April 1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "chapainababganj-rohanpur-ab-school",
          "name": "Rohanpur A.B. High School Killing Field & Mass Grave",
          "nameBn": "রহনপুর এবি উচ্চ বিদ্যালয় বধ্যভূমি ও গণকবর",
          "location": "Rohanpur A.B. High School grounds & Punarbhaba riverbank behind the school, Gomastapur",
          "locationBn": "রহনপুর এবি উচ্চ বিদ্যালয় প্রাঙ্গণ ও পেছনে পুনর্ভবা নদীর তীর, গোমস্তাপুর",
          "adm3Pcode": "BGD.006.005.002",
          "upazila": "Gomastapur",
          "upazilaBn": "গোমস্তাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.820807,
            "lng": 88.321525
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 250,
          "casualtiesDisplayBn": "২৫০+ জন (একদিনেই ২৫০ জন, ১৩৩ জনের নাম জানা)",
          "casualtiesDisplayEn": "250+ (250 killed in a single day; 133 identified)",
          "sources": [
            "gyankosh-vol9",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "chapainababganj-rohanpur-stationpara",
          "name": "Rohanpur Railway Stationpara Killing Field & Mass Grave",
          "nameBn": "রহনপুর রেলস্টেশনপাড়া বধ্যভূমি ও গণকবর",
          "location": "Adjacent to Rohanpur Railway Station on the banks of Punarbhaba River, Gomastapur",
          "locationBn": "পুনর্ভবা নদীর তীরে রহনপুর রেলস্টেশন সংলগ্ন এলাকা, গোমস্তাপুর",
          "adm3Pcode": "BGD.006.005.002",
          "upazila": "Gomastapur",
          "upazilaBn": "গোমস্তাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.820454,
            "lng": 88.319461
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 200,
          "casualtiesDisplayBn": "শত শত (জেলার অন্যতম বৃহৎ বধ্যভূমি)",
          "casualtiesDisplayEn": "Hundreds (described as the district's largest killing field)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১ থেকে (মুক্তিযুদ্ধ চলাকালে)",
          "dateDisplayEn": "From April 1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "chapainababganj-tikarampur",
          "name": "Tikarampur Village Killing Field",
          "nameBn": "টিকরামপুর গ্রাম বধ্যভূমি",
          "location": "Tikarampur village, Parbatipur Union, Gomastapur",
          "locationBn": "টিকরামপুর গ্রাম, পার্বতীপুর ইউনিয়ন, গোমস্তাপুর",
          "adm3Pcode": "BGD.006.005.002",
          "upazila": "Gomastapur",
          "upazilaBn": "গোমস্তাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.876084,
            "lng": 88.452317
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাতসংখ্যক গ্রামবাসী",
          "casualtiesDisplayEn": "Unknown number of villagers",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chapainababganj-jinarpur-mass-grave",
          "name": "Jinarpur Mass Grave",
          "nameBn": "জিনারপুর গণকবর",
          "location": "Jinarpur village, Gomastapur",
          "locationBn": "জিনারপুর গ্রাম, গোমস্তাপুর",
          "adm3Pcode": "BGD.006.005.002",
          "upazila": "Gomastapur",
          "upazilaBn": "গোমস্তাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.81965,
            "lng": 88.3242
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাতসংখ্যক ওঁরাও সম্প্রদায়ের মানুষ",
          "casualtiesDisplayEn": "Unknown number of indigenous Oraon villagers",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chapainababganj-enayetpur-mass-grave",
          "name": "Enayetpur Mass Grave",
          "nameBn": "এনায়েতপুর গণকবর",
          "location": "Enayetpur village, Gomastapur",
          "locationBn": "এনায়েতপুর গ্রাম, গোমস্তাপুর",
          "adm3Pcode": "BGD.006.005.002",
          "upazila": "Gomastapur",
          "upazilaBn": "গোমস্তাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.845054,
            "lng": 88.399619
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাতসংখ্যক গ্রামবাসী",
          "casualtiesDisplayEn": "Unknown number of villagers",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chapainababganj-boalia-mass-grave",
          "name": "Boalia Mass Grave",
          "nameBn": "বোয়ালিয়া গণকবর",
          "location": "Boalia Union (Boalia, Gouripur, Darbarpur, Ghatnagar & adjacent villages), Gomastapur",
          "locationBn": "বোয়ালিয়া ইউনিয়ন (বোয়ালিয়া, গৌরীপুর, দরবারপুর, ঘাটনগর ও পার্শ্ববর্তী গ্রামসমূহ), গোমস্তাপুর",
          "adm3Pcode": "BGD.006.005.002",
          "upazila": "Gomastapur",
          "upazilaBn": "গোমস্তাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.826127,
            "lng": 88.287798
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 152,
          "casualtiesDisplayBn": "১৫২ জন নর-নারী",
          "casualtiesDisplayEn": "152 men & women",
          "date": "1971-09-19",
          "dateDisplayBn": "১৯ সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "19 September 1971",
          "sources": [
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "chapainababganj-kasimpur-killing-field",
          "name": "Kasimpur Killing Field",
          "nameBn": "কাসিমপুর বধ্যভূমি",
          "location": "Kasimpur, Shibganj",
          "locationBn": "কাশিমপুর, শিবগঞ্জ",
          "adm3Pcode": "BGD.006.005.005",
          "upazila": "Shibganj",
          "upazilaBn": "শিবগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.68139,
            "lng": 88.1583
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য নিরস্ত্র মানুষ",
          "casualtiesDisplayEn": "Countless civilians",
          "sources": [
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "chapainababganj-sonamasjid-mass-grave",
          "name": "Sonamasjid Mass Grave",
          "nameBn": "সোনামসজিদ গণকবর",
          "location": "Between Chhoto Sona Masjid and Dakhil Darwaza border, Gaur, Shibganj",
          "locationBn": "গৌড়ের ছোট সোনা মসজিদ ও দাখিল দরওয়াজা সীমান্তের মধ্যবর্তী স্থান, শিবগঞ্জ",
          "adm3Pcode": "BGD.006.005.005",
          "upazila": "Shibganj",
          "upazilaBn": "শিবগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.834351,
            "lng": 88.143896
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য মানুষ",
          "casualtiesDisplayEn": "Countless victims",
          "sources": [
            "biswas-2000"
          ]
        },
        {
          "id": "chapainababganj-epr-camp-killing-field",
          "name": "EPR Camp (6th Wing HQ) Killing Field & Mass Grave",
          "nameBn": "ইপিআর ক্যাম্প বধ্যভূমি ও গণকবর",
          "location": "Khalghat (former 6th Wing EPR HQ / current BGB Battalion HQ), banks of Mahananda River, Chapainawabganj Sadar",
          "locationBn": "খালঘাট (তৎকালীন ইপিআর ৬ নং উইং সদর / বর্তমান বিজিবি ব্যাটালিয়ন সদর), মহানন্দা নদীর তীর, চাঁপাইনবাবগঞ্জ সদর",
          "adm3Pcode": "BGD.006.005.004",
          "upazila": "Chapainawabganj Sadar",
          "upazilaBn": "চাঁপাইনবাবগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.51496,
            "lng": 88.24639
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "বহু ইপিআর সদস্য ও অসংখ্য নিরীহ মানুষ",
          "casualtiesDisplayEn": "EPR personnel & countless civilians",
          "date": "1971-04-21",
          "dateDisplayBn": "২১ এপ্রিল – ডিসেম্বর ১৯৭১ (প্রায় ৮ মাসজুড়ে)",
          "dateDisplayEn": "21 April – December 1971 (~8 months)",
          "sources": [
            "gyankosh-vol1",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "chapainababganj-kt-chattar-killing-field",
          "name": "KT Chattar (Punjab Police Barracks & PWD Dakbangla) Killing Field",
          "nameBn": "কেটিচত্বর বধ্যভূমি",
          "location": "KT Chattar, Punjab Police Barracks & nearby PWD Dakbangla, Chapainawabganj town, Chapainawabganj Sadar",
          "locationBn": "কেটিচত্বর, পাঞ্জাব পুলিশের ব্যারাক ও নিকটবর্তী গণপূর্ত ডাকবাংলো, চাঁপাইনবাবগঞ্জ শহর, চাঁপাইনবাবগঞ্জ সদর",
          "adm3Pcode": "BGD.006.005.004",
          "upazila": "Chapainawabganj Sadar",
          "upazilaBn": "চাঁপাইনবাবগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.51496,
            "lng": 88.24639
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য স্বাধীনতাকামী মানুষ, নারী ও যুবক",
          "casualtiesDisplayEn": "Countless pro-liberation civilians, women & youths",
          "date": "1971-04-19",
          "dateDisplayBn": "১৯ এপ্রিল ১৯৭১ থেকে (মুক্তিযুদ্ধ চলাকালে)",
          "dateDisplayEn": "From 19 April 1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "chapainababganj-poragram-dashrashia-mass-grave",
          "name": "Poragram (Poragaon), Dashrashia & Terorashia Mass Graves",
          "nameBn": "পোড়াগ্রাম (পোড়াগাঁ), দশরশিয়া ও তেররশিয়া গণকবর",
          "location": "Poragram (Poragaon), Dashrashia & Terorashia villages, Islampur Union, Chapainawabganj Sadar",
          "locationBn": "পোড়াগ্রাম (পোড়াগাঁ), দশরশিয়া ও তেররশিয়া গ্রাম, ইসলামপুর ইউনিয়ন, চাঁপাইনবাবগঞ্জ সদর",
          "adm3Pcode": "BGD.006.005.004",
          "upazila": "Chapainawabganj Sadar",
          "upazilaBn": "চাঁপাইনবাবগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.51496,
            "lng": 88.24639
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 200,
          "casualtiesDisplayBn": "প্রায় ২০০ থেকে দুই শতাধিক মানুষ",
          "casualtiesDisplayEn": "~200–200+ villagers",
          "date": "1971-11",
          "dateDisplayBn": "মধ্য নভেম্বর ১৯৭১",
          "dateDisplayEn": "Mid-November 1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "songramernotebook"
          ]
        },
        {
          "id": "chapainababganj-gomastapur-thana-mass-grave",
          "name": "Gomastapur Thana & Smriti Mandir (Hindupara) Mass Grave",
          "nameBn": "গোমস্তাপুর থানা সংলগ্ন ও স্মৃতি মন্দির গণকবর",
          "location": "Canal bank & Hindupara adjacent to Gomastapur Thana, Gomastapur",
          "locationBn": "গোমস্তাপুর থানা সংলগ্ন খালের পাড় ও হিন্দুপাড়া, গোমস্তাপুর",
          "adm3Pcode": "BGD.006.005.002",
          "upazila": "Gomastapur",
          "upazilaBn": "গোমস্তাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.81965,
            "lng": 88.3242
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 25,
          "casualtiesDisplayBn": "২৫–৩৫+ জন (২৩ এপ্রিল ৩৫ জনসহ আরও বহু)",
          "casualtiesDisplayEn": "25–35+ (incl. 35 on 23 April)",
          "date": "1971-04-23",
          "dateDisplayBn": "২৩ এপ্রিল ১৯৭১",
          "dateDisplayEn": "23 April 1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "songramernotebook"
          ]
        },
        {
          "id": "chapainababganj-shahpur-garh-mass-grave",
          "name": "Shahpur Garh Mass Grave",
          "nameBn": "শাহপুর গড়ের গণকবর",
          "location": "Shahpur Garh, Bholahat",
          "locationBn": "শাহপুর গড়, ভোলাহাট",
          "adm3Pcode": "BGD.006.005.001",
          "upazila": "Bholahat",
          "upazilaBn": "ভোলাহাট",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.94345,
            "lng": 88.21856
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 14,
          "casualtiesDisplayBn": "১৪ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "14 freedom fighters",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chapainababganj-baliadighi-mass-grave",
          "name": "Baliadighi Mass Grave",
          "nameBn": "বালিয়াদিঘি গণকবর",
          "location": "Western bank of Baliadighi, near Sonamasjid Land Port, Shibganj",
          "locationBn": "বালিয়াদিঘির পশ্চিম পাড়, সোনামসজিদ স্থলবন্দরের অদূরে, শিবগঞ্জ",
          "adm3Pcode": "BGD.006.005.005",
          "upazila": "Shibganj",
          "upazilaBn": "শিবগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.83801,
            "lng": 88.141284
          },
          "precision": "exact",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 12,
          "casualtiesDisplayBn": "১২+ জন (স্মৃতিফলকে ১২ শহীদ মুক্তিযোদ্ধার নাম)",
          "casualtiesDisplayEn": "12+ (12 martyred freedom fighters named on plaque)",
          "sources": [
            "gyankosh-vol7",
            "songramernotebook"
          ]
        },
        {
          "id": "chapainababganj-pakistani-bagan-mass-grave",
          "name": "Pakistani Bagan Mass Grave",
          "nameBn": "পাকিস্তানি বাগান গণকবর",
          "location": "Pakistani Bagan near Shibganj Mohila College, banks of Pagla River, Shibganj",
          "locationBn": "শিবগঞ্জ মহিলা কলেজের কাছে পাগলা নদীর তীরে পাকিস্তানি বাগান, শিবগঞ্জ",
          "adm3Pcode": "BGD.006.005.005",
          "upazila": "Shibganj",
          "upazilaBn": "শিবগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.68139,
            "lng": 88.1583
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য সাধারণ মানুষ ও মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "Countless civilians & freedom fighters",
          "date": "1971-07",
          "dateDisplayBn": "জুলাই–আগস্ট ১৯৭১",
          "dateDisplayEn": "July–August 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chapainababganj-dorshia-killing-field",
          "name": "Dorshia (Dobshia) Village Killing Field",
          "nameBn": "দোরশিয়া (দোবশিয়া) গ্রাম বধ্যভূমি",
          "location": "Dorshia village, Chhatrajitpur Union, Shibganj",
          "locationBn": "দোরশিয়া গ্রাম, ছত্রাজিতপুর ইউনিয়ন, শিবগঞ্জ",
          "adm3Pcode": "BGD.006.005.005",
          "upazila": "Shibganj",
          "upazilaBn": "শিবগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.68139,
            "lng": 88.1583
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 38,
          "casualtiesDisplayBn": "৩৮+ জন (১০ অক্টোবর ৩৮ জনসহ আরও বহু)",
          "casualtiesDisplayEn": "38+ (incl. 38 on 10 October)",
          "date": "1971-10-10",
          "dateDisplayBn": "১০ অক্টোবর ১৯৭১",
          "dateDisplayEn": "10 October 1971",
          "sources": [
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "chapainababganj-kalupur-killing-field",
          "name": "Kalupur Killing Field",
          "nameBn": "কালুপুর বধ্যভূমি",
          "location": "Kalupur, Shibganj",
          "locationBn": "কালুপুর, শিবগঞ্জ",
          "adm3Pcode": "BGD.006.005.005",
          "upazila": "Shibganj",
          "upazilaBn": "শিবগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.687402,
            "lng": 88.149823
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য মানুষ",
          "casualtiesDisplayEn": "Countless civilians",
          "sources": [
            "biswas-2000",
            "hasan-2001"
          ]
        }
      ]
    },
    {
      "id": 14,
      "adm2Pcode": "BGD.004.002",
      "bbsCode": "BD4018",
      "adm1Pcode": "BGD.004",
      "name": "Chuadanga",
      "nameBn": "চুয়াডাঙ্গা",
      "division": "Khulna",
      "divisionBn": "খুলনা",
      "centroid": {
        "lng": 88.88604,
        "lat": 23.65408
      },
      "siteCount": 18,
      "enrichedCount": 18,
      "sites": [
        {
          "id": "chuadanga-alamdanga-killing-field",
          "name": "Alamdanga Lal Bridge Killing Field",
          "nameBn": "আলমডাঙ্গা লালব্রিজ বধ্যভূমি",
          "location": "Beside Lal Bridge, 0.5 km from Alamdanga Railway Station, Alamdanga",
          "locationBn": "লালব্রিজ সংলগ্ন (আলমডাঙ্গা রেলওয়ে স্টেশন থেকে আধা কিলোমিটার দূরে), আলমডাঙ্গা",
          "adm3Pcode": "BGD.004.002.001",
          "upazila": "Alamdanga",
          "upazilaBn": "আলমডাঙ্গা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.76565,
            "lng": 88.94474
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 2000,
          "casualtiesDisplayBn": "প্রায় ২,০০০ জন",
          "casualtiesDisplayEn": "~2,000",
          "date": "1971-06",
          "dateDisplayBn": "জুন – ৭ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "June – 7 December 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chuadanga-wapda-guard-quarter",
          "name": "Alamdanga WAPDA Guard Quarter & Bungalow Torture Camp",
          "nameBn": "আলমডাঙ্গা ওয়াপদা গার্ড কোয়ার্টার বধ্যভূমি",
          "location": "WAPDA Guard Quarter & Division Bungalow near Lal Bridge, Alamdanga",
          "locationBn": "ওয়াপদা গার্ড কোয়ার্টার ও ডিভিশন বাংলো (লালব্রিজ সংলগ্ন), আলমডাঙ্গা",
          "adm3Pcode": "BGD.004.002.001",
          "upazila": "Alamdanga",
          "upazilaBn": "আলমডাঙ্গা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.76565,
            "lng": 88.94474
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 1000,
          "casualtiesDisplayBn": "সহস্রাধিক নারী-পুরুষ",
          "casualtiesDisplayEn": "1,000+ men and women",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "chuadanga-chuadanga-sadar-hospital",
          "name": "Chuadanga Sadar (Adhunik) Hospital Killing Field & Torture Cell",
          "nameBn": "চুয়াডাঙ্গা সদর (আধুনিক) হাসপাতাল বধ্যভূমি ও গণকবর",
          "location": "Behind and beside Chuadanga Sadar (Adhunik) Hospital, Chuadanga Sadar",
          "locationBn": "চুয়াডাঙ্গা সদর (আধুনিক) হাসপাতালের পেছনে ও পাশে, চুয়াডাঙ্গা সদর",
          "adm3Pcode": "BGD.004.002.002",
          "upazila": "Chuadanga Sadar",
          "upazilaBn": "চুয়াডাঙ্গা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.57441,
            "lng": 88.88462
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "শত শত থেকে হাজার হাজার মানুষ (সূত্রভেদে)",
          "casualtiesDisplayEn": "Hundreds to thousands (varies by source)",
          "date": "1971-04-15",
          "dateDisplayBn": "১৫ এপ্রিল – ৭ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "15 April – 7 December 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "chuadanga-south-hospital-para",
          "name": "South Hospital Para Mass Grave",
          "nameBn": "দক্ষিণ হাসপাতাল পাড়া বধ্যভূমি ও গণকবর",
          "location": "South Hospital Para, south of Chuadanga Sadar Hospital, Chuadanga Sadar",
          "locationBn": "দক্ষিণ হাসপাতাল পাড়া (চুয়াডাঙ্গা সদর হাসপাতালের দক্ষিণ দিকে), চুয়াডাঙ্গা সদর",
          "adm3Pcode": "BGD.004.002.002",
          "upazila": "Chuadanga Sadar",
          "upazilaBn": "চুয়াডাঙ্গা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.635151,
            "lng": 88.847362
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু নিরস্ত্র বাঙালি (একাধিক গণকবর)",
          "casualtiesDisplayEn": "Numerous civilians (multiple mass graves)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chuadanga-thana-council-para",
          "name": "Thana Council Para Killing Field & Mass Grave",
          "nameBn": "থানা কাউন্সিল পাড়া বধ্যভূমি ও গণকবর",
          "location": "Southeast of Thana Council, beside the canal near the railway line, Chuadanga Sadar",
          "locationBn": "থানা কাউন্সিল পাড়া (থানা কাউন্সিলের দক্ষিণ-পূর্বদিকে রেললাইনের কাছে খালের পাশে), চুয়াডাঙ্গা সদর",
          "adm3Pcode": "BGD.004.002.002",
          "upazila": "Chuadanga Sadar",
          "upazilaBn": "চুয়াডাঙ্গা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.57441,
            "lng": 88.88462
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক",
          "casualtiesDisplayEn": "100+",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "ahmed-chuadanga-muktijuddher-itihas"
          ]
        },
        {
          "id": "chuadanga-natudah-killing-field",
          "name": "Natudah High School (Hazar Duari) Torture Camp & Mass Grave",
          "nameBn": "নাটুদহ মাধ্যমিক বিদ্যালয় (হাজার দুয়ারী স্কুল) নির্যাতন কেন্দ্র ও গণকবর",
          "location": "Behind Natudah High School (Hazar Duari School), Natudah Union, Damurhuda",
          "locationBn": "নাটুদহ মাধ্যমিক বিদ্যালয় (হাজার দুয়ারী স্কুল) ও বিদ্যালয়ের পেছনে, নাটুদহ, দামুড়হুদা",
          "adm3Pcode": "BGD.004.002.003",
          "upazila": "Damurhuda",
          "upazilaBn": "দামুড়হুদা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.53107,
            "lng": 88.80023
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 200,
          "casualtiesDisplayBn": "দুই শতাধিক",
          "casualtiesDisplayEn": "200+",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "chuadanga-dashmile-killing-field",
          "name": "Dashmile Killing Field",
          "nameBn": "দশমাইল বধ্যভূমি",
          "location": "Dashmile, Chuadanga–Jhenaidah Highway, Chuadanga Sadar",
          "locationBn": "দশমাইল, চুয়াডাঙ্গা–ঝিনাইদহ সড়ক, চুয়াডাঙ্গা সদর",
          "adm3Pcode": "BGD.004.002.002",
          "upazila": "Chuadanga Sadar",
          "upazilaBn": "চুয়াডাঙ্গা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.57441,
            "lng": 88.88462
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য বাঙালি (সড়কজুড়ে ২০০+ নিহত)",
          "casualtiesDisplayEn": "Numerous civilians (200+ along the corridor)",
          "date": "1971-04-15",
          "dateDisplayBn": "১৫–১৬ এপ্রিল ১৯৭১",
          "dateDisplayEn": "15–16 April 1971",
          "sources": [
            "hasan-2001",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "chuadanga-hatboalia-bridge-killing-field",
          "name": "Hatboalia Bridge Massacre Site",
          "nameBn": "হাটবোয়ালিয়া ব্রিজ গণহত্যা ও বধ্যভূমি",
          "location": "Near Hatboalia Bridge, Hatboalia, Alamdanga",
          "locationBn": "হাটবোয়ালিয়া ব্রিজ সংলগ্ন, হাটবোয়ালিয়া, আলমডাঙ্গা",
          "adm3Pcode": "BGD.004.002.001",
          "upazila": "Alamdanga",
          "upazilaBn": "আলমডাঙ্গা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.823716,
            "lng": 88.862097
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "কয়েকজন নিরস্ত্র বাঙালি",
          "casualtiesDisplayEn": "Several civilians",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chuadanga-shantipara-babla-bagan-killing-field",
          "name": "Shantipara Babla Bagan (Bodu Mia's Mango Orchard) Killing Field",
          "nameBn": "শান্তিপাড়ার বাবলা বাগান (বদু মিয়ার আম বাগান) বধ্যভূমি",
          "location": "Shantipara (behind Bodu Mia's orchard, Palashpara, southwest of Sadar Hospital), Chuadanga Sadar",
          "locationBn": "শান্তিপাড়া (পলাশপাড়ার বদু মিয়ার বাগানের পেছনে, সদর হাসপাতালের দক্ষিণ-পশ্চিম দিকে), চুয়াডাঙ্গা সদর",
          "adm3Pcode": "BGD.004.002.002",
          "upazila": "Chuadanga Sadar",
          "upazilaBn": "চুয়াডাঙ্গা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.57441,
            "lng": 88.88462
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক",
          "casualtiesDisplayEn": "100+",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April – December 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "chuadanga-railway-station-south-signal-mass-grave",
          "name": "Chuadanga Railway Station South Signal Mass Grave",
          "nameBn": "চুয়াডাঙ্গা রেল স্টেশনের দক্ষিণের সিগন্যালের পার্শ্ববর্তী গণকবর",
          "location": "Beside the south signal of Chuadanga Railway Station, Chuadanga Sadar",
          "locationBn": "চুয়াডাঙ্গা রেল স্টেশনের দক্ষিণ দিকের সিগন্যালের পাশে, চুয়াডাঙ্গা সদর",
          "adm3Pcode": "BGD.004.002.002",
          "upazila": "Chuadanga Sadar",
          "upazilaBn": "চুয়াডাঙ্গা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.57441,
            "lng": 88.88462
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বেশ কিছু লাশ (২ জন শনাক্ত)",
          "casualtiesDisplayEn": "Several bodies (2 identified)",
          "date": "1971-12",
          "dateDisplayBn": "ডিসেম্বর ১৯৭১ (প্রথম সপ্তাহে আবিষ্কৃত)",
          "dateDisplayEn": "December 1971 (discovered in first week)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "chuadanga-upazila-parishad-killing-field",
          "name": "Chuadanga Sadar Upazila Parishad Mass Grave",
          "nameBn": "চুয়াডাঙ্গা সদর উপজেলা পরিষদ বধ্যভূমি ও গণকবর",
          "location": "Inside Chuadanga Sadar Upazila Parishad grounds, Chuadanga Sadar",
          "locationBn": "চুয়াডাঙ্গা সদর উপজেলা পরিষদের ভেতরের মাঠ, চুয়াডাঙ্গা সদর",
          "adm3Pcode": "BGD.004.002.002",
          "upazila": "Chuadanga Sadar",
          "upazilaBn": "চুয়াডাঙ্গা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.57441,
            "lng": 88.88462
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 3,
          "casualtiesDisplayBn": "অনেক নিরস্ত্র বাঙালি (৩ জন চিহ্নিত)",
          "casualtiesDisplayEn": "Numerous civilians (3 identified)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chuadanga-mathabhanga-river-mass-grave",
          "name": "Mathabhanga Riverbank Mass Graves",
          "nameBn": "মাথাভাঙা নদী গণকবর",
          "location": "Banks of the Mathabhanga River, Chuadanga town, Chuadanga Sadar",
          "locationBn": "মাথাভাঙা নদীর তীর ও আশেপাশের এলাকা, চুয়াডাঙ্গা শহর, চুয়াডাঙ্গা সদর",
          "adm3Pcode": "BGD.004.002.002",
          "upazila": "Chuadanga Sadar",
          "upazilaBn": "চুয়াডাঙ্গা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.646476,
            "lng": 88.84411
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য মৃতদেহ (একাধিক গণকবর)",
          "casualtiesDisplayEn": "Countless bodies (multiple mass graves)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "hasan-2001",
            "muktijuddho-kosh-vol3"
          ]
        },
        {
          "id": "chuadanga-sarojganj-massacre",
          "name": "Sarojganj Bazar Massacre Site",
          "nameBn": "সরোজগঞ্জ বাজার গণহত্যা",
          "location": "Sarojganj Bazar, Chuadanga–Jhenaidah Highway, Chuadanga Sadar",
          "locationBn": "সরোজগঞ্জ বাজার, চুয়াডাঙ্গা–ঝিনাইদহ সড়ক, চুয়াডাঙ্গা সদর",
          "adm3Pcode": "BGD.004.002.002",
          "upazila": "Chuadanga Sadar",
          "upazilaBn": "চুয়াডাঙ্গা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.57441,
            "lng": 88.88462
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 60,
          "casualtiesDisplayBn": "৬০–৭০ জন (সরোজগঞ্জ হাটে)",
          "casualtiesDisplayEn": "60–70 (at Sarojganj Bazar)",
          "date": "1971-04-15",
          "dateDisplayBn": "১৫–১৬ এপ্রিল ১৯৭১ (২ বৈশাখ ১৩৭৮)",
          "dateDisplayEn": "15–16 April 1971 (2 Baishakh 1378)",
          "sources": [
            "songramernotebook",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "chuadanga-jagannathpur-atkobor",
          "name": "Jagannathpur Atkobor (Eight Martyrs' Mass Grave)",
          "nameBn": "জগন্নাথপুর আট কবর (আট শহীদের গণকবর)",
          "location": "Jagannathpur village (near Bagoan border), Damurhuda",
          "locationBn": "জগন্নাথপুর গ্রাম (বাগোয়ান সীমান্ত সংলগ্ন), দামুড়হুদা",
          "adm3Pcode": "BGD.004.002.003",
          "upazila": "Damurhuda",
          "upazilaBn": "দামুড়হুদা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.53107,
            "lng": 88.80023
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 8,
          "casualtiesDisplayBn": "৮ জন (শহীদ মুক্তিযোদ্ধা)",
          "casualtiesDisplayEn": "8 (martyred freedom fighters)",
          "date": "1971-08-05",
          "dateDisplayBn": "৫ আগস্ট ১৯৭১",
          "dateDisplayEn": "5 August 1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "chuadanga-uthali-akandabaria-killing-field",
          "name": "Uthali–Akandabaria & Rail Yard Brick Kiln Killing Field",
          "nameBn": "উথলী-আকন্দবাড়িয়া ও রেল ইয়ার্ড ইটভাটা বধ্যভূমি",
          "location": "Uthali–Akandabaria (Guchchhagram) & brick kiln beside Uthali Rail Yard, Jibannagar",
          "locationBn": "উথলী-আকন্দবাড়িয়া (গুচ্ছগ্রাম) ও উথলী রেল ইয়ার্ড সংলগ্ন ইটভাটা, জীবননগর",
          "adm3Pcode": "BGD.004.002.004",
          "upazila": "Jibannagar",
          "upazilaBn": "জীবননগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.42241,
            "lng": 88.8213
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "সর্বাধিকসংখ্যক অজ্ঞাত শহীদ (এলাকাভিত্তিক)",
          "casualtiesDisplayEn": "Large number of unidentified victims",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chuadanga-jibannagar-kalabagan-killing-field",
          "name": "Jibannagar Kalabagan & Daulatganj Killing Field",
          "nameBn": "জীবননগর কলাবাগান ও দৌলৎগঞ্জ বধ্যভূমি",
          "location": "Beside Officers' Club (south of Jibannagar Fish Hatchery) & adjacent Daulatganj, Jibannagar",
          "locationBn": "অফিসার্স ক্লাব সংলগ্ন কলাবাগান (মৎস্য হ্যাচারির দক্ষিণে) ও দৌলৎগঞ্জ, জীবননগর",
          "adm3Pcode": "BGD.004.002.004",
          "upazila": "Jibannagar",
          "upazilaBn": "জীবননগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.42241,
            "lng": 88.8213
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 14,
          "casualtiesDisplayBn": "১৪–১৬ জন (কলাবাগানে ৮–১০ ও দৌলৎগঞ্জে ৬)",
          "casualtiesDisplayEn": "14–16 (8–10 at Kalabagan & 6 at Daulatganj)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chuadanga-jibannagar-stadium-mor-killing-field",
          "name": "Jibannagar Stadium Mor (Jhautala) Mass Grave",
          "nameBn": "জীবননগর স্টেডিয়াম মোড় (ঝাউতলা) বধ্যভূমি ও গণকবর",
          "location": "Near Jhautala, beside Jibannagar Stadium Mor, Jibannagar",
          "locationBn": "ঝাউতলা সংলগ্ন, জীবননগর স্টেডিয়াম মোড়ের পাশে, জীবননগর",
          "adm3Pcode": "BGD.004.002.004",
          "upazila": "Jibannagar",
          "upazilaBn": "জীবননগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.42241,
            "lng": 88.8213
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 30,
          "casualtiesDisplayBn": "৩০–৩৫ জন",
          "casualtiesDisplayEn": "30–35",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "chuadanga-jibannagar-thana-killing-field",
          "name": "Jibannagar Police Station (Thana) Torture Cell & Killing Field",
          "nameBn": "জীবননগর থানার পেছনের টর্চার সেল ও বধ্যভূমি",
          "location": "Behind Jibannagar Police Station (Thana) building, Jibannagar",
          "locationBn": "জীবননগর থানা ভবনের পেছনে, জীবননগর",
          "adm3Pcode": "BGD.004.002.004",
          "upazila": "Jibannagar",
          "upazilaBn": "জীবননগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.42241,
            "lng": 88.8213
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু নিরীহ ও মুক্তিকামী মানুষ",
          "casualtiesDisplayEn": "Numerous civilians",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 15,
      "adm2Pcode": "BGD.006.002",
      "bbsCode": "BD5038",
      "adm1Pcode": "BGD.006",
      "name": "Joypurhat",
      "nameBn": "জয়পুরহাট",
      "division": "Rajshahi",
      "divisionBn": "রাজশাহী",
      "centroid": {
        "lng": 89.11923,
        "lat": 25.09023
      },
      "siteCount": 10,
      "enrichedCount": 10,
      "sites": [
        {
          "id": "joypurhat-pagla-dewan-killing-field",
          "name": "Pagla Dewan Killing Field & Mass Graves",
          "nameBn": "পাগলা দেওয়ান বধ্যভূমি ও গণকবর",
          "location": "Pagla Dewan village (around the shrine), Charbarkat union, about 10 km east of Joypurhat town near the India border, Joypurhat Sadar",
          "locationBn": "পাগলা দেওয়ান গ্রাম (মাজার এলাকা), চরবরকত ইউনিয়ন, জয়পুরহাট শহর থেকে প্রায় ১০ কিলোমিটার পূর্বে, ভারত সীমান্তবর্তী, জয়পুরহাট সদর",
          "adm3Pcode": "BGD.006.002.002",
          "upazila": "Joypurhat Sadar",
          "upazilaBn": "জয়পুরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.08949,
            "lng": 89.04125
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 8,
          "casualties": 4000,
          "casualtiesDisplayBn": "৪,০০০–৫,০০০ জন (উৎসভেদে); ১৮ জুনের ঘটনায় ৪০-৪৫ জন নির্যাতিত, ৮ জন বেঁচে যান",
          "casualtiesDisplayEn": "4,000–5,000 (by source); on 18 June 40–45 tortured, 8 survived",
          "date": "1971",
          "dateDisplayBn": "মে মাসের শেষ – ডিসেম্বর ১৯৭১ (১৮ জুন গণহত্যাসহ)",
          "dateDisplayEn": "Late May – December 1971 (incl. the 18 June massacre)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook",
            "hasan-2001",
            "biswas-2000",
            "daily-sangbad-1994-04-16"
          ]
        },
        {
          "id": "joypurhat-korai-kadirpur",
          "name": "Korai Kadirpur Massacre & Killing Field",
          "nameBn": "কড়ই কাদিরপুর গণহত্যা ও বধ্যভূমি",
          "location": "Korai (Palpara) and adjoining Kadirpur villages, west bank of Dom Pukur beside the road, Joypurhat Sadar thana",
          "locationBn": "কড়ই (পালপাড়া) ও সংলগ্ন কাদিরপুর গ্রাম, রাস্তাসংলগ্ন ডোমপুকুরের পশ্চিম পাড়, জয়পুরহাট সদর থানা",
          "adm3Pcode": "BGD.006.002.002",
          "upazila": "Joypurhat Sadar",
          "upazilaBn": "জয়পুরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.08949,
            "lng": 89.04125
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 361,
          "casualtiesDisplayBn": "৩৬১ জন",
          "casualtiesDisplayEn": "361 killed",
          "date": "1971-04-19",
          "dateDisplayBn": "১৯ এপ্রিল ১৯৭১ (সোমবার, ৫ বৈশাখ ১৩৭৮), সকাল প্রায় ১১টা",
          "dateDisplayEn": "19 April 1971 (Monday), around 11 am",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "joypurhat-degree-college-field",
          "name": "Degree College Field (Joypurhat Government College) Killing Field & Mass Grave",
          "nameBn": "জয়পুরহাট ডিগ্রি কলেজ মাঠ (সরকারি কলেজ) বধ্যভূমি ও গণকবর",
          "location": "Joypurhat Government (Degree) College field, Sagarpara, west of the railway station, Joypurhat town, Joypurhat Sadar",
          "locationBn": "জয়পুরহাট সরকারি (ডিগ্রি) কলেজ মাঠ, সাগরপাড়া, স্টেশনের পশ্চিম পাশে, জয়পুরহাট শহর, জয়পুরহাট সদর",
          "adm3Pcode": "BGD.006.002.002",
          "upazila": "Joypurhat Sadar",
          "upazilaBn": "জয়পুরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.097152,
            "lng": 89.023636
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "অসংখ্য; বারোঘাটি পুকুরে শতাধিক ও আদর্শপাড়ায় শতাধিক লাশ; কলেজ মাঠে প্রায় ১০০ জনকে পুঁতে রাখা হয় (মুক্তিযোদ্ধাদের ভাষ্য)",
          "casualtiesDisplayEn": "Countless; 100+ bodies in Baroghati pond and 100+ at Adarshapara; about 100 buried in the college field (freedom fighters' account)",
          "date": "1971-05",
          "dateDisplayBn": "মে ১৯৭১ (প্রথম সপ্তাহে ক্যাম্প স্থাপন) থেকে মুক্তিযুদ্ধকালজুড়ে",
          "dateDisplayEn": "From the first week of May 1971 (camp established) through the war",
          "sources": [
            "gyankosh-vol4",
            "songramernotebook"
          ]
        },
        {
          "id": "joypurhat-sugar-mill-dome",
          "name": "Sugar Mill Dome (Joypurhat Sugar Mill Camp, Killing Field & Mass Grave)",
          "nameBn": "চিনি কল গম্বুজ (জয়পুরহাট চিনিকল বধ্যভূমি ও গণকবর)",
          "location": "Joypurhat Sugar Mill (Pakistan Army camp, guest house and mill pond), Joypurhat Sadar",
          "locationBn": "জয়পুরহাট সুগার মিল (পাকিস্তানি বাহিনীর ক্যাম্প, গেস্ট হাউজ ও চিনিকল পুকুর), জয়পুরহাট সদর",
          "adm3Pcode": "BGD.006.002.002",
          "upazila": "Joypurhat Sadar",
          "upazilaBn": "জয়পুরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.08949,
            "lng": 89.04125
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "কয়েক হাজার (জ্ঞানকোষের অনুমান); চিনিকল পুকুরে ৩০-৪০ জনের লাশ (মুক্তিযোদ্ধাদের ভাষ্য)",
          "casualtiesDisplayEn": "Several thousand (Gyankosh estimate); 30–40 bodies in the mill pond (freedom fighters' account)",
          "date": "1971-04-25",
          "dateDisplayBn": "২৫ এপ্রিল – ১৪ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "25 April – 14 December 1971",
          "sources": [
            "gyankosh-vol4",
            "songramernotebook"
          ]
        },
        {
          "id": "joypurhat-akkelpur-killing-field",
          "name": "Akkelpur Killing Field (Amutt Field, Belai Field & West Amutt Mass Graves)",
          "nameBn": "আক্কেলপুর বধ্যভূমি (আমুট্ট মাঠ, বেলাই মাঠ ও পশ্চিম আমুট্ট গণকবর)",
          "location": "Amutt mouza about 1 km north of the upazila sadar: Belai field south-west of Akkelpur Mohila College, Amutt rail gate, Amutt C&B pond bank and West Amutt beside the Joypurhat–Badalgachhi road, Akkelpur",
          "locationBn": "উপজেলা সদর থেকে প্রায় ১ কিলোমিটার উত্তরে আমুট্ট মৌজা: আক্কেলপুর মহিলা কলেজের দক্ষিণ-পশ্চিমে বেলাই মাঠ, আমুট্ট রেল গেইট, আমুট্ট সিএন্ডবি পুকুর পাড় ও জয়পুরহাট-বদলগাছি সড়কের পাশে পশ্চিম আমুট্ট, আক্কেলপুর",
          "adm3Pcode": "BGD.006.002.001",
          "upazila": "Akkelpur",
          "upazilaBn": "আক্কেলপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.9667,
            "lng": 89.01694
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 8,
          "casualtiesDisplayBn": "অর্ধশতাধিক থেকে শতাধিক মুক্তিযোদ্ধা ও সাধারণ মানুষ (উৎসভেদে)",
          "casualtiesDisplayEn": "Fifty to over a hundred freedom fighters and civilians (by source)",
          "date": "1971-06",
          "dateDisplayBn": "১৯৭১ (১৪/১৫ জুন মুক্তিযোদ্ধা দল আটক ও হত্যা)",
          "dateDisplayEn": "1971 (freedom-fighter group captured and killed, 14/15 June)",
          "sources": [
            "gyankosh-vol7",
            "gyankosh-vol1",
            "songramernotebook"
          ]
        },
        {
          "id": "joypurhat-panchbibi-killing-field",
          "name": "Panchbibi Killing Field (Go-hati Pond Mass Grave)",
          "nameBn": "পাঁচবিবি বধ্যভূমি (গো-হাটি পুকুর গণকবর)",
          "location": "Panchbibi cattle market (Go-hati) pond and Balighata, Panchbibi (India border upazila)",
          "locationBn": "পাঁচবিবি গো-হাটি পুকুর ও বালিঘাটা, পাঁচবিবি (ভারত সীমান্ত সংলগ্ন উপজেলা)",
          "adm3Pcode": "BGD.006.002.005",
          "upazila": "Panchbibi",
          "upazilaBn": "পাঁচবিবি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.18728,
            "lng": 89.01967
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "শতাধিক (গো-হাটি পুকুর); আরও বহু ভারতগামী শরণার্থী",
          "casualtiesDisplayEn": "Over a hundred (Go-hati pond); many more India-bound refugees",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "joypurhat-pahnanda-mission-mass-grave",
          "name": "Pahnanda Mission Bridge Mass Grave",
          "nameBn": "পাহনন্দা মিশন সেতু সংলগ্ন গণকবর",
          "location": "Beside the bridge on the east side of Pahnanda Mission, Joypurhat Sadar",
          "locationBn": "পাহনন্দা মিশনের পূর্ব পাশে সেতু সংলগ্ন, জয়পুরহাট সদর",
          "adm3Pcode": "BGD.006.002.002",
          "upazila": "Joypurhat Sadar",
          "upazilaBn": "জয়পুরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.08949,
            "lng": 89.04125
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "১০-১২ জন অজ্ঞাতপরিচয় (মুক্তিযোদ্ধাদের ভাষ্য)",
          "casualtiesDisplayEn": "10–12 unidentified (freedom fighters' account)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "joypurhat-khanjanpur-girls-school-mass-grave",
          "name": "Khanjanpur Girls' High School Well Mass Grave",
          "nameBn": "খঞ্জনপুর বালিকা উচ্চবিদ্যালয় গণকবর",
          "location": "Drinking-water well in the field of Khanjanpur Girls' High School, Joypurhat (upazila not stated in source)",
          "locationBn": "খঞ্জনপুর বালিকা উচ্চবিদ্যালয় মাঠের কুয়ো, জয়পুরহাট (উৎসে উপজেলার উল্লেখ নেই)",
          "adm3Pcode": "BGD.006.002.002",
          "upazila": "Joypurhat Sadar",
          "upazilaBn": "জয়পুরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.104062,
            "lng": 88.999241
          },
          "precision": "exact",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "১৫-২০ জন অজ্ঞাতপরিচয় (মুক্তিযোদ্ধাদের ভাষ্য)",
          "casualtiesDisplayEn": "15–20 unidentified (freedom fighters' account)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "joypurhat-chhoto-manik-mass-grave",
          "name": "Chhoto Manik Mass Grave",
          "nameBn": "ছোট মানিক গণকবর",
          "location": "Chhoto Manik, beside the paved road in present-day Panchbibi municipal town, Panchbibi",
          "locationBn": "ছোট মানিক, বর্তমান পাঁচবিবি পৌর শহরে পাকা রাস্তার পাশে, পাঁচবিবি",
          "adm3Pcode": "BGD.006.002.005",
          "upazila": "Panchbibi",
          "upazilaBn": "পাঁচবিবি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.18728,
            "lng": 89.01967
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "প্রায় ১৫ জন",
          "casualtiesDisplayEn": "About 15",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ১৪ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April – 14 December 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "joypurhat-shalpara-bazar-mass-grave",
          "name": "Shalpara Bazar (Chhoto Jamuna Bridge) Mass Grave",
          "nameBn": "শালপাড়া বাজার গণকবর (ছোট যমুনা সেতুর পাশে)",
          "location": "Beside the Chhoto Jamuna river bridge at Shalpara Bazar (upazila not stated in source; placed in Panchbibi from the archive's Panchbibi series and shared informant)",
          "locationBn": "শালপাড়া বাজারের ছোট যমুনা নদীর সেতুর পাশে (উৎসে উপজেলার উল্লেখ নেই)",
          "adm3Pcode": "BGD.006.002.005",
          "upazila": "Panchbibi",
          "upazilaBn": "পাঁচবিবি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.18728,
            "lng": 89.01967
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "৪০-৫০ জন সাধারণ মানুষ (মুক্তিযোদ্ধা আবদুল বাতেনের ভাষ্য)",
          "casualtiesDisplayEn": "40–50 civilians (freedom fighter Abdul Baten's account)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 16,
      "adm2Pcode": "BGD.005.001",
      "bbsCode": "BD4539",
      "adm1Pcode": "BGD.005",
      "name": "Jamalpur",
      "nameBn": "জামালপুর",
      "division": "Mymensingh",
      "divisionBn": "ময়মনসিংহ",
      "centroid": {
        "lng": 89.77621,
        "lat": 25.08818
      },
      "siteCount": 15,
      "enrichedCount": 15,
      "sites": [
        {
          "id": "jamalpur-shamshanghat-killing-field",
          "name": "Chhonkanda Shmashanghat Killing Field",
          "nameBn": "ছনকান্দা শ্মশানঘাট বধ্যভূমি",
          "location": "Shmashanghat at Chhonkanda beside Sherpur Ghat, on the Brahmaputra bank, south-east corner of Jamalpur town (municipal area), Jamalpur Sadar",
          "locationBn": "শেরপুর ঘাট-সংলগ্ন ছনকান্দার শ্মশানঘাট, ব্রহ্মপুত্র নদের তীর, জামালপুর জেলা সদরের দক্ষিণ-পূর্ব কোণ (পৌর এলাকা), জামালপুর সদর",
          "adm3Pcode": "BGD.005.001.004",
          "upazila": "Jamalpur Sadar",
          "upazilaBn": "জামালপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.83786,
            "lng": 89.97427
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "শত শত মানুষ (একদিনেই ১০ জনের অধিক গুলিতে নিহত)",
          "casualtiesDisplayEn": "Hundreds (more than 10 shot on a single day)",
          "date": "1971",
          "dateDisplayBn": "২২ এপ্রিল – ডিসেম্বর ১৯৭১ (যুদ্ধের নয় মাস)",
          "dateDisplayEn": "22 April – December 1971 (throughout the war)",
          "sources": [
            "gyankosh-vol3",
            "muktijuddho-kosh-vol2",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "daily-bangla-1972-02-12"
          ]
        },
        {
          "id": "jamalpur-pti-camp",
          "name": "PTI Camp Torture Centre & Killing Field",
          "nameBn": "পিটিআই ক্যাম্প বধ্যভূমি",
          "location": "Pakistan Army camp at the Primary Teachers' Institute (PTI), Jamalpur town, Jamalpur Sadar",
          "locationBn": "পিটিআই (প্রাইমারি টিচার্স ইনস্টিটিউট)-এ পাকিস্তানি বাহিনীর ক্যাম্প, জামালপুর শহর, জামালপুর সদর",
          "adm3Pcode": "BGD.005.001.004",
          "upazila": "Jamalpur Sadar",
          "upazilaBn": "জামালপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.83786,
            "lng": 89.97427
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "বহু নিরীহ বাঙালি",
          "casualtiesDisplayEn": "Many unarmed Bengalis",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১ (২২ এপ্রিল ক্যাম্প স্থাপন)",
          "dateDisplayEn": "April – December 1971 (camp set up after 22 April)",
          "sources": [
            "hasan-2001",
            "daily-bangla-1972-02-12",
            "gyankosh-vol3"
          ]
        },
        {
          "id": "jamalpur-bakshiganj-mass-grave",
          "name": "Bakshiganj Union Mass Graves",
          "nameBn": "বক্সীগঞ্জ গণকবর",
          "location": "Several mass graves in Bakshiganj (Boxiganj) Union, Bakshiganj",
          "locationBn": "বক্সীগঞ্জ ইউনিয়নের বিভিন্ন গণকবর, বকশীগঞ্জ",
          "adm3Pcode": "BGD.005.001.001",
          "upazila": "Bakshiganj",
          "upazilaBn": "বকশীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.18309,
            "lng": 89.8701
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "কয়েকটি গণকবর থেকে ৫০–৬০টি করে লাশ উত্তোলন; আরও কয়েকটি খোঁড়া যায়নি",
          "casualtiesDisplayEn": "50–60 bodies each exhumed from several graves; others left unexcavated",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (দৈনিক বাংলা, ১০ মে ১৯৭২-এ প্রতিবেদিত)",
          "dateDisplayEn": "1971 (reported in Dainik Bangla, 10 May 1972)",
          "sources": [
            "hasan-2001",
            "muktijuddho-kosh-vol3",
            "daily-bangla-1972-05-10",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jamalpur-ashek-mahmud-college",
          "name": "Ashek Mahmud College Degree Hostel Torture Centre & Killing Field",
          "nameBn": "আশেক মাহমুদ কলেজ নির্যাতনকেন্দ্র ও বধ্যভূমি",
          "location": "Old degree hostel of Government Ashek Mahmud College (Al-Badr camp), Jamalpur town, Jamalpur Sadar",
          "locationBn": "সরকারি আশেক মাহমুদ কলেজের পুরাতন ডিগ্রি হোস্টেল (আলবদর ক্যাম্প), জামালপুর শহর, জামালপুর সদর",
          "adm3Pcode": "BGD.005.001.004",
          "upazila": "Jamalpur Sadar",
          "upazilaBn": "জামালপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.931232,
            "lng": 89.935313
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 6,
          "casualtiesDisplayBn": "বহু মুক্তিযোদ্ধা ও সাধারণ মানুষ",
          "casualtiesDisplayEn": "Many freedom fighters and civilians",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধের নয় মাস)",
          "dateDisplayEn": "1971 (throughout the nine-month war)",
          "sources": [
            "gyankosh-vol1",
            "muktijuddho-kosh-vol2",
            "hasan-2001",
            "muktijuddho-kosh-vol1",
            "biswas-2000",
            "gyankosh-vol6"
          ]
        },
        {
          "id": "jamalpur-rashidpur-ghat-killing-field",
          "name": "Rashidpur Ghat Killing Field",
          "nameBn": "রশিদপুর ঘাট বধ্যভূমি",
          "location": "Rashidpur Ghat on the Jhenai River (a branch of the Brahmaputra), Jamalpur municipal area, Jamalpur Sadar",
          "locationBn": "ঝিনাই নদী (ব্রহ্মপুত্র নদের শাখা) সংলগ্ন রশিদপুর ঘাট, জামালপুর পৌর এলাকা, জামালপুর সদর",
          "adm3Pcode": "BGD.005.001.004",
          "upazila": "Jamalpur Sadar",
          "upazilaBn": "জামালপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.75607,
            "lng": 89.986047
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "বহু সাধারণ মানুষ ও মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "Many civilians and freedom fighters",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধের নয় মাস)",
          "dateDisplayEn": "1971 (throughout the nine-month war)",
          "sources": [
            "gyankosh-vol9",
            "hasan-2001",
            "daily-bangla-1972-02-12"
          ]
        },
        {
          "id": "jamalpur-banpara-fauti-graveyard-mass-grave",
          "name": "Banpara Fauti Graveyard Mass Grave",
          "nameBn": "বনপাড়া ফৌতি গোরস্থান গণকবর",
          "location": "Fauti graveyard at Banpara, south of the town's central graveyard, south-west of Jamalpur district town, Jamalpur Sadar",
          "locationBn": "বনপাড়ার ফৌতি গোরস্থান, শহরের কেন্দ্রীয় গোরস্থান-সংলগ্ন দক্ষিণ পাশে, জামালপুর জেলা সদরের দক্ষিণ-পশ্চিমে, জামালপুর সদর",
          "adm3Pcode": "BGD.005.001.004",
          "upazila": "Jamalpur Sadar",
          "upazilaBn": "জামালপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.83786,
            "lng": 89.97427
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "বহু মুক্তিকামী মানুষ",
          "casualtiesDisplayEn": "Many pro-liberation people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (যুদ্ধের নয় মাস; ১১ ডিসেম্বর মুক্তির পর গণকবর শনাক্ত)",
          "dateDisplayEn": "1971 (throughout the war; graves identified after liberation on 11 December)",
          "sources": [
            "gyankosh-vol6",
            "gyankosh-vol1"
          ]
        },
        {
          "id": "jamalpur-piyarpur-river-ghat-killing-field",
          "name": "Piyarpur River Ghat Killing Field",
          "nameBn": "পিয়ারপুর নদীর ঘাট বধ্যভূমি",
          "location": "Former river ghat on the Brahmaputra branch between Piyarpur Maharaj Shashikanta High School (Pakistan Army camp) and the old graveyard at Mirzapur, Piyarpur, Itail Union, Jamalpur Sadar",
          "locationBn": "পিয়ারপুর মহারাজ শশীকান্ত উচ্চ বিদ্যালয় (পাকসেনা ক্যাম্প) ও মির্জাপুরের পুরাতন গোরস্থানের মাঝামাঝি সাবেক নদীর ঘাট, পিয়ারপুর, ইটাইল ইউনিয়ন, জামালপুর সদর",
          "adm3Pcode": "BGD.005.001.004",
          "upazila": "Jamalpur Sadar",
          "upazilaBn": "জামালপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.83786,
            "lng": 89.97427
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "বিভিন্ন এলাকা থেকে আনা বহু মানুষ",
          "casualtiesDisplayEn": "Many people brought from various areas",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol6",
            "hasan-2001",
            "daily-bangla-1972-02-12"
          ]
        },
        {
          "id": "jamalpur-college-camp-killing-field",
          "name": "College Camp Killing Field",
          "nameBn": "কলেজ ক্যাম্প বধ্যভূমি",
          "location": "A college camp in Jamalpur (the college is not named in the source)",
          "locationBn": "জামালপুরের কলেজ ক্যাম্প (সূত্রে কলেজের নাম উল্লেখ নেই)",
          "adm3Pcode": "BGD.005.001.004",
          "upazila": "Jamalpur Sadar",
          "upazilaBn": "জামালপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.83786,
            "lng": 89.97427
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য নিরস্ত্র মানুষ (এলাকাবাসীর ভাষ্য)",
          "casualtiesDisplayEn": "Countless unarmed people (according to local residents)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "hasan-2001",
            "daily-bangla-1972-02-12"
          ]
        },
        {
          "id": "jamalpur-bakshiganj-gohati-mass-grave",
          "name": "Bakshiganj Gohati (Old Cattle Market) Mass Grave",
          "nameBn": "বকশীগঞ্জ গোহাটি গণকবর",
          "location": "Old cattle market (Puraton Gohati), Bakshiganj",
          "locationBn": "পুরাতন গোহাটি, বকশীগঞ্জ",
          "adm3Pcode": "BGD.005.001.001",
          "upazila": "Bakshiganj",
          "upazilaBn": "বকশীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.18309,
            "lng": 89.8701
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "কয়েকজন মুক্তিযোদ্ধা ও মুক্তিযুদ্ধের পক্ষের মানুষ (৫ জনের নাম উল্লিখিত)",
          "casualtiesDisplayEn": "Several freedom fighters and pro-liberation people (5 named)",
          "date": "1971",
          "dateDisplayBn": "২৬ এপ্রিল, ১৬ সেপ্টেম্বর ও ৯ নভেম্বর ১৯৭১",
          "dateDisplayEn": "26 April, 16 September and 9 November 1971",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "jamalpur-bakshiganj-nm-high-school-killing-field",
          "name": "Bakshiganj N. M. High School Field Killing Field & Mass Grave",
          "nameBn": "বকশীগঞ্জ এন এম হাইস্কুল মাঠসংলগ্ন বধ্যভূমি ও গণকবর",
          "location": "North side of the Bakshiganj N. M. High School field, west of the Pakistan Army camp at the Union Parishad building, Bakshiganj",
          "locationBn": "বকশীগঞ্জ এন এম উচ্চ বিদ্যালয় মাঠের উত্তর পাশ, ইউনিয়ন পরিষদ ভবনের পাকসেনা ক্যাম্পের পশ্চিমে, বকশীগঞ্জ",
          "adm3Pcode": "BGD.005.001.001",
          "upazila": "Bakshiganj",
          "upazilaBn": "বকশীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.18309,
            "lng": 89.8701
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "কয়েকজন মুক্তিযোদ্ধাসহ বহু নিরপরাধ মানুষ",
          "casualtiesDisplayEn": "Many civilians including several freedom fighters",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "jamalpur-dhanua-kamalpur-mass-grave",
          "name": "Dhanua-Kamalpur Mass Grave",
          "nameBn": "ধানুয়া-কামালপুর গণকবর",
          "location": "West side of Dhanua Kamalpur Bazar, beside the Pakistan Army's Kamalpur base, Bakshiganj",
          "locationBn": "ধানুয়া কামালপুর বাজারের পশ্চিম পাশ, পাকসেনাদের কামালপুর ঘাঁটি-সংলগ্ন, বকশীগঞ্জ",
          "adm3Pcode": "BGD.005.001.001",
          "upazila": "Bakshiganj",
          "upazilaBn": "বকশীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.277822,
            "lng": 89.859624
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য মানুষ (মুক্তির দিনে বাংকারে ১৬ জন নারীর লাশ)",
          "casualtiesDisplayEn": "Countless victims (bodies of 16 women found in a bunker on liberation day)",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ৪ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April – 4 December 1971",
          "sources": [
            "gyankosh-vol5"
          ]
        },
        {
          "id": "jamalpur-kamalpur-epr-camp-killing-field",
          "name": "Kamalpur EPR Camp Killing Field",
          "nameBn": "কামালপুর ইপিআর ক্যাম্প বধ্যভূমি",
          "location": "North-west of the Kamalpur EPR Camp memorial, near the India border, Bakshiganj",
          "locationBn": "কামালপুর ইপিআর ক্যাম্প স্মৃতিস্তম্ভের উত্তর-পশ্চিম পাশ, ভারত সীমান্তবর্তী এলাকা, বকশীগঞ্জ",
          "adm3Pcode": "BGD.005.001.001",
          "upazila": "Bakshiganj",
          "upazilaBn": "বকশীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.18309,
            "lng": 89.8701
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য মানুষ",
          "casualtiesDisplayEn": "Countless victims",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (৪ ডিসেম্বর ক্যাম্পের পতন)",
          "dateDisplayEn": "1971 (camp captured on 4 December)",
          "sources": [
            "gyankosh-vol2"
          ]
        },
        {
          "id": "jamalpur-adarvita-nagar-massacre",
          "name": "Adarvita-Nagar Village Massacre & Mass Grave",
          "nameBn": "আদারভিটা-নগর গ্রাম গণহত্যা ও গণকবর",
          "location": "Nagar and Nalka villages, Adarvita Union; graves beside the Nagar–Kalibari road, Madarganj",
          "locationBn": "আদারভিটা ইউনিয়নের নগর ও নলকা গ্রাম; নগর-কালীবাড়ি মোড়ের রাস্তার পাশে কবর, মাদারগঞ্জ",
          "adm3Pcode": "BGD.005.001.005",
          "upazila": "Madarganj",
          "upazilaBn": "মাদারগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.90488,
            "lng": 89.71696
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "৯ জন হতাহত (জ্ঞানকোষ); ৬ শহীদের গণকবর (মুক্তিযুদ্ধ কোষ)",
          "casualtiesDisplayEn": "9 killed or wounded (Gyankosh); mass grave of 6 martyrs (Muktijuddho Kosh)",
          "date": "1971-10-29",
          "dateDisplayBn": "২৯ অক্টোবর ১৯৭১ (৩ রমজান; মুক্তিযুদ্ধ কোষ মতে সেপ্টেম্বর ১৯৭১)",
          "dateDisplayEn": "29 October 1971 (3 Ramadan; Muktijuddho Kosh says September 1971)",
          "sources": [
            "gyankosh-vol1",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jamalpur-bahadurabad-ferry-ghat-killing-field",
          "name": "Bahadurabad Ferry Ghat Killing Field",
          "nameBn": "বাহাদুরাবাদ ফেরিঘাট বধ্যভূমি",
          "location": "Bahadurabad ferry ghat area, Dewanganj",
          "locationBn": "বাহাদুরাবাদ ফেরিঘাট এলাকা, দেওয়ানগঞ্জ",
          "adm3Pcode": "BGD.005.001.002",
          "upazila": "Dewanganj",
          "upazilaBn": "দেওয়ানগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.168523,
            "lng": 89.734774
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য মানুষ",
          "casualtiesDisplayEn": "Countless people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "hasan-2001",
            "daily-bangla-1972-02-12"
          ]
        },
        {
          "id": "jamalpur-islampur-goalar-ghat-killing-field",
          "name": "Islampur Goalar Ghat Killing Field",
          "nameBn": "ইসলামপুর গোয়ালার ঘাট বধ্যভূমি",
          "location": "Goalar Ghat, Islampur (1971 thana)",
          "locationBn": "গোয়ালার ঘাট (গোয়লার ঘাট), ইসলামপুর থানা (১৯৭১)",
          "adm3Pcode": "BGD.005.001.003",
          "upazila": "Islampur",
          "upazilaBn": "ইসলামপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.07996,
            "lng": 89.79179
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "বহু নিরীহ বাঙালি",
          "casualtiesDisplayEn": "Many unarmed Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "hasan-2001",
            "daily-bangla-1972-02-12"
          ]
        }
      ]
    },
    {
      "id": 17,
      "adm2Pcode": "BGD.001.004",
      "bbsCode": "BD1042",
      "adm1Pcode": "BGD.001",
      "name": "Jhalokati",
      "nameBn": "ঝালকাঠি",
      "division": "Barishal",
      "divisionBn": "বরিশাল",
      "centroid": {
        "lng": 90.20167,
        "lat": 22.60726
      },
      "siteCount": 27,
      "enrichedCount": 26,
      "sites": [
        {
          "id": "jhalokati-sugandha-river-killing-field",
          "name": "Sugandha Riverbank Killing Field (Municipal Ferry Ghat)",
          "nameBn": "সুগন্ধা নদীর তীর বধ্যভূমি (পৌর খেয়াঘাট)",
          "location": "Sugandha riverbank in front of the Pourashava, municipal ferry ghat area, Jhalakathi town",
          "locationBn": "ঝালকাঠি শহর, পৌরসভার সম্মুখে সুগন্ধা নদীর তীর (পৌর খেয়াঘাট এলাকা)",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 108,
          "casualtiesDisplayBn": "অসংখ্য; এক দিনেই ১০৮ জন হত্যার বিবরণ",
          "casualtiesDisplayEn": "Countless; 108 reported killed on a single day",
          "date": "1971-04-27",
          "dateDisplayBn": "২৭ এপ্রিল – ৮ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "27 April – 8 December 1971",
          "sources": [
            "gyankosh-vol10",
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-gabkhan-killing-field",
          "name": "Gabkhan Riverbank Killing Field",
          "nameBn": "গাবখান বধ্যভূমি",
          "location": "Field on the Gabkhan river bank near Gabkhan Hat (site of a Pakistan Army base), Gabkhan union",
          "locationBn": "গাবখান ইউনিয়ন, গাবখান হাটের কাছে গাবখান নদীর পাড়ের মাঠ (পাকবাহিনীর ঘাঁটি সংলগ্ন)",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.665743,
            "lng": 90.132275
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অনেক মানুষ (সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Many (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (বিভিন্ন সময়ে)",
          "dateDisplayEn": "1971 (at various times)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-dumuria-killing-field",
          "name": "Dumuria Killing Field",
          "nameBn": "ডুমুরিয়া (ডুমুরদিয়া) বধ্যভূমি",
          "location": "Canal bank near the village club, Dumuria village, Kirtipasha Union",
          "locationBn": "কীর্তিপাশা ইউনিয়ন, ডুমুরিয়া গ্রাম, স্থানীয় ক্লাবের কাছে খালপাড়",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.702149,
            "lng": 90.163306
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 19,
          "casualtiesDisplayBn": "১৯ জন (১০ জুন); পরে আরও অসংখ্য",
          "casualtiesDisplayEn": "19 (on 10 June); countless more at other times",
          "date": "1971-06-10",
          "dateDisplayBn": "১০ জুন ১৯৭১",
          "dateDisplayEn": "10 June 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-bhimruli-killing-field",
          "name": "Bhimruli School Canal-Bank Killing Field",
          "nameBn": "ভীমরুলী বধ্যভূমি",
          "location": "Canal bank behind Bhimruli School, Bhimruli village, Kirtipasha Union",
          "locationBn": "কীর্ত্তিপাশা ইউনিয়ন, ভীমরুলী গ্রাম, ভীমরুলী স্কুলের পিছনে খালের পাড়",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.71372,
            "lng": 90.162597
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 7,
          "casualtiesDisplayBn": "৭ জন (৭ জুন); যুদ্ধকালে আরও অসংখ্য",
          "casualtiesDisplayEn": "7 (on 7 June); countless more during the war",
          "date": "1971-06-07",
          "dateDisplayBn": "৭ জুন ১৯৭১ (এবং যুদ্ধের নয় মাস জুড়ে)",
          "dateDisplayEn": "7 June 1971 (and throughout the war)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-ramanathpur-killing-field",
          "name": "Ramanathpur Sharif Bari Pond Killing Field",
          "nameBn": "রমানাথপুর (শরীফ বাড়ি) বধ্যভূমি",
          "location": "Pond bank of Sharif Bari, Ramanathpur village, Jhalokati Sadar",
          "locationBn": "ঝালকাঠি সদর, রমানাথপুর গ্রাম, শরীফ বাড়ির পুকুর পাড়",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 22,
          "casualtiesDisplayBn": "২২ জন (২১ মে ৫ জন, ২৩ মে ১৭ জন)",
          "casualtiesDisplayEn": "22 (5 on 21 May, 17 on 23 May)",
          "date": "1971-05-21",
          "dateDisplayBn": "২১ ও ২৩ মে ১৯৭১",
          "dateDisplayEn": "21 & 23 May 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-shatibari-killing-field",
          "name": "Shatibari Killing Field",
          "nameBn": "সটিবাড়ি বধ্যভূমি",
          "location": "Rajapur",
          "locationBn": "রাজাপুর",
          "adm3Pcode": "BGD.001.004.004",
          "upazila": "Rajapur",
          "upazilaBn": "রাজাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.57043,
            "lng": 90.14356
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "jhalokati-rajapur-thanaghat-killing-field",
          "name": "Rajapur Thana Ghat (Baghri Ghat) Killing Field",
          "nameBn": "রাজাপুর থানাঘাট (বাঘরী ঘাট) বধ্যভূমি",
          "location": "Baghri ghat beside Rajapur Thana, Rajapur upazila town",
          "locationBn": "রাজাপুর উপজেলা শহর, থানা সংলগ্ন বাঘরী ঘাট",
          "adm3Pcode": "BGD.001.004.004",
          "upazila": "Rajapur",
          "upazilaBn": "রাজাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.570311,
            "lng": 90.1422
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "কয়েকশ (১৫ জন শনাক্ত); স্থানীয় ভাষ্যে দুই শতাধিক সাধারণ মানুষ ও ১০ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "Several hundred (15 identified); local account: 200+ civilians and 10 freedom fighters",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিলের মাঝামাঝি – নভেম্বরের মাঝামাঝি ১৯৭১ (৩ জুলাই ১০ জন মুক্তিযোদ্ধা হত্যা)",
          "dateDisplayEn": "Mid-April – mid-November 1971 (10 freedom fighters killed on 3 July)",
          "sources": [
            "gyankosh-vol9",
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-palbari-killing-field",
          "name": "Palbari Torture Cell & Godown Ghat Killing Field",
          "nameBn": "পালবাড়ি টর্চার সেল ও গোডাউনঘাট বধ্যভূমি",
          "location": "Palbari area, ghat in front of the present government food godown, Jhalakathi town",
          "locationBn": "ঝালকাঠি শহরের পালবাড়ি এলাকা, বর্তমান সরকারি খাদ্য গুদামের সামনের ঘাট",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অগণিত (অধিকাংশের পরিচয় অজ্ঞাত)",
          "casualtiesDisplayEn": "Countless (most unidentified)",
          "date": "1971-04-27",
          "dateDisplayBn": "২৭ এপ্রিল – ৭ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "27 April – 7 December 1971",
          "sources": [
            "gyankosh-vol5",
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-aorabunia-high-school-massacre",
          "name": "Aorabunia High School Massacre Site",
          "nameBn": "আওরাবুনিয়া হাইস্কুল বধ্যভূমি",
          "location": "In front of Aorabunia High School, Aorabunia, Kathalia (post writes 'কাঁঠালদিয়া উপজেলা')",
          "locationBn": "কাঁঠালিয়া, আওরাবুনিয়া, আওরাবুনিয়া হাইস্কুলের সামনে (পোস্টে 'কাঁঠালদিয়া উপজেলা' লেখা)",
          "adm3Pcode": "BGD.001.004.002",
          "upazila": "Kanthalia",
          "upazilaBn": "কাঠালিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.4019,
            "lng": 90.12283
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 27,
          "casualtiesDisplayBn": "২৭ জন",
          "casualtiesDisplayEn": "27",
          "date": "1971-06-09",
          "dateDisplayBn": "৯ জুন ১৯৭১ (২৬ জ্যৈষ্ঠ, বুধবার)",
          "dateDisplayEn": "9 June 1971 (26 Jyoishtho, Wednesday)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-dasherbari-massacre",
          "name": "Dasher Bari Massacre Site",
          "nameBn": "দাশেরবাড়ি বধ্যভূমি",
          "location": "Dasher Bari, 'Amura' Union (as written), Kathalia (post writes 'কাঁঠালদিয়া উপজেলা')",
          "locationBn": "কাঁঠালিয়া, আমুরা ইউনিয়ন (পোস্টের বানান), দাশের বাড়ি (পোস্টে 'কাঁঠালদিয়া উপজেলা' লেখা)",
          "adm3Pcode": "BGD.001.004.002",
          "upazila": "Kanthalia",
          "upazilaBn": "কাঠালিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.4019,
            "lng": 90.12283
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 39,
          "casualtiesDisplayBn": "৩৯ জন গ্রামবাসী",
          "casualtiesDisplayEn": "39 villagers",
          "date": "1971-05-25",
          "dateDisplayBn": "২৫ মে ১৯৭১ (১১ জ্যৈষ্ঠ)",
          "dateDisplayEn": "25 May 1971 (11 Jyoishtho)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-kathipara-mass-grave",
          "name": "Kathipara Jungle Mass Grave",
          "nameBn": "কাঠিপাড়া গণকবর",
          "location": "Jungle in Kathipara village, Shukragar Union, Rajapur",
          "locationBn": "রাজাপুর, শুক্রাগড় ইউনিয়ন, কাঠিপাড়া গ্রামের জঙ্গল",
          "adm3Pcode": "BGD.001.004.004",
          "upazila": "Rajapur",
          "upazilaBn": "রাজাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.57043,
            "lng": 90.14356
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য পুরুষ",
          "casualtiesDisplayEn": "Countless men",
          "date": "1971-04-17",
          "dateDisplayBn": "১৭ এপ্রিল ১৯৭১ (২০০৯ সালে গণকবর পুনরাবিষ্কৃত)",
          "dateDisplayEn": "17 April 1971 (grave rediscovered in 2009)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-rajapur-memorial-killing-field",
          "name": "Rajapur Killing Field Memorial",
          "nameBn": "রাজাপুর বধ্যভূমি",
          "location": "Rajapur (exact spot not stated; victims thrown into a nearby canal; memorial monument)",
          "locationBn": "রাজাপুর (নির্দিষ্ট স্থান উল্লেখ নেই; নিকটস্থ খালে লাশ ফেলা হয়; স্মৃতিসৌধ রয়েছে)",
          "adm3Pcode": "BGD.001.004.004",
          "upazila": "Rajapur",
          "upazilaBn": "রাজাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.57043,
            "lng": 90.14356
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ",
          "casualtiesDisplayEn": "Many people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (রাজাপুর ২৩ নভেম্বর মুক্ত হয়)",
          "dateDisplayEn": "1971 (Rajapur liberated 23 November)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-manpasha-rishibari-killing-field",
          "name": "Manpasha Rishi Bari Killing Field",
          "nameBn": "মানপাশা ঋষিবাড়ি বধ্যভূমি",
          "location": "Rishi Bari, Manpasha village, Nalchity",
          "locationBn": "নলছিটি, মানপাশা গ্রামের ঋষি বাড়ি",
          "adm3Pcode": "BGD.001.004.003",
          "upazila": "Nalchhity",
          "upazilaBn": "নলছিটি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.63474,
            "lng": 90.27033
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বেশ কয়েকজন",
          "casualtiesDisplayEn": "Several people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (তারিখ অজ্ঞাত)",
          "dateDisplayEn": "1971 (date unknown)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-nalchity-tamakpatti-massacre",
          "name": "Nalchity Tamakpatti Canal-Bank Massacre Site",
          "nameBn": "নলছিটি তামাকপট্টি বধ্যভূমি",
          "location": "Bank of Tamakpatti canal (beside the present ferry ghat), Nalchity municipal area",
          "locationBn": "নলছিটি পৌর এলাকা, তামাকপট্টি খালের পাড় (বর্তমান ফেরিঘাট সংলগ্ন)",
          "adm3Pcode": "BGD.001.004.003",
          "upazila": "Nalchhity",
          "upazilaBn": "নলছিটি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.63474,
            "lng": 90.27033
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 14,
          "casualtiesDisplayBn": "কমপক্ষে ১৪ জন হিন্দু ব্যবসায়ী",
          "casualtiesDisplayEn": "At least 14 Hindu traders",
          "date": "1971-05-13",
          "dateDisplayBn": "১৩ মে ১৯৭১",
          "dateDisplayEn": "13 May 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-rajpasha-killing-field",
          "name": "Rajpasha Killing Field",
          "nameBn": "রাজপাশা বধ্যভূমি",
          "location": "Near Rokeya Khatun Girls' School, Rajpasha village, Jhalokati Sadar",
          "locationBn": "ঝালকাঠি সদর, রাজপাশা গ্রাম, রোকেয়া খাতুন বালিকা বিদ্যালয়ের কাছে",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অনেকে",
          "casualtiesDisplayEn": "Many people",
          "date": "1971-12-06",
          "dateDisplayBn": "৬ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "6 December 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-chachoir-killing-field",
          "name": "Chachoir Primary School Killing Field",
          "nameBn": "চাচৈর বধ্যভূমি",
          "location": "Behind Chachoir Primary School, Jhalokati Sadar",
          "locationBn": "ঝালকাঠি সদর, চাচৈর প্রাথমিক বিদ্যালয়ের পিছনে",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "কয়েকজন",
          "casualtiesDisplayEn": "Several people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (যুদ্ধকালে; ১৩ নভেম্বর চাচৈর যুদ্ধ)",
          "dateDisplayEn": "1971 (during the war; Chachoir battle on 13 November)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-guaton-killing-field",
          "name": "Guaton Killing Field",
          "nameBn": "গুয়াটন বধ্যভূমি",
          "location": "Guaton village (on the upazila's border), Jhalokati Sadar",
          "locationBn": "ঝালকাঠি সদর, সীমান্তবর্তী গুয়াটন গ্রাম",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.619862,
            "lng": 90.104578
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "কয়েকজন গ্রামবাসী",
          "casualtiesDisplayEn": "Several villagers",
          "date": "1971-10-02",
          "dateDisplayBn": "২ অক্টোবর ১৯৭১",
          "dateDisplayEn": "2 October 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-berhmahal-hat-killing-field",
          "name": "Berhmahal Hat Killing Field",
          "nameBn": "বেড়মহল বধ্যভূমি",
          "location": "Berhmahal Hat, Gabharamchandrapur Union, Jhalokati Sadar",
          "locationBn": "ঝালকাঠি সদর, গাভারামচন্দ্রপুর ইউনিয়ন, বেড়মহল হাট",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অনেকে",
          "casualtiesDisplayEn": "Many people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-napitkhali-bridge-killing-field",
          "name": "Napitkhali Canal Bridge Killing Field",
          "nameBn": "নবগ্রাম নাপিতখালী বধ্যভূমি",
          "location": "Bridge over the canal, Napitkhali village, Nabagram Union, Jhalokati Sadar",
          "locationBn": "ঝালকাঠি সদর, নবগ্রাম ইউনিয়ন, নাপিতখালী গ্রামের খালের পুল (সেতু)",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.7281,
            "lng": 90.20925
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত",
          "casualtiesDisplayEn": "Number unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (বিভিন্ন সময়ে)",
          "dateDisplayEn": "1971 (at various times)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-kunihari-killing-field",
          "name": "Kunihari Killing Field",
          "nameBn": "কূনীহাড়ি বধ্যভূমি",
          "location": "East side of Kartik Haldar's house, Kunihari village, Basanda Union, Jhalokati Sadar",
          "locationBn": "ঝালকাঠি সদর, বাসণ্ডা ইউনিয়ন, কূনীহাড়ি গ্রাম, কার্তিক হালদারের বাড়ির পূর্ব পাশ",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "কয়েকজন গ্রামবাসী",
          "casualtiesDisplayEn": "Several villagers",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (তারিখ অজ্ঞাত)",
          "dateDisplayEn": "1971 (date unknown)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-kalidas-bari-killing-field",
          "name": "Kalidas Bari Killing Field",
          "nameBn": "কালীদাশ বাড়ি বধ্যভূমি",
          "location": "In front of Kalidas Bari, Basanda village, Jhalokati Sadar",
          "locationBn": "ঝালকাঠি সদর, বাসণ্ডা গ্রাম, কালীদাশ বাড়ির সামনে",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অনেকে",
          "casualtiesDisplayEn": "Many people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (তারিখ অজ্ঞাত)",
          "dateDisplayEn": "1971 (date unknown)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-khajuria-gainbari-killing-field",
          "name": "Khajuria Gain Bari Killing Field",
          "nameBn": "খাজুরিয়া গাইনবাড়ি বধ্যভূমি",
          "location": "Jungle east of Gain Bari, Khajuria village, Kirtipasha Union, Jhalokati Sadar",
          "locationBn": "ঝালকাঠি সদর, কীর্ত্তিপাশা ইউনিয়ন, খাজুরিয়া গ্রাম, গাইন বাড়ির পূর্ব পাশের জঙ্গল",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বেশ কয়েকজন (মোট সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Several (total unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-khayerhat-killing-field",
          "name": "Khayerhat School Killing Field",
          "nameBn": "খায়েরহাট বধ্যভূমি",
          "location": "In front of Khayerhat Fazlul Haque Secondary School, Khayerhat village, Jhalokati Sadar",
          "locationBn": "ঝালকাঠি সদর, খায়েরহাট গ্রাম, খায়েরহাট ফজলুল হক মাধ্যমিক বিদ্যালয়ের সামনে",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অনেকে (পরিচয় ও সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Many (identities and number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (বিভিন্ন দিনে)",
          "dateDisplayEn": "1971 (on various days)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-beshainkhan-massacre",
          "name": "Beshainkhan High School Canal-Bank Massacre Site",
          "nameBn": "বেশাইন খান বধ্যভূমি",
          "location": "Canal bank in front of the local high school, Beshainkhan village, Jhalokati Sadar",
          "locationBn": "ঝালকাঠি সদর, বেশাইন খান গ্রাম, স্থানীয় হাইস্কুলের সামনে খালপাড়",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 14,
          "casualtiesDisplayBn": "১৪ জন",
          "casualtiesDisplayEn": "14",
          "date": "1971-06-17",
          "dateDisplayBn": "১৭ জুন ১৯৭১",
          "dateDisplayEn": "17 June 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-sachilapur-killing-field",
          "name": "Sachilapur Bishkhali Riverbank Killing Field",
          "nameBn": "সচিলাপুর বধ্যভূমি",
          "location": "Bank of the Bishkhali river, Sachilapur village, Jhalokati Sadar",
          "locationBn": "ঝালকাঠি সদর, সচিলাপুর গ্রাম, বিষখালী নদীর পাড়",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 6,
          "casualtiesDisplayBn": "৬ জন",
          "casualtiesDisplayEn": "6",
          "date": "1971-06-22",
          "dateDisplayBn": "২২ জুন ১৯৭১",
          "dateDisplayEn": "22 June 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-jagadishpur-school-killing-field",
          "name": "Jagadishpur Primary School Killing Field",
          "nameBn": "জগদীশপুর বধ্যভূমি",
          "location": "Behind Jagadishpur Primary School, Jhalokati (upazila not stated in source; Sadar assigned provisionally)",
          "locationBn": "ঝালকাঠি, জগদীশপুর প্রাথমিক বিদ্যালয়ের পিছনে (সূত্রে উপজেলা উল্লেখ নেই; সদর অস্থায়ীভাবে নির্ধারিত)",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য মানুষ",
          "casualtiesDisplayEn": "Countless people",
          "date": "1971-05",
          "dateDisplayBn": "জ্যৈষ্ঠ–আষাঢ় ১৩৭৮ (মে–জুলাই ১৯৭১)",
          "dateDisplayEn": "Jyoishtho–Asharh (c. May–July 1971)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhalokati-shatadashkathi-school-killing-field",
          "name": "Shatadashkathi Satilakshmi Girls' School Killing Field",
          "nameBn": "শতদশকাঠী বধ্যভূমি",
          "location": "Pond and canal bank behind Shatadashkathi Satilakshmi Girls' School (army camp), Jhalokati (upazila not stated in source; Sadar assigned provisionally)",
          "locationBn": "ঝালকাঠি, শতদশকাঠী সতীলক্ষী বালিকা বিদ্যালয়ের পিছনের পুকুর ও খালপাড় (সূত্রে উপজেলা উল্লেখ নেই; সদর অস্থায়ীভাবে নির্ধারিত)",
          "adm3Pcode": "BGD.001.004.001",
          "upazila": "Jhalokathi Sadar",
          "upazilaBn": "ঝালকাঠি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.70641,
            "lng": 90.21923
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য সাধারণ মানুষ",
          "casualtiesDisplayEn": "Countless civilians",
          "date": "1971-05",
          "dateDisplayBn": "জ্যৈষ্ঠ–আষাঢ় ১৩৭৮ (মে–জুলাই ১৯৭১)",
          "dateDisplayEn": "Jyoishtho–Asharh (c. May–July 1971)",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 18,
      "adm2Pcode": "BGD.004.004",
      "bbsCode": "BD4044",
      "adm1Pcode": "BGD.004",
      "name": "Jhenaidah",
      "nameBn": "ঝিনাইদহ",
      "division": "Khulna",
      "divisionBn": "খুলনা",
      "centroid": {
        "lng": 89.1457,
        "lat": 23.54418
      },
      "siteCount": 9,
      "enrichedCount": 9,
      "sites": [
        {
          "id": "jhenaidah-cadet-college-killing-field",
          "name": "Jhenaidah Cadet College Killing Field",
          "nameBn": "ঝিনাইদহ ক্যাডেট কলেজ বধ্যভূমি",
          "location": "Jhenaidah Cadet College area (Pakistan Army base in 1971)",
          "locationBn": "ঝিনাইদহ ক্যাডেট কলেজ এলাকা (১৯৭১-এ পাকসেনাদের ঘাঁটি)",
          "adm3Pcode": "BGD.004.004.002",
          "upazila": "Jhenaidah Sadar",
          "upazilaBn": "ঝিনাইদহ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.566967,
            "lng": 89.177582
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 5,
          "casualtiesDisplayBn": "অন্তত ৫ জন (নাম জানা); পরে আরও অসংখ্য মানুষ (বলে জানা যায়)",
          "casualtiesDisplayEn": "At least 5 named victims; countless others later (reported)",
          "date": "1971-04",
          "dateDisplayBn": "১৬–১৮ এপ্রিল ১৯৭১ (এবং পরবর্তী সময়ে)",
          "dateDisplayEn": "16–18 April 1971 (and afterwards)",
          "sources": [
            "biswas-2000",
            "dalilpatra-vol8",
            "banglar-bani-1972-bangladesher-gonohatya",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jhenaidah-kamanna-mass-grave",
          "name": "Kamanna Mass Grave",
          "nameBn": "কামান্না গণকবর",
          "location": "Kamanna village, on the north bank of the Kumar river, 14 km east of Shailkupa thana sadar, Shailkupa",
          "locationBn": "কামান্না গ্রাম, কুমার নদীর উত্তর পাড়, শৈলকূপা থানা সদর থেকে ১৪ কিলোমিটার পূর্বে, শৈলকূপা",
          "adm3Pcode": "BGD.004.004.006",
          "upazila": "Shailkupa",
          "upazilaBn": "শৈলকুপা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.618942,
            "lng": 89.305674
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 27,
          "casualtiesDisplayBn": "২৮ জন মুক্তিযোদ্ধা (বন্দি তিন পাকিস্তানি গুপ্তচরও নিহত হয়)",
          "casualtiesDisplayEn": "28 freedom fighters (three captive Pakistani informants were also killed)",
          "date": "1971-11-26",
          "dateDisplayBn": "২৬ নভেম্বর ১৯৭১ (ভোর)",
          "dateDisplayEn": "Dawn of 26 November 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "hasan-2001",
            "biswas-2000",
            "daily-sangbad-1972-11-27"
          ]
        },
        {
          "id": "jhenaidah-kumar-river-bridge",
          "name": "Kumar River Bridge Killing Field",
          "nameBn": "কুমার নদ সেতু বধ্যভূমি",
          "location": "Bridge over the Kumar river, Shailkupa",
          "locationBn": "কুমার নদের সেতু, শৈলকূপা",
          "adm3Pcode": "BGD.004.004.006",
          "upazila": "Shailkupa",
          "upazilaBn": "শৈলকুপা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.68833,
            "lng": 89.25407
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অনেক মানুষ (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many people (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhenaidah-abaipur-mass-grave",
          "name": "Abaipur Mass Grave",
          "nameBn": "আবাইপুর গণকবর",
          "location": "Abaipur, Shailkupa (site of the 14 October 1971 battle)",
          "locationBn": "আবাইপুর, শৈলকুপা (১৪ অক্টোবর ১৯৭১-এর যুদ্ধক্ষেত্র)",
          "adm3Pcode": "BGD.004.004.006",
          "upazila": "Shailkupa",
          "upazilaBn": "শৈলকুপা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.68833,
            "lng": 89.25407
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 3,
          "casualtiesDisplayBn": "৩ জন মুক্তিযোদ্ধা সমাহিত (যুদ্ধে মোট ৪১ জন শহীদ)",
          "casualtiesDisplayEn": "3 freedom fighters buried here (41 killed in the battle overall)",
          "date": "1971-10-14",
          "dateDisplayBn": "১৪ অক্টোবর ১৯৭১",
          "dateDisplayEn": "14 October 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhenaidah-maheshpur-hospital-killing-field",
          "name": "Maheshpur Thana Hospital (Health Complex) Torture & Killing Centre",
          "nameBn": "মহেশপুর থানা হাসপাতাল (স্বাস্থ্য কমপ্লেক্স) নির্যাতন ও হত্যাকেন্দ্র",
          "location": "Maheshpur thana hospital (now Maheshpur Health Complex) grounds; burials on the east side adjoining the complex, Maheshpur",
          "locationBn": "মহেশপুর থানা হাসপাতাল (বর্তমান মহেশপুর স্বাস্থ্য কমপ্লেক্স) এলাকা; কমপ্লেক্স সংলগ্ন পূর্বদিকের স্থান, মহেশপুর",
          "adm3Pcode": "BGD.004.004.005",
          "upazila": "Maheshpur",
          "upazilaBn": "মহেশপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.35648,
            "lng": 88.918
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "প্রায় ৫০০ নারী-পুরুষ (বলে জানা যায়)",
          "casualtiesDisplayEn": "About 500 men and women (reported)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jhenaidah-kabirpur-killing-field",
          "name": "Kabirpur Village Killing Field",
          "nameBn": "কবিরপুর গ্রাম বধ্যভূমি",
          "location": "Mango orchard and rose-apple tree in front of Pramatha Bhushan Saha's shop, Kabirpur village, Shailkupa; victims buried beside the Kumar river bridge",
          "locationBn": "শৈলকূপা, কবিরপুর গ্রাম, প্রমথ ভূষণ সাহার দোকানের সামনের আম বাগান ও জামরুল গাছতলা; কুমার নদের সেতুর পাশে গণকবর",
          "adm3Pcode": "BGD.004.004.006",
          "upazila": "Shailkupa",
          "upazilaBn": "শৈলকুপা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.68833,
            "lng": 89.25407
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 6,
          "casualtiesDisplayBn": "এপ্রিলে এখানে নিহত ৬ জন; আবাইপুর যুদ্ধে শহীদ আরও ৬ মুক্তিযোদ্ধা এখানে সমাহিত",
          "casualtiesDisplayEn": "6 killed here in April; 6 more freedom fighters from the Abaipur battle buried here",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১ (এবং যুদ্ধকালে বিভিন্ন সময়)",
          "dateDisplayEn": "April 1971 (and at other times during the war)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jhenaidah-shailkupa-muktijoddha-sangsad-mass-grave",
          "name": "Muktijoddha Sangsad Office Mass Grave (Kumar River Bridge, Shailkupa)",
          "nameBn": "মুক্তিযোদ্ধা সংসদ কার্যালয় গণকবর (কুমার নদ সেতু, শৈলকুপা)",
          "location": "South bank of the Kumar river at the south-west corner of the bridge, central Shailkupa; site of the Shailkupa Upazila Muktijoddha Sangsad office",
          "locationBn": "শৈলকুপা উপজেলার প্রাণকেন্দ্রে কুমার নদের দক্ষিণ পাশে সেতুর দক্ষিণ-পশ্চিম কোণ; শৈলকুপা উপজেলা মুক্তিযোদ্ধা সংসদ কার্যালয়",
          "adm3Pcode": "BGD.004.004.006",
          "upazila": "Shailkupa",
          "upazilaBn": "শৈলকুপা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.68833,
            "lng": 89.25407
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 10,
          "casualtiesDisplayBn": "অন্তত ১০ জন (৬ জন মুক্তিযোদ্ধা ও ৪ জন নাম জানা গ্রামবাসী); আরও অসংখ্য মানুষ",
          "casualtiesDisplayEn": "At least 10 (6 freedom fighters and 4 named villagers); countless others",
          "date": "1971-10-15",
          "dateDisplayBn": "১৪ অক্টোবর ১৯৭১ রাতে আটক, পরদিন সকালে হত্যা (এবং যুদ্ধকালে অন্যান্য সময়)",
          "dateDisplayEn": "Seized on the night of 14 October 1971, killed the next morning (and at other times during the war)",
          "sources": [
            "gyankosh-vol8"
          ]
        },
        {
          "id": "jhenaidah-kushtia-road-bridge-killing-field",
          "name": "Jhenaidah–Kushtia Road Bridge Killing Field",
          "nameBn": "ঝিনাইদহ-কুষ্টিয়া সড়ক সেতুর নিচের বধ্যভূমি",
          "location": "Beneath the bridge on the Jhenaidah–Kushtia road, Jhenaidah (upazila not stated in source; linked in the source to killings at Jhenaidah Cadet College)",
          "locationBn": "ঝিনাইদহ-কুষ্টিয়া সড়ক সেতুর নিচে, ঝিনাইদহ (উপজেলা উৎসে উল্লেখ নেই)",
          "adm3Pcode": "BGD.004.004.002",
          "upazila": "Jhenaidah Sadar",
          "upazilaBn": "ঝিনাইদহ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.50748,
            "lng": 89.19484
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য মানুষ (বলে জানা যায়)",
          "casualtiesDisplayEn": "Countless people (reported)",
          "date": "1971-04-18",
          "dateDisplayBn": "১৮ এপ্রিল ১৯৭১ থেকে",
          "dateDisplayEn": "From 18 April 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jhenaidah-castle-bridge-killing-field",
          "name": "Castle Bridge Killing Field",
          "nameBn": "ক্যাসেল সেতু বধ্যভূমি",
          "location": "Beside the Castle bridge, Jhenaidah (upazila not stated in source)",
          "locationBn": "ক্যাসেল সেতুর পাশে, ঝিনাইদহ (উপজেলা উৎসে উল্লেখ নেই)",
          "adm3Pcode": "BGD.004.004.002",
          "upazila": "Jhenaidah Sadar",
          "upazilaBn": "ঝিনাইদহ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.50748,
            "lng": 89.19484
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য (সঠিক সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Countless (exact number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        }
      ]
    },
    {
      "id": 19,
      "adm2Pcode": "BGD.003.013",
      "bbsCode": "BD3093",
      "adm1Pcode": "BGD.003",
      "name": "Tangail",
      "nameBn": "টাঙ্গাইল",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 90.00361,
        "lat": 24.36563
      },
      "siteCount": 4,
      "enrichedCount": 1,
      "sites": [
        {
          "id": "tangail-water-tank-killing-field",
          "name": "Water Tank Killing Field",
          "nameBn": "পানির ট্যাঙ্ক বধ্যভূমি",
          "location": "District Sadar, behind DC Quarters",
          "locationBn": "জেলা সদর, ডিসি কোয়ার্টারের পেছনে",
          "adm3Pcode": "BGD.003.013.012",
          "upazila": "Tangail Sadar",
          "upazilaBn": "টাঙ্গাইল সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.248012,
            "lng": 89.911682
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অসংখ্য নরকঙ্কাল উদ্ধার",
          "casualtiesDisplayEn": "Countless skeletons recovered",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (স্বাধীনতার পর গণকবর আবিষ্কৃত)",
          "dateDisplayEn": "1971 (mass graves found after liberation)",
          "sources": [
            "daily-bangla-1972-02-07",
            "hasan-2001",
            "biswas-2000"
          ]
        },
        {
          "id": "tangail-mirzapur-killing-field",
          "name": "Mirzapur Killing Field",
          "nameBn": "মির্জাপুর বধ্যভূমি",
          "location": "Mirzapur Cadet College and Thana Sadar",
          "locationBn": "মির্জাপুর ক্যাডেট কলেজ ও থানা সদর",
          "adm3Pcode": "BGD.003.013.009",
          "upazila": "Mirzapur",
          "upazilaBn": "মির্জাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.10429,
            "lng": 90.09789
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "tangail-bangshahi-river-killing-field",
          "name": "Bangshahi River Killing Field",
          "nameBn": "বংশাই নদী বধ্যভূমি",
          "location": "Mirzapur",
          "locationBn": "মির্জাপুর",
          "adm3Pcode": "BGD.003.013.009",
          "upazila": "Mirzapur",
          "upazilaBn": "মির্জাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.10429,
            "lng": 90.09789
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "tangail-nagarpur-killing-field",
          "name": "Nagarpur Killing Field",
          "nameBn": "নাগরপুর বধ্যভূমি",
          "location": "Nagarpur",
          "locationBn": "নাগরপুর",
          "adm3Pcode": "BGD.003.013.010",
          "upazila": "Nagarpur",
          "upazilaBn": "নাগরপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.05326,
            "lng": 89.87398
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 20,
      "adm2Pcode": "BGD.007.008",
      "bbsCode": "BD5594",
      "adm1Pcode": "BGD.007",
      "name": "Thakurgaon",
      "nameBn": "ঠাকুরগাঁও",
      "division": "Rangpur",
      "divisionBn": "রংপুর",
      "centroid": {
        "lng": 88.34435,
        "lat": 26.0178
      },
      "siteCount": 6,
      "enrichedCount": 2,
      "sites": [
        {
          "id": "thakurgaon-tangon-river-killing-field",
          "name": "Tangon River Killing Field",
          "nameBn": "টাঙ্গন নদী বধ্যভূমি",
          "location": "Under the old bridge",
          "locationBn": "পুরানো সেতুর নিচে",
          "adm3Pcode": "BGD.007.008.005",
          "upazila": "Thakurgaon Sadar",
          "upazilaBn": "ঠাকুরগাঁও সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.089297,
            "lng": 88.438077
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "thakurgaon-jagtha-killing-field",
          "name": "Jagtha Killing Field",
          "nameBn": "জগথা বধ্যভূমি",
          "location": "Pirganj, rice mill area",
          "locationBn": "পীরগঞ্জ, রাইস মিল এলাকা",
          "adm3Pcode": "BGD.007.008.003",
          "upazila": "Pirganj",
          "upazilaBn": "পীরগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.85229,
            "lng": 88.36175
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "thakurgaon-khunia-dighi",
          "name": "Khunia Dighi",
          "nameBn": "খুনিয়া দিঘি",
          "location": "Ranishankail (one of the largest killing fields)",
          "locationBn": "রানীশংকৈল (অন্যতম বৃহত্তম বধ্যভূমি)",
          "adm3Pcode": "BGD.007.008.004",
          "upazila": "Ranishankail",
          "upazilaBn": "রাণীশংকৈল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.895636,
            "lng": 88.249445
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "thakurgaon-deshiapara-killing-field",
          "name": "Deshiapara Killing Field",
          "nameBn": "দেশিয়াপাড়া বধ্যভূমি",
          "location": "Ranishankail",
          "locationBn": "রানীশংকৈল",
          "adm3Pcode": "BGD.007.008.004",
          "upazila": "Ranishankail",
          "upazilaBn": "রাণীশংকৈল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.90152,
            "lng": 88.25439
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "thakurgaon-jathibhanga-killing-field",
          "name": "Jathibhanga Killing Field",
          "nameBn": "জাঠিভাঙ্গা বধ্যভূমি",
          "location": "Sadar upazila",
          "locationBn": "সদর উপজেলা",
          "adm3Pcode": "BGD.007.008.005",
          "upazila": "Thakurgaon Sadar",
          "upazilaBn": "ঠাকুরগাঁও সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.08602,
            "lng": 88.46217
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 3000,
          "casualtiesDisplayBn": "অসংখ্য (প্রায় দুই হাজার হিন্দু পরিবার সেখানে জড়ো হয়েছিল)",
          "casualtiesDisplayEn": "Countless (about 2,000 Hindu families had gathered there)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১ (এক শুক্রবার)",
          "dateDisplayEn": "April 1971 (a Friday)",
          "note": "Over 3000 people killed",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "thakurgaon-pirerdangi-killing-field",
          "name": "Pirerdangi (Pirdangi) Killing Field",
          "nameBn": "পীরেরডাঙ্গি বধ্যভূমি",
          "location": "Pirerdangi (Pirdangi) desolate riverbank plain, Pirganj",
          "locationBn": "পীরেরডাঙ্গি (পীরডাঙ্গী) প্রান্তর, পীরগঞ্জ",
          "adm3Pcode": "BGD.007.008.003",
          "upazila": "Pirganj",
          "upazilaBn": "পীরগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.85229,
            "lng": 88.36175
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "৩০,০০০ নারী-পুরুষ (প্রত্যক্ষদর্শীর বিবরণ অনুযায়ী)",
          "casualtiesDisplayEn": "30,000 men and women (according to eyewitness accounts)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        }
      ]
    },
    {
      "id": 21,
      "adm2Pcode": "BGD.003.001",
      "bbsCode": "BD3026",
      "adm1Pcode": "BGD.003",
      "name": "Dhaka",
      "nameBn": "ঢাকা",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 90.3574,
        "lat": 23.76569
      },
      "siteCount": 49,
      "enrichedCount": 48,
      "sites": [
        {
          "id": "dhaka-rayerbazar-killing-field",
          "name": "Rayerbazar Killing Field",
          "nameBn": "রায়েরবাজার বধ্যভূমি",
          "location": "Rayerbazar brickfield area (Kalushah Pukurpar to Gol Mosque, Beri Bandh), Mohammadpur",
          "locationBn": "রায়েরবাজার ইটখোলা এলাকা (কালুশাহ পুকুরপাড় থেকে গোল মসজিদ পর্যন্ত), মোহাম্মদপুর",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.750833,
            "lng": 90.357222
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 130,
          "casualtiesDisplayBn": "শতাধিক বুদ্ধিজীবী ও অসংখ্য সাধারণ মানুষ (১৪ ডিসেম্বর বটগাছের নিচে ১৩০–১৪০ জন বন্দিসহ)",
          "casualtiesDisplayEn": "130–140 captives on 14 December alone, plus countless skeletons across the field",
          "date": "1971-12-14",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১ (১৪ ডিসেম্বর বুদ্ধিজীবী হত্যা; ১৮ ডিসেম্বর আবিষ্কৃত)",
          "dateDisplayEn": "March – December 1971 (14 December intellectuals massacre; discovered 18 December)",
          "note": "Major intellectuals killing field",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4"
          ]
        },
        {
          "id": "dhaka-jallad-khana-killing-field",
          "name": "Mirpur Jalladkhana Killing Field",
          "nameBn": "মিরপুর জল্লাদখানা বধ্যভূমি",
          "location": "D-Block, Mirpur Section 10 (abandoned pump house beside Mirpur canal, Benarasi Palli)",
          "locationBn": "মিরপুর ১০ নম্বর সেকশন, ডি-ব্লক (খালের ধারে পয়োনিষ্কাশন ট্যাংকের পাকা ঘর, বেনারসি পল্লী)",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.811122,
            "lng": 90.375213
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 7,
          "casualties": 70,
          "casualtiesDisplayBn": "শত শত (১৯৯৯ সালের খননে ৭০টি মাথার খুলি ও ৫,৩৯২টি হাড়গোড় উদ্ধার)",
          "casualtiesDisplayEn": "Hundreds (70 skulls and 5,392 bone fragments excavated in 1999)",
          "date": "1971",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১ (১৫ নভেম্বর ১৯৯৯ খনন শুরু)",
          "dateDisplayEn": "March – December 1971 (excavated from 15 November 1999)",
          "note": "Torture and execution center",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-04-21",
            "daily-prothom-alo-1999-11-23"
          ]
        },
        {
          "id": "dhaka-mirpur-muslim-bazar",
          "name": "Mirpur Muslim Bazar Killing Field",
          "nameBn": "মিরপুর মুসলিম বাজার বধ্যভূমি",
          "location": "Noori Mosque compound, Muslim Bazar, Block D, Section 12, Mirpur",
          "locationBn": "নূরী মসজিদ সংলগ্ন ফাঁকা স্থান (পরিত্যক্ত কুয়া), মিরপুর ১২ নম্বর সেকশন",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.825104,
            "lng": 90.370672
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 4,
          "casualtiesDisplayBn": "বহু শহীদ (নয় মাসে নিহত বাঙালি এবং ৩০ জানুয়ারি ১৯৭২-এর লে. সেলিম, ৪১ সহযোদ্ধা ও পুলিশ সদস্যসহ)",
          "casualtiesDisplayEn": "Numerous martyrs (1971 victims plus remains believed to include Lt. Selim, 41 comrades, and police personnel)",
          "date": "1971",
          "dateDisplayBn": "মার্চ ১৯৭১ – ৩০ জানুয়ারি ১৯৭২ (২৭ জুলাই ১৯৯৯ আবিষ্কৃত)",
          "dateDisplayEn": "March 1971 – 30 January 1972 (discovered 27 July 1999)",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "daily-sangbad-1999-07-19-to-09-11",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4"
          ]
        },
        {
          "id": "dhaka-shialbari-killing-field",
          "name": "Shialbari Killing Field & Mass Grave",
          "nameBn": "শিয়ালবাড়ি বধ্যভূমি ও গণকবর",
          "location": "Shialbari (behind Proshika Bhaban near Mirpur 2 Stadium), Mirpur",
          "locationBn": "শিয়ালবাড়ি (মিরপুর ২ নম্বর স্টেডিয়ামের অদূরে প্রশিকা ভবনের পেছনে), মিরপুর",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.809932,
            "lng": 90.357906
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 7,
          "casualties": 200,
          "casualtiesDisplayBn": "হাজার হাজার (দুটি গভীর কুয়ায় শতাধিক করে ২০০+ কঙ্কালসহ পুরো গ্রামে হাজার হাজার নরকঙ্কাল)",
          "casualtiesDisplayEn": "Thousands (thousands of skeletons across the village, incl. ~100 each in two deep wells)",
          "date": "1971",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "March – December 1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "daily-purbodesh-1972-01-07",
            "daily-purbodesh-1972-01-08",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4"
          ]
        },
        {
          "id": "dhaka-harirampur-killing-field",
          "name": "Harirampur & Mirpur Intellectuals Graveyard Killing Field",
          "nameBn": "হরিরামপুর ও মিরপুর বুদ্ধিজীবী কবরস্থান বধ্যভূমি",
          "location": "Harirampur Graveyard, Mazar Road, Bailjuri & Lal Kutir, Mirpur",
          "locationBn": "হরিরামপুর গোরস্তান (বিহারি গোরস্তান) থেকে ৫০ গজ দূরে, মিরপুর",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.789578,
            "lng": 90.340905
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 7,
          "casualties": 7,
          "casualtiesDisplayBn": "অসংখ্য শহীদ (হরিরামপুর গোরস্থানে ৭ জন বিশ্ববিদ্যালয় শিক্ষক ও চিকিৎসকসহ বাইলজুরি ও খালপাড়ে অসংখ্য লাশ)",
          "casualtiesDisplayEn": "Countless victims (including 7 DU teachers/physicians at Harirampur Graveyard and numerous bodies in Bailjuri)",
          "date": "1971-12-14",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১ (১৪ ডিসেম্বর বুদ্ধিজীবী হত্যা; ৫ জানুয়ারি ১৯৭২ লাশ উদ্ধার)",
          "dateDisplayEn": "March – December 1971 (14 December intellectuals execution; bodies exhumed 5 January 1972)",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "daily-purbodesh-1972-01-05",
            "daily-bangla-1972-01-05",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "dhaka-jagannath-hall-mass-grave",
          "name": "Jagannath Hall Killing Field & Mass Grave",
          "nameBn": "জগন্নাথ হল বধ্যভূমি ও গণকবর",
          "location": "Northwest corner of Jagannath Hall field, Dhaka University",
          "locationBn": "জগন্নাথ হল মাঠের উত্তর-পশ্চিম কোণ, ঢাকা বিশ্ববিদ্যালয়",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.729256,
            "lng": 90.39404
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 8,
          "casualties": 41,
          "casualtiesDisplayBn": "প্রায় ৭০+ জন (হলে প্রায় ৭০ জন; এছাড়া মধুদার পরিবার ও শিববাড়ির ৫ সাধু)",
          "casualtiesDisplayEn": "Approx. 70+ (approx. 70 at the hall, plus Madhuda's family of 4 and 5 Shib Bari sadhus)",
          "date": "1971-03-25",
          "dateDisplayBn": "২৫ – ২৭ মার্চ ১৯৭১",
          "dateDisplayEn": "25 – 27 March 1971",
          "sources": [
            "gyankosh-vol4",
            "weekly-saptaha-1971-04-16",
            "daily-purbodesh-1972-02-23",
            "daily-purbodesh-1972-02-25",
            "daily-purbodesh-1972-02-29",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-rokeya-hall-mass-grave",
          "name": "Rokeya Hall Mass Grave",
          "nameBn": "রোকেয়া হল গণকবর",
          "location": "Staff quarters and roadside behind Rokeya Hall, Dhaka University",
          "locationBn": "রোকেয়া হলের কর্মচারী কোয়ার্টার্স ও পেছনের রাস্তা, ঢাকা বিশ্ববিদ্যালয়",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.732409,
            "lng": 90.393731
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 10,
          "casualties": 45,
          "casualtiesDisplayBn": "৪৫ জন (স্বাধীনতার পর গণকবর থেকে ১৫ জনের খুলি ও হাড়গোড় উদ্ধার)",
          "casualtiesDisplayEn": "45 killed (remains of 15 excavated after liberation)",
          "date": "1971-03-25",
          "dateDisplayBn": "২৫ মার্চ ১৯৭১",
          "dateDisplayEn": "25 March 1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "daily-purbodesh-1972-01-18",
            "daily-purbodesh-1972-04-21",
            "daily-ittefaq-1972-04-21",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "dalilpatra-vol8",
            "bahadur-gonohatya-o-badhyabhumi-71"
          ]
        },
        {
          "id": "dhaka-ramna-kalibari",
          "name": "Ramna Kalibari Killing Field",
          "nameBn": "রমনা কালীবাড়ি বধ্যভূমি",
          "location": "Ramna Kalibari temple complex, adjacent to Suhrawardy Udyan",
          "locationBn": "রমনা কালীবাড়ি মন্দির প্রাঙ্গণ, সোহরাওয়ার্দী উদ্যান সংলগ্ন",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.730833,
            "lng": 90.399722
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 70,
          "casualtiesDisplayBn": "শতাধিক বাঙালি ইপিআর সদস্যসহ বহু হিন্দু ধর্মাবলম্বী ও পুরোহিত",
          "casualtiesDisplayEn": "Over 100 Bengali EPR personnel plus numerous Hindu devotees and priests",
          "date": "1971-03-27",
          "dateDisplayBn": "২৭ – ২৯ মার্চ ১৯৭১",
          "dateDisplayEn": "27 – 29 March 1971",
          "note": "Hindu temple destroyed, many killed",
          "sources": [
            "gyankosh-vol4",
            "daily-purbodesh-1972-01-31",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4"
          ]
        },
        {
          "id": "dhaka-rajarbag-police-line",
          "name": "Rajarbag Police Line Torture Center & Killing Field",
          "nameBn": "রাজারবাগ পুলিশ লাইন্স নির্যাতনকেন্দ্র ও বধ্যভূমি",
          "location": "Rajarbag Police Lines, Shantinagar–Malibagh area",
          "locationBn": "রাজারবাগ পুলিশ লাইন্স, ঢাকা",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.740627,
            "lng": 90.417367
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 100,
          "casualtiesDisplayBn": "কয়েকশ বাঙালি পুলিশ সদস্য ও বহু বন্দি",
          "casualtiesDisplayEn": "Several hundred Bengali policemen and numerous captives",
          "date": "1971-03-25",
          "dateDisplayBn": "২৫ মার্চ – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "25 March – December 1971",
          "sources": [
            "gyankosh-vol4",
            "weekly-saptaha-1971-04-16",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "dalilpatra-vol8"
          ]
        },
        {
          "id": "dhaka-dholpur-depot",
          "name": "Dholpur Depot Mass Grave",
          "nameBn": "ধলপুর ডিপো গণকবর",
          "location": "Dholpur Municipal Garbage Depot & Swamibag Outfall Depot, Jatrabari",
          "locationBn": "ধলপুর ময়লা ডিপো (সিটি কর্পোরেশনের ময়লার ডিপো), যাত্রাবাড়ী",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.716723,
            "lng": 90.433494
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 2000,
          "casualtiesDisplayBn": "হাজার হাজার (২৭ মার্চ জহুরুল হক হলের প্রায় দুশ শহীদসহ)",
          "casualtiesDisplayEn": "Thousands (including approx. 200 Zahurul Haque Hall victims brought on 27 March)",
          "date": "1971-03-25",
          "dateDisplayBn": "২৫–২৯ মার্চ ১৯৭১",
          "dateDisplayEn": "25–29 March 1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "weekly-saptaha-1971-04-16",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "dhaka-thatari-bazar",
          "name": "Thatari Bazar Matsyapatti Killing Field",
          "nameBn": "ঠাঁটারী বাজার মৎস্যপট্টি বধ্যভূমি",
          "location": "Behind Thatari Bazar Fish Market (Matsyapatti), near Nawabpur BCC Road",
          "locationBn": "ঠাটারীবাজার মৎস্যপট্টির পেছনে, নবাবপুর বিসিসি রোড সংলগ্ন",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.720753,
            "lng": 90.413155
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "বহু নিরস্ত্র মানুষ",
          "casualtiesDisplayEn": "Numerous unarmed civilians",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "dhaka-sutrapur-loharpul",
          "name": "Sutrapur Loharpul Killing Field",
          "nameBn": "সূত্রাপুর লোহার পুল বধ্যভূমি",
          "location": "Loharpul (Iron Bridge) over Dholaikhal, Sutrapur, Old Dhaka",
          "locationBn": "সূত্রাপুর লোহার পুল, ধোলাইখাল, পুরান ঢাকা",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.702023,
            "lng": 90.420292
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "বহু নিরস্ত্র মানুষ (বিজ্ঞানী ড. হরিনাথ দে-সহ)",
          "casualtiesDisplayEn": "Numerous unarmed civilians (including scientist Dr. Harinath Dey)",
          "date": "1971",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "March – December 1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4"
          ]
        },
        {
          "id": "dhaka-tejgaon-agricultural-institute",
          "name": "Tejgaon Agricultural Extension Training Institute Killing Field",
          "nameBn": "তেজগাঁও কৃষি সম্প্রসারণ ট্রেনিং ইনস্টিটিউট বধ্যভূমি",
          "location": "Staff Quarters Nos. 23, 27 & 37 premises, Tejgaon Agricultural Extension Training Institute (present Sher-e-Bangla Agricultural University area)",
          "locationBn": "২৩, ২৭ ও ৩৭ নং স্টাফ কোয়ার্টার প্রাঙ্গণ, তেজগাঁও কৃষি সম্প্রসারণ ট্রেনিং ইনস্টিটিউট (বর্তমান শেরেবাংলা কৃষি বিশ্ববিদ্যালয় এলাকা)",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.771986,
            "lng": 90.375502
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 4,
          "casualtiesDisplayBn": "৪ জন (সন্দেহভাজন বুদ্ধিজীবীর গলিত লাশ উদ্ধার)",
          "casualtiesDisplayEn": "4 (decomposed bodies of suspected intellectuals recovered)",
          "date": "1971-12-10",
          "dateDisplayBn": "১০ – ১৬ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "10 – 16 December 1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "daily-ittefaq-1972-01-05",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "dhaka-mna-hostel",
          "name": "Nakhalpara MNA Hostel Torture & Killing Center",
          "nameBn": "নাখালপাড়া এমএনএ হোস্টেল নির্যাতন ও হত্যাকেন্দ্র",
          "location": "MNA Hostel, Nakhalpara, Tejgaon (Parliament area)",
          "locationBn": "এম. এন. এ. হোস্টেল, শেরেবাংলা নগর (সংসদ ভবন এলাকা)",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.762288,
            "lng": 90.378548
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "বহু বন্দি (শহীদ আলতাফ মাহমুদ ও গাজীপুর অস্ত্র কারখানার বাঙালি অফিসারবৃন্দসহ)",
          "casualtiesDisplayEn": "Numerous captives (including Altaf Mahmud and Bengali officers from Gazipur Ordnance Factory)",
          "date": "1971",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "March – December 1971",
          "sources": [
            "gyankosh-vol4",
            "daily-purbodesh-1972-05-10",
            "hasan-2001",
            "muktijuddho-kosh-vol1",
            "dalilpatra-vol8"
          ]
        },
        {
          "id": "dhaka-jinjira-killing-field",
          "name": "Jinjira Village Massacre & Killing Field",
          "nameBn": "জিঞ্জিরা গ্রাম বধ্যভূমি",
          "location": "Jinjira village (across Buriganga River), Keraniganj",
          "locationBn": "জিঞ্জিরা গ্রাম (বুড়িগঙ্গার ওপারে), কেরাণীগঞ্জ",
          "adm3Pcode": "BGD.003.001.003",
          "upazila": "Keraniganj",
          "upazilaBn": "কেরাণীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.709062,
            "lng": 90.393266
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 200,
          "casualtiesDisplayBn": "সহস্রাধিক (হাজার হাজার পরিবার ছিন্নভিন্ন; জিঞ্জিরা ও সংলগ্ন কেরাণীগঞ্জ গ্রামসমূহে প্রায় ১,০০০ জন নিহত)",
          "casualtiesDisplayEn": "1,000+ (thousands of families shattered; ~1,000 killed across Jinjira and nearby Keraniganj villages)",
          "date": "1971-04-02",
          "dateDisplayBn": "২–৩ এপ্রিল ১৯৭১",
          "dateDisplayEn": "2–3 April 1971",
          "sources": [
            "weekly-saptaha-1971-04-16",
            "muktijuddho-kosh-vol2",
            "daily-purbodesh-1972-01-20",
            "daily-purbodesh-1972-04-03",
            "biswas-2000",
            "dalilpatra-vol8"
          ]
        },
        {
          "id": "dhaka-savar-dairy-farm",
          "name": "Savar Dairy Farm",
          "nameBn": "সাভার ডেইরি ফার্ম",
          "location": "Savar",
          "locationBn": "সাভার",
          "adm3Pcode": "BGD.003.001.005",
          "upazila": "Savar",
          "upazilaBn": "সাভার",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.880118,
            "lng": 90.276602
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "dhaka-dhamrai-killing-field",
          "name": "Dhamrai (Kalampur Bazar Culvert) Killing Field",
          "nameBn": "ধামরাই (কালামপুর বাজার কালভার্ট) বধ্যভূমি",
          "location": "Canal culvert beside Valum Ataur Rahman High School & College, Kalampur Bazar (Bangshai River bank), Dhamrai",
          "locationBn": "ভালুম আতাউর রহমান হাই স্কুল অ্যান্ড কলেজ সংলগ্ন খালের কালভার্ট, কালামপুর বাজার (বংশাই নদীর পাড়), ধামরাই",
          "adm3Pcode": "BGD.003.001.001",
          "upazila": "Dhamrai",
          "upazilaBn": "ধামরাই",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.917919,
            "lng": 90.154647
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 14,
          "casualtiesDisplayBn": "১৪–১৭ জন (দৈনিক সংবাদ অনুযায়ী ১৪ জন; প্রত্যক্ষদর্শীর মতে ১৭ জন)",
          "casualtiesDisplayEn": "14–17 (14 per 1972 Sangbad report; 17 per eyewitness Kalu Mia)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "daily-sangbad-1972-02-05",
            "biswas-2000",
            "dalilpatra-vol8",
            "songramernotebook"
          ]
        },
        {
          "id": "dhaka-ramna-park-mass-grave",
          "name": "Ramna Park Mass Grave",
          "nameBn": "রমনা পার্ক গণকবর",
          "location": "Northeast corner of Ramna Park (near former President House), Ramna",
          "locationBn": "রমনা পার্কের উত্তর-পূর্ব কোণ (সাবেক প্রেসিডেন্ট হাউস সংলগ্ন), রমনা",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.737838,
            "lng": 90.401526
          },
          "precision": "exact",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 200,
          "casualtiesDisplayBn": "শত শত (প্রেসিডেন্ট হাউসের পুলিশ ও শত শত ছাত্র-যুবকের গণকবর)",
          "casualtiesDisplayEn": "Hundreds (believed to hold police from President House and hundreds of students and youths)",
          "date": "1971-12-16",
          "dateDisplayBn": "মার্চ – ১৬ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "March – 16 December 1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-jagannath-college-mass-grave",
          "name": "Jagannath College Mass Grave",
          "nameBn": "জগন্নাথ কলেজ গণকবর",
          "location": "In front of Student Union office, Jagannath College (present Jagannath University), Sadarghat",
          "locationBn": "ছাত্র সংসদ কার্যালয়ের সামনে, জগন্নাথ কলেজ (বর্তমান জগন্নাথ বিশ্ববিদ্যালয়), সদরঘাট",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.708916,
            "lng": 90.410739
          },
          "precision": "exact",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 7,
          "casualtiesDisplayBn": "অগণিত নিহত (৮ জানুয়ারি ১৯৭২ ছাত্র সংসদের সামনে ৭টি কঙ্কাল উদ্ধার)",
          "casualtiesDisplayEn": "Countless killed (7 skeletons excavated in front of Student Union office on 8 January 1972)",
          "date": "1971",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১ (৮ জানুয়ারি ১৯৭২ ৭টি কঙ্কাল উদ্ধার)",
          "dateDisplayEn": "March – December 1971 (7 skeletons exhumed 8 January 1972)",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "daily-purbodesh-1972-01-11",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "dhaka-kurmitola-cantonment-mass-grave",
          "name": "Kurmitola Cantonment & Old Airport Mass Graves",
          "nameBn": "কুর্মিটোলা সেনানিবাস ও পুরাতন বিমানবন্দর গণকবর",
          "location": "Adjacent to Kurmitola Cantonment and Old Airport (Tejgaon) area, Dhaka",
          "locationBn": "কুর্মিটোলা সেনানিবাস ও পুরাতন বিমানবন্দর সংলগ্ন এলাকা, ঢাকা",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.829128,
            "lng": 90.402878
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 200,
          "casualtiesDisplayBn": "অসংখ্য শহীদ (প্রতিদিন শত শত লাশ মাটিচাপা; প্রায় ১০০ নারী হত্যা ও কুর্মিটোলা গোডাউনে ~৫০০ বন্দি)",
          "casualtiesDisplayEn": "Countless victims (hundreds buried daily; ~100 abducted women killed; ~500 held at Kurmitola godown)",
          "date": "1971",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "March – December 1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "dhaka-eskaton-garden-mass-grave",
          "name": "Eskaton Garden Mass Grave",
          "nameBn": "ইস্কাটন গার্ডেন গণকবর",
          "location": "Near wartime Pakistan Army transit camp, Eskaton Garden, Ramna",
          "locationBn": "তৎকালীন সেনাবাহিনীর ট্রানজিট ক্যাম্পের কাছে, ইস্কাটন গার্ডেন, রমনা",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.745262,
            "lng": 90.399552
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য নরকঙ্কাল ও বহু নারী",
          "casualtiesDisplayEn": "Numerous skeletons and abducted women",
          "date": "1971-12",
          "dateDisplayBn": "১৯৭১ (বিজয়ের প্রাক্কালে ডিসেম্বর ১৯৭১)",
          "dateDisplayEn": "1971 (culminating in December 1971 before liberation)",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-adabor-killing-field",
          "name": "Adabor Killing Field & Mass Graves",
          "nameBn": "আদাবর বধ্যভূমি ও গণকবর",
          "location": "Adabor (between Mohammadpur Joint Colony and Kalyanpur Bus Depot, beside mosque & wartime Razakar-Al-Badr camp)",
          "locationBn": "আদাবর (মোহাম্মদপুর জয়েন্ট কলোনি ও কল্যাণপুর বাস ডিপোর মাঝামাঝি, মসজিদ ও রাজাকার-আলবদর ক্যাম্প সংলগ্ন)",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.772437,
            "lng": 90.358896
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 200,
          "casualtiesDisplayBn": "শত শত (শত শত মানুষের কঙ্কাল উদ্ধার)",
          "casualtiesDisplayEn": "Hundreds (hundreds of human skeletons recovered)",
          "date": "1971",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১ (১৯৭২ সালে আবিষ্কৃত)",
          "dateDisplayEn": "March – December 1971 (discovered in 1972)",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "daily-bangla-1972-02-26",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol1"
          ]
        },
        {
          "id": "dhaka-mohammadpur-physical-institute",
          "name": "Mohammadpur Physical Training Institute Torture Center & Killing Field",
          "nameBn": "মোহাম্মদপুর ফিজিক্যাল ইনস্টিটিউট বধ্যভূমি",
          "location": "Physical Education College (Physical Training Institute), Mohammadpur",
          "locationBn": "ফিজিক্যাল ইনস্টিটিউট (শারীরিক শিক্ষা কলেজ), মোহাম্মদপুর",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.753981,
            "lng": 90.364625
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য বুদ্ধিজীবী, মুক্তিযোদ্ধা ও নারী-পুরুষ নির্যাতিত ও নিহত",
          "casualtiesDisplayEn": "Countless intellectuals, fighters, and civilians tortured and sent to execution",
          "date": "1971-03-25",
          "dateDisplayBn": "২৫ মার্চ – ১৬ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "25 March – 16 December 1971",
          "sources": [
            "gyankosh-vol4",
            "biswas-2000"
          ]
        },
        {
          "id": "dhaka-panir-tank-killing-field",
          "name": "Mirpur Panir Tank (Water Tank) Killing Field",
          "nameBn": "পানির ট্যাঙ্ক বধ্যভূমি (মিরপুর)",
          "location": "Ditches and wells around the 1971 Mirpur Water Tank, Mirpur",
          "locationBn": "তৎকালীন মিরপুর পানির ট্যাঙ্কের আশপাশের ডোবা ও কুয়োসমূহ, মিরপুর",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.82538,
            "lng": 90.36972
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য নিরীহ মানুষ",
          "casualtiesDisplayEn": "Countless innocent people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-bangla-college-ambagan",
          "name": "Mirpur Bangla College Killing Field",
          "nameBn": "মিরপুর বাংলা কলেজ বধ্যভূমি",
          "location": "Behind Govt. Bangla College (mango orchard and deep pit), Mirpur",
          "locationBn": "মিরপুর বাংলা কলেজের পেছনে (আমবাগান ও গভীর গর্ত), মিরপুর",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.78495,
            "lng": 90.35276
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualtiesDisplayBn": "অসংখ্য শহীদ (বহু নারীসহ; সর্বত্র নরকঙ্কাল)",
          "casualtiesDisplayEn": "Countless victims including many women (skeletons scattered across the grove)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "daily-purbodesh-1972-01-08",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol3"
          ]
        },
        {
          "id": "dhaka-mirpur-bridge-killing-field",
          "name": "Mirpur Bridge Killing Field",
          "nameBn": "মিরপুর ব্রিজ বধ্যভূমি",
          "location": "Old Mirpur Iron Bridge (south of present Aminbazar Bridge, over Turag / Kali River), Gabtoli–Mirpur",
          "locationBn": "মিরপুর পুরনো লোহার ব্রিজ (বর্তমান আমিনবাজার ব্রিজের দক্ষিণে, তুরাগ/কালী নদীর ওপর), গাবতলী–মিরপুর",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.78277,
            "lng": 90.34373
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 2000,
          "casualtiesDisplayBn": "হাজার হাজার (মিরপুর ব্রিজে হাজার হাজার মানুষকে হত্যা করে তুরাগ/কালী নদীতে ফেলা হয়)",
          "casualtiesDisplayEn": "Thousands (thousands executed on the bridge and thrown into the Turag/Kali River)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-kalapani-killing-field",
          "name": "Kalapani Killing Field",
          "nameBn": "কালাপানি বধ্যভূমি",
          "location": "Kalapani (present Shaheedbag, east of Bangabandhu College on Mirpur-12 Ceramic Factory–Sagufta Housing road), Mirpur",
          "locationBn": "কালাপানি (বর্তমান শহীদবাগ, মিরপুর ১২ নং সেকশনের সিরামিক ফ্যাক্টরি–সাগুফতা হাউজিং সড়কে বঙ্গবন্ধু কলেজের পূর্ব পাশে), মিরপুর",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.836946,
            "lng": 90.377151
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 200,
          "casualtiesDisplayBn": "হাজার হাজার (নারী ও শিশুসহ)",
          "casualtiesDisplayEn": "Thousands (including women and children)",
          "date": "1971-03",
          "dateDisplayBn": "মার্চ ১৯৭১ – ৩০ জানুয়ারি ১৯৭২",
          "dateDisplayEn": "March 1971 – 30 January 1972",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-rainkhola-killing-field",
          "name": "Rainkhola Killing Field",
          "nameBn": "রাইনখোলা বধ্যভূমি",
          "location": "DUIP project sewerage reservoir area, Rainkhola, Mirpur",
          "locationBn": "ডুইপ প্রকল্পের স্যুয়েজ রিজার্ভার এলাকা, রাইনখোলা, মিরপুর",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.803995,
            "lng": 90.353079
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "বহু মুক্তিযোদ্ধা ও নিরীহ বাঙালি",
          "casualtiesDisplayEn": "Numerous freedom fighters and innocent Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2",
            "hasan-2001",
            "muktijuddho-kosh-vol4"
          ]
        },
        {
          "id": "dhaka-ceramic-factory-killing-field",
          "name": "Ceramic Factory Killing Field",
          "nameBn": "সিরামিক ফ্যাক্টরি বধ্যভূমি",
          "location": "Right-side slope, well & ditch at the entrance of Ceramic Factory, Mirpur Section 12",
          "locationBn": "মিরপুর ১২ নম্বর সেকশনের সিরামিক ফ্যাক্টরির প্রবেশপথের ডান দিকের ঢাল, কুয়ো ও ডোবা",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.82538,
            "lng": 90.36972
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "বহু নিরপরাধ বাঙালি বন্দি",
          "casualtiesDisplayEn": "Numerous innocent Bengali captives",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol4",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-zahurul-haque-hall-massacre",
          "name": "Zahurul Haque Hall (Iqbal Hall) Massacre",
          "nameBn": "জহুরুল হক হল (সাবেক ইকবাল হল) গণহত্যা",
          "location": "Shaheed Sergeant Zahurul Haque Hall & front football field, Dhaka University",
          "locationBn": "শহীদ সার্জেন্ট জহুরুল হক হল ও সম্মুখস্থ ফুটবল মাঠ, ঢাকা বিশ্ববিদ্যালয়",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.729444,
            "lng": 90.389695
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 200,
          "casualtiesDisplayBn": "প্রায় ২০০ জন (ছাত্র, কর্মচারী ও বহিরাগত)",
          "casualtiesDisplayEn": "Approximately 200 (students, hall staff, and outsiders)",
          "date": "1971-03-25",
          "dateDisplayBn": "২৫ – ২৭ মার্চ ১৯৭১",
          "dateDisplayEn": "25 – 27 March 1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "dhaka-shahidullah-hall-du-massacre",
          "name": "Shahidullah Hall (Dhaka Hall) & Adjacent DU Halls Massacre",
          "nameBn": "শহীদুল্লাহ হল (ঢাকা হল) ও সংলগ্ন ঢাবি হলসমূহে গণহত্যা",
          "location": "Shahidullah Hall near Curzon Hall, Salimullah Hall, Art College Hostel & DU Intl Hostel",
          "locationBn": "শহীদুল্লাহ হল, সলিমুল্লাহ হল, আর্ট কলেজ হোস্টেল ও ঢাবি ইন্টারন্যাশনাল হোস্টেল",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.725813,
            "lng": 90.401996
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 16,
          "casualtiesDisplayBn": "কমপক্ষে ১৬+ জন (ঢাকা হলে ১০ ছাত্র ও ২ শিক্ষক, সলিমুল্লাহ হলে ২ ছাত্র, আর্ট কলেজ হোস্টেলে ১ ও ইন্টারন্যাশনাল হোস্টেলে ডা. হাসিময় হাজরাসহ কয়েকজন)",
          "casualtiesDisplayEn": "At least 16+ (10 students & 2 teachers at Dhaka Hall, 2 students at Salimullah Hall, Shahnewaz at Art College Hostel, plus Dr. Hasimoy Hazra and students at International Hostel)",
          "date": "1971-03-25",
          "dateDisplayBn": "২৫ মার্চ – জুন ১৯৭১",
          "dateDisplayEn": "25 March – June 1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "dhaka-shankharibazar-tatibazar-massacre",
          "name": "Shankhari Bazar, Tatibazar & Narinda Massacre",
          "nameBn": "শাঁখারী বাজার, তাঁতীবাজার ও নারিন্দা গণহত্যা",
          "location": "Shankhari Bazar, Tatibazar, Narinda & Lakshminarayan Temples, Old Dhaka",
          "locationBn": "শাঁখারী বাজার, তাঁতীবাজার, নারিন্দা ও লক্ষ্মীনারায়ণ মন্দির, পুরান ঢাকা",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.712743,
            "lng": 90.408347
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 300,
          "casualtiesDisplayBn": "কমপক্ষে ৬০০+ জন (কেবল শাঁখারী বাজারেই ৬০০ হিন্দু; এছাড়া তাঁতীবাজার ও নারিন্দার মন্দির-বাজারে বহু নিহত)",
          "casualtiesDisplayEn": "At least 600+ (600 Hindus in Shankhari Bazar alone, plus numerous devotees and residents across Tatibazar and Narinda)",
          "date": "1971-03-25",
          "dateDisplayBn": "২৫ – ২৯ মার্চ ১৯৭১",
          "dateDisplayEn": "25 – 29 March 1971",
          "sources": [
            "gyankosh-vol4",
            "weekly-saptaha-1971-04-16",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-nababpur-bcc-road-camp",
          "name": "Nababpur BCC Road Razakar Camp",
          "nameBn": "নবাবপুর বিসিসি রোড রাজাকার ক্যাম্প",
          "location": "BCC Road, Nababpur, Old Dhaka",
          "locationBn": "বিসিসি রোড, নবাবপুর, পুরান ঢাকা",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.72343,
            "lng": 90.44993
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য নিরস্ত্র মানুষ",
          "casualtiesDisplayEn": "Countless unarmed civilians",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "dhaka-dayaganj-army-camp",
          "name": "Dayaganj Army Camp",
          "nameBn": "দয়াগঞ্জ আর্মি ক্যাম্প",
          "location": "Near Dayaganj Bridge (Dayaganj Pul), Old Dhaka",
          "locationBn": "দয়াগঞ্জ পুলের কাছে, পুরান ঢাকা",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.72343,
            "lng": 90.44993
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু বাঙালি বুদ্ধিজীবী, চাকুরে ও মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "Numerous Bengali intellectuals, employees, and freedom fighters",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "dhaka-tnt-colony-kamalapur-killing-field",
          "name": "T&T Colony & Kamalapur Wetland Killing Field",
          "nameBn": "টিএন্ডটি কলোনি ও কমলাপুর জলাশয় বধ্যভূমি",
          "location": "Wetland adjacent to T&T Colony and Kamalapur, Motijheel",
          "locationBn": "টিএন্ডটি কলোনির পাশের জলাশয় ও কমলাপুর সংলগ্ন এলাকা, মতিঝিল",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.73054,
            "lng": 90.426858
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু নিরস্ত্র বাঙালি",
          "casualtiesDisplayEn": "Numerous unarmed Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "dhaka-tejgaon-orphanage-massacre",
          "name": "Tejgaon Orphanage Massacre & Mass Grave",
          "nameBn": "তেজগাঁও এতিমখানা গণহত্যা ও গণকবর",
          "location": "Tejgaon Orphanage compound, Tejgaon",
          "locationBn": "তেজগাঁও এতিমখানা প্রাঙ্গণ, তেজগাঁও",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.83681,
            "lng": 90.39709
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 20,
          "casualtiesDisplayBn": "২০–২৫ জন এতিম শিশু",
          "casualtiesDisplayEn": "20–25 orphaned children",
          "date": "1971-12",
          "dateDisplayBn": "ডিসেম্বর ১৯৭১ (মুক্তিযুদ্ধের শেষ সময়ে)",
          "dateDisplayEn": "December 1971 (closing phase of the war)",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "dhaka-mohakhali-tb-hospital-mass-grave",
          "name": "Mohakhali TB Hospital Mass Grave",
          "nameBn": "মহাখালী টিবি হাসপাতাল গণকবর",
          "location": "Pit adjacent to Mohakhali TB Hospital, Mohakhali",
          "locationBn": "মহাখালী টিবি হাসপাতালের নিকটবর্তী এলাকা, মহাখালী",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.779322,
            "lng": 90.409136
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বেশকিছু গলিত ও বিকৃত লাশ",
          "casualtiesDisplayEn": "Several decomposed and mutilated bodies",
          "date": "1971-12",
          "dateDisplayBn": "১৯৭১ (ডিসেম্বর ১৯৭১-এ লাশ উদ্ধার)",
          "dateDisplayEn": "1971 (bodies recovered in December 1971)",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "dhaka-dhanmondi-girls-school-torture-camp",
          "name": "Dhanmondi Girls High School Torture & Killing Center",
          "nameBn": "ধানমন্ডি বালিকা বিদ্যালয় নির্যাতন ও হত্যাকেন্দ্র",
          "location": "Dhanmondi Government Girls High School, Dhanmondi",
          "locationBn": "ধানমন্ডি সরকারি বালিকা উচ্চ বিদ্যালয়, ধানমন্ডি",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.74791,
            "lng": 90.37459
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু নিরস্ত্র বাঙালি (প্রতিদিন ধরে এনে হত্যা)",
          "casualtiesDisplayEn": "Numerous unarmed Bengalis (abducted and killed daily)",
          "date": "1971",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "March – December 1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "dhaka-kallyanpur-bus-depot-killing-field",
          "name": "Kallyanpur Bus Depot Killing Field",
          "nameBn": "কল্যাণপুর বাসডিপো বধ্যভূমি",
          "location": "Near Kallyanpur Bus Depot, Mirpur Road",
          "locationBn": "কল্যাণপুর বাসডিপো সংলগ্ন এলাকা, মিরপুর রোড",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.780685,
            "lng": 90.361332
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু বাসযাত্রী",
          "casualtiesDisplayEn": "Numerous bus passengers",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "dhaka-mirpur-30-january-1972-massacre",
          "name": "Mirpur 30 January 1972 Battle & Massacre",
          "nameBn": "মিরপুর ৩০ জানুয়ারি ১৯৭২ যুদ্ধ ও গণহত্যা",
          "location": "Mirpur (Sections 11–12 & Bihari-held enclaves)",
          "locationBn": "মিরপুর (১১–১২নং সেকশন ও বিহারি নিয়ন্ত্রিত এলাকা)",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.82538,
            "lng": 90.36972
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 45,
          "casualtiesDisplayBn": "কমপক্ষে ৪৫ জন চিহ্নিত শহীদ (লে. সেলিম, ৪১ সেনা-পুলিশ ও চলচ্চিত্র পরিচালক জহির রায়হানসহ)",
          "casualtiesDisplayEn": "At least 45 named martyrs (Lt. Selim, 40 soldiers, 3 police officers, and filmmaker Zahir Raihan)",
          "date": "1972-01-30",
          "dateDisplayBn": "৩০ – ৩১ জানুয়ারি ১৯৭২",
          "dateDisplayEn": "30 – 31 January 1972",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "dhaka-sareng-bari-killing-field",
          "name": "Sareng Bari Killing Field",
          "nameBn": "সারেং বাড়ি বধ্যভূমি",
          "location": "Sareng Bari (north of Shah Ali Mazar, beside Turag River), Mirpur",
          "locationBn": "সারেং বাড়ি (মিরপুর শাহ্আলী মাজারের উত্তরে, তুরাগ নদীর পূর্ব পাড়), মিরপুর",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.79691,
            "lng": 90.34897
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 200,
          "casualtiesDisplayBn": "শতাধিক থেকে বহু শত (দুটি কুয়া ও একটি স্যুয়ারেজ রিজার্ভার লাশভর্তি; তুরাগ নদীতে শয়ে শয়ে লাশ)",
          "casualtiesDisplayEn": "Hundreds (two wells & sewage reservoir filled with bodies; hundreds floated in Turag River)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-shirnirtek-killing-field",
          "name": "Shirnirtek Killing Field",
          "nameBn": "শিরনিরটেক বধ্যভূমি",
          "location": "Shirnirtek beside Beribadh along Turag River (north of Mirpur Martyred Intellectuals Memorial, adjacent to Ward 9), Mirpur",
          "locationBn": "শিরনিরটেক (মিরপুর শহীদ বুদ্ধিজীবী স্মৃতিসৌধের উত্তরে বেড়িবাঁধ সংলগ্ন, তুরাগ নদীর পূর্ব পাড় ও ৯ নং ওয়ার্ড সংলগ্ন), মিরপুর",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.83681,
            "lng": 90.39709
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 400,
          "casualtiesDisplayBn": "শত শত (টেকের ওপর ৪০০–৫০০ লাশ এবং তুরাগ নদীর জোয়ার-ভাটায় ভেসে যাওয়া আরও শয়ে শয়ে লাশ)",
          "casualtiesDisplayEn": "Hundreds (400–500 bodies seen on the mound alone, plus hundreds swept away by Turag River tides)",
          "date": "1971-03",
          "dateDisplayBn": "মার্চ–ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "March–December 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-mohammadpur-thana-north",
          "name": "Mohammadpur Thana Northern Border Killing Field & Mass Graves",
          "nameBn": "মোহাম্মদপুর থানা উত্তর সীমান্ত বধ্যভূমি",
          "location": "Northern border of Mohammadpur Thana (five mass graves)",
          "locationBn": "মোহাম্মদপুর থানার উত্তর সীমান্ত এলাকা (পাঁচটি গণকবর)",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.83681,
            "lng": 90.39709
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 200,
          "casualtiesDisplayBn": "শত শত (৫টি গণকবরে শত শত নরকঙ্কাল)",
          "casualtiesDisplayEn": "Hundreds (hundreds of skeletons across five mass graves)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "daily-bangla-1972-02-24",
            "biswas-2000",
            "muktijuddho-kosh-vol3"
          ]
        },
        {
          "id": "dhaka-nazarganj-massacre",
          "name": "Nazarganj Massacre & Mass Grave",
          "nameBn": "নজরগঞ্জ গণহত্যা ও গণকবর",
          "location": "Nazarganj village & Nazarganj Graveyard (and surrounding Kalindi–Jinjira–Mandail belt), Keraniganj",
          "locationBn": "নজরগঞ্জ গ্রাম ও নজরগঞ্জ কবরস্থান (সংলগ্ন কালিন্দী–জিঞ্জিরা–মান্দাইল অঞ্চল), কেরাণীগঞ্জ",
          "adm3Pcode": "BGD.003.001.003",
          "upazila": "Keraniganj",
          "upazilaBn": "কেরাণীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.704959,
            "lng": 90.389127
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 16,
          "casualtiesDisplayBn": "নজরগঞ্জ গণকবরে ১৬ জন (সংলগ্ন কেরাণীগঞ্জ গ্রামসমূহে প্রায় ১,০০০ জন নিহত)",
          "casualtiesDisplayEn": "16 buried in Nazarganj mass grave (~1,000 killed across Nazarganj and surrounding Keraniganj villages)",
          "date": "1971-04-02",
          "dateDisplayBn": "২ এপ্রিল ১৯৭১",
          "dateDisplayEn": "2 April 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-sadarghat-massacre",
          "name": "Sadarghat Terminal & Buriganga Riverbank Massacre",
          "nameBn": "সদরঘাট স্টেশন ও বুড়িগঙ্গা তীর গণহত্যা",
          "location": "Sadarghat Launch/Steamer Terminal & Buriganga Riverbank, Old Dhaka",
          "locationBn": "সদরঘাট স্টেশন ও বুড়িগঙ্গা নদীতীর, পুরান ঢাকা",
          "adm3Pcode": "BGD.003.001.006",
          "upazila": "Dhaka South City Corporation",
          "upazilaBn": "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.705892,
            "lng": 90.409286
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 200,
          "casualtiesDisplayBn": "শত শত (বুড়িগঙ্গা নদীতে শত শত মৃতদেহ ভাসমান ও নদীতীরে ছড়িয়ে ছিল)",
          "casualtiesDisplayEn": "Hundreds (hundreds of corpses floating in the Buriganga River and strewn along its banks)",
          "date": "1971-03-26",
          "dateDisplayBn": "২৬ মার্চ ১৯৭১",
          "dateDisplayEn": "26 March 1971",
          "sources": [
            "weekly-saptaha-1971-04-16"
          ]
        },
        {
          "id": "dhaka-golartek-killing-field",
          "name": "Golartek Killing Field & Mass Grave",
          "nameBn": "গোলারটেক বধ্যভূমি",
          "location": "Golartek Eidgah Field well, pit, and area behind Shaheed Buddhijibi Memorial, Mirpur",
          "locationBn": "শহীদ বুদ্ধিজীবী স্মৃতিসৌধের পেছনে ও গোলারটেক ঈদগাহ মাঠ সংলগ্ন কুয়া ও ডোবা, মিরপুর",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.792896,
            "lng": 90.34162
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 200,
          "casualtiesDisplayBn": "শত শত শহীদ (চিহ্নিত গণকবরে ১৮ জনসহ ৬০–৭০ ফুট গভীর কুয়া ও মাঠে শত শত লাশ)",
          "casualtiesDisplayEn": "Hundreds (incl. 18 in marked mass grave & a 60–70 ft well filled with corpses)",
          "date": "1971-03-26",
          "dateDisplayBn": "২৬ মার্চ – ডিসেম্বর ১৯৭১ (২০ এপ্রিলসহ)",
          "dateDisplayEn": "26 March – December 1971 (incl. 20 April)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-alokdi-killing-field",
          "name": "Alokdi (Alubdi) Village Massacre & Killing Field",
          "nameBn": "আলোকদি (আলুব্দী) বধ্যভূমি",
          "location": "Alokdi (Alubdi) village (open ground beside bazar wetland and household wells), outskirts of Mirpur",
          "locationBn": "আলোকদি (আলুব্দী) গ্রাম (বাজার সংলগ্ন জলাশয়ের পাশের মাঠ ও গ্রামের একাধিক বাড়ির কুয়া), মিরপুরের উপকণ্ঠ",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.835215,
            "lng": 90.353669
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 2000,
          "casualtiesDisplayBn": "আনুমানিক ২,০০০–৩,০০০ জন",
          "casualtiesDisplayEn": "Approx. 2,000–3,000",
          "date": "1971-04-24",
          "dateDisplayBn": "২৪–২৫ এপ্রিল ১৯৭১ (জুন–জুলাইয়েও হত্যাকাণ্ড)",
          "dateDisplayEn": "24–25 April 1971 (further killings in June–July)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "dhaka-basila-itkhola-killing-field",
          "name": "Basila Itkhola (Brickfield) Killing Field",
          "nameBn": "বসিলা ইটখোলা বধ্যভূমি",
          "location": "Basila Itkhola (brickfield), Mohammadpur–Mirpur outskirts",
          "locationBn": "বসিলা ইটখোলা, মোহাম্মদপুর–মিরপুর উপকণ্ঠ",
          "adm3Pcode": "BGD.003.001.007",
          "upazila": "Dhaka North City Corporation",
          "upazilaBn": "ঢাকা উত্তর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.748502,
            "lng": 90.343109
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "বহু মানুষ (স্বাধীনতার পর অসংখ্য মাথার খুলি ও হাড়গোড় পাওয়া যায়)",
          "casualtiesDisplayEn": "Many people (numerous skulls and bones found after independence)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "daily-sangbad-1972-01-23",
            "biswas-2000"
          ]
        },
        {
          "id": "dhaka-mandail-killing-field",
          "name": "Mandail Killing Field",
          "nameBn": "মান্দাইল বধ্যভূমি",
          "location": "Field beside a canal near Mandail and Kalindi villages, Keraniganj",
          "locationBn": "মান্দাইল ও কালিন্দী গ্রামের কাছে খালের পাশের ক্ষেত, কেরাণীগঞ্জ",
          "adm3Pcode": "BGD.003.001.003",
          "upazila": "Keraniganj",
          "upazilaBn": "কেরাণীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.705168,
            "lng": 90.383071
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য মানুষ (প্রত্যক্ষদর্শীর বিবরণ)",
          "casualtiesDisplayEn": "Countless people (eyewitness account)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (তারিখ অনুল্লেখিত)",
          "dateDisplayEn": "1971 (date not stated)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        }
      ]
    },
    {
      "id": 22,
      "adm2Pcode": "BGD.007.001",
      "bbsCode": "BD5527",
      "adm1Pcode": "BGD.007",
      "name": "Dinajpur",
      "nameBn": "দিনাজপুর",
      "division": "Rangpur",
      "divisionBn": "রংপুর",
      "centroid": {
        "lng": 88.64778,
        "lat": 25.72171
      },
      "siteCount": 15,
      "enrichedCount": 13,
      "sites": [
        {
          "id": "dinajpur-kutibari-killing-field",
          "name": "Kutibari Killing Field",
          "nameBn": "কুটিবাড়ি বধ্যভূমি",
          "location": "Dinajpur town",
          "locationBn": "দিনাজপুর শহর",
          "adm3Pcode": "BGD.007.001.011",
          "upazila": "Dinajpur Sadar",
          "upazilaBn": "দিনাজপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.55532,
            "lng": 88.66269
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "dinajpur-railway-kitchen",
          "name": "Railway Kitchen",
          "nameBn": "রেলওয়ে কিচেন",
          "location": "Railway Station area",
          "locationBn": "রেলওয়ে স্টেশন এলাকা",
          "adm3Pcode": "BGD.007.001.011",
          "upazila": "Dinajpur Sadar",
          "upazilaBn": "দিনাজপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.55532,
            "lng": 88.66269
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "dinajpur-birol-killing-field",
          "name": "Bohla (Birol) Massacre Site & Mass Grave",
          "nameBn": "বিরলের বহলা গণকবর ও বধ্যভূমি",
          "location": "Open field south of Bohla village, Birol",
          "locationBn": "বহলা গ্রামের দক্ষিণের ফাঁকা মাঠ, বিরল",
          "adm3Pcode": "BGD.007.001.003",
          "upazila": "Birol",
          "upazilaBn": "বিরল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.63636,
            "lng": 88.54662
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 43,
          "casualtiesDisplayBn": "৪৩ জন",
          "casualtiesDisplayEn": "43",
          "date": "1971-12-12",
          "dateDisplayBn": "১২ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "12 December 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "dinajpur-parbatipur-home-signal",
          "name": "Parbatipur Home Signal & Railway Junction Killing Field",
          "nameBn": "পার্বতীপুর হোম সিগন্যাল ও রেলওয়ে জংশন বধ্যভূমি ও গণকবর",
          "location": "Railway land north of Parbatipur Railway Junction near Home Signal, Parbatipur",
          "locationBn": "পার্বতীপুর রেলওয়ে জংশন থেকে কয়েকশ গজ উত্তরে হোম সিগন্যাল সংলগ্ন রেলওয়ে জমি, পার্বতীপুর",
          "adm3Pcode": "BGD.007.001.013",
          "upazila": "Parbatipur",
          "upazilaBn": "পার্বতীপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.653216,
            "lng": 88.915503
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 1000,
          "casualtiesDisplayBn": "১,০০০–২০,০০০ জন",
          "casualtiesDisplayEn": "1,000–20,000",
          "date": "1971",
          "dateDisplayBn": "মার্চ – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "March – December 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-sangbad-1972-03-25",
            "daily-bangla-1972-01-24",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "dinajpur-chirirbandar-jb-school",
          "name": "Chirirbandar (Kamarpara) JB School Killing Field & Mass Grave",
          "nameBn": "চিরিরবন্দর জেবি স্কুল বধ্যভূমি ও গণকবর",
          "location": "JB School ground, Kamarpara village, Ichabpur Union, Chirirbandar",
          "locationBn": "জেবি স্কুল মাঠ, কামারপাড়া গ্রাম, ইছবপুর ইউনিয়ন, চিরিরবন্দর",
          "adm3Pcode": "BGD.007.001.005",
          "upazila": "Chirirbandar",
          "upazilaBn": "চিরিরবন্দর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.65699,
            "lng": 88.7762
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 17,
          "casualtiesDisplayBn": "কমপক্ষে ১৭+ জন (১০ জন চিহ্নিত, ৭ জন অজ্ঞাত ও আরও অনেকে)",
          "casualtiesDisplayEn": "At least 17+ (10 named, 7 unidentified & others)",
          "date": "1971-10-26",
          "dateDisplayBn": "২৬ অক্টোবর ১৯৭১",
          "dateDisplayEn": "26 October 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "dinajpur-setabganj-killing-field",
          "name": "Setabganj (Azimabad Ansar Club & Sugar Mill) Killing Field & Mass Grave",
          "nameBn": "সেতাবগঞ্জ (আজিমাবাদ আনসার ক্লাব ও চিনিকল) বধ্যভূমি ও গণকবর",
          "location": "Azimabad Ansar Club (north of railway line), Sugar Mill area & former CO (Development) office, Setabganj, Bochaganj",
          "locationBn": "আজিমাবাদ আনসার ক্লাব (রেললাইনের উত্তর পাশ), চিনিকল এলাকা ও তৎকালীন সিও (ডেভেলপমেন্ট) কার্যালয় সংলগ্ন, সেতাবগঞ্জ, বোচাগঞ্জ",
          "adm3Pcode": "BGD.007.001.004",
          "upazila": "Bochaganj",
          "upazilaBn": "বোচাগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.80166,
            "lng": 88.45948
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 100,
          "casualtiesDisplayBn": "কয়েকশ মানুষ (একটি গর্তেই শতাধিক লাশ)",
          "casualtiesDisplayEn": "Several hundred (100+ buried in a single pit near Ansar Club)",
          "date": "1971-04-19",
          "dateDisplayBn": "১৯ এপ্রিল – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "19 April – December 1971",
          "sources": [
            "gyankosh-vol1",
            "songramernotebook",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "dinajpur-chararhat-killing-field",
          "name": "Chararhat & Andol Massacre Site, Killing Field & Mass Grave",
          "nameBn": "চড়ারহাট ও আন্দোল বধ্যভূমি ও গণকবর",
          "location": "Chararhat (Prankrishnapur), Andol & Dalar Darga, Nababganj",
          "locationBn": "চড়ারহাট (প্রাণকৃষ্ণপুর), আন্দোল ও দলার দরগা, নবাবগঞ্জ",
          "adm3Pcode": "BGD.007.001.012",
          "upazila": "Nababganj",
          "upazilaBn": "নবাবগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.41912,
            "lng": 89.0777
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 98,
          "casualtiesDisplayBn": "৯৮–১৫৭ জন",
          "casualtiesDisplayEn": "98–157",
          "date": "1971-10-10",
          "dateDisplayBn": "১০ অক্টোবর ১৯৭১",
          "dateDisplayEn": "10 October 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "hasan-2001",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "dinajpur-balahar-mass-grave",
          "name": "Balahar Mass Grave",
          "nameBn": "বলাহার গণকবর",
          "location": "Balahar, adjacent to Hakimpur–Ghoraghat road, Ghoraghat",
          "locationBn": "বলাহার, হাকিমপুর-ঘোড়াঘাট সড়ক সংলগ্ন, ঘোড়াঘাট",
          "adm3Pcode": "BGD.007.001.007",
          "upazila": "Ghoraghat",
          "upazilaBn": "ঘোড়াঘাট",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.26603,
            "lng": 89.25996
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 200,
          "casualtiesDisplayBn": "দুই শতাধিক",
          "casualtiesDisplayEn": "200+",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল – মে ১৯৭১",
          "dateDisplayEn": "April – May 1971",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "dinajpur-dugdugi-mass-grave",
          "name": "Dugdugi Bazar Mass Grave",
          "nameBn": "ডুগডুগি গণকবর",
          "location": "Dugdugi Bazar, 2 No. Palsha Union, Osmanpur–Hili Road, Ghoraghat",
          "locationBn": "ডুগডুগি বাজার, ২ নং পালশা ইউনিয়ন, উসমানপুর-হিলি সড়ক, ঘোড়াঘাট",
          "adm3Pcode": "BGD.007.001.007",
          "upazila": "Ghoraghat",
          "upazilaBn": "ঘোড়াঘাট",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.276582,
            "lng": 89.170279
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 300,
          "casualtiesDisplayBn": "প্রায় ৩০০ জন",
          "casualtiesDisplayEn": "~300",
          "date": "1971-03",
          "dateDisplayBn": "মার্চ – মে ১৯৭১",
          "dateDisplayEn": "March – May 1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "dinajpur-chehelgazi-mazar-mass-grave",
          "name": "Chehelgazi Mazar Martyrs' Mass Grave",
          "nameBn": "চেহেলগাজী মাজার গণকবর",
          "location": "Chehelgazi Mazar, Chehelgazi Union (west of Dinajpur–Tentulia highway, 5 km north of town), Dinajpur Sadar",
          "locationBn": "চেহেলগাজী মাজার, চেহেলগাজী ইউনিয়ন (দিনাজপুর-তেঁতুলিয়া মহাসড়কের পশ্চিম পার্শ্বে, সদর থেকে ৫ কিমি উত্তরে), দিনাজপুর সদর",
          "adm3Pcode": "BGD.007.001.011",
          "upazila": "Dinajpur Sadar",
          "upazilaBn": "দিনাজপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.667067,
            "lng": 88.649494
          },
          "precision": "exact",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 160,
          "casualtiesDisplayBn": "১৬০ জন সমাহিত (প্রায় ৫০০ শহীদের মধ্যে)",
          "casualtiesDisplayEn": "160 buried (of ~500 martyred freedom fighters)",
          "date": "1972-01-07",
          "dateDisplayBn": "৬–৭ জানুয়ারি ১৯৭২",
          "dateDisplayEn": "6–7 January 1972",
          "sources": [
            "gyankosh-vol3"
          ]
        },
        {
          "id": "dinajpur-ghoraghat-dakbangla-mass-grave",
          "name": "Ghoraghat Dakbangla Mass Grave",
          "nameBn": "ঘোড়াঘাট ডাকবাংলো গণকবর",
          "location": "East side of Ghoraghat Dakbangla near Ghoraghat Thana HQ (Municipality area), Ghoraghat",
          "locationBn": "ঘোড়াঘাট ডাকবাংলোর পূর্বপাশে (থানা সদরের সন্নিকটে, পৌরসভা এলাকা), ঘোড়াঘাট",
          "adm3Pcode": "BGD.007.001.007",
          "upazila": "Ghoraghat",
          "upazilaBn": "ঘোড়াঘাট",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.26603,
            "lng": 89.25996
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ (ধরে আনা ১৬৫ জনের অনেকে ও মেজর বদর উদ্দীন)",
          "casualtiesDisplayEn": "Many civilians (many of 165 abducted villagers, plus Maj. Badar Uddin)",
          "date": "1971-05",
          "dateDisplayBn": "মে ১৯৭১ (২৩ মে ও মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "May 1971 (23 May & during the war)",
          "sources": [
            "gyankosh-vol3"
          ]
        },
        {
          "id": "dinajpur-kanahar-killing-field",
          "name": "Kanahar Pond Killing Field & Mass Grave",
          "nameBn": "কানাহার বধ্যভূমি ও গণকবর",
          "location": "North, south & west banks of Kanahar Pond (beside paved ghat & walled Eidgah), north of Fulbari town, Fulbari",
          "locationBn": "কানাহার পুকুরের উত্তর, দক্ষিণ ও পশ্চিম পাড় (ঈদগাহ সংলগ্ন), ফুলবাড়ী শহরের উত্তর পাশে, ফুলবাড়ী",
          "adm3Pcode": "BGD.007.001.006",
          "upazila": "Fulbari",
          "upazilaBn": "ফুলবাড়ী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.49958,
            "lng": 88.95567
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 14,
          "casualtiesDisplayBn": "অসংখ্য মানুষ (কমপক্ষে ১৪+ জন, ১৩ জন স্থানীয় শহীদের পরিচয় প্রাপ্ত)",
          "casualtiesDisplayEn": "Numerous civilians (at least 14+, including 13 identified local martyrs)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল – নভেম্বর ১৯৭১",
          "dateDisplayEn": "April – November 1971",
          "sources": [
            "gyankosh-vol2"
          ]
        },
        {
          "id": "dinajpur-kakra-rail-bridge-killing-field",
          "name": "Kakra Railway Bridge & River View Mill Killing Field",
          "nameBn": "কাঁকড়া রেলসেতু ও রিভার ভিউ মিল বধ্যভূমি",
          "location": "Kakra Railway Bridge (~1 km west of Chirirbandar Railway Station) & River View Rice Mill, Chirirbandar",
          "locationBn": "কাঁকড়া রেলসেতু (চিরিরবন্দর রেলস্টেশন থেকে প্রায় ১ কিমি পশ্চিমে) ও রিভার ভিউ রাইস মিল, চিরিরবন্দর",
          "adm3Pcode": "BGD.007.001.005",
          "upazila": "Chirirbandar",
          "upazilaBn": "চিরিরবন্দর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.65699,
            "lng": 88.7762
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 400,
          "casualtiesDisplayBn": "চার শতাধিক (একদিনেই রিভার ভিউ মিলে প্রায় ৪০০ জনসহ)",
          "casualtiesDisplayEn": "400+ (including ~400 killed in one day at River View Mill)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April – December 1971",
          "sources": [
            "gyankosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "dinajpur-balupara-mass-grave",
          "name": "Balupara Village Massacre Site & Mass Graves",
          "nameBn": "বালুপাড়া গ্রাম গণহত্যা ও গণকবর",
          "location": "Balupara village, Kakra riverbank & surrounding pond banks, Chirirbandar",
          "locationBn": "বালুপাড়া গ্রাম, কাঁকড়া নদীর পাড় ও পার্শ্ববর্তী পুকুরপাড়, চিরিরবন্দর",
          "adm3Pcode": "BGD.007.001.005",
          "upazila": "Chirirbandar",
          "upazilaBn": "চিরিরবন্দর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.65699,
            "lng": 88.7762
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "বহু মানুষ",
          "casualtiesDisplayEn": "Many villagers",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "dinajpur-akhira-killing-field",
          "name": "Barai Akhira Killing Field",
          "nameBn": "আখিরা (বাড়াই আখিরা) বধ্যভূমি",
          "location": "Barai Akhira (Baraihat Akhira) village, ~26 km east of Dinajpur town & ~200 yards off highway, Fulbari",
          "locationBn": "বাড়াই আখিরা (বাড়াইহাট আখিরা) গ্রাম, দিনাজপুর শহর থেকে প্রায় ২৬ কিমি পূর্বে মহাসড়কের ২০০ গজ দূরে, ফুলবাড়ী",
          "adm3Pcode": "BGD.007.001.006",
          "upazila": "Fulbari",
          "upazilaBn": "ফুলবাড়ী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.49958,
            "lng": 88.95567
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক নিরস্ত্র মানুষ",
          "casualtiesDisplayEn": "100+ unarmed refugees",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১",
          "dateDisplayEn": "April 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        }
      ]
    },
    {
      "id": 23,
      "adm2Pcode": "BGD.006.003",
      "bbsCode": "BD5064",
      "adm1Pcode": "BGD.006",
      "name": "Naogaon",
      "nameBn": "নওগাঁ",
      "division": "Rajshahi",
      "divisionBn": "রাজশাহী",
      "centroid": {
        "lng": 88.73185,
        "lat": 24.92509
      },
      "siteCount": 7,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "naogaon-pakuria-killing-field",
          "name": "Pakuria Killing Field",
          "nameBn": "পাকুরিয়া বধ্যভূমি",
          "location": "Manda",
          "locationBn": "মান্দা",
          "adm3Pcode": "BGD.006.003.004",
          "upazila": "Manda",
          "upazilaBn": "মান্দা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.72153,
            "lng": 88.68423
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "naogaon-taj-cinema-hall",
          "name": "Taj Cinema Hall",
          "nameBn": "তাজ সিনেমা হল",
          "location": "Naogaon Sadar",
          "locationBn": "নওগাঁ সদর",
          "adm3Pcode": "BGD.006.003.006",
          "upazila": "Naogaon Sadar",
          "upazilaBn": "নওগাঁ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.807478,
            "lng": 88.947779
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "naogaon-balihar-killing-field",
          "name": "Balihar Killing Field",
          "nameBn": "বলিহার বধ্যভূমি",
          "location": "Balihar Rajbari area",
          "locationBn": "বলিহার রাজবাড়ি এলাকা",
          "adm3Pcode": "BGD.006.003.006",
          "upazila": "Naogaon Sadar",
          "upazilaBn": "নওগাঁ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.79511,
            "lng": 88.91684
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "naogaon-dogachi-killing-field",
          "name": "Dogachi Killing Field",
          "nameBn": "দোগাছি বধ্যভূমি",
          "location": "Sadar upazila",
          "locationBn": "সদর উপজেলা",
          "adm3Pcode": "BGD.006.003.006",
          "upazila": "Naogaon Sadar",
          "upazilaBn": "নওগাঁ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.79511,
            "lng": 88.91684
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "naogaon-ataikula-mass-grave",
          "name": "Ataikula Mass Grave",
          "nameBn": "আতাইকুলা গণকবর",
          "location": "Raninagar",
          "locationBn": "রানীনগর",
          "adm3Pcode": "BGD.006.003.010",
          "upazila": "Raninagar",
          "upazilaBn": "রাণীনগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.7359,
            "lng": 88.96608
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "naogaon-paharpur-killing-field",
          "name": "Paharpur Killing Field",
          "nameBn": "পাহাড়পুর বধ্যভূমি",
          "location": "Badalgachi",
          "locationBn": "বদলগাছি",
          "adm3Pcode": "BGD.006.003.002",
          "upazila": "Badalgachhi",
          "upazilaBn": "বদলগাছী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.034086,
            "lng": 88.971402
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "naogaon-hapania-killing-field",
          "name": "Hapania Killing Field",
          "nameBn": "হাপানিয়া বধ্যভূমি",
          "location": "Sapahar",
          "locationBn": "সাপাহার",
          "adm3Pcode": "BGD.006.003.011",
          "upazila": "Sapahar",
          "upazilaBn": "সাপাহার",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.14876,
            "lng": 88.53097
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 24,
      "adm2Pcode": "BGD.004.009",
      "bbsCode": "BD4065",
      "adm1Pcode": "BGD.004",
      "name": "Narail",
      "nameBn": "নড়াইল",
      "division": "Khulna",
      "divisionBn": "খুলনা",
      "centroid": {
        "lng": 89.55508,
        "lat": 23.15019
      },
      "siteCount": 4,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "narail-dakbangla-killing-field",
          "name": "Dakbangla Killing Field",
          "nameBn": "ডাকবাংলো বধ্যভূমি",
          "location": "Narail Sadar, banks of Chitra River",
          "locationBn": "নড়াইল সদর, চিত্রা নদীর পাড়",
          "adm3Pcode": "BGD.004.009.003",
          "upazila": "Narail Sadar",
          "upazilaBn": "নড়াইল সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.1696,
            "lng": 89.49851
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "narail-launch-ghat-killing-field",
          "name": "Launch Ghat Killing Field",
          "nameBn": "লঞ্চঘাট বধ্যভূমি",
          "location": "Banks of Chitra River, Judge Court area",
          "locationBn": "চিত্রা নদীর পাড়, জজ কোর্ট এলাকা",
          "adm3Pcode": "BGD.004.009.003",
          "upazila": "Narail Sadar",
          "upazilaBn": "নড়াইল সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.1696,
            "lng": 89.49851
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "narail-water-development-board",
          "name": "Water Development Board",
          "nameBn": "পানি উন্নয়ন বোর্ড",
          "location": "Narail Sadar",
          "locationBn": "নড়াইল সদর",
          "adm3Pcode": "BGD.004.009.003",
          "upazila": "Narail Sadar",
          "upazilaBn": "নড়াইল সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.1696,
            "lng": 89.49851
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "narail-itna-massacre",
          "name": "Itna Massacre",
          "nameBn": "ইটনা গণহত্যা",
          "location": "Lohagara",
          "locationBn": "লোহাগড়া",
          "adm3Pcode": "BGD.004.009.002",
          "upazila": "Lohagara",
          "upazilaBn": "লোহাগড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.18819,
            "lng": 89.64991
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": false,
          "citationCount": 0,
          "casualties": 39
        }
      ]
    },
    {
      "id": 25,
      "adm2Pcode": "BGD.003.010",
      "bbsCode": "BD3068",
      "adm1Pcode": "BGD.003",
      "name": "Narsingdi",
      "nameBn": "নরসিংদী",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 90.78709,
        "lat": 23.99507
      },
      "siteCount": 6,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "narsingdi-telephone-exchange",
          "name": "Telephone Exchange",
          "nameBn": "টেলিফোন এক্সচেঞ্জ",
          "location": "Narsingdi town",
          "locationBn": "নরসিংদী শহর",
          "adm3Pcode": "BGD.003.010.003",
          "upazila": "Narsingdi Sadar",
          "upazilaBn": "নরসিংদী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.85171,
            "lng": 90.67366
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "narsingdi-panchdona-bridge",
          "name": "Panchdona Bridge",
          "nameBn": "পাঁচদোনা সেতু",
          "location": "Panchdona",
          "locationBn": "পাঁচদোনা",
          "adm3Pcode": "BGD.003.010.003",
          "upazila": "Narsingdi Sadar",
          "upazilaBn": "নরসিংদী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.892695,
            "lng": 90.663771
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "narsingdi-khatehara-bridge",
          "name": "Khatehara Bridge",
          "nameBn": "খাটেহারা সেতু",
          "location": "Tarabo road",
          "locationBn": "তারাবো সড়ক",
          "adm3Pcode": "BGD.003.010.003",
          "upazila": "Narsingdi Sadar",
          "upazilaBn": "নরসিংদী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.85171,
            "lng": 90.67366
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "narsingdi-putia-killing-field",
          "name": "Putia Killing Field",
          "nameBn": "পুটিয়া বধ্যভূমি",
          "location": "Shibpur",
          "locationBn": "শিবপুর",
          "adm3Pcode": "BGD.003.010.006",
          "upazila": "Shibpur",
          "upazilaBn": "শিবপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.03878,
            "lng": 90.73721
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "narsingdi-ghasirdia-killing-field",
          "name": "Ghasirdia Killing Field",
          "nameBn": "ঘাসিরদিয়া বধ্যভূমি",
          "location": "Shibpur",
          "locationBn": "শিবপুর",
          "adm3Pcode": "BGD.003.010.006",
          "upazila": "Shibpur",
          "upazilaBn": "শিবপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.03878,
            "lng": 90.73721
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "narsingdi-belabo-killing-field",
          "name": "Belabo Killing Field",
          "nameBn": "বেলাব বধ্যভূমি",
          "location": "Banks of Arial Khan River",
          "locationBn": "আড়িয়াল খাঁ নদীর তীর",
          "adm3Pcode": "BGD.003.010.001",
          "upazila": "Belabo",
          "upazilaBn": "বেলাবো",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.10485,
            "lng": 90.85205
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 26,
      "adm2Pcode": "BGD.006.004",
      "bbsCode": "BD5069",
      "adm1Pcode": "BGD.006",
      "name": "Natore",
      "nameBn": "নাটোর",
      "division": "Rajshahi",
      "divisionBn": "রাজশাহী",
      "centroid": {
        "lng": 89.07513,
        "lat": 24.35265
      },
      "siteCount": 6,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "natore-phulbagan-killing-field",
          "name": "Phulbagan Killing Field",
          "nameBn": "ফুলবাগান বধ্যভূমি",
          "location": "Natore Rajbari/town area",
          "locationBn": "নাটোর রাজবাড়ি/শহর এলাকা",
          "adm3Pcode": "BGD.006.004.006",
          "upazila": "Natore Sadar",
          "upazilaBn": "নাটোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.38907,
            "lng": 89.02822
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "natore-chhatni-mass-grave",
          "name": "Chhatni Mass Grave",
          "nameBn": "ছাতনী গণকবর",
          "location": "Sadar upazila",
          "locationBn": "সদর উপজেলা",
          "adm3Pcode": "BGD.006.004.006",
          "upazila": "Natore Sadar",
          "upazilaBn": "নাটোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.43859,
            "lng": 88.95283
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "natore-gopalpur-sugar-mill",
          "name": "Gopalpur Sugar Mill",
          "nameBn": "গোপালপুর সুগারমিল",
          "location": "Lalpur (Shahid Sagar)",
          "locationBn": "লালপুর (শহীদ সাগর)",
          "adm3Pcode": "BGD.006.004.004",
          "upazila": "Lalpur",
          "upazilaBn": "লালপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.18246,
            "lng": 88.9565
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "natore-baura-rail-bridge",
          "name": "Baura Rail Bridge",
          "nameBn": "বাউড়া রেল ব্রিজ",
          "location": "Lalpur",
          "locationBn": "লালপুর",
          "adm3Pcode": "BGD.006.004.004",
          "upazila": "Lalpur",
          "upazilaBn": "লালপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.18246,
            "lng": 88.9565
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "natore-moyna-mass-grave",
          "name": "Moyna Mass Grave",
          "nameBn": "ময়না গণকবর",
          "location": "Lalpur",
          "locationBn": "লালপুর",
          "adm3Pcode": "BGD.006.004.004",
          "upazila": "Lalpur",
          "upazilaBn": "লালপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.18246,
            "lng": 88.9565
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "natore-dattapara-killing-field",
          "name": "Dattapara Killing Field",
          "nameBn": "দত্তপাড়া বধ্যভূমি",
          "location": "Natore Sadar",
          "locationBn": "নাটোর সদর",
          "adm3Pcode": "BGD.006.004.006",
          "upazila": "Natore Sadar",
          "upazilaBn": "নাটোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.40167,
            "lng": 89.031009
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 27,
      "adm2Pcode": "BGD.003.009",
      "bbsCode": "BD3067",
      "adm1Pcode": "BGD.003",
      "name": "Narayanganj",
      "nameBn": "নারায়ণগঞ্জ",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 90.59048,
        "lat": 23.74063
      },
      "siteCount": 5,
      "enrichedCount": 1,
      "sites": [
        {
          "id": "narayanganj-fatulla-killing-field",
          "name": "Fatulla Killing Field",
          "nameBn": "ফতুল্লা বধ্যভূমি",
          "location": "Panchabati, Hariharpara",
          "locationBn": "পঞ্চবটি, হরিহরপাড়া",
          "adm3Pcode": "BGD.003.009.004",
          "upazila": "Narayanganj Sadar",
          "upazilaBn": "নারায়নগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.650351,
            "lng": 90.475788
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "narayanganj-shimrail-killing-field",
          "name": "Shimrail Killing Field",
          "nameBn": "শিমরাইল বধ্যভূমি",
          "location": "Siddhirganj",
          "locationBn": "সিদ্ধিরগঞ্জ",
          "adm3Pcode": "BGD.003.009.006",
          "upazila": "Narayanganj City Corporation",
          "upazilaBn": "নারায়ণগঞ্জ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.702474,
            "lng": 90.510585
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "narayanganj-adamjee-killing-field",
          "name": "Adamjee Killing Field",
          "nameBn": "আদমজী বধ্যভূমি",
          "location": "Inside and outside Adamjee Jute Mill",
          "locationBn": "আদমজী জুট মিলের ভেতর ও বাইরে",
          "adm3Pcode": "BGD.003.009.006",
          "upazila": "Narayanganj City Corporation",
          "upazilaBn": "নারায়ণগঞ্জ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.678205,
            "lng": 90.517236
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু নিরস্ত্র বাঙালি",
          "casualtiesDisplayEn": "Numerous unarmed Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "narayanganj-bandar-ferry-ghat",
          "name": "Bandar Ferry Ghat",
          "nameBn": "বন্দর খেয়াঘাট",
          "location": "East bank of Shitalakshya River",
          "locationBn": "শীতলক্ষ্যা নদীর পূর্ব পাড়",
          "adm3Pcode": "BGD.003.009.006",
          "upazila": "Narayanganj City Corporation",
          "upazilaBn": "নারায়ণগঞ্জ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 23.615178,
            "lng": 90.50776
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "narayanganj-boktaboli-massacre",
          "name": "Boktaboli Massacre",
          "nameBn": "বক্তাবলী গণহত্যা",
          "location": "Boktaboli Pargana",
          "locationBn": "বক্তাবলী পরগনা",
          "adm3Pcode": "BGD.003.009.004",
          "upazila": "Narayanganj Sadar",
          "upazilaBn": "নারায়নগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.6368,
            "lng": 90.49028
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 28,
      "adm2Pcode": "BGD.007.005",
      "bbsCode": "BD5573",
      "adm1Pcode": "BGD.007",
      "name": "Nilphamari",
      "nameBn": "নীলফামারী",
      "division": "Rangpur",
      "divisionBn": "রংপুর",
      "centroid": {
        "lng": 88.93483,
        "lat": 26.01685
      },
      "siteCount": 5,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "nilphamari-saidpur-cantonment",
          "name": "Saidpur Cantonment",
          "nameBn": "সৈয়দপুর ক্যান্টনমেন্ট",
          "location": "Golahat killing field (train killings)",
          "locationBn": "গোলাহাট বধ্যভূমি (ট্রেনে হত্যা)",
          "adm3Pcode": "BGD.007.005.006",
          "upazila": "Saidpur",
          "upazilaBn": "সৈয়দপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.761604,
            "lng": 88.912612
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "nilphamari-saidpur-railway-workshop",
          "name": "Saidpur Railway Workshop",
          "nameBn": "সৈয়দপুর রেলওয়ে কারখানা",
          "location": "Inside and outside the workshop",
          "locationBn": "কারখানার ভেতরে ও বাইরে",
          "adm3Pcode": "BGD.007.005.006",
          "upazila": "Saidpur",
          "upazilaBn": "সৈয়দপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.791,
            "lng": 88.888
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "nilphamari-balakhana-killing-field",
          "name": "Balakhana Killing Field",
          "nameBn": "বালাখানা বধ্যভূমি",
          "location": "Adjacent to Rangpur Cantonment",
          "locationBn": "রংপুর ক্যান্টনমেন্ট সংলগ্ন",
          "adm3Pcode": "BGD.007.005.006",
          "upazila": "Saidpur",
          "upazilaBn": "সৈয়দপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.77877,
            "lng": 88.89971
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "nilphamari-dimla-killing-field",
          "name": "Dimla Killing Field",
          "nameBn": "ডিমলা বধ্যভূমি",
          "location": "Dimla and Jaldhaka",
          "locationBn": "ডিমলা ও জলঢাকা",
          "adm3Pcode": "BGD.007.005.003",
          "upazila": "Jaldhaka",
          "upazilaBn": "জলঢাকা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.01987,
            "lng": 89.01682
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "nilphamari-jharuar-bil",
          "name": "Jharuar Bil",
          "nameBn": "ঝাড়ুয়ার বিল",
          "location": "Saidpur",
          "locationBn": "সৈয়দপুর",
          "adm3Pcode": "BGD.007.005.006",
          "upazila": "Saidpur",
          "upazilaBn": "সৈয়দপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.77877,
            "lng": 88.89971
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 29,
      "adm2Pcode": "BGD.005.003",
      "bbsCode": "BD4572",
      "adm1Pcode": "BGD.005",
      "name": "Netrakona",
      "nameBn": "নেত্রকোণা",
      "division": "Mymensingh",
      "divisionBn": "ময়মনসিংহ",
      "centroid": {
        "lng": 90.76928,
        "lat": 24.96298
      },
      "siteCount": 5,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "netrakona-jaria-killing-field",
          "name": "Jaria Killing Field",
          "nameBn": "জারিয়া বধ্যভূমি",
          "location": "Purbadhala, banks of Kangsha River",
          "locationBn": "পূর্বধলা, কংস নদের তীর",
          "adm3Pcode": "BGD.005.003.010",
          "upazila": "Purbadhala",
          "upazilaBn": "পূর্বধলা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.010165,
            "lng": 90.64667
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "netrakona-moktarpara-bridge",
          "name": "Moktarpara Bridge",
          "nameBn": "মোক্তারপাড়া সেতু",
          "location": "Mogra River bridge",
          "locationBn": "মগড়া নদীর ব্রিজ",
          "adm3Pcode": "BGD.005.003.009",
          "upazila": "Netrakona Sadar",
          "upazilaBn": "নেত্রকোণা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.8733,
            "lng": 90.72652
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "netrakona-birishiri-killing-field",
          "name": "Birishiri Killing Field",
          "nameBn": "বিরিশিরি বধ্যভূমি",
          "location": "Durgapur",
          "locationBn": "দুর্গাপুর",
          "adm3Pcode": "BGD.005.003.003",
          "upazila": "Durgapur",
          "upazilaBn": "দুর্গাপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.108679,
            "lng": 90.674389
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "netrakona-kalmakanda-killing-field",
          "name": "Kalmakanda Killing Field",
          "nameBn": "কলমাকান্দা বধ্যভূমি",
          "location": "Banks of Ubdhakhali River",
          "locationBn": "উবধাখালি নদীর পাড়",
          "adm3Pcode": "BGD.005.003.005",
          "upazila": "Kalmakanda",
          "upazilaBn": "কলমাকান্দা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.07716,
            "lng": 90.88826
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "netrakona-barhatta-killing-field",
          "name": "Barhatta Killing Field",
          "nameBn": "বারহাট্টা বধ্যভূমি",
          "location": "Barhatta",
          "locationBn": "বারহাট্টা",
          "adm3Pcode": "BGD.005.003.002",
          "upazila": "Barhatta",
          "upazilaBn": "বারহাট্টা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.89167,
            "lng": 90.89087
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 30,
      "adm2Pcode": "BGD.002.010",
      "bbsCode": "BD2075",
      "adm1Pcode": "BGD.002",
      "name": "Noakhali",
      "nameBn": "নোয়াখালী",
      "division": "Chattogram",
      "divisionBn": "চট্টগ্রাম",
      "centroid": {
        "lng": 91.12285,
        "lat": 22.83287
      },
      "siteCount": 4,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "noakhali-sonapur-killing-field",
          "name": "Sonapur Killing Field",
          "nameBn": "সোনাপুর বধ্যভূমি",
          "location": "Sonapur and Sripur",
          "locationBn": "সোনাপুর ও শ্রীপুর",
          "adm3Pcode": "BGD.002.010.009",
          "upazila": "Noakhali Sadar",
          "upazilaBn": "নোয়াখালী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.825407,
            "lng": 91.101249
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "noakhali-pti-killing-field",
          "name": "PTI Killing Field",
          "nameBn": "পিটিআই বধ্যভূমি",
          "location": "Maijdee",
          "locationBn": "মাইজদী",
          "adm3Pcode": "BGD.002.010.009",
          "upazila": "Noakhali Sadar",
          "upazilaBn": "নোয়াখালী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.80128,
            "lng": 91.06216
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "noakhali-begumganj-technical",
          "name": "Begumganj Technical",
          "nameBn": "বেগমগঞ্জ টেকনিক্যাল",
          "location": "Begumganj Chowrasta",
          "locationBn": "বেগমগঞ্জ চৌরাস্তা",
          "adm3Pcode": "BGD.002.010.001",
          "upazila": "Begumganj",
          "upazilaBn": "বেগমগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.944287,
            "lng": 91.105306
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "noakhali-kalapol-killing-field",
          "name": "Kalapol Killing Field",
          "nameBn": "কালাপোল বধ্যভূমি",
          "location": "Begumganj",
          "locationBn": "বেগমগঞ্জ",
          "adm3Pcode": "BGD.002.010.001",
          "upazila": "Begumganj",
          "upazilaBn": "বেগমগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.94639,
            "lng": 91.12173
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 31,
      "adm2Pcode": "BGD.007.006",
      "bbsCode": "BD5577",
      "adm1Pcode": "BGD.007",
      "name": "Panchagarh",
      "nameBn": "পঞ্চগড়",
      "division": "Rangpur",
      "divisionBn": "রংপুর",
      "centroid": {
        "lng": 88.57339,
        "lat": 26.27837
      },
      "siteCount": 3,
      "enrichedCount": 2,
      "sites": [
        {
          "id": "panchagarh-dhakkamara-killing-field",
          "name": "Dhakkamara Killing Field",
          "nameBn": "ধাক্কামারা বধ্যভূমি",
          "location": "Panchagarh Sadar, banks of Karatoya River",
          "locationBn": "পঞ্চগড় সদর, করতোয়া নদীর তীর",
          "adm3Pcode": "BGD.007.006.004",
          "upazila": "Panchagarh Sadar",
          "upazilaBn": "পঞ্চগড় সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.334697,
            "lng": 88.536753
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "panchagarh-chapchup-bil",
          "name": "Chapchup (Dhapdhup) Bil Killing Field",
          "nameBn": "চাপচুপ (ঢাপঢুপ) বিল বধ্যভূমি",
          "location": "Dhapdhup Bil beside Islampur village, Panchpir union, Boda upazila",
          "locationBn": "ইসলামপুর গ্রামের পাশে ঢাপঢুপ বিল, পাঁচপীর ইউনিয়ন, বোদা উপজেলা",
          "adm3Pcode": "BGD.007.006.002",
          "upazila": "Boda",
          "upazilaBn": "বোদা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.117878,
            "lng": 88.632802
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "প্রায় সাড়ে তিন হাজার পুরুষ (বেঁচে যাওয়া প্রত্যক্ষদর্শীদের হিসাব); মুক্তিযুদ্ধ কোষ: প্রায় তিনশ হিন্দু পরিবারের সদস্য",
          "casualtiesDisplayEn": "About 3,500 men (survivors' estimate); Muktijuddho Kosh: members of about 300 Hindu families",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১ (এক শুক্রবার; একটি বিবরণে এপ্রিলের শেষ দিকে)",
          "dateDisplayEn": "April 1971 (a Friday; one account says late April)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "panchagarh-mirzapur-killing-field",
          "name": "Mirzapur Punnadighi Killing Field",
          "nameBn": "মির্জাপুর পুন্নাদিঘি বধ্যভূমি",
          "location": "Mirzapur Punnadighi, Atowari",
          "locationBn": "মির্জাপুর পুন্নাদিঘি, আটোয়ারী",
          "adm3Pcode": "BGD.007.006.001",
          "upazila": "Atowari",
          "upazilaBn": "আটোয়ারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.260698,
            "lng": 88.449943
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "abraham-uttar-ranangane"
          ]
        }
      ]
    },
    {
      "id": 32,
      "adm2Pcode": "BGD.001.005",
      "bbsCode": "BD1078",
      "adm1Pcode": "BGD.001",
      "name": "Patuakhali",
      "nameBn": "পটুয়াখালী",
      "division": "Barishal",
      "divisionBn": "বরিশাল",
      "centroid": {
        "lng": 90.44609,
        "lat": 22.32985
      },
      "siteCount": 8,
      "enrichedCount": 6,
      "sites": [
        {
          "id": "patuakhali-old-jail",
          "name": "Old Jail Killing Field & Mass Grave",
          "nameBn": "পুরাতন জেলখানা বধ্যভূমি ও গণকবর",
          "location": "Old jail (now Ansar Battalion office), Patuakhali town, Patuakhali Sadar",
          "locationBn": "পুরাতন জেলখানা (বর্তমানে আনসার ব্যাটালিয়ান দপ্তর), পটুয়াখালী শহর, পটুয়াখালী সদর",
          "adm3Pcode": "BGD.001.005.007",
          "upazila": "Patuakhali Sadar",
          "upazilaBn": "পটুয়াখালী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.3275,
            "lng": 90.32277
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 9,
          "casualtiesDisplayBn": "আনুমানিক ন্যূনতম ৫০০ জন; স্থানীয় ধারণায় হাজারের বেশি (এক দিনেই ৬০-৭০ জন)",
          "casualtiesDisplayEn": "Estimated at least 500; local accounts believe over 1,000 (60-70 in a single day)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (যুদ্ধকালীন নয় মাস)",
          "dateDisplayEn": "1971 (throughout the occupation)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook",
            "biswas-2000",
            "hasan-2001",
            "daily-bangla-1972-02-17",
            "daily-sangbad-1993-12-19"
          ]
        },
        {
          "id": "patuakhali-wapda-colony",
          "name": "WAPDA Colony",
          "nameBn": "ওয়াপদা কলোনি",
          "location": "Patuakhali town",
          "locationBn": "পটুয়াখালী শহর",
          "adm3Pcode": "BGD.001.005.007",
          "upazila": "Patuakhali Sadar",
          "upazilaBn": "পটুয়াখালী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.3275,
            "lng": 90.32277
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "patuakhali-itabaria-massacre",
          "name": "Itabaria (Itbaria) Village Massacre",
          "nameBn": "ইটাবাড়িয়া (ইটবাড়ীয়া) গ্রাম গণহত্যা",
          "location": "Itbaria village, Itbaria union, 7 km west of Patuakhali town (Kachabunia ghat), Patuakhali Sadar",
          "locationBn": "ইটবাড়ীয়া গ্রাম, ইটবাড়ীয়া ইউনিয়ন, পটুয়াখালী শহর থেকে ৭ কিমি পশ্চিমে (কচাবুনিয়া ঘাট), পটুয়াখালী সদর",
          "adm3Pcode": "BGD.001.005.007",
          "upazila": "Patuakhali Sadar",
          "upazilaBn": "পটুয়াখালী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.3275,
            "lng": 90.32277
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "প্রত্যক্ষদর্শীদের বিবরণে তিন বাড়িতে ১২ জন; পূর্ব ইটবাড়ীয়ায় ২৭-২৮ জন",
          "casualtiesDisplayEn": "Per eyewitnesses: 12 at three homesteads; 27-28 in East Itbaria",
          "date": "1971-05",
          "dateDisplayBn": "১৯ বৈশাখ (রোববার), ১৯৭১",
          "dateDisplayEn": "19 Baishakh (a Sunday), 1971 - early May",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "patuakhali-galachipa-killing-field",
          "name": "Galachipa Killing Field",
          "nameBn": "গলাচিপা বধ্যভূমি",
          "location": "Panpatti area",
          "locationBn": "পানপট্টি এলাকা",
          "adm3Pcode": "BGD.001.005.004",
          "upazila": "Galachipa",
          "upazilaBn": "গলাচিপা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.16705,
            "lng": 90.4094
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "patuakhali-kalikapur-mass-grave",
          "name": "Kalikapur Mass Grave",
          "nameBn": "কালিকাপুর গণকবর",
          "location": "Kalikapur, Patuakhali (upazila not stated in source)",
          "locationBn": "কালিকাপুর, পটুয়াখালী",
          "adm3Pcode": "BGD.001.005.007",
          "upazila": "Patuakhali Sadar",
          "upazilaBn": "পটুয়াখালী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.347693,
            "lng": 90.328171
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "অজ্ঞাত অসংখ্য শহীদ",
          "casualtiesDisplayEn": "Numerous unidentified victims",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (স্বাধীনতার পর গণকবর আবিষ্কৃত)",
          "dateDisplayEn": "1971 (grave discovered after independence)",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2",
            "daily-sangbad-1993-12-19"
          ]
        },
        {
          "id": "patuakhali-laukathi-river-killing-field",
          "name": "Laukathi River Bridge (South Bank) Killing Field",
          "nameBn": "লাউকাঠী নদীর সেতুর দক্ষিণ পাড় বধ্যভূমি",
          "location": "South bank of the Laukathi river at the present bridge, Patuakhali (upazila not stated in source)",
          "locationBn": "লাউকাঠী নদীর বর্তমান সেতুর দক্ষিণ পাড়, পটুয়াখালী",
          "adm3Pcode": "BGD.001.005.007",
          "upazila": "Patuakhali Sadar",
          "upazilaBn": "পটুয়াখালী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.3275,
            "lng": 90.32277
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "১০-১২ জন (এক মুক্তিযোদ্ধার বিবরণ অনুযায়ী)",
          "casualtiesDisplayEn": "10-12 (according to one freedom fighter's account)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (তারিখ অজ্ঞাত)",
          "dateDisplayEn": "1971 (date not recalled)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "patuakhali-dc-bungalow-killing-field",
          "name": "DC Bungalow Killing Field & Mass Grave",
          "nameBn": "জেলা প্রশাসক বাংলো বধ্যভূমি ও গণকবর",
          "location": "South side of the Deputy Commissioner's bungalow, town entrance, Patuakhali town, Patuakhali Sadar",
          "locationBn": "জেলা প্রশাসকের বাংলোর দক্ষিণ পাশ, শহরের প্রবেশদ্বার, পটুয়াখালী শহর, পটুয়াখালী সদর",
          "adm3Pcode": "BGD.001.005.007",
          "upazila": "Patuakhali Sadar",
          "upazilaBn": "পটুয়াখালী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.360016,
            "lng": 90.329852
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualtiesDisplayBn": "৭ জন আনসার সদস্য (এক মুক্তিযোদ্ধার বিবরণ অনুযায়ী)",
          "casualtiesDisplayEn": "7 Ansar members (according to one freedom fighter's account)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (ছত্রীসেনাদের প্রথম প্রতিরোধের দিন)",
          "dateDisplayEn": "1971 (day of the first resistance to the paratroopers)",
          "sources": [
            "songramernotebook",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2",
            "daily-sangbad-1993-12-19"
          ]
        },
        {
          "id": "patuakhali-matbar-bari-killing-field",
          "name": "Matbar Bari Killing Field & Mass Grave",
          "nameBn": "মাতবর বাড়ি বধ্যভূমি ও গণকবর",
          "location": "Matbar Bari, 1.5 km south-west of Patuakhali town, Patuakhali Sadar",
          "locationBn": "মাতবর বাড়ি, পটুয়াখালী শহর থেকে দেড় কিমি দক্ষিণ-পশ্চিমে, পটুয়াখালী সদর",
          "adm3Pcode": "BGD.001.005.007",
          "upazila": "Patuakhali Sadar",
          "upazilaBn": "পটুয়াখালী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.3275,
            "lng": 90.32277
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 7,
          "casualtiesDisplayBn": "প্রথম দিনে ১৯ জন (পরিবারের সদস্যের বিবরণ); আট মাসে শত শত",
          "casualtiesDisplayEn": "19 on the first day (per a family member); hundreds over eight months",
          "date": "1971-04-26",
          "dateDisplayBn": "২৬ এপ্রিল ১৯৭১ (ছত্রীসেনাদের পটুয়াখালী দখলের দিন); পরবর্তী আট মাস",
          "dateDisplayEn": "26 April 1971 (day paratroopers seized Patuakhali); continued over eight months",
          "sources": [
            "songramernotebook",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2",
            "daily-sangbad-1993-12-19"
          ]
        }
      ]
    },
    {
      "id": 33,
      "adm2Pcode": "BGD.006.006",
      "bbsCode": "BD5076",
      "adm1Pcode": "BGD.006",
      "name": "Pabna",
      "nameBn": "পাবনা",
      "division": "Rajshahi",
      "divisionBn": "রাজশাহী",
      "centroid": {
        "lng": 89.36484,
        "lat": 24.07501
      },
      "siteCount": 19,
      "enrichedCount": 19,
      "sites": [
        {
          "id": "pabna-santhia-killing-field",
          "name": "Santhia Killing Field (Koromja Mass Grave)",
          "nameBn": "সাঁথিয়া বধ্যভূমি (করমজা গণকবর)",
          "location": "Koromja village, Santhia thana",
          "locationBn": "করমজা গ্রাম, সাঁথিয়া থানা",
          "adm3Pcode": "BGD.006.006.008",
          "upazila": "Santhia",
          "upazilaBn": "সাঁথিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.05511,
            "lng": 89.54988
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "৮ জনকে একসঙ্গে কবর (প্রত্যক্ষদর্শীদের ভাষ্য)",
          "casualtiesDisplayEn": "8 buried together (according to eyewitnesses)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "hasan-2001",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "pabna-ishwardi-killing-field",
          "name": "Ishwardi Killing Field (Paksey Hardinge Bridge)",
          "nameBn": "ঈশ্বরদী বধ্যভূমি (পাকশী হার্ডিঞ্জ ব্রিজ)",
          "location": "Below the Hardinge Bridge at Paksey, with a well beside the road from the railway station to Paksey, Ishwardi",
          "locationBn": "পাকশী হার্ডিঞ্জ ব্রিজের নিচে এবং রেল স্টেশন থেকে পাকশী যাওয়ার পথের ইঁদারা, ঈশ্বরদী",
          "adm3Pcode": "BGD.006.006.006",
          "upazila": "Ishwardi",
          "upazilaBn": "ঈশ্বরদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.074,
            "lng": 89.0345
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "অসংখ্য (সঠিক সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Countless (exact number unknown)",
          "date": "1971",
          "dateDisplayBn": "মুক্তিযুদ্ধের নয় মাস (১৯৭১)",
          "dateDisplayEn": "During the nine months of the 1971 war",
          "sources": [
            "gyankosh-vol10",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "pabna-nurpur-killing-field",
          "name": "Nurpur Killing Field (Nurpur Power Station)",
          "nameBn": "নূরপুর বধ্যভূমি (নূরপুর বিদ্যুৎ কেন্দ্র)",
          "location": "Nurpur power station beside the Nurpur Dak Bungalow, adjoining Pabna town, Pabna Sadar",
          "locationBn": "নূরপুর ডাকবাংলো সংলগ্ন নূরপুর বিদ্যুৎ কেন্দ্র, পাবনা শহর সংলগ্ন, পাবনা সদর",
          "adm3Pcode": "BGD.006.006.007",
          "upazila": "Pabna Sadar",
          "upazilaBn": "পাবনা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.97215,
            "lng": 89.31683
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ (সঠিক সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many people (exact number unknown)",
          "date": "1971",
          "dateDisplayBn": "১১ এপ্রিল – ডিসেম্বর ১৯৭১ (বিজয়ের ১-২ দিন আগ পর্যন্ত)",
          "dateDisplayEn": "11 April – December 1971 (until a day or two before victory)",
          "sources": [
            "gyankosh-vol5"
          ]
        },
        {
          "id": "pabna-hadol-killing-field",
          "name": "Hadol (Hadol-Kalikapur) Killing Field and Mass Graves",
          "nameBn": "হাদল (হাদল-কালিকাপুর) বধ্যভূমি ও গণকবর",
          "location": "Hadol and Kalikapur villages (largest grave on the north bank of the Chiknai river by Kumragara cremation ground), Faridpur upazila",
          "locationBn": "হাদল ও কালিকাপুর গ্রাম (সবচেয়ে বড় গণকবর কুমড়াগাড়া শ্মশান সংলগ্ন চিকনাই নদীর উত্তর পাড়ে), ফরিদপুর উপজেলা",
          "adm3Pcode": "BGD.006.006.005",
          "upazila": "Faridpur",
          "upazilaBn": "ফরিদপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.16063,
            "lng": 89.44275
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অগণিত; ৯টি গণকবর (যেমন একটিতে ১০ জন, একটিতে ৮ জন)",
          "casualtiesDisplayEn": "Countless; nine mass graves (e.g. 10 in one, 8 in another)",
          "date": "1971-05",
          "dateDisplayBn": "২৪ মে ১৯৭১ রাতে গ্রাম ঘেরাও, পরদিন ভোর থেকে হত্যাযজ্ঞ (৯-১০ জ্যৈষ্ঠ)",
          "dateDisplayEn": "Village surrounded on the night of 24 May 1971; killings from the following dawn",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "pabna-nagarbari-ghat",
          "name": "Nagarbari Ghat Killing Field",
          "nameBn": "নগরবাড়ি ঘাট বধ্যভূমি",
          "location": "Pakistan Army camp at Nagarbari Ghat, bank of the Jamuna River, Bera",
          "locationBn": "নগরবাড়ি ঘাটের পাকবাহিনী ক্যাম্প, যমুনা নদীর তীর, বেড়া",
          "adm3Pcode": "BGD.006.006.002",
          "upazila": "Bera",
          "upazilaBn": "বেড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.951028,
            "lng": 89.64848
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অগণিত (হিন্দু সম্প্রদায়ের শত শত মানুষসহ)",
          "casualtiesDisplayEn": "Countless (including hundreds from the Hindu community)",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১ (১৩ সেপ্টেম্বর চার মুক্তিযোদ্ধা হত্যা)",
          "dateDisplayEn": "April – December 1971 (four freedom fighters killed on 13 September)",
          "sources": [
            "gyankosh-vol5",
            "azad-muktijuddher-kichu-kotha-pabna",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "pabna-majhdia-killing-field",
          "name": "Majhdia Village and Madrasa Killing Field and Mass Grave",
          "nameBn": "মাঝদিয়া গ্রাম ও মাদ্রাসা বধ্যভূমি ও গণকবর",
          "location": "Majhdia village on the Padma (well beside the mosque next to Majhdia Fazil Madrasa), west of Ishwardi, Ishwardi",
          "locationBn": "পদ্মাতীরবর্তী মাঝদিয়া গ্রাম (মাঝদিয়া ফাজিল মাদ্রাসা সংলগ্ন মসজিদের পাশের ইঁদারা), ঈশ্বরদী",
          "adm3Pcode": "BGD.006.006.006",
          "upazila": "Ishwardi",
          "upazilaBn": "ঈশ্বরদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.1287,
            "lng": 89.0671
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "প্রায় ৫০০ (২২ এপ্রিল); মাদ্রাসার ইঁদারায় ৪০-৪৫ জনের লাশ (পরবর্তী হামলা)",
          "casualtiesDisplayEn": "About 500 (22 April); 40-45 bodies in the madrasa well (later attack)",
          "date": "1971-04-22",
          "dateDisplayBn": "২২ এপ্রিল ১৯৭১ (গ্রামে গণহত্যা); পরে এক ভোরে মাদ্রাসাপাড়া-মৃধাপাড়ায় হামলা",
          "dateDisplayEn": "22 April 1971 (village massacre); a later dawn attack on Madrasapara and Mridhapara",
          "sources": [
            "gyankosh-vol7",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol3"
          ]
        },
        {
          "id": "pabna-ishwardi-coal-depot-killing-field",
          "name": "Ishwardi Coal Depot Killing Field and Mass Grave",
          "nameBn": "ঈশ্বরদী কয়লা ডিপো বধ্যভূমি ও গণকবর",
          "location": "Former railway coal depot, a low pit east of the railway line south of Ishwardi railway station (behind the present press club), Ishwardi",
          "locationBn": "ঈশ্বরদী রেল স্টেশনের দক্ষিণে রেললাইনের পূর্ব পাশের নিচু খাদ, সাবেক কয়লা ডিপো (বর্তমান প্রেস ক্লাবের পেছনে), ঈশ্বরদী",
          "adm3Pcode": "BGD.006.006.006",
          "upazila": "Ishwardi",
          "upazilaBn": "ঈশ্বরদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.1287,
            "lng": 89.0671
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু বাঙালি; ১৯ জনের নাম জানা যায়",
          "casualtiesDisplayEn": "Many Bengalis; 19 known by name",
          "date": "1971-04-12",
          "dateDisplayBn": "১২–১৯ এপ্রিল ১৯৭১",
          "dateDisplayEn": "12–19 April 1971",
          "sources": [
            "gyankosh-vol1"
          ]
        },
        {
          "id": "pabna-alhaj-textile-mills-killing-field",
          "name": "Alhaj Textile Mills (Kashban) Killing Field and Mass Grave",
          "nameBn": "আলহাজ্ব টেক্সটাইল মিলস (কাশবন) বধ্যভূমি ও গণকবর",
          "location": "Overgrown land (Kashban) behind Alhaj Textile Mills, beside I.K. Road west of the Sugarcane Research Institute, Ishwardi town",
          "locationBn": "আলহাজ্ব টেক্সটাইল মিলসের পেছনের কাশবন, সুগার কেইন রিসার্চ ইন্সটিটিউটের পশ্চিমে আই কে রোডের পাশে, ঈশ্বরদী শহর",
          "adm3Pcode": "BGD.006.006.006",
          "upazila": "Ishwardi",
          "upazilaBn": "ঈশ্বরদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.115059,
            "lng": 89.075589
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 200,
          "casualtiesDisplayBn": "প্রায় ২০০ জন",
          "casualtiesDisplayEn": "About 200",
          "date": "1971",
          "dateDisplayBn": "১১ এপ্রিল – ১৬ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "11 April – 16 December 1971",
          "sources": [
            "gyankosh-vol1"
          ]
        },
        {
          "id": "pabna-fate-mohammadpur-killing-field",
          "name": "Fate Mohammadpur Killing Fields (Two Bunkers)",
          "nameBn": "ফতে মোহাম্মদপুর বধ্যভূমি (দুটি বাঙ্কার)",
          "location": "Two bunkers within about 10 yards of each other at Fate Mohammadpur, near the non-Bengali-dominated area, Ishwardi",
          "locationBn": "ফতে মোহাম্মদপুরে ১০ গজের ব্যবধানে দুটি বাঙ্কার, অবাঙালি অধ্যুষিত এলাকা সংলগ্ন, ঈশ্বরদী",
          "adm3Pcode": "BGD.006.006.006",
          "upazila": "Ishwardi",
          "upazilaBn": "ঈশ্বরদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.1287,
            "lng": 89.0671
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 20,
          "casualtiesDisplayBn": "আবদুল জব্বারের পরিবারের ২০ জন; প্রতিবেশী পরিবারের ১১ জন ও আরেক পরিবারের ৫ জন",
          "casualtiesDisplayEn": "20 members of Abdul Jabbar's family; 11 from a neighbouring household and 5 from another family",
          "date": "1971-04-12",
          "dateDisplayBn": "১২–১৩ এপ্রিল ১৯৭১",
          "dateDisplayEn": "12–13 April 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "pabna-ishwardi-railway-pump-house-killing-field",
          "name": "Ishwardi Railway Pump House Killing Field",
          "nameBn": "ঈশ্বরদী রেলওয়ে পাম্প হাউস বধ্যভূমি",
          "location": "Abandoned railway pump house, straight north of the Ishwardi railway overbridge, Ishwardi",
          "locationBn": "ঈশ্বরদী রেলওয়ের ওভারব্রিজের উত্তরে রেলওয়ের পরিত্যক্ত পাম্প হাউস, ঈশ্বরদী",
          "adm3Pcode": "BGD.006.006.006",
          "upazila": "Ishwardi",
          "upazilaBn": "ঈশ্বরদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.1287,
            "lng": 89.0671
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অসংখ্য (হিসাব পাওয়া যায় না); হজফেরত ২০ জনসহ",
          "casualtiesDisplayEn": "Countless (no count available), including 20 returning Hajj pilgrims",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April – December 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "pabna-bagbati-massacre",
          "name": "Bagbati Massacre and Killing Field",
          "nameBn": "বাগবাটি গণহত্যা ও বধ্যভূমি",
          "location": "Bagbati village and Bagbati Union Parishad office area (source describes it as in the Ishwardi area)",
          "locationBn": "বাগবাটি গ্রাম ও বাগবাটি ইউনিয়ন পরিষদ অফিস এলাকা (সূত্রে ঈশ্বরদী অঞ্চলের গ্রাম বলা হয়েছে)",
          "adm3Pcode": "BGD.006.006.006",
          "upazila": "Ishwardi",
          "upazilaBn": "ঈশ্বরদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.1287,
            "lng": 89.0671
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 80,
          "casualtiesDisplayBn": "৮০ জন",
          "casualtiesDisplayEn": "80",
          "date": "1971-05-31",
          "dateDisplayBn": "৩১ মে ১৯৭১ (রাতের শেষ প্রহর)",
          "dateDisplayEn": "31 May 1971 (last hours of the night)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "pabna-wapda-bhaban-mass-grave",
          "name": "WAPDA Bhaban (Power House) Mass Grave and Killing Field",
          "nameBn": "ওয়াপদা ভবন (পাওয়ার হাউস) গণকবর ও বধ্যভূমি",
          "location": "WAPDA building / power office compound (Pakistan Army headquarters), Nurpur area, about 3 km north of Pabna town, Pabna Sadar",
          "locationBn": "ওয়াপদা ভবন / পাওয়ার অফিস প্রাঙ্গণ (পাকবাহিনীর সদর দপ্তর), নূরপুর এলাকা, পাবনা শহর থেকে ৩ কিমি উত্তরে, পাবনা সদর",
          "adm3Pcode": "BGD.006.006.007",
          "upazila": "Pabna Sadar",
          "upazilaBn": "পাবনা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.97215,
            "lng": 89.31683
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 8,
          "casualtiesDisplayBn": "কমপক্ষে ৩,০০০ (প্রত্যক্ষদর্শীদের মতে); হাজার হাজার নরকঙ্কাল উদ্ধার",
          "casualtiesDisplayEn": "At least 3,000 (according to eyewitnesses); thousands of skeletons recovered",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১ (আত্মসমর্পণের ঠিক আগ পর্যন্ত; ১৯৭২-এ গণকবর উদ্ঘাটিত)",
          "dateDisplayEn": "April – December 1971 (until just before the surrender; graves uncovered in 1972)",
          "sources": [
            "gyankosh-vol5",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol1",
            "daily-bangla-1972-02-08",
            "daily-purbodesh-1972-02-07"
          ]
        },
        {
          "id": "pabna-baliahalot-graveyard-killing-field",
          "name": "Baliahalot Graveyard Killing Field",
          "nameBn": "বালিয়াহালট গোরস্থান সংলগ্ন বধ্যভূমি",
          "location": "Around Baliahalot graveyard, the Baliahalot Eidgah field and Mozahar Ali's rice-mill pond, near the Baliahalot bridge checkpost, 3 km from Pabna town, Pabna Sadar",
          "locationBn": "বালিয়াহালট গোরস্থান, ঈদগাহ মাঠ ও মোজাহার আলীর রাইস মিলের পুকুরপাড়, বালিয়াহালট ব্রিজ চেকপোস্ট সংলগ্ন, পাবনা শহর থেকে ৩ কিমি, পাবনা সদর",
          "adm3Pcode": "BGD.006.006.007",
          "upazila": "Pabna Sadar",
          "upazilaBn": "পাবনা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.97215,
            "lng": 89.31683
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "শত শত বাঙালি (সঠিক সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Hundreds of Bengalis (exact number unknown)",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১ (৬ মে রাতে দুই কর্মকর্তা হত্যা)",
          "dateDisplayEn": "April – December 1971 (two officials killed on the night of 6 May)",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "pabna-nazirpur-school-killing-field",
          "name": "Nazirpur Nazrul Islam High School Killing Field",
          "nameBn": "নাজিরপুর নজরুল ইসলাম উচ্চ বিদ্যালয় সংলগ্ন বধ্যভূমি",
          "location": "Large pit north of the Hedardah (Jantrapara) crossing, now Rana Plaza, about 200 yards west of Nazirpur Nazrul Islam High School, Pabna Sadar",
          "locationBn": "নাজিরপুর নজরুল ইসলাম উচ্চ বিদ্যালয়ের ২০০ গজ পশ্চিমে হেদারদহ বা যন্ত্রপাড়া মোড়ের (বর্তমান রানা প্লাজা) উত্তর পাশের গর্ত, পাবনা সদর",
          "adm3Pcode": "BGD.006.006.007",
          "upazila": "Pabna Sadar",
          "upazilaBn": "পাবনা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.97215,
            "lng": 89.31683
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 68,
          "casualtiesDisplayBn": "অগণিত; ডিসেম্বরের প্রথম দিকে একদিনেই ৬৮ জন",
          "casualtiesDisplayEn": "Countless; 68 in a single day in early December",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১ (ডিসেম্বরের প্রথম দিকে একদিনে ৬৮ জন)",
          "dateDisplayEn": "April – December 1971 (68 killed in one day in early December)",
          "sources": [
            "gyankosh-vol5"
          ]
        },
        {
          "id": "pabna-tebunia-seed-godown-killing-field",
          "name": "Tebunia Seed Godown Killing Field and Mass Grave",
          "nameBn": "টেবুনিয়া সীড গোডাউন সংলগ্ন বধ্যভূমি ও গণকবর",
          "location": "Pond bank (coconut grove) and canal bank beside the Tebunia seed godown / seed production farm, 10 km from Pabna town, Pabna Sadar",
          "locationBn": "টেবুনিয়া সীড গোডাউন / বীজ উৎপাদন খামারের পুকুরপাড় (নারিকেল বাগান) ও খালপাড়, পাবনা শহর থেকে ১০ কিমি, পাবনা সদর",
          "adm3Pcode": "BGD.006.006.007",
          "upazila": "Pabna Sadar",
          "upazilaBn": "পাবনা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.97215,
            "lng": 89.31683
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ; একটি ঘটনায় ১৫ জনকে গুলি (একজন বেঁচে যান)",
          "casualtiesDisplayEn": "Many people; in one incident 15 were shot (one survived)",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April – December 1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "pabna-edward-college-killing-field",
          "name": "Edward College (Ichamati Riverbank) Killing Field",
          "nameBn": "এডওয়ার্ড কলেজ বধ্যভূমি",
          "location": "East side of Edward College on the bank of the Ichamati River, Pabna town (upazila not stated in source)",
          "locationBn": "এডওয়ার্ড কলেজের পুব পাশে ইছামতি নদীর ধার, পাবনা শহর (সূত্রে উপজেলার উল্লেখ নেই)",
          "adm3Pcode": "BGD.006.006.007",
          "upazila": "Pabna Sadar",
          "upazilaBn": "পাবনা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.97215,
            "lng": 89.31683
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অনেক মানুষ (সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many people (number unknown)",
          "date": "1971",
          "dateDisplayBn": "মুক্তিযুদ্ধকাল (১৯৭১)",
          "dateDisplayEn": "During the 1971 war",
          "sources": [
            "songramernotebook",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "pabna-bscic-industrial-estate-killing-field",
          "name": "BSCIC Industrial Estate Killing Field",
          "nameBn": "বিসিক শিল্পনগরী বধ্যভূমি",
          "location": "BSCIC industrial estate at Chhatiani beside the Pabna–Paksey road, 3 km west of Pabna town (upazila not stated in source)",
          "locationBn": "পাবনা-পাকশী সড়কের পাশে ছাতীয়ানীতে বিসিক শিল্পনগরী, পাবনা শহর থেকে ৩ কিমি পশ্চিমে (সূত্রে উপজেলার উল্লেখ নেই)",
          "adm3Pcode": "BGD.006.006.007",
          "upazila": "Pabna Sadar",
          "upazilaBn": "পাবনা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.97215,
            "lng": 89.31683
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অসংখ্য নাম-না-জানা শহীদ",
          "casualtiesDisplayEn": "Countless unidentified victims",
          "date": "1971",
          "dateDisplayBn": "২৫ মার্চ – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "25 March – December 1971",
          "sources": [
            "songramernotebook",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "pabna-baushgari-rupshi-mass-grave",
          "name": "Baushgari-Rupshi Mass Grave",
          "nameBn": "বাউশগাড়ি-রূপশি গণকবর",
          "location": "Baushgari-Rupshi, Santhia (memorial at nearby Demra Bazar, Faridpur upazila)",
          "locationBn": "বাউশগাড়ি-রূপশি, সাঁথিয়া (স্মৃতিস্তম্ভ পার্শ্ববর্তী ফরিদপুর উপজেলার ডেমরা বাজারে)",
          "adm3Pcode": "BGD.006.006.008",
          "upazila": "Santhia",
          "upazilaBn": "সাঁথিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.05511,
            "lng": 89.54988
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 300,
          "casualtiesDisplayBn": "প্রায় ৬০০ জন (জ্ঞানকোষ); প্রায় ৩০০ কঙ্কাল উদ্ধার (১৯৭২)",
          "casualtiesDisplayEn": "About 600 (Gyankosh); about 300 skeletons recovered (1972)",
          "date": "1971-05-14",
          "dateDisplayBn": "১৪ মে ১৯৭১",
          "dateDisplayEn": "14 May 1971",
          "sources": [
            "gyankosh-vol6",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "pabna-nagdemra-killing-field",
          "name": "Nagdemra Killing Field",
          "nameBn": "নাগডেমরা বধ্যভূমি",
          "location": "Nagdemra, Santhia upazila",
          "locationBn": "নাগডেমরা, সাঁথিয়া উপজেলা",
          "adm3Pcode": "BGD.006.006.008",
          "upazila": "Santhia",
          "upazilaBn": "সাঁথিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.117069,
            "lng": 89.531418
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 300,
          "casualtiesDisplayBn": "প্রায় ৩০০-৪০০ জন",
          "casualtiesDisplayEn": "About 300-400",
          "date": "1971-06",
          "dateDisplayBn": "জুন ১৯৭১",
          "dateDisplayEn": "June 1971",
          "sources": [
            "azad-muktijuddher-kichu-kotha-pabna",
            "biswas-2000",
            "hasan-2001"
          ]
        }
      ]
    },
    {
      "id": 34,
      "adm2Pcode": "BGD.001.006",
      "bbsCode": "BD1079",
      "adm1Pcode": "BGD.001",
      "name": "Pirojpur",
      "nameBn": "পিরোজপুর",
      "division": "Barishal",
      "divisionBn": "বরিশাল",
      "centroid": {
        "lng": 90.0227,
        "lat": 22.70954
      },
      "siteCount": 17,
      "enrichedCount": 17,
      "sites": [
        {
          "id": "pirojpur-baleshwar-ferry-ghat",
          "name": "Baleshwar Ferry Ghat (Old Kheya Ghat Steps) Killing Field",
          "nameBn": "বলেশ্বর খেয়াঘাট (পুরাতন খেয়াঘাটের সিঁড়ি) বধ্যভূমি",
          "location": "Steps of the old ferry ghat on the Baleshwar River, Pirojpur town",
          "locationBn": "বলেশ্বর নদ সংলগ্ন পুরাতন খেয়াঘাটের সিঁড়ি, পিরোজপুর শহর",
          "adm3Pcode": "BGD.001.006.005",
          "upazila": "Pirojpur Sadar",
          "upazilaBn": "পিরোজপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.62896,
            "lng": 89.98312
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 1000,
          "casualtiesDisplayBn": "সহস্রাধিক",
          "casualtiesDisplayEn": "1,000+",
          "date": "1971-05-05",
          "dateDisplayBn": "৫ মে ১৯৭১ (অন্য সূত্রে ৬ মে) ও পরবর্তী সময়",
          "dateDisplayEn": "5 May 1971 (6 May per another source) and after",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol3",
            "regional-history-bd-vol1",
            "daily-sangbad-1993-07-09"
          ]
        },
        {
          "id": "pirojpur-swarupkathi-killing-field",
          "name": "Swarupkathi Killing Fields (Alankarkathi, Bhimkathi, Guarekha & others)",
          "nameBn": "স্বরূপকাঠি বধ্যভূমি (অলংকারকাঠী, ভীমকাঠী, গুয়ারেখা প্রভৃতি)",
          "location": "Multiple sites in Swarupkathi thana (1971), Nesarabad",
          "locationBn": "স্বরূপকাঠি থানার বিভিন্ন স্থান, নেছারাবাদ",
          "adm3Pcode": "BGD.001.006.006",
          "upazila": "Nesarabad (Swarupkathi)",
          "upazilaBn": "নেছারাবাদ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.74734,
            "lng": 90.10144
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "হাজার হাজার নারী-পুরুষ (সূত্রমতে)",
          "casualtiesDisplayEn": "Thousands of men and women (per source)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "pirojpur-mathbaria-killing-field",
          "name": "Mathbaria Killing Field (Mirukhali-Sapleja Barai Bari, Fuljhuri & Steamer Ghat)",
          "nameBn": "মঠবাড়িয়া বধ্যভূমি (মিরুখালী-সাপলেজার বাড়ৈবাড়ি, ফুলঝুড়ি ও স্টিমার ঘাট)",
          "location": "Barai Bari (Mirukhali-Sapleja Union), Fuljhuri (Dhanisafa Union), Steamer Ghat (Boro Machhua Union) and Mathbaria ghat, Mathbaria",
          "locationBn": "বাড়ৈবাড়ি (মিরুখালী-সাপলেজা ইউনিয়ন), ফুলঝুড়ি (ধানীসাফা ইউনিয়ন), স্টিমার ঘাট (বড় মাছুয়া ইউনিয়ন) ও মঠবাড়িয়া ঘাট, মঠবাড়ীয়া",
          "adm3Pcode": "BGD.001.006.003",
          "upazila": "Mathbaria",
          "upazilaBn": "মঠবাড়ীয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.28759,
            "lng": 89.95927
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 3500,
          "casualtiesDisplayBn": "সাড়ে ৩ সহস্রাধিক (সূর্যমনি বেড়িবাঁধসহ এসব বধ্যভূমিতে সম্মিলিতভাবে)",
          "casualtiesDisplayEn": "3,500+ (combined across these sites incl. Surjamoni embankment)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "pirojpur-atghar-kuriana-peyarabagan",
          "name": "Atghar Kuriana Guava Orchard Killing Field",
          "nameBn": "আটঘর কুড়িয়ানা পেয়ারাবাগান বধ্যভূমি",
          "location": "Atghar Kuriana guava orchards, Nesarabad (Swarupkathi)",
          "locationBn": "আটঘর কুড়িয়ানা পেয়ারাবাগান, নেছারাবাদ (স্বরূপকাঠি)",
          "adm3Pcode": "BGD.001.006.006",
          "upazila": "Nesarabad (Swarupkathi)",
          "upazilaBn": "নেছারাবাদ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.742328,
            "lng": 90.15821
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 483,
          "casualtiesDisplayBn": "৪৮৩+",
          "casualtiesDisplayEn": "483+",
          "date": "1971-06-07",
          "dateDisplayBn": "৭, ৯ ও ১০ জুন ১৯৭১",
          "dateDisplayEn": "7, 9 & 10 June 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "gyankosh-vol2",
            "gyankosh-vol9"
          ]
        },
        {
          "id": "pirojpur-chandmari-killing-field",
          "name": "Chandmari Killing Field",
          "nameBn": "চাঁদমারী বধ্যভূমি",
          "location": "Chandmari, near the old Baleshwar ferry ghat, Pirojpur town",
          "locationBn": "চাঁদমারী, বালেশ্বর নদ সংলগ্ন পুরাতন খেয়াঘাটের অদূরে, পিরোজপুর শহর",
          "adm3Pcode": "BGD.001.006.005",
          "upazila": "Pirojpur Sadar",
          "upazilaBn": "পিরোজপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.62896,
            "lng": 89.98312
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য (সংখ্যা উল্লেখ নেই)",
          "casualtiesDisplayEn": "Countless (no figure given)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "pirojpur-hularhat-river-port-killing-field",
          "name": "Hularhat River Port Killing Field",
          "nameBn": "হুলারহাট নৌবন্দর বধ্যভূমি",
          "location": "Banks of Hularhat river port (Kocha River) (upazila not stated in source)",
          "locationBn": "হুলারহাট নৌবন্দরের তীর (কচা নদ)",
          "adm3Pcode": "BGD.001.006.005",
          "upazila": "Pirojpur Sadar",
          "upazilaBn": "পিরোজপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.62896,
            "lng": 89.98312
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "pirojpur-machhimpur-krishnanagar-mondolpara-massacre",
          "name": "Machhimpur, Krishnanagar & Mondolpara Massacre Site",
          "nameBn": "মাছিমপুর, কৃষ্ণনগর ও মন্ডলপাড়া বধ্যভূমি",
          "location": "Machhimpur, Krishnanagar and Mondolpara, Pirojpur town",
          "locationBn": "মাছিমপুর, কৃষ্ণনগর ও মন্ডলপাড়া, পিরোজপুর শহর",
          "adm3Pcode": "BGD.001.006.005",
          "upazila": "Pirojpur Sadar",
          "upazilaBn": "পিরোজপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.62896,
            "lng": 89.98312
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 28,
          "casualtiesDisplayBn": "২৮ জন",
          "casualtiesDisplayEn": "28",
          "date": "1971-05-02",
          "dateDisplayBn": "২ মে ১৯৭১",
          "dateDisplayEn": "2 May 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "pirojpur-tejdaskathi-school-killing-field",
          "name": "Tejdaskathi Primary School Killing Field",
          "nameBn": "তেজদাসকাঠি প্রাথমিক বিদ্যালয় বধ্যভূমি",
          "location": "Canal bank beside Tejdaskathi Primary School (Khejurtala), Tona Union, Pirojpur Sadar",
          "locationBn": "তেজদাসকাঠী প্রাথমিক বিদ্যালয় সংলগ্ন খালের পাড় (খেজুরতলা), টোনা ইউনিয়ন, পিরোজপুর সদর",
          "adm3Pcode": "BGD.001.006.005",
          "upazila": "Pirojpur Sadar",
          "upazilaBn": "পিরোজপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.61231,
            "lng": 89.98961
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 23,
          "casualtiesDisplayBn": "২৩ জন (তেজদাসকাঠী); সদরের বধ্যভূমিগুলোতে সম্মিলিতভাবে ৫ সহস্রাধিক বলে উল্লেখ",
          "casualtiesDisplayEn": "23 (Tejdaskathi); 5,000+ reported across the Sadar killing fields combined",
          "date": "1971-06",
          "dateDisplayBn": "জুন ১৯৭১",
          "dateDisplayEn": "June 1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol1",
            "daily-sangbad-1993-07-09"
          ]
        },
        {
          "id": "pirojpur-parerhat-fish-port-killing-field",
          "name": "Parerhat Fish Port Killing Field",
          "nameBn": "পাড়েরহাট মৎস্য বন্দর বধ্যভূমি",
          "location": "Parerhat fish port, Pirojpur Sadar",
          "locationBn": "পাড়েরহাট মৎস্য বন্দর, পিরোজপুর সদর",
          "adm3Pcode": "BGD.001.006.005",
          "upazila": "Pirojpur Sadar",
          "upazilaBn": "পিরোজপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.62896,
            "lng": 89.98312
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "সংখ্যা আলাদাভাবে উল্লেখ নেই (সদরের বধ্যভূমিগুলোতে সম্মিলিতভাবে ৫ সহস্রাধিক)",
          "casualtiesDisplayEn": "Not given separately (5,000+ across Sadar killing fields combined)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "pirojpur-kawkhali-launch-ghat-killing-field",
          "name": "Kawkhali Launch Ghat Killing Field & Mass Grave",
          "nameBn": "কাউখালী লঞ্চঘাট বধ্যভূমি ও গণকবর",
          "location": "Kawkhali launch ghat, Kawkhali",
          "locationBn": "কাউখালী লঞ্চঘাট, কাউখালী",
          "adm3Pcode": "BGD.001.006.002",
          "upazila": "Kawkhali",
          "upazilaBn": "কাউখালী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.62613,
            "lng": 90.05928
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 1000,
          "casualtiesDisplayBn": "সহস্রাধিক (আওয়ামী লীগের ৫ জনসহ)",
          "casualtiesDisplayEn": "1,000+ (including 5 Awami League members)",
          "date": "1971-05-22",
          "dateDisplayBn": "১৯৭১ (২২ মে মোক্তদিরুল ইসলাম হত্যা)",
          "dateDisplayEn": "1971 (Moktadirul Islam killed 22 May)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol3",
            "daily-sangbad-1993-07-09"
          ]
        },
        {
          "id": "pirojpur-surjamoni-beribandh-killing-field",
          "name": "Surjamoni Embankment Killing Field",
          "nameBn": "সূর্যমনি বেড়িবাঁধ বধ্যভূমি",
          "location": "Surjamoni embankment, Mathbaria",
          "locationBn": "সূর্যমনি বেড়িবাঁধ, মঠবাড়ীয়া",
          "adm3Pcode": "BGD.001.006.003",
          "upazila": "Mathbaria",
          "upazilaBn": "মঠবাড়ীয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.28759,
            "lng": 89.95927
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "আলাদাভাবে উল্লেখ নেই (মঠবাড়িয়ার বধ্যভূমিগুলোতে সম্মিলিতভাবে সাড়ে ৩ সহস্রাধিক)",
          "casualtiesDisplayEn": "Not given separately (3,500+ across Mathbaria sites combined)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "pirojpur-bhandaria-killing-fields",
          "name": "Bhandaria Killing Fields (Pashari Bunia, Kapalir Hat & Bhandaria Ferry Ghat)",
          "nameBn": "ভাণ্ডারিয়া বধ্যভূমি (পশারিবুনিয়া, কাপালির হাট ও ভাণ্ডারিয়া খেয়াঘাট)",
          "location": "Pashari Bunia, Kapalir Hat and Bhandaria ferry ghat, Bhandaria (1971 thana)",
          "locationBn": "পশারিবুনিয়া, কাপালির হাট ও ভাণ্ডারিয়া খেয়াঘাট, ভাণ্ডারিয়া থানা",
          "adm3Pcode": "BGD.001.006.001",
          "upazila": "Bhandaria",
          "upazilaBn": "ভান্ডারিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.48768,
            "lng": 90.06438
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য",
          "casualtiesDisplayEn": "Countless",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "pirojpur-nazirpur-killing-fields",
          "name": "Nazirpur Thana Killing Fields",
          "nameBn": "নাজিরপুর থানার বধ্যভূমি",
          "location": "Sriramkathi, Gabtala, Chouthaimahal, Kalikathi, Chalitabari, Ghoshkathi, Dirgha, Gobardhan, Balibabla, Shakharikathi and Raghunathpur, Nazirpur (1971 thana)",
          "locationBn": "শ্রীরামকাঠী, গাবতলা, চৌঠাইমহল, কালিকাঠী, চালিতাবাড়ী, ঘোষকাঠী, দীর্ঘা, গোবর্ধন, বলিবাবলা, শাখারীকাঠী ও রঘুনাথপুর, নাজিরপুর থানা",
          "adm3Pcode": "BGD.001.006.004",
          "upazila": "Nazirpur",
          "upazilaBn": "নাজিরপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.72937,
            "lng": 89.96088
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 1000,
          "casualtiesDisplayBn": "সহস্রাধিক (এসব বধ্যভূমিতে সম্মিলিতভাবে)",
          "casualtiesDisplayEn": "1,000+ (across these sites combined)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "pirojpur-daihari-union-killing-field",
          "name": "Daihari Union Chairman Bari Killing Field",
          "nameBn": "দইহারি ইউনিয়ন বধ্যভূমি",
          "location": "Daihari Union Parishad chairman's house, Daihari Union (upazila not stated in source)",
          "locationBn": "দইহারি ইউনিয়ন পরিষদের চেয়ারম্যান বাড়ি, দইহারি ইউনিয়ন",
          "adm3Pcode": "BGD.001.006.006",
          "upazila": "Nesarabad (Swarupkathi)",
          "upazilaBn": "নেছারাবাদ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.74734,
            "lng": 90.10144
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 17,
          "casualtiesDisplayBn": "১৭ জন",
          "casualtiesDisplayEn": "17",
          "date": "1971-05-24",
          "dateDisplayBn": "২৪ মে ১৯৭১",
          "dateDisplayEn": "24 May 1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "regional-history-bd-vol1",
            "daily-sangbad-1993-07-09"
          ]
        },
        {
          "id": "pirojpur-sohagdal-mass-grave",
          "name": "Sohagdal (Barachakathi) Mass Grave",
          "nameBn": "সোহাগদল (বরচাকাঠি) গণকবর",
          "location": "Barachakathi, Sohagdal village; victims shot in front of Sohagdal land office, Swarupkathi (Nesarabad)",
          "locationBn": "বরচাকাঠি, সোহাগদল গ্রাম; সোহাগদল ভূমি অফিসের সামনে হত্যা, স্বরূপকাঠি (নেছারাবাদ)",
          "adm3Pcode": "BGD.001.006.006",
          "upazila": "Nesarabad (Swarupkathi)",
          "upazilaBn": "নেছারাবাদ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.739283,
            "lng": 90.071605
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 8,
          "casualties": 7,
          "casualtiesDisplayBn": "৭ জন (একই পরিবারের)",
          "casualtiesDisplayEn": "7 (members of one family)",
          "date": "1971-11-08",
          "dateDisplayBn": "৮ নভেম্বর ১৯৭১",
          "dateDisplayEn": "8 November 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "regional-history-bd-vol1",
            "daily-sangbad-1993-07-09",
            "songramernotebook"
          ]
        },
        {
          "id": "pirojpur-kuriana-school-killing-field",
          "name": "Kuriana School Killing Field (Atghar-Kuriana Secondary School Pond)",
          "nameBn": "কুড়িয়ানা বিদ্যালয় বধ্যভূমি (আটঘর-কুড়িয়ানা মাধ্যমিক বিদ্যালয়ের ডোবা)",
          "location": "Behind Kuriana Arya Sammilani Secondary School and west of Kuriana bazar, Atghar-Kuriana, Swarupkathi (Nesarabad)",
          "locationBn": "কুড়িয়ানা আর্য সম্মীলনী মাধ্যমিক বিদ্যালয়ের পেছন ও কুড়িয়ানা বাজারের পশ্চিমে, আটঘর-কুড়িয়ানা, স্বরূপকাঠি (নেছারাবাদ)",
          "adm3Pcode": "BGD.001.006.006",
          "upazila": "Nesarabad (Swarupkathi)",
          "upazilaBn": "নেছারাবাদ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.74734,
            "lng": 90.10144
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 9,
          "casualties": 400,
          "casualtiesDisplayBn": "প্রায় ৪০০ জন (এক সূত্রে); ডোবা থেকে কঙ্কালসহ ২৫০টি খুলি উদ্ধার",
          "casualtiesDisplayEn": "~400 (one source); 250 skulls recovered from the pond",
          "date": "1971-05",
          "dateDisplayBn": "মে ১৯৭১ (মে মাসের মাঝামাঝি স্থাপিত ক্যাম্প ১২ দিন স্থায়ী ছিল)",
          "dateDisplayEn": "May 1971 (camp set up mid-May, lasted 12 days)",
          "sources": [
            "gyankosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol1",
            "regional-history-bd-vol1",
            "daily-sangbad-1993-07-09",
            "songramernotebook"
          ]
        },
        {
          "id": "pirojpur-sharshina-pir-bari-killing-field",
          "name": "Sharshina Pir Bari (Madrasa Razakar Camp) Killing Field",
          "nameBn": "শর্ষিনা পীরের বাড়ি বধ্যভূমি",
          "location": "Sharshina Pir's house and madrasa (main Razakar camp), Swarupkathi (Nesarabad)",
          "locationBn": "শর্ষিনা পীরের বাড়ি ও মাদ্রাসা (প্রধান রাজাকার ক্যাম্প), স্বরূপকাঠি (নেছারাবাদ)",
          "adm3Pcode": "BGD.001.006.006",
          "upazila": "Nesarabad (Swarupkathi)",
          "upazilaBn": "নেছারাবাদ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.74734,
            "lng": 90.10144
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক",
          "casualtiesDisplayEn": "100+",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol9"
          ]
        }
      ]
    },
    {
      "id": 35,
      "adm2Pcode": "BGD.003.002",
      "bbsCode": "BD3029",
      "adm1Pcode": "BGD.003",
      "name": "Faridpur",
      "nameBn": "ফরিদপুর",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 89.87629,
        "lat": 23.49555
      },
      "siteCount": 9,
      "enrichedCount": 8,
      "sites": [
        {
          "id": "faridpur-stadium-killing-field",
          "name": "Faridpur Stadium Torture Camp & Killing Field",
          "nameBn": "ফরিদপুর স্টেডিয়াম বধ্যভূমি",
          "location": "East corner of Faridpur Stadium (Sheikh Jamal Stadium), Faridpur Sadar",
          "locationBn": "ফরিদপুর স্টেডিয়ামের পূর্বকোণ (বর্তমানে শেখ জামাল স্টেডিয়াম), ফরিদপুর সদর",
          "adm3Pcode": "BGD.003.002.005",
          "upazila": "Faridpur Sadar",
          "upazilaBn": "ফরিদপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.604167,
            "lng": 89.844167
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য নারী-পুরুষ ও মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "Countless men, women & freedom fighters",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April – December 1971",
          "sources": [
            "khan-muktijuddhe-faridpur",
            "ali-muktijuddhe-brihottor-faridpur"
          ]
        },
        {
          "id": "faridpur-alipur-killing-field",
          "name": "Alipur Killing Field",
          "nameBn": "আলিপুর বধ্যভূমি",
          "location": "Shahartoli",
          "locationBn": "শহরতলী",
          "adm3Pcode": "BGD.003.002.005",
          "upazila": "Faridpur Sadar",
          "upazilaBn": "ফরিদপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.604319,
            "lng": 89.830481
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "faridpur-nagarkanda-killing-field",
          "name": "Nagarkanda & Kodalia Massacre Site & Mass Graves",
          "nameBn": "নগরকান্দা ও কোদালিয়া গণহত্যা ও গণকবর",
          "location": "Kodalia (Kodaria), Nagarkanda & surrounding villages, Nagarkanda",
          "locationBn": "কোদালিয়া (কোদারিয়া), নগরকান্দা ও পার্শ্ববর্তী গ্রামসমূহ, নগরকান্দা",
          "adm3Pcode": "BGD.003.002.007",
          "upazila": "Nagarkanda",
          "upazilaBn": "নগরকান্দা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.41702,
            "lng": 89.89021
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 200,
          "casualtiesDisplayBn": "২০০+ জন (দুই শতাধিক গ্রামবাসী)",
          "casualtiesDisplayEn": "200+ villagers",
          "date": "1971-05-30",
          "dateDisplayBn": "৩০ মে – ১ জুন ১৯৭১ (তিন দিনব্যাপী অভিযান)",
          "dateDisplayEn": "30 May – 1 June 1971 (3-day rampage)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "faridpur-bhanga-killing-field",
          "name": "Bhanga Tahsil Office Torture Camp & Killing Field",
          "nameBn": "ভাঙ্গা তহশিল অফিস বধ্যভূমি",
          "location": "Tahsil Office adjacent to Bhanga Thana, Bhanga",
          "locationBn": "ভাঙ্গা থানার পার্শ্বস্থ তহশিল অফিস, ভাঙ্গা",
          "adm3Pcode": "BGD.003.002.002",
          "upazila": "Bhanga",
          "upazilaBn": "ভাঙ্গা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.3849,
            "lng": 89.98028
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ (স্বাধীনতার পর বেশ কিছু কঙ্কাল ও দেহাবশেষ উদ্ধার)",
          "casualtiesDisplayEn": "Many civilians (numerous skeletons & remains recovered after liberation)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "faridpur-sriangan-mass-grave",
          "name": "Sriangan Ashram Massacre & Mass Grave",
          "nameBn": "শ্রী অঙ্গন গণহত্যা ও গণকবর",
          "location": "Sriangan Ashram, Goalchamat, Faridpur Sadar",
          "locationBn": "শ্রী অঙ্গন, গোয়ালচামট, ফরিদপুর সদর",
          "adm3Pcode": "BGD.003.002.005",
          "upazila": "Faridpur Sadar",
          "upazilaBn": "ফরিদপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.61967,
            "lng": 89.82373
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 8,
          "casualtiesDisplayBn": "৮ জন সাধু",
          "casualtiesDisplayEn": "8 monks (sadhus)",
          "date": "1971-04-21",
          "dateDisplayBn": "২১ এপ্রিল ১৯৭১",
          "dateDisplayEn": "21 April 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "faridpur-ishan-gopalpur-massacre",
          "name": "Ishan Gopalpur Zamindar Bari Massacre & Mass Grave",
          "nameBn": "ঈশান গোপালপুর গণহত্যা ও গণকবর",
          "location": "Ishan Babu Zamindar Bari, Ishan Gopalpur (10 km from town), Faridpur Sadar",
          "locationBn": "ঈশান বাবুর জমিদার বাড়ি, ঈশান গোপালপুর, ফরিদপুর সদর",
          "adm3Pcode": "BGD.003.002.005",
          "upazila": "Faridpur Sadar",
          "upazilaBn": "ফরিদপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.654687,
            "lng": 89.773012
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 28,
          "casualtiesDisplayBn": "২৮ জন (২৩ জন চিহ্নিত ও ৫ জন অজ্ঞাত)",
          "casualtiesDisplayEn": "28 (23 named & 5 unidentified)",
          "date": "1971-05-02",
          "dateDisplayBn": "২ মে ১৯৭১",
          "dateDisplayEn": "2 May 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "faridpur-moylagari-killing-field",
          "name": "Moylagari Killing Field",
          "nameBn": "ময়লাগাড়ি বধ্যভূমি",
          "location": "Moylagari, west of Faridpur town, Faridpur Sadar",
          "locationBn": "ময়লাগাড়ি, ফরিদপুর শহরের পশ্চিমে, ফরিদপুর সদর",
          "adm3Pcode": "BGD.003.002.005",
          "upazila": "Faridpur Sadar",
          "upazilaBn": "ফরিদপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.61967,
            "lng": 89.82373
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য বাঙালি নর-নারী ও মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "Countless Bengali men, women & freedom fighters",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "faridpur-jandi-bhanga-mass-grave",
          "name": "Jandi Village (Sen Bari) Killing Field & Mass Grave",
          "nameBn": "ভাঙ্গার জানদী (সেনবাড়ি) বধ্যভূমি ও গণকবর",
          "location": "Sen Bari courtyard & Jandi village, Bhanga",
          "locationBn": "সেনবাড়ি আঙিনা ও জানদী গ্রাম, ভাঙ্গা",
          "adm3Pcode": "BGD.003.002.002",
          "upazila": "Bhanga",
          "upazilaBn": "ভাঙ্গা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.3849,
            "lng": 89.98028
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 31,
          "casualtiesDisplayBn": "৩১–২৫০ জন (সূত্রভেদে: ২ মে ৩১ জন / সেনবাড়িতে ২৫০ জন)",
          "casualtiesDisplayEn": "31–250 (varies by source: 31 on 2 May / 250 at Sen Bari)",
          "date": "1971-05-02",
          "dateDisplayBn": "২ মে ১৯৭১",
          "dateDisplayEn": "2 May 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "faridpur-chander-hat-killing-field",
          "name": "Chander Hat (Chandhat) Killing Field",
          "nameBn": "চাঁদের হাট বধ্যভূমি",
          "location": "Chander Hat (Chandhat, Kodalia Shaheednagar), Nagarkanda",
          "locationBn": "চাঁদের হাট (চাঁদহাট, কোদালিয়া শহীদনগর), নগরকান্দা",
          "adm3Pcode": "BGD.003.002.007",
          "upazila": "Nagarkanda",
          "upazilaBn": "নগরকান্দা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.41702,
            "lng": 89.89021
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 161,
          "casualtiesDisplayBn": "১৬১ জন",
          "casualtiesDisplayEn": "161",
          "date": "1971-09",
          "dateDisplayBn": "সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "September 1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 36,
      "adm2Pcode": "BGD.002.007",
      "bbsCode": "BD2030",
      "adm1Pcode": "BGD.002",
      "name": "Feni",
      "nameBn": "ফেনী",
      "division": "Chattogram",
      "divisionBn": "চট্টগ্রাম",
      "centroid": {
        "lng": 91.39668,
        "lat": 22.97828
      },
      "siteCount": 14,
      "enrichedCount": 12,
      "sites": [
        {
          "id": "feni-feni-college-killing-field",
          "name": "Feni College Field Killing Field & Mass Grave",
          "nameBn": "ফেনী কলেজ মাঠ বধ্যভূমি ও গণকবর",
          "location": "Feni College field, Feni town",
          "locationBn": "ফেনী কলেজ মাঠ, ফেনী শহর",
          "adm3Pcode": "BGD.002.007.003",
          "upazila": "Feni Sadar",
          "upazilaBn": "ফেনী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.012231,
            "lng": 91.402071
          },
          "precision": "exact",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 9,
          "casualties": 200,
          "casualtiesDisplayBn": "শত শত (একটি গর্তেই ২০০টি কঙ্কাল পাওয়া যায়)",
          "casualtiesDisplayEn": "Hundreds (200 skeletons found in a single pit)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (৬ ডিসেম্বর ফেনী মুক্ত হওয়ার পর গণকবর উন্মোচিত)",
          "dateDisplayEn": "1971 (mass graves uncovered after Feni's liberation on 6 December)",
          "sources": [
            "gyankosh-vol6",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "regional-history-bd-vol1",
            "daily-purbodesh-1972-02-06"
          ]
        },
        {
          "id": "feni-daganbhuiyan-killing-field",
          "name": "Daganbhuiyan Bridge Killing Field",
          "nameBn": "দাগনভূঞা সেতু বধ্যভূমি",
          "location": "Daganbhuiyan bridge area",
          "locationBn": "দাগনভূঞা সেতু এলাকা",
          "adm3Pcode": "BGD.002.007.002",
          "upazila": "Daganbhuiyan",
          "upazilaBn": "দাগনভূঞা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.9372,
            "lng": 91.30269
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "অসংখ্য (সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Countless (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "feni-silonia-killing-field",
          "name": "Silonia Killing Field",
          "nameBn": "সিলোনিয়া বধ্যভূমি",
          "location": "Silonia High School field",
          "locationBn": "সিলোনিয়া হাইস্কুল মাঠ",
          "adm3Pcode": "BGD.002.007.003",
          "upazila": "Feni Sadar",
          "upazilaBn": "ফেনী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.987333,
            "lng": 91.415342
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "feni-parashuram-killing-field",
          "name": "Parashuram Killing Field",
          "nameBn": "পরশুরাম বধ্যভূমি",
          "location": "Parashuram",
          "locationBn": "পরশুরাম",
          "adm3Pcode": "BGD.002.007.005",
          "upazila": "Parashuram",
          "upazilaBn": "পরশুরাম",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.21511,
            "lng": 91.44372
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "feni-sultanpur-kalibari-mass-grave",
          "name": "Sultanpur Kalibari Mass Grave",
          "nameBn": "সুলতানপুর কালীবাড়ি গণকবর",
          "location": "Sultanpur Kalibari village, north of Feni municipality (near the Feni CO office), Feni Sadar",
          "locationBn": "সুলতানপুর কালীবাড়ি গ্রাম, ফেনী পৌরসভার উত্তরে (ফেনী সিও অফিসের উত্তরে), ফেনী সদর",
          "adm3Pcode": "BGD.002.007.003",
          "upazila": "Feni Sadar",
          "upazilaBn": "ফেনী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.97511,
            "lng": 91.42111
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "বহু সাধারণ মানুষ (সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Many civilians (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (৭ ডিসেম্বর ১৯৭১ গণকবরের সন্ধান মেলে)",
          "dateDisplayEn": "1971 (mass grave found on 7 December 1971)",
          "sources": [
            "gyankosh-vol10"
          ]
        },
        {
          "id": "feni-dhumghat-napit-bari-killing-field",
          "name": "Dhumghat Napit Bari Killing Field",
          "nameBn": "ধুমঘাট নাপিত বাড়ি বধ্যভূমি",
          "location": "Pond of Napit Bari, east side of Dhumghat railway bridge, Chhagalnaiya",
          "locationBn": "নাপিত বাড়ির পুকুরপাড়, ধুমঘাট রেলব্রিজের পূর্ব পাশ, ছাগলনাইয়া",
          "adm3Pcode": "BGD.002.007.001",
          "upazila": "Chhagalnaiya",
          "upazilaBn": "ছাগলনাইয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.03987,
            "lng": 91.51483
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "বহু নিরীহ মানুষ; পুকুর থেকে অসংখ্য খুলি ও হাড়গোড় উদ্ধার",
          "casualtiesDisplayEn": "Many unarmed civilians; countless skulls and bones recovered from the pond",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধের নয় মাস জুড়ে)",
          "dateDisplayEn": "1971 (throughout the nine months of war)",
          "sources": [
            "gyankosh-vol5"
          ]
        },
        {
          "id": "feni-kalidah-pahalia-bridge-killing-field",
          "name": "Kalidah–Pahalia Railway Bridge Killing Field",
          "nameBn": "কালিদহ-পাহালিয়া রেলসেতু বধ্যভূমি",
          "location": "Kalidah–Pahalia railway bridge (Kalidah Union), Feni",
          "locationBn": "রেলওয়ের কালিদহ-পাহালিয়া সেতু (কালিদহ ইউনিয়ন), ফেনী",
          "adm3Pcode": "BGD.002.007.003",
          "upazila": "Feni Sadar",
          "upazilaBn": "ফেনী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.97511,
            "lng": 91.42111
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "সংখ্যা উল্লেখ নেই",
          "casualtiesDisplayEn": "Number not stated",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "feni-railway-station-killing-field",
          "name": "Feni Railway Station Pond Killing Field",
          "nameBn": "ফেনী রেলস্টেশন ডোবা বধ্যভূমি",
          "location": "Pond beside Feni railway station, Feni town",
          "locationBn": "ফেনী রেলওয়ে স্টেশন সংলগ্ন ডোবা, ফেনী শহর",
          "adm3Pcode": "BGD.002.007.003",
          "upazila": "Feni Sadar",
          "upazilaBn": "ফেনী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.97511,
            "lng": 91.42111
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "বহু মানুষ (একই ভুক্তিতে জোয়ার কাছাড় গ্রামের ৪৯ জনের উল্লেখ)",
          "casualtiesDisplayEn": "Many people (the same entry also records 49 villagers of Joar Kachhar)",
          "date": "1971-05",
          "dateDisplayBn": "মে ১৯৭১",
          "dateDisplayEn": "May 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "dalilpatra-vol8",
            "regional-history-bd",
            "daily-azad-1972-02-24"
          ]
        },
        {
          "id": "feni-polytechnic-institute-killing-field",
          "name": "Feni Polytechnic Institute Killing Field",
          "nameBn": "ফেনী পলিটেকনিক ইনস্টিটিউট বধ্যভূমি",
          "location": "Feni Polytechnic Institute, beside the Feni upazila office",
          "locationBn": "ফেনী পলিটেকনিক্যাল ইনস্টিটিউট, ফেনী উপজেলা অফিসের পার্শ্ববর্তী",
          "adm3Pcode": "BGD.002.007.003",
          "upazila": "Feni Sadar",
          "upazilaBn": "ফেনী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.006816,
            "lng": 91.396528
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অসংখ্য মানুষ (সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Countless people (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "feni-daudpur-bridge-killing-field",
          "name": "Daudpur Bridge Killing Field",
          "nameBn": "দাউদপুর সেতু বধ্যভূমি",
          "location": "Daudpur bridge and the river below it, south side of Feni town",
          "locationBn": "দাউদপুর সেতু ও তার তলদেশ, ফেনী শহরের দক্ষিণ পাশ",
          "adm3Pcode": "BGD.002.007.003",
          "upazila": "Feni Sadar",
          "upazilaBn": "ফেনী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.97511,
            "lng": 91.42111
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "সংখ্যা উল্লেখ নেই",
          "casualtiesDisplayEn": "Number not stated",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2",
            "daily-sangbad-1993-10-08"
          ]
        },
        {
          "id": "feni-feni-river-rail-bridge-killing-field",
          "name": "Feni River Railway Bridge Killing Field",
          "nameBn": "ফেনী নদীর রেলসেতু বধ্যভূমি",
          "location": "Railway bridge over the Feni River (exact upazila not stated in source)",
          "locationBn": "ফেনী নদীর রেলসেতু (উপজেলা উৎসে উল্লেখ নেই)",
          "adm3Pcode": "BGD.002.007.001",
          "upazila": "Chhagalnaiya",
          "upazilaBn": "ছাগলনাইয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.03987,
            "lng": 91.51483
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 240,
          "casualtiesDisplayBn": "অন্তত ২৪০ জন (ছাগলনাইয়ার একটি গ্রাম থেকে); পরে প্রায় প্রতিদিন হত্যা",
          "casualtiesDisplayEn": "At least 240 (from one Chhagalnaiya village), followed by near-daily killings",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "feni-rezumia-bridge-killing-field",
          "name": "Rezumia Bridge Killing Field",
          "nameBn": "রেজুমিয়া সেতু বধ্যভূমি",
          "location": "Rezumia bridge area, Chhagalnaiya",
          "locationBn": "রেজুমিয়া সেতু এলাকা, ছাগলনাইয়া",
          "adm3Pcode": "BGD.002.007.001",
          "upazila": "Chhagalnaiya",
          "upazilaBn": "ছাগলনাইয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.035768,
            "lng": 91.486813
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "শত শত (চারটি সেতু এলাকা মিলিয়ে; সঠিক সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Hundreds (combined across four bridge areas; exact number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "feni-matubhuiyan-bridge-killing-field",
          "name": "Matubhuiyan Bridge Killing Field",
          "nameBn": "মাতুভূঞা সেতু বধ্যভূমি",
          "location": "Matubhuiyan bridge area (upazila not stated in source)",
          "locationBn": "মাতুভূঞা সেতু এলাকা (উপজেলা উৎসে উল্লেখ নেই)",
          "adm3Pcode": "BGD.002.007.002",
          "upazila": "Daganbhuiyan",
          "upazilaBn": "দাগনভূঞা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.9372,
            "lng": 91.30269
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "শত শত (চারটি সেতু এলাকা মিলিয়ে; সঠিক সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Hundreds (combined across four bridge areas; exact number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "feni-kutirhat-bridge-killing-field",
          "name": "Kutirhat Bridge Killing Field",
          "nameBn": "কুটিরহাট সেতু বধ্যভূমি",
          "location": "Kutirhat bridge area (upazila not stated in source)",
          "locationBn": "কুটিরহাট সেতু এলাকা (উপজেলা উৎসে উল্লেখ নেই)",
          "adm3Pcode": "BGD.002.007.003",
          "upazila": "Feni Sadar",
          "upazilaBn": "ফেনী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.97511,
            "lng": 91.42111
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 1134,
          "casualtiesDisplayBn": "প্রায় ১,১৩৪ জন নিরীহ গ্রামবাসী",
          "casualtiesDisplayEn": "About 1,134 unarmed villagers",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol1"
          ]
        }
      ]
    },
    {
      "id": 37,
      "adm2Pcode": "BGD.006.001",
      "bbsCode": "BD5010",
      "adm1Pcode": "BGD.006",
      "name": "Bogura",
      "nameBn": "বগুড়া",
      "division": "Rajshahi",
      "divisionBn": "রাজশাহী",
      "centroid": {
        "lng": 89.37687,
        "lat": 24.83238
      },
      "siteCount": 17,
      "enrichedCount": 14,
      "sites": [
        {
          "id": "bogura-aria-bazar",
          "name": "Aria Bazar",
          "nameBn": "আড়িয়া বাজার",
          "location": "Gabtali",
          "locationBn": "গাবতলী",
          "adm3Pcode": "BGD.006.001.009",
          "upazila": "Shajahanpur",
          "upazilaBn": "শাজাহানপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.757138,
            "lng": 89.400801
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "bogura-railway-station",
          "name": "Bogura Railway Station, SDO Bungalow & Railway Colony",
          "nameBn": "বগুড়া রেল স্টেশন, এসডিও বাংলো ও রেলওয়ে কলোনি বধ্যভূমি",
          "location": "Railway Station, SDO Bungalow & Railway Colony, Seujgari, Bogura Sadar",
          "locationBn": "রেলওয়ে স্টেশন, এসডিও বাংলো ও রেলওয়ে কলোনি, সেউজগাড়ি, বগুড়া সদর",
          "adm3Pcode": "BGD.006.001.002",
          "upazila": "Bogura Sadar",
          "upazilaBn": "বগুড়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.848569,
            "lng": 89.366668
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 500,
          "casualtiesDisplayBn": "প্রায় ৫০০+ (এসডিও বাংলো কূপে ~৫০০ ও রেল কলোনি পুকুরপাড়ে ৭ জন)",
          "casualtiesDisplayEn": "~500+ (~500 at SDO Bungalow well & 7 at Railway Colony pond)",
          "date": "1971-04-30",
          "dateDisplayBn": "৩০ এপ্রিল ১৯৭১ ও মুক্তিযুদ্ধজুড়ে",
          "dateDisplayEn": "30 April 1971 & throughout 1971",
          "sources": [
            "gyankosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "bogura-matidali-killing-field",
          "name": "Matidali Killing Field",
          "nameBn": "মাটিডালি বধ্যভূমি",
          "location": "Bogura town",
          "locationBn": "বগুড়া শহর",
          "adm3Pcode": "BGD.006.001.002",
          "upazila": "Bogura Sadar",
          "upazilaBn": "বগুড়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.889205,
            "lng": 89.360263
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "bogura-sariakandi",
          "name": "Sariakandi",
          "nameBn": "সারিয়াকান্দি",
          "location": "Char of Jamuna River",
          "locationBn": "যমুনা নদীর চর",
          "adm3Pcode": "BGD.006.001.008",
          "upazila": "Sariakandi",
          "upazilaBn": "সারিয়াকান্দি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.88751,
            "lng": 89.56891
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "bogura-sadhur-ashram-ganguli-bagan",
          "name": "Sadhur Ashram & Ganguli Bagan (SP Bagan) Killing Field",
          "nameBn": "সাধুর আশ্রম ও গাঙ্গুলি বাগান (এসপি বাগান) বধ্যভূমি",
          "location": "Seujgari (Ananda Ashram, Ganguli Bagan & Azizul Haque College Road), Bogura Sadar",
          "locationBn": "সেউজগাড়ি (আনন্দ আশ্রম, গাঙ্গুলি বাগান ও আযিযুল হক কলেজ সড়ক), বগুড়া সদর",
          "adm3Pcode": "BGD.006.001.002",
          "upazila": "Bogura Sadar",
          "upazilaBn": "বগুড়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.845835,
            "lng": 89.364772
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 3,
          "casualtiesDisplayBn": "বহু মানুষ (৩ সাধুসহ অসংখ্য নিরস্ত্র বাঙালি ও শিশু)",
          "casualtiesDisplayEn": "Numerous victims (including 3 named sadhus & many dumped in the well)",
          "sources": [
            "gyankosh-vol6",
            "gyankosh-vol2",
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "bogura-police-lines-killing-field",
          "name": "Bogura Police Lines Killing Field",
          "nameBn": "বগুড়া পুলিশ লাইন্স বধ্যভূমি",
          "location": "Bogura Police Lines, Bogura Sadar",
          "locationBn": "বগুড়া পুলিশ লাইন্স, বগুড়া সদর",
          "adm3Pcode": "BGD.006.001.002",
          "upazila": "Bogura Sadar",
          "upazilaBn": "বগুড়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.822436,
            "lng": 89.380088
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ (স্মৃতিস্তম্ভে ২২ জন শহীদ পুলিশ সদস্যের তালিকা)",
          "casualtiesDisplayEn": "Numerous victims (22 martyred police personnel listed on memorial, including some killed elsewhere in Bogura)",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "bogura-ramshahar-mass-grave",
          "name": "Ramshahar Mass Grave",
          "nameBn": "রামশহর গণকবর",
          "location": "Ramshahar, Bogura Sadar",
          "locationBn": "রামশহর, বগুড়া সদর",
          "adm3Pcode": "BGD.006.001.002",
          "upazila": "Bogura Sadar",
          "upazilaBn": "বগুড়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.89693,
            "lng": 89.35921
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 11,
          "casualtiesDisplayBn": "১১ জন",
          "casualtiesDisplayEn": "11",
          "date": "1971-12-06",
          "dateDisplayBn": "৬ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "6 December 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "bogura-virginia-tobacco-mill",
          "name": "Virginia Tobacco Mill Killing Field & Mass Grave",
          "nameBn": "ভার্জিনিয়া টোব্যাকো মিল গণকবর ও বধ্যভূমি",
          "location": "Virginia Tobacco Mill compound, Bogura Sadar",
          "locationBn": "ভার্জিনিয়া টোব্যাকো মিল চত্বর, বগুড়া সদর",
          "adm3Pcode": "BGD.006.001.002",
          "upazila": "Bogura Sadar",
          "upazilaBn": "বগুড়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.89693,
            "lng": 89.35921
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 100,
          "casualtiesDisplayBn": "প্রায় ১০০ জন (৩৫–৪০ জন মিলের শ্রমিক ও বাকিরা বহিরাগত)",
          "casualtiesDisplayEn": "~100 (35–40 mill workers and the rest outsiders)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "bogura-chelopara-shanti-nursery",
          "name": "Chelopara Shanti Nursery Mass Grave",
          "nameBn": "চেলপাড়া শান্তি নার্সারি গণকবর",
          "location": "Near Shanti Nursery, Chelopara, Bogura Sadar",
          "locationBn": "শান্তি নার্সারি সংলগ্ন, চেলপাড়া, বগুড়া সদর",
          "adm3Pcode": "BGD.006.001.002",
          "upazila": "Bogura Sadar",
          "upazilaBn": "বগুড়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.89693,
            "lng": 89.35921
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 130,
          "casualtiesDisplayBn": "প্রায় ১৩০ জন",
          "casualtiesDisplayEn": "~130",
          "date": "1971-04-24",
          "dateDisplayBn": "২৪ এপ্রিল ১৯৭১ (ও তৎপরবর্তী)",
          "dateDisplayEn": "24 April 1971 (onwards)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "bogura-amtala-mass-grave",
          "name": "Amtala Mass Grave (Phulbari Uttarpara)",
          "nameBn": "আমতলা গণকবর (ফুলবাড়ি উত্তরপাড়া)",
          "location": "Behind Azizul Haque College, Phulbari Uttarpara, Bogura Sadar",
          "locationBn": "আযীযুল হক কলেজের পেছনে, ফুলবাড়ি উত্তরপাড়া, বগুড়া সদর",
          "adm3Pcode": "BGD.006.001.002",
          "upazila": "Bogura Sadar",
          "upazilaBn": "বগুড়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.89693,
            "lng": 89.35921
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 29,
          "casualtiesDisplayBn": "২৯ জন",
          "casualtiesDisplayEn": "29",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "bogura-paschim-bharanshahi-mass-grave",
          "name": "Paschim Bharanshahi (Dhunat) Mass Grave",
          "nameBn": "পশ্চিম ভরনশাহী (ধুনট) গণকবর",
          "location": "Paschim Bharanshahi (200 yards from Dhunat Thana), Dhunat",
          "locationBn": "পশ্চিম ভরনশাহী (ধুনট থানা ভবন থেকে ২০০ গজ দূরে), ধুনট",
          "adm3Pcode": "BGD.006.001.003",
          "upazila": "Dhunat",
          "upazilaBn": "ধুনট",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.683489,
            "lng": 89.537522
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 21,
          "casualtiesDisplayBn": "২১–২৮ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "21–28 freedom fighters",
          "date": "1971-11-04",
          "dateDisplayBn": "৪–৫ নভেম্বর ১৯৭১ (সূত্রভেদে ৪ বা ৫ নভেম্বর)",
          "dateDisplayEn": "4–5 November 1971 (4 or 5 Nov across sources)",
          "sources": [
            "gyankosh-vol5",
            "songramernotebook"
          ]
        },
        {
          "id": "bogura-padmapukur-killing-field",
          "name": "Padmapukur Killing Field",
          "nameBn": "পদ্মপুকুর বধ্যভূমি",
          "location": "Bhelurchak Mor, Dupchanchia–Talora Road, Dupchachia",
          "locationBn": "ভেলুরচক মোড়, দুপচাঁচিয়া-তালোড়া সড়ক, দুপচাঁচিয়া",
          "adm3Pcode": "BGD.006.001.004",
          "upazila": "Dupchachia",
          "upazilaBn": "দুপচাচিঁয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.87402,
            "lng": 89.17759
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 14,
          "casualtiesDisplayBn": "১৪–১৮ জন",
          "casualtiesDisplayEn": "14–18",
          "date": "1971-09",
          "dateDisplayBn": "সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "September 1971",
          "sources": [
            "gyankosh-vol5",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "bogura-dupchanchia-chowdhurybari-massacre",
          "name": "Dupchanchia Chowdhurybari Massacre",
          "nameBn": "দুপচাঁচিয়া চৌধুরীবাড়ি বধ্যভূমি",
          "location": "Chowdhury Para & Dupchanchia Bazar, Dupchachia Sadar",
          "locationBn": "চৌধুরীপাড়া ও দুপচাঁচিয়া বাজার, দুপচাঁচিয়া সদর",
          "adm3Pcode": "BGD.006.001.004",
          "upazila": "Dupchachia",
          "upazilaBn": "দুপচাচিঁয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.87402,
            "lng": 89.17759
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ (চৌধুরীবাড়ি ও পদ্মপুকুর মিলিয়ে ১৪ জনের বধ্যভূমি উল্লিখিত)",
          "casualtiesDisplayEn": "Multiple victims (source cites 14 killed across Chowdhurybari and Padmapukur)",
          "date": "1971-04-27",
          "dateDisplayBn": "২৭ এপ্রিল ১৯৭১",
          "dateDisplayEn": "27 April 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "bogura-darimukunda-massacre",
          "name": "Darimukunda Village Massacre & Mass Grave",
          "nameBn": "দাড়িমুকুন্দ গ্রাম গণহত্যা ও গণকবর",
          "location": "Darimukunda village, Sherpur",
          "locationBn": "দাড়িমুকুন্দ গ্রাম, শেরপুর",
          "adm3Pcode": "BGD.006.001.010",
          "upazila": "Sherpur",
          "upazilaBn": "শেরপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.66487,
            "lng": 89.42026
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 24,
          "casualtiesDisplayBn": "২৪–২৬ জন",
          "casualtiesDisplayEn": "24–26",
          "date": "1971-04-26",
          "dateDisplayBn": "২৬ এপ্রিল ১৯৭১",
          "dateDisplayEn": "26 April 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "bogura-bagra-colony-brick-kiln-massacre",
          "name": "Bagra Colony (Monser's Brick Kiln) Massacre & Mass Grave",
          "nameBn": "বাগড়া কলোনি (মনছেরের ভাটা) গণহত্যা ও গণকবর",
          "location": "Bagra Colony & Monser's Brick Kiln, Sherpur",
          "locationBn": "বাগড়া কলোনি ও মনছেরের ইটভাটা, শেরপুর",
          "adm3Pcode": "BGD.006.001.010",
          "upazila": "Sherpur",
          "upazilaBn": "শেরপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.66487,
            "lng": 89.42026
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 50,
          "casualtiesDisplayBn": "প্রায় ৫০–৬০ জন (১০–১২ জন পূর্বপাশের ভিটায় সমাহিত)",
          "casualtiesDisplayEn": "~50–60 (10–12 buried in a mass grave east of the village)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "bogura-shibganj-wapda-drain-killing-field",
          "name": "Shibganj WAPDA Drain Killing Field & Mass Grave",
          "nameBn": "শিবগঞ্জ ওয়াপদা ড্রেন সংলগ্ন বধ্যভূমি ও গণকবর",
          "location": "Behind Shibganj Thana, beside WAPDA Drain, Shibganj",
          "locationBn": "শিবগঞ্জ থানার পেছনে, ওয়াপদা ড্রেন সংলগ্ন, শিবগঞ্জ",
          "adm3Pcode": "BGD.006.001.011",
          "upazila": "Shibganj",
          "upazilaBn": "শিবগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.01403,
            "lng": 89.35979
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 9,
          "casualtiesDisplayBn": "বহু মানুষ (৯ জন চিহ্নিত)",
          "casualtiesDisplayEn": "Numerous victims (9 identified)",
          "sources": [
            "gyankosh-vol9"
          ]
        },
        {
          "id": "bogura-shibganj-majumdar-para",
          "name": "Majumdar Para (Moydanhatta) Killing Field",
          "nameBn": "মজুমদার পাড়া (ময়দানহাটা) বধ্যভূমি",
          "location": "Majumdar Para, Moydanhatta village, Shibganj",
          "locationBn": "মজুমদার পাড়া, ময়দানহাটা গ্রাম, শিবগঞ্জ",
          "adm3Pcode": "BGD.006.001.011",
          "upazila": "Shibganj",
          "upazilaBn": "শিবগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.01403,
            "lng": 89.35979
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 18,
          "casualtiesDisplayBn": "১৮ জন",
          "casualtiesDisplayEn": "18",
          "date": "1971-04-04",
          "dateDisplayBn": "৪ এপ্রিল ১৯৭১",
          "dateDisplayEn": "4 April 1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 38,
      "adm2Pcode": "BGD.001.001",
      "bbsCode": "BD1004",
      "adm1Pcode": "BGD.001",
      "name": "Barguna",
      "nameBn": "বরগুনা",
      "division": "Barishal",
      "divisionBn": "বরিশাল",
      "centroid": {
        "lng": 90.06128,
        "lat": 22.10208
      },
      "siteCount": 5,
      "enrichedCount": 3,
      "sites": [
        {
          "id": "barguna-jail-killing-field",
          "name": "Jail Killing Field",
          "nameBn": "জেলখানা বধ্যভূমি",
          "location": "Barguna Jail and Bishkhali River",
          "locationBn": "বরগুনা জেলখানা ও বিষখালী নদী",
          "adm3Pcode": "BGD.001.001.003",
          "upazila": "Barguna Sadar",
          "upazilaBn": "বরগুনা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.154275,
            "lng": 90.12646
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 72,
          "casualtiesDisplayBn": "৭২–৭৮ জন",
          "casualtiesDisplayEn": "72–78",
          "date": "1971-05-29",
          "dateDisplayBn": "২৯–৩০ মে ১৯৭১",
          "dateDisplayEn": "29–30 May 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "barguna-patharghata-killing-field",
          "name": "Patharghata Killing Field",
          "nameBn": "পাথরঘাটা বধ্যভূমি",
          "location": "Patharghata Khal",
          "locationBn": "পাথরঘাটা খাল",
          "adm3Pcode": "BGD.001.001.005",
          "upazila": "Patharghata",
          "upazilaBn": "পাথরঘাটা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.03729,
            "lng": 89.96871
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "barguna-betagi-killing-field",
          "name": "Betagi Killing Field",
          "nameBn": "বেতাগী বধ্যভূমি",
          "location": "Betagi",
          "locationBn": "বেতাগী",
          "adm3Pcode": "BGD.001.001.004",
          "upazila": "Betagi",
          "upazilaBn": "বেতাগী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.4108,
            "lng": 90.15984
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "barguna-bishkhali-riverbank",
          "name": "Bishkhali & Khakdon Riverbank Killing Field",
          "nameBn": "বিষখালী নদীর তীরের বধ্যভূমি",
          "location": "Bishkhali riverbank, SDO Ghat on Khakdon River & Barguna Old Ferry Ghat",
          "locationBn": "বিষখালী নদীর তীর, খাকদোন নদীর এসডিও ঘাট ও পুরাতন খেয়াঘাট, বরগুনা",
          "adm3Pcode": "BGD.001.001.003",
          "upazila": "Barguna Sadar",
          "upazilaBn": "বরগুনা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.0484,
            "lng": 89.998725
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু নিরস্ত্র বাঙালি ও মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "Multiple civilians & freedom fighters",
          "date": "1971-05-15",
          "dateDisplayBn": "১৫ মে ১৯৭১",
          "dateDisplayEn": "15 May 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "barguna-singrabunia-mass-grave",
          "name": "Singrabunia Mass Grave",
          "nameBn": "সিংড়াবুনিয়া গণকবর",
          "location": "Singrabunia village, Nachnapara Union, Patharghata",
          "locationBn": "সিংড়াবুনিয়া গ্রাম, নাচনাপাড়া ইউনিয়ন, পাথরঘাটা",
          "adm3Pcode": "BGD.001.001.005",
          "upazila": "Patharghata",
          "upazilaBn": "পাথরঘাটা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.174789,
            "lng": 89.964473
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 7,
          "casualtiesDisplayBn": "৭ জন",
          "casualtiesDisplayEn": "7",
          "date": "1971-10-10",
          "dateDisplayBn": "১০ অক্টোবর ১৯৭১",
          "dateDisplayEn": "10 October 1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 39,
      "adm2Pcode": "BGD.001.002",
      "bbsCode": "BD1006",
      "adm1Pcode": "BGD.001",
      "name": "Barishal",
      "nameBn": "বরিশাল",
      "division": "Barishal",
      "divisionBn": "বরিশাল",
      "centroid": {
        "lng": 90.4045,
        "lat": 22.83797
      },
      "siteCount": 21,
      "enrichedCount": 19,
      "sites": [
        {
          "id": "barishal-wapda-killing-field",
          "name": "WAPDA Killing Field",
          "nameBn": "ওয়াপদা বধ্যভূমি",
          "location": "Sagardi, Barishal town",
          "locationBn": "সাগরদী, বরিশাল শহর",
          "adm3Pcode": "BGD.001.002.011",
          "upazila": "Barishal City Corporation",
          "upazilaBn": "বরিশাল সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.681749,
            "lng": 90.359439
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 3000,
          "casualtiesDisplayBn": "প্রায় ৩,০০০ জন",
          "casualtiesDisplayEn": "~3,000",
          "date": "1971-04-25",
          "dateDisplayBn": "২৫ এপ্রিল – ৮ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "25 April – 8 December 1971",
          "sources": [
            "gyankosh-vol2",
            "muktijuddho-kosh-vol2",
            "barishal-field-reports"
          ]
        },
        {
          "id": "barishal-kirtankhola-killing-field",
          "name": "Kirtankhola Killing Field",
          "nameBn": "কীর্তনখোলা বধ্যভূমি",
          "location": "River bank and Steamer Ghat",
          "locationBn": "নদীর পাড় ও স্টিমার ঘাট",
          "adm3Pcode": "BGD.001.002.011",
          "upazila": "Barishal City Corporation",
          "upazilaBn": "বরিশাল সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.701,
            "lng": 90.3735
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "barishal-gournadi-killing-field",
          "name": "Gournadi Killing Field",
          "nameBn": "গৌরনদী বধ্যভূমি",
          "location": "Gournadi College and surroundings",
          "locationBn": "গৌরনদী কলেজ ও আশপাশ",
          "adm3Pcode": "BGD.001.002.005",
          "upazila": "Gaurnadi",
          "upazilaBn": "গৌরনদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.973895,
            "lng": 90.21996
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 1200,
          "casualtiesDisplayBn": "প্রায় ১,২০০ (গৌরনদীর ৪ বধ্যভূমিতে সম্মিলিত)",
          "casualtiesDisplayEn": "~1,200 (combined across Gaurnadi's 4 killing fields)",
          "date": "1971-05",
          "dateDisplayBn": "মে – ডিসেম্বর ১৯৭১ (বিশেষত ১৪ মে)",
          "dateDisplayEn": "May – December 1971 (notably 14 May)",
          "sources": [
            "barishal-field-reports"
          ]
        },
        {
          "id": "barishal-agailjhara",
          "name": "Agailjhara",
          "nameBn": "আগৈলঝাড়া",
          "location": "Poysarhat",
          "locationBn": "পয়সারহাট",
          "adm3Pcode": "BGD.001.002.001",
          "upazila": "Agailjhara",
          "upazilaBn": "আগৈলঝাড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.97185,
            "lng": 90.15879
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "barishal-c-and-b-bridge-1",
          "name": "C&B Bridge No. 1 Killing Field",
          "nameBn": "সিএন্ডবি ১নং পুল বধ্যভূমি",
          "location": "Bridge No. 1 over Sagardi Khal on C&B Road, Barishal city",
          "locationBn": "সাগরদী খালের ওপর সিএন্ডবি ১নং পুল, বরিশাল শহর",
          "adm3Pcode": "BGD.001.002.011",
          "upazila": "Barishal City Corporation",
          "upazilaBn": "বরিশাল সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 22.692675,
            "lng": 90.354682
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 1,
          "casualtiesDisplayBn": "অ্যাডভোকেট জিতেন্দ্রলাল দত্তসহ অনেকে",
          "casualtiesDisplayEn": "Advocate Jitendralal Dutta & many others",
          "date": "1971-10-15",
          "dateDisplayBn": "১৫ অক্টোবর ১৯৭১ (ও মুক্তিযুদ্ধজুড়ে)",
          "dateDisplayEn": "15 October 1971 (and ongoing)",
          "sources": [
            "gyankosh-vol10"
          ]
        },
        {
          "id": "barishal-charbaria-mannan-howladar-bari",
          "name": "Mannan Howladar Bari Killing Field (Charbaria)",
          "nameBn": "মন্নান হাওলাদারের বাড়ির বধ্যভূমি (চরবাড়িয়া)",
          "location": "Taltali, adjacent to Charbaria Govt. Primary & Secondary School, Barishal Sadar",
          "locationBn": "তালতলী, চরবাড়িয়া সরকারি প্রাথমিক ও মাধ্যমিক বিদ্যালয় সংলগ্ন, বরিশাল সদর",
          "adm3Pcode": "BGD.001.002.007",
          "upazila": "Barishal Sadar (Kotwali)",
          "upazilaBn": "বরিশাল সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.68691,
            "lng": 90.37793
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 47,
          "casualtiesDisplayBn": "৪৭ জন",
          "casualtiesDisplayEn": "47",
          "date": "1971-04-25",
          "dateDisplayBn": "২৫ এপ্রিল ১৯৭১",
          "dateDisplayEn": "25 April 1971",
          "sources": [
            "ekattorer-rokktakto-charbaria"
          ]
        },
        {
          "id": "barishal-charkaua-moslem-mia-bari",
          "name": "Moslem Mia Bari Killing Field (Charkaua)",
          "nameBn": "মোসলেম মিয়ার বাড়ি বধ্যভূমি (চরকাউয়া)",
          "location": "Charkaua Union, Barishal Sadar",
          "locationBn": "চরকাউয়া ইউনিয়ন, বরিশাল সদর",
          "adm3Pcode": "BGD.001.002.007",
          "upazila": "Barishal Sadar (Kotwali)",
          "upazilaBn": "বরিশাল সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.68691,
            "lng": 90.37793
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 40,
          "casualtiesDisplayBn": "৪০ জন",
          "casualtiesDisplayEn": "40",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "barishal-field-reports"
          ]
        },
        {
          "id": "barishal-cadet-college-killing-field",
          "name": "Barishal Cadet College Killing Field",
          "nameBn": "বরিশাল ক্যাডেট কলেজ বধ্যভূমি",
          "location": "Barishal Cadet College campus (Sat Mile, Dhaka–Barishal Highway), Babuganj",
          "locationBn": "বরিশাল ক্যাডেট কলেজ চত্বর (সাত মাইল, ঢাকা-বরিশাল মহাসড়ক), বাবুগঞ্জ",
          "adm3Pcode": "BGD.001.002.002",
          "upazila": "Babuganj",
          "upazilaBn": "বাবুগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.780382,
            "lng": 90.306189
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক",
          "casualtiesDisplayEn": "100+",
          "date": "1971-09-05",
          "dateDisplayBn": "সেপ্টেম্বর ১৯৭১ (বিশেষত ৫ সেপ্টেম্বর)",
          "dateDisplayEn": "September 1971 (notably 5 September)",
          "sources": [
            "gyankosh-vol6",
            "barishal-field-reports"
          ]
        },
        {
          "id": "barishal-hatem-peoner-ghatla",
          "name": "Hatem Peoner Ghatla Killing Field",
          "nameBn": "হাতেম পিয়নের ঘাটলা বধ্যভূমি",
          "location": "Canal ghat north of Gaurnadi Govt. College camp, Gaurnadi",
          "locationBn": "গৌরনদী কলেজ ক্যাম্পের উত্তর পাশে খালের ঘাটলা, গৌরনদী",
          "adm3Pcode": "BGD.001.002.005",
          "upazila": "Gaurnadi",
          "upazilaBn": "গৌরনদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.97513,
            "lng": 90.23097
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 200,
          "casualtiesDisplayBn": "কয়েকশ জন",
          "casualtiesDisplayEn": "Several hundred",
          "date": "1971-05",
          "dateDisplayBn": "মে – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "May – December 1971",
          "sources": [
            "gyankosh-vol10",
            "barishal-field-reports"
          ]
        },
        {
          "id": "barishal-goynaghata-bridge",
          "name": "Goynaghata Bridge Killing Field",
          "nameBn": "গয়নাঘাটা ব্রিজ বধ্যভূমি",
          "location": "Goynaghata Bridge over Goynaghata Khal near Gaurnadi College",
          "locationBn": "গয়নাঘাটা খালের ওপর গয়নাঘাটা ব্রিজ, গৌরনদী",
          "adm3Pcode": "BGD.001.002.005",
          "upazila": "Gaurnadi",
          "upazilaBn": "গৌরনদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.97513,
            "lng": 90.23097
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 200,
          "casualtiesDisplayBn": "কয়েকশ জন (১৭ জন চিহ্নিত)",
          "casualtiesDisplayEn": "Several hundred (17 identified)",
          "date": "1971-04-25",
          "dateDisplayBn": "২৫ এপ্রিল – ৮ ডিসেম্বর ১৯৭১ (বিশেষত ২১ জুলাই)",
          "dateDisplayEn": "25 April – 8 December 1971 (notably 21 July)",
          "sources": [
            "gyankosh-vol3",
            "barishal-field-reports"
          ]
        },
        {
          "id": "barishal-batajor-morar-bhita",
          "name": "Batajor Morar Bhita Killing Field",
          "nameBn": "বাটাজোর মরার ভিটা বধ্যভূমি",
          "location": "Batajor, Gaurnadi",
          "locationBn": "বাটাজোর, গৌরনদী",
          "adm3Pcode": "BGD.001.002.005",
          "upazila": "Gaurnadi",
          "upazilaBn": "গৌরনদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.918737,
            "lng": 90.254251
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "গৌরনদীর ৪ বধ্যভূমিতে সম্মিলিত ~১,২০০",
          "casualtiesDisplayEn": "Part of ~1,200 across Gaurnadi's 4 killing fields",
          "date": "1971-05",
          "dateDisplayBn": "মে – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "May – December 1971",
          "sources": [
            "barishal-field-reports"
          ]
        },
        {
          "id": "barishal-rajihar-christianbari-mass-grave",
          "name": "Rajihar Christianbari Mass Grave",
          "nameBn": "রাজিহার খ্রিস্টানবাড়ি গণকবর",
          "location": "Halder Bari, Rajihar, Agailjhara",
          "locationBn": "হালদার বাড়ি, রাজিহার, আগৈলঝাড়া",
          "adm3Pcode": "BGD.001.002.001",
          "upazila": "Agailjhara",
          "upazilaBn": "আগৈলঝাড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.008136,
            "lng": 90.160401
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 7,
          "casualtiesDisplayBn": "৭ জন",
          "casualtiesDisplayEn": "7",
          "date": "1971-06-17",
          "dateDisplayBn": "১৭ জুন ১৯৭১",
          "dateDisplayEn": "17 June 1971",
          "sources": [
            "gyankosh-vol9"
          ]
        },
        {
          "id": "barishal-ketnar-bil-ketnarkola",
          "name": "Ketnar Bil & Ketnarkola Mass Graves",
          "nameBn": "কেতনার বিল ও কেতনারকোলা গণকবর",
          "location": "Ketnar Bil & Ketnarkola (Rajihar / Chengutia), Agailjhara",
          "locationBn": "কেতনার বিল ও কেতনারকোলা (রাজিহার / চেংগুটিয়া), আগৈলঝাড়া",
          "adm3Pcode": "BGD.001.002.001",
          "upazila": "Agailjhara",
          "upazilaBn": "আগৈলঝাড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.97185,
            "lng": 90.15879
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 311,
          "casualtiesDisplayBn": "৩১১+ (গণকবরে চিহ্নিত) থেকে সহস্রাধিক",
          "casualtiesDisplayEn": "311+ in documented pits to 1,000+",
          "date": "1971-05-15",
          "dateDisplayBn": "১ জ্যৈষ্ঠ ১৩৭৮ (মে ১৯৭১)",
          "dateDisplayEn": "Mid-May 1971 (1 Jaishtha 1378)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "barishal-kathira-bazar-killing-field",
          "name": "Kathira Bazar & Church Pond Killing Field",
          "nameBn": "কাঠিরা বাজার বধ্যভূমি",
          "location": "Kathira Bazar and pond in front of Kathira church, Agailjhara",
          "locationBn": "কাঠিরা বাজার ও গির্জার সামনের ডোবা, আগৈলঝাড়া",
          "adm3Pcode": "BGD.001.002.001",
          "upazila": "Agailjhara",
          "upazilaBn": "আগৈলঝাড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.97185,
            "lng": 90.15879
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 45,
          "casualtiesDisplayBn": "৪৫–৪৭ জন (কাঠিরা গ্রামে)",
          "casualtiesDisplayEn": "45–47 (at Kathira)",
          "date": "1971-05-20",
          "dateDisplayBn": "২০ মে ১৯৭১",
          "dateDisplayEn": "20 May 1971",
          "sources": [
            "barishal-field-reports",
            "songramernotebook"
          ]
        },
        {
          "id": "barishal-kalaskathi-killing-field",
          "name": "Kalaskathi Massacre & Killing Field",
          "nameBn": "কলসকাঠী বধ্যভূমি ও গণহত্যা",
          "location": "Kalaskathi Bandar, Bakerganj",
          "locationBn": "কলসকাঠী বন্দর, বাকেরগঞ্জ",
          "adm3Pcode": "BGD.001.002.003",
          "upazila": "Bakerganj",
          "upazilaBn": "বাকেরগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.533843,
            "lng": 90.351526
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 400,
          "casualtiesDisplayBn": "প্রায় ৪০০ জন",
          "casualtiesDisplayEn": "~400",
          "date": "1971-05-28",
          "dateDisplayBn": "২৮ মে ১৯৭১",
          "dateDisplayEn": "28 May 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "barishal-bebaj-massacre",
          "name": "Bebaj Massacre",
          "nameBn": "বেবাজ গণহত্যা ও বধ্যভূমি",
          "location": "Bebaj, Bakerganj",
          "locationBn": "বেবাজ, বাকেরগঞ্জ",
          "adm3Pcode": "BGD.001.002.003",
          "upazila": "Bakerganj",
          "upazilaBn": "বাকেরগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.54032,
            "lng": 90.33222
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 200,
          "casualtiesDisplayBn": "২০০+",
          "casualtiesDisplayEn": "200+",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "barishal-shyampur-killing-field",
          "name": "Shyampur Killing Field",
          "nameBn": "শ্যামপুর বধ্যভূমি",
          "location": "Shyampur, Bakerganj",
          "locationBn": "শ্যামপুর, বাকেরগঞ্জ",
          "adm3Pcode": "BGD.001.002.003",
          "upazila": "Bakerganj",
          "upazilaBn": "বাকেরগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.54032,
            "lng": 90.33222
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 30,
          "casualtiesDisplayBn": "৩০–৪০ জন",
          "casualtiesDisplayEn": "30–40",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "barishal-muladi-patarchar-beltala",
          "name": "Patarchar (Mahilgudi) & Beltala Killing Fields",
          "nameBn": "পাতারচর (মহিলগুদি) ও বেলতলা বধ্যভূমি",
          "location": "Mahilgudi (Patarchar) and Beltala, Muladi municipal area",
          "locationBn": "মহিলগুদি (পাতারচর) ও বেলতলা, মুলাদী পৌর এলাকা",
          "adm3Pcode": "BGD.001.002.009",
          "upazila": "Muladi",
          "upazilaBn": "মুলাদী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.91328,
            "lng": 90.4108
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 70,
          "casualtiesDisplayBn": "৭০ জন (মহিলগুদি ৫০, বেলতলা ২০)",
          "casualtiesDisplayEn": "70 (50 at Mahilgudi, 20 at Beltala)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "barishal-field-reports"
          ]
        },
        {
          "id": "barishal-ujirpur-barakotha-killing-fields",
          "name": "Barakotha & Khatialpara Killing Fields",
          "nameBn": "বরাকোটা ও খাটিয়ালপাড়া বধ্যভূমি",
          "location": "Barakotha Muktijoddha Milan Kendra, Khatialpara, Malikbari & Halder Bari, Ujirpur",
          "locationBn": "বরাকোটা মুক্তিযোদ্ধা মিলন কেন্দ্র, খাটিয়ালপাড়া, মালিকবাড়ি ও হালদার বাড়ি, উজিরপুর",
          "adm3Pcode": "BGD.001.002.010",
          "upazila": "Ujirpur",
          "upazilaBn": "উজিরপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.82378,
            "lng": 90.25056
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 91,
          "casualtiesDisplayBn": "প্রায় ৯১ জন",
          "casualtiesDisplayEn": "~91",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "barishal-field-reports"
          ]
        },
        {
          "id": "barishal-banaripara-gava-killing-fields",
          "name": "Gava & Narerkathi Killing Fields",
          "nameBn": "গাভা ও নরেরকাঠি বধ্যভূমি",
          "location": "Dakshin Gava Narerkathi, Gava Bazar, Bilbari, Baoiner Hat & Ramchandrapur Birmahal, Banaripara",
          "locationBn": "দক্ষিণ গাভা নরেরকাঠি, গাভা বাজার, বিলবাড়ি, বাওইনের হাট ও রামচন্দ্রপুর বীরমহল, বানারীপাড়া",
          "adm3Pcode": "BGD.001.002.004",
          "upazila": "Banaripara",
          "upazilaBn": "বানারীপাড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.78349,
            "lng": 90.15941
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 227,
          "casualtiesDisplayBn": "২২৭+",
          "casualtiesDisplayEn": "227+",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "barishal-field-reports"
          ]
        },
        {
          "id": "barishal-mehendiganj-badirpur-pul",
          "name": "Badirpur Pul, Girls' School Khal & Thana Khal Killing Fields",
          "nameBn": "বদিরপুর পুল, বালিকা বিদ্যালয় খাল ও থানা খাল বধ্যভূমি",
          "location": "Badirpur Bridge, Girls' School canal mouth & Thana Khal, Mehendiganj",
          "locationBn": "বদিরপুর পুল, বালিকা বিদ্যালয় সংলগ্ন খালের মুখ ও থানা খাল, মেহেন্দিগঞ্জ",
          "adm3Pcode": "BGD.001.002.008",
          "upazila": "Mehendiganj",
          "upazilaBn": "মেহেন্দিগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.82326,
            "lng": 90.5276
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক (১৯ ডিসেম্বর শত শত নরকঙ্কাল উদ্ধার)",
          "casualtiesDisplayEn": "Hundreds (hundreds of skeletons recovered 19 Dec 1971)",
          "date": "1971-05",
          "dateDisplayBn": "মে – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "May – December 1971",
          "sources": [
            "barishal-field-reports"
          ]
        }
      ]
    },
    {
      "id": 40,
      "adm2Pcode": "BGD.004.001",
      "bbsCode": "BD4001",
      "adm1Pcode": "BGD.004",
      "name": "Bagerhat",
      "nameBn": "বাগেরহাট",
      "division": "Khulna",
      "divisionBn": "খুলনা",
      "centroid": {
        "lng": 89.72955,
        "lat": 22.59345
      },
      "siteCount": 16,
      "enrichedCount": 15,
      "sites": [
        {
          "id": "bagerhat-dakra-massacre",
          "name": "Dakra Massacre",
          "nameBn": "ডাকরা গণহত্যা",
          "location": "Rampal",
          "locationBn": "রামপাল",
          "adm3Pcode": "BGD.004.001.008",
          "upazila": "Rampal",
          "upazilaBn": "রামপাল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.58127,
            "lng": 89.6723
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 646,
          "casualtiesDisplayBn": "৬৪৬+ (প্রায় ২০০ কালীবাড়ি গণকবরে)",
          "casualtiesDisplayEn": "646+ (~200 buried at Kalibari)",
          "date": "1971-05-21",
          "dateDisplayBn": "২১ মে ১৯৭১",
          "dateDisplayEn": "21 May 1971",
          "note": "Thousands killed",
          "sources": [
            "sarkar-ekattorer-bagerhat"
          ]
        },
        {
          "id": "bagerhat-chitalmari-killing-field",
          "name": "Chitalmari Killing Field",
          "nameBn": "চিতলমারী বধ্যভূমি",
          "location": "Chitalmari Bazar",
          "locationBn": "চিতলমারী বাজার",
          "adm3Pcode": "BGD.004.001.002",
          "upazila": "Chitalmari",
          "upazilaBn": "চিতলমারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.78823,
            "lng": 89.87858
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 25,
          "casualtiesDisplayBn": "২৫–৩০ জন (সূত্রভেদে ভিন্নমত)",
          "casualtiesDisplayEn": "25–30 (disputed across sources)",
          "date": "1971-05",
          "dateDisplayBn": "মে ও ২০ জুন ১৯৭১",
          "dateDisplayEn": "May & 20 June 1971",
          "sources": [
            "mia-bagerhater-itihas-v2",
            "sarkar-ekattorer-bagerhat"
          ]
        },
        {
          "id": "bagerhat-morelganj-killing-field",
          "name": "Morelganj Killing Field",
          "nameBn": "মোড়েলগঞ্জ বধ্যভূমি",
          "location": "Morelganj Bazar and Ferry Ghat",
          "locationBn": "মোড়েলগঞ্জ বাজার ও ফেরিঘাট",
          "adm3Pcode": "BGD.004.001.007",
          "upazila": "Morelganj",
          "upazilaBn": "মোড়েলগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.45165,
            "lng": 89.85512
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "bagerhat-kachua-killing-field",
          "name": "Kachua Killing Field",
          "nameBn": "কচুয়া বধ্যভূমি",
          "location": "Kachua",
          "locationBn": "কচুয়া",
          "adm3Pcode": "BGD.004.001.004",
          "upazila": "Kachua",
          "upazilaBn": "কচুয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.64994,
            "lng": 89.88024
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 12,
          "casualtiesDisplayBn": "বহু নিরস্ত্র মানুষ (১২ জন চিহ্নিত)",
          "casualtiesDisplayEn": "Numerous civilians (12 identified)",
          "date": "1971-08-27",
          "dateDisplayBn": "২৭ আগস্ট – ডিসেম্বর ১৯৭১ (বিশেষত ২২ নভেম্বর)",
          "dateDisplayEn": "27 August – December 1971 (notably 22 November)",
          "sources": [
            "gyankosh-vol7",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "bagerhat-hoglabunia-mass-grave",
          "name": "Hoglabunia Mass Grave",
          "nameBn": "হোগলাবুনিয়া গণকবর",
          "location": "Boro Badura village, Hoglabunia Union, Morelganj",
          "locationBn": "বড় বাদুরা গ্রাম, হোগলাবুনিয়া ইউনিয়ন, মোড়েলগঞ্জ",
          "adm3Pcode": "BGD.004.001.007",
          "upazila": "Morelganj",
          "upazilaBn": "মোড়েলগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.45165,
            "lng": 89.85512
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 8,
          "casualtiesDisplayBn": "৮ জন",
          "casualtiesDisplayEn": "8",
          "date": "1971-07",
          "dateDisplayBn": "জুলাই ১৯৭১ (প্রথম দিকে)",
          "dateDisplayEn": "Early July 1971",
          "sources": [
            "gyankosh-vol10"
          ]
        },
        {
          "id": "bagerhat-mongla-harbour-jetty",
          "name": "Harbour Jetty (Ismail's Jetty) Killing Field",
          "nameBn": "হারবার জেটি (ইসমাইলের জেটি) বধ্যভূমি",
          "location": "Signal Tower area near Naval Gate, east bank of Pashur River, Mongla Port",
          "locationBn": "নৌবাহিনী গেট সংলগ্ন সিগনাল টাওয়ার এলাকা, পশুর নদীর পূর্বতীর, মংলা বন্দর",
          "adm3Pcode": "BGD.004.001.006",
          "upazila": "Mongla",
          "upazilaBn": "মোংলা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.46792,
            "lng": 89.60401
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 1000,
          "casualtiesDisplayBn": "কয়েক হাজার (প্রত্যক্ষদর্শী মতে)",
          "casualtiesDisplayEn": "Several thousand (per survivor account)",
          "date": "1971-04-25",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১ (বিশেষত ২৫ এপ্রিল ও ৩০ অক্টোবর)",
          "dateDisplayEn": "April – December 1971 (notably 25 April & 30 October)",
          "sources": [
            "gyankosh-vol10",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "bagerhat-mongla-bagerhat-jetty",
          "name": "Bagerhat Jetty Killing Field",
          "nameBn": "বাগেরহাট জেটি বধ্যভূমি",
          "location": "Madrasa Road, Mongla Port Pourashava (opposite Bangladesh Krishi Bank)",
          "locationBn": "মাদ্রাসা রোড, মংলা বন্দর পৌরসভা (বাংলাদেশ কৃষি ব্যাংকের সামনে)",
          "adm3Pcode": "BGD.004.001.006",
          "upazila": "Mongla",
          "upazilaBn": "মোংলা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.46792,
            "lng": 89.60401
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 100,
          "casualtiesDisplayBn": "প্রায় ১০০ জন",
          "casualtiesDisplayEn": "~100",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "bagerhat-chulkathi-killing-field",
          "name": "Chulkathi Bazar Killing Field",
          "nameBn": "চুলকাঠি বাজার বধ্যভূমি",
          "location": "Chulkathi Bazar wooden bridge, Bagerhat Sadar",
          "locationBn": "চুলকাঠি বাজার কাঠের ব্রিজ, বাগেরহাট সদর",
          "adm3Pcode": "BGD.004.001.001",
          "upazila": "Bagerhat Sadar",
          "upazilaBn": "বাগেরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.690896,
            "lng": 89.649261
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 11,
          "casualtiesDisplayBn": "১১+ জন (চিহ্নিত ১১ জন)",
          "casualtiesDisplayEn": "11+ (11 identified)",
          "date": "1971-10-14",
          "dateDisplayBn": "১৪ অক্টোবর ১৯৭১ (ও অক্টোবরজুড়ে)",
          "dateDisplayEn": "14 October 1971 (and throughout October)",
          "sources": [
            "gyankosh-vol3"
          ]
        },
        {
          "id": "bagerhat-rampal-dakbangla-ghat",
          "name": "Rampal Dakbangla Ghat Killing Field",
          "nameBn": "রামপাল ডাকবাংলো ঘাট বধ্যভূমি",
          "location": "River ghat in front of Rampal Upazila Dakbangla",
          "locationBn": "রামপাল উপজেলা সদরের ডাকবাংলোর সামনের নদীর ঘাট",
          "adm3Pcode": "BGD.004.001.008",
          "upazila": "Rampal",
          "upazilaBn": "রামপাল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.58127,
            "lng": 89.6723
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 5,
          "casualtiesDisplayBn": "বহু মানুষ (১৫ অক্টোবর ৫ জন চিহ্নিত)",
          "casualtiesDisplayEn": "Numerous victims (5 named on 15 October)",
          "date": "1971-10-15",
          "dateDisplayBn": "১৫ অক্টোবর ১৯৭১ (ও মুক্তিযুদ্ধজুড়ে)",
          "dateDisplayEn": "15 October 1971 (and ongoing)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "regional-history-bd"
          ]
        },
        {
          "id": "bagerhat-mansa-bahirdia-killing-field",
          "name": "Mansa-Bahirdia Massacre & Killing Field",
          "nameBn": "মানসা গণহত্যা ও বধ্যভূমি",
          "location": "Bahirdia-Mansa Union Parishad compound, Fakirhat",
          "locationBn": "৫নং বাহিরদিয়া-মানসা ইউনিয়ন পরিষদ চত্বর, ফকিরহাট",
          "adm3Pcode": "BGD.004.001.003",
          "upazila": "Fakirhat",
          "upazilaBn": "ফকিরহাট",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.794257,
            "lng": 89.673533
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 9,
          "casualtiesDisplayBn": "৯ জন (৭ জন স্কুলশিক্ষকসহ)",
          "casualtiesDisplayEn": "9 (including 7 schoolteachers)",
          "date": "1971-08-25",
          "dateDisplayBn": "২৫ আগস্ট ১৯৭১",
          "dateDisplayEn": "25 August 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "bagerhat-maghia-killing-field",
          "name": "Maghia Killing Field",
          "nameBn": "মঘিয়া বধ্যভূমি ও গণহত্যা",
          "location": "Canal bank at Maghia village (3 km NW of Kachua)",
          "locationBn": "মঘিয়া গ্রামের খালপাড় (কচুয়া থেকে ৩ কিমি উত্তর-পশ্চিমে)",
          "adm3Pcode": "BGD.004.001.004",
          "upazila": "Kachua",
          "upazilaBn": "কচুয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.676669,
            "lng": 89.915671
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 15,
          "casualtiesDisplayBn": "১৫–৩০ জন",
          "casualtiesDisplayEn": "15–30",
          "date": "1971-10-15",
          "dateDisplayBn": "১৫ অক্টোবর ১৯৭১ (২৮ আশ্বিন ১৩৭৮)",
          "dateDisplayEn": "15 October 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "sarkar-ekattorer-bagerhat"
          ]
        },
        {
          "id": "bagerhat-sadar-dakbangla-daratana",
          "name": "Bagerhat Dakbangla & Daratana Ghat Killing Fields",
          "nameBn": "বাগেরহাট ডাকবাংলো ও দড়াটানা ঘাট বধ্যভূমি",
          "location": "Bagerhat Dakbangla Ghat, Rasik Pramanik Building, Mozam Doctor's Chamber Ghat & WAPDA Rest House",
          "locationBn": "বাগেরহাট ডাকবাংলো ঘাট, রসিক প্রামাণিকের ভবন, মোজাম ডাক্তারের ঘাট ও ওয়াপদা রেস্ট হাউস",
          "adm3Pcode": "BGD.004.001.001",
          "upazila": "Bagerhat Sadar",
          "upazilaBn": "বাগেরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.68234,
            "lng": 89.77681
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 50,
          "casualtiesDisplayBn": "৫০+ (২৪ এপ্রিল) ও অসংখ্য পরবর্তী হত্যাকাণ্ড",
          "casualtiesDisplayEn": "50+ on 24 April plus numerous ongoing executions",
          "date": "1971-04-24",
          "dateDisplayBn": "২৪ এপ্রিল – ১৭ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "24 April – 17 December 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "bagerhat-depara-killing-field",
          "name": "Depara Killing Field",
          "nameBn": "দেপাড়া বধ্যভূমি",
          "location": "Depara, Gotapara Union, Bagerhat Sadar",
          "locationBn": "দেপাড়া, গোটাপাড়া ইউনিয়ন, বাগেরহাট সদর",
          "adm3Pcode": "BGD.004.001.001",
          "upazila": "Bagerhat Sadar",
          "upazilaBn": "বাগেরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.68234,
            "lng": 89.77681
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অনির্ধারিত",
          "casualtiesDisplayEn": "Unspecified",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "daily-sangbad-1993-12-13"
          ]
        },
        {
          "id": "bagerhat-kandapara-bazar-killing-field",
          "name": "Kandapara Bazar Killing Field",
          "nameBn": "কান্দাপাড়া বাজার বধ্যভূমি",
          "location": "Kandapara Bazar on Bagerhat–Chitalmari road, Kachua",
          "locationBn": "কান্দাপাড়া বাজার, বাগেরহাট-চিতলমারী সড়ক, কচুয়া",
          "adm3Pcode": "BGD.004.001.004",
          "upazila": "Kachua",
          "upazilaBn": "কচুয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.64994,
            "lng": 89.88024
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 19,
          "casualtiesDisplayBn": "১৯–২৫ জন",
          "casualtiesDisplayEn": "19–25",
          "date": "1971-06-18",
          "dateDisplayBn": "১৮ জুন ১৯৭১",
          "dateDisplayEn": "18 June 1971",
          "sources": [
            "mia-bagerhater-itihas-v2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddhe-kachua-1999",
            "sarkar-ekattorer-bagerhat"
          ]
        },
        {
          "id": "bagerhat-bogi-massacre",
          "name": "Bogi Massacre",
          "nameBn": "বগী গণহত্যা",
          "location": "Near Bogi Port and Gabtala Sluicegate, Sharankhola",
          "locationBn": "বগী বন্দর ও গাবতলা স্লুইসগেট সংলগ্ন এলাকা, শরণখোলা",
          "adm3Pcode": "BGD.004.001.009",
          "upazila": "Sharankhola",
          "upazilaBn": "শরণখোলা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.223306,
            "lng": 89.830017
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 5,
          "casualtiesDisplayBn": "৫ জন",
          "casualtiesDisplayEn": "5",
          "date": "1971-10-21",
          "dateDisplayBn": "২১ অক্টোবর ১৯৭১",
          "dateDisplayEn": "21 October 1971",
          "sources": [
            "sarkar-ekattorer-bagerhat"
          ]
        },
        {
          "id": "bagerhat-shakharikathi-massacre",
          "name": "Shakharikathi Massacre & Mass Grave",
          "nameBn": "শাখারীকাঠি গণহত্যা ও গণকবর",
          "location": "Shakharikathi Hat & Bishkhali canal bank (Ramchandrapur), Kachua",
          "locationBn": "শাখারীকাঠি হাট ও বিষখালী খালপাড় (রামচন্দ্রপুর), কচুয়া",
          "adm3Pcode": "BGD.004.001.004",
          "upazila": "Kachua",
          "upazilaBn": "কচুয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.64994,
            "lng": 89.88024
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 42,
          "casualtiesDisplayBn": "৪২+ (৮২ জনকে বেঁধে গুলি করা হয়)",
          "casualtiesDisplayEn": "42+ buried (82 bound and fired upon)",
          "date": "1971-11-05",
          "dateDisplayBn": "৫ নভেম্বর ১৯৭১",
          "dateDisplayEn": "5 November 1971",
          "sources": [
            "mia-bagerhater-itihas-v2",
            "biswas-2000",
            "hasan-2001",
            "sarkar-ekattorer-bagerhat"
          ]
        }
      ]
    },
    {
      "id": 41,
      "adm2Pcode": "BGD.002.001",
      "bbsCode": "BD2003",
      "adm1Pcode": "BGD.002",
      "name": "Bandarban",
      "nameBn": "বান্দরবান",
      "division": "Chattogram",
      "divisionBn": "চট্টগ্রাম",
      "centroid": {
        "lng": 92.39398,
        "lat": 21.68666
      },
      "siteCount": 1,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "bandarban-ruma-and-rowangchhari",
          "name": "Ruma and Rowangchhari",
          "nameBn": "রুমা ও রোয়াংছড়ি",
          "location": "Banks of Sangu River",
          "locationBn": "সাঙ্গু নদীর তীর",
          "adm3Pcode": "BGD.002.001.006",
          "upazila": "Ruma",
          "upazilaBn": "রুমা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.04927,
            "lng": 92.40925
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 42,
      "adm2Pcode": "BGD.002.002",
      "bbsCode": "BD2012",
      "adm1Pcode": "BGD.002",
      "name": "Brahmanbaria",
      "nameBn": "ব্রাহ্মণবাড়িয়া",
      "division": "Chattogram",
      "divisionBn": "চট্টগ্রাম",
      "centroid": {
        "lng": 91.10736,
        "lat": 23.95697
      },
      "siteCount": 34,
      "enrichedCount": 34,
      "sites": [
        {
          "id": "brahmanbaria-kurulia-khal",
          "name": "Kurulia Khal Killing Field",
          "nameBn": "কুরুলিয়া খাল বধ্যভূমি",
          "location": "Kautali, Kurulia Khal bank, Brahmanbaria Pourashava",
          "locationBn": "কাউতলী, কুরুলিয়া খালের পাড়, ব্রাহ্মণবাড়িয়া পৌরসভা",
          "adm3Pcode": "BGD.002.002.004",
          "upazila": "Brahmanbaria Sadar",
          "upazilaBn": "ব্রাহ্মণবাড়িয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.90878,
            "lng": 91.1272
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 40,
          "casualtiesDisplayBn": "৪০ জন",
          "casualtiesDisplayEn": "40",
          "date": "1971-12-06",
          "dateDisplayBn": "৬ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "6 December 1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "joydul-muktijuddhe-brahmanbaria",
            "daily-bangla-1972-02-26",
            "daily-purbodesh-1972-01-17",
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-poirtola-killing-field",
          "name": "Poirtola Killing Field & Mass Grave",
          "nameBn": "পৈরতলা বধ্যভূমি ও গণকবর",
          "location": "Dakshin Poirtola, adjacent to the railway bridge, Brahmanbaria Pourashava",
          "locationBn": "দক্ষিণ পৈরতলা, রেল সেতু সংলগ্ন, ব্রাহ্মণবাড়িয়া পৌরসভা",
          "adm3Pcode": "BGD.002.002.004",
          "upazila": "Brahmanbaria Sadar",
          "upazilaBn": "ব্রাহ্মণবাড়িয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.968961,
            "lng": 91.101202
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 7,
          "casualties": 300,
          "casualtiesDisplayBn": "কয়েক শত থেকে সহস্রাধিক (সূত্রভেদে)",
          "casualtiesDisplayEn": "Several hundred to thousands (varies by source)",
          "date": "1971-11-20",
          "dateDisplayBn": "২০ নভেম্বর ১৯৭১ (ঈদুল ফিতর ও মুক্তিযুদ্ধজুড়ে)",
          "dateDisplayEn": "20 November 1971 (Eid-ul-Fitr & ongoing)",
          "sources": [
            "gyankosh-vol6",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "joydul-muktijuddhe-brahmanbaria",
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-ashuganj-killing-field",
          "name": "Ashuganj Silo Torture Camp & Killing Field",
          "nameBn": "আশুগঞ্জ সাইলো বধ্যভূমি",
          "location": "Ashuganj Silo compound and banks of the Meghna River",
          "locationBn": "আশুগঞ্জ সাইলো সংলগ্ন এলাকা ও মেঘনা নদীর তীর",
          "adm3Pcode": "BGD.002.002.005",
          "upazila": "Ashuganj",
          "upazilaBn": "আশুগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.0369,
            "lng": 91.01031
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 200,
          "casualtiesDisplayBn": "শত শত নিহত (৮০–৯০ নারী নির্যাতিত)",
          "casualtiesDisplayEn": "Hundreds killed (80–90 women tortured)",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April – December 1971",
          "sources": [
            "gyankosh-vol10",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "brahmanbaria-akhaura-killing-field",
          "name": "Akhaura (Gangasagar & Khorompur) Killing Field",
          "nameBn": "আখাউড়া (গঙ্গাসাগর ও খড়মপুর) বধ্যভূমি",
          "location": "Western bank of Gangasagar (Mogra) and adjacent Khorompur Mazar, Akhaura",
          "locationBn": "গঙ্গাসাগরের পশ্চিম পাড় (মোগড়া) ও খড়মপুর মাজার সংলগ্ন, আখাউড়া",
          "adm3Pcode": "BGD.002.002.001",
          "upazila": "Akhaura",
          "upazilaBn": "আখাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.831543,
            "lng": 91.197719
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 36,
          "casualtiesDisplayBn": "৩৬–৪২ জন (সূত্রভেদে)",
          "casualtiesDisplayEn": "36–42 (varies by source)",
          "date": "1971-09",
          "dateDisplayBn": "সেপ্টেম্বর ১৯৭১ (ও মুক্তিযুদ্ধজুড়ে)",
          "dateDisplayEn": "September 1971 (and ongoing)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-sultanpur-torture-killing-field",
          "name": "Sultanpur Torture Center & Killing Field",
          "nameBn": "সুলতানপুর নির্যাতনকেন্দ্র ও বধ্যভূমি",
          "location": "Sultanpur High School & Union Parishad area, Cumilla–Sylhet Highway",
          "locationBn": "সুলতানপুর হাইস্কুল ও ইউনিয়ন পরিষদ এলাকা, কুমিল্লা–সিলেট মহাসড়ক",
          "adm3Pcode": "BGD.002.002.004",
          "upazila": "Brahmanbaria Sadar",
          "upazilaBn": "ব্রাহ্মণবাড়িয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.90878,
            "lng": 91.1272
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 99,
          "casualtiesDisplayBn": "কমপক্ষে ৯৯+ জন (নয় মাসে বহু অজ্ঞাতনামা)",
          "casualtiesDisplayEn": "At least 99+ documented (many more over 9 months)",
          "date": "1971-04-15",
          "dateDisplayBn": "১৫ এপ্রিল – নভেম্বর ১৯৭১ (বিশেষত ৩১ অক্টোবর)",
          "dateDisplayEn": "15 April – November 1971 (notably 31 October)",
          "sources": [
            "gyankosh-vol10"
          ]
        },
        {
          "id": "brahmanbaria-ujanisar-bridge-killing-field",
          "name": "Ujanisar Bridge Killing Field",
          "nameBn": "উজানিসার ব্রিজ বধ্যভূমি",
          "location": "Ujanisar Bridge over Titas River (Cumilla–Sylhet Highway), Brahmanbaria Sadar",
          "locationBn": "উজানিসার ব্রিজ, তিতাস নদী (কুমিল্লা–সিলেট মহাসড়ক), ব্রাহ্মণবাড়িয়া সদর",
          "adm3Pcode": "BGD.002.002.004",
          "upazila": "Brahmanbaria Sadar",
          "upazilaBn": "ব্রাহ্মণবাড়িয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.90878,
            "lng": 91.1272
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 1000,
          "casualtiesDisplayBn": "কয়েক হাজার (আগস্টের অ্যাম্বুশে ~৫০ মুক্তিযোদ্ধা)",
          "casualtiesDisplayEn": "Several thousand (~50 freedom fighters in Aug ambush)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল – নভেম্বর ১৯৭১ (বিশেষত আগস্ট ও সেপ্টেম্বর)",
          "dateDisplayEn": "April – November 1971 (notably August & September)",
          "sources": [
            "gyankosh-vol1"
          ]
        },
        {
          "id": "brahmanbaria-datiara-killing-field",
          "name": "Datiara Killing Field",
          "nameBn": "দাতিয়ারা বধ্যভূমি",
          "location": "Datiara, Brahmanbaria Pourashava, Brahmanbaria Sadar",
          "locationBn": "দাতিয়ারা, ব্রাহ্মণবাড়িয়া পৌরসভা, ব্রাহ্মণবাড়িয়া সদর",
          "adm3Pcode": "BGD.002.002.004",
          "upazila": "Brahmanbaria Sadar",
          "upazilaBn": "ব্রাহ্মণবাড়িয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.90878,
            "lng": 91.1272
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 12,
          "casualtiesDisplayBn": "বহু নিহত (১২ জনের লাশ উদ্ধার; কোনো কোনো গর্তে ১৫–২০ কঙ্কাল)",
          "casualtiesDisplayEn": "Many killed (12 exhumed & identified; 15–20 skeletons in some pits)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (৪ মার্চ ১৯৭২ লাশ উদ্ধার)",
          "dateDisplayEn": "1971 (exhumed 4 March 1972)",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "joydul-muktijuddhe-brahmanbaria",
            "daily-bangla-1972-02-26"
          ]
        },
        {
          "id": "brahmanbaria-wapda-killing-field",
          "name": "Brahmanbaria WAPDA Killing Field",
          "nameBn": "ব্রাহ্মণবাড়িয়া ওয়াপদা বধ্যভূমি",
          "location": "WAPDA Camp & southern compound, Brahmanbaria Sadar",
          "locationBn": "ওয়াপদা ক্যাম্প ও দক্ষিণ পাশের এলাকা, ব্রাহ্মণবাড়িয়া সদর",
          "adm3Pcode": "BGD.002.002.004",
          "upazila": "Brahmanbaria Sadar",
          "upazilaBn": "ব্রাহ্মণবাড়িয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.90878,
            "lng": 91.1272
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 2,
          "casualtiesDisplayBn": "বহু নিহত (২ জন চিহ্নিত)",
          "casualtiesDisplayEn": "Numerous detainees (2 identified)",
          "date": "1971-08-10",
          "dateDisplayBn": "১০ আগস্ট ১৯৭১ (ও মুক্তিযুদ্ধজুড়ে)",
          "dateDisplayEn": "10 August 1971 (and ongoing)",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "joydul-muktijuddhe-brahmanbaria",
            "daily-bangla-1972-02-26"
          ]
        },
        {
          "id": "brahmanbaria-college-killing-field",
          "name": "Brahmanbaria College Killing Field",
          "nameBn": "ব্রাহ্মণবাড়িয়া মহাবিদ্যালয় বধ্যভূমি",
          "location": "Brahmanbaria College campus & adjacent Dana Mia's house (later Food Office)",
          "locationBn": "ব্রাহ্মণবাড়িয়া কলেজ প্রাঙ্গণ ও পশ্চিম পাশের দানা মিয়ার বাড়ি (ফুড অফিস)",
          "adm3Pcode": "BGD.002.002.004",
          "upazila": "Brahmanbaria Sadar",
          "upazilaBn": "ব্রাহ্মণবাড়িয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.966921,
            "lng": 91.112486
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "বহু নিরস্ত্র মানুষ",
          "casualtiesDisplayEn": "Numerous detainees",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook",
            "biswas-2000",
            "hasan-2001",
            "daily-bangla-1972-02-26"
          ]
        },
        {
          "id": "brahmanbaria-bijeshwar-mass-grave",
          "name": "Bijeshwar Massacre & Mass Grave",
          "nameBn": "বিজেশ্বর গণহত্যা ও গণকবর",
          "location": "West of Bijeshwar Bazar beside the graveyard, Brahmanbaria Sadar",
          "locationBn": "বিজেশ্বর বাজারের পশ্চিমে কবরস্থানের পাশে, ব্রাহ্মণবাড়িয়া সদর",
          "adm3Pcode": "BGD.002.002.004",
          "upazila": "Brahmanbaria Sadar",
          "upazilaBn": "ব্রাহ্মণবাড়িয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.90878,
            "lng": 91.1272
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 7,
          "casualtiesDisplayBn": "৭ জন",
          "casualtiesDisplayEn": "7",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-dariapur-mass-grave",
          "name": "Dariapur Massacre & Mass Grave",
          "nameBn": "দাড়িয়াপুর গণহত্যা ও গণকবর",
          "location": "Dariapur, Brahmanbaria Pourashava, Brahmanbaria Sadar",
          "locationBn": "দাড়িয়াপুর, ব্রাহ্মণবাড়িয়া পৌরসভা, ব্রাহ্মণবাড়িয়া সদর",
          "adm3Pcode": "BGD.002.002.004",
          "upazila": "Brahmanbaria Sadar",
          "upazilaBn": "ব্রাহ্মণবাড়িয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.90878,
            "lng": 91.1272
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 3,
          "casualtiesDisplayBn": "৩ জন (ও সদরের আশপাশে বহু অজ্ঞাত শহীদ)",
          "casualtiesDisplayEn": "3 (plus scattered martyr graves in Sadar)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-mohiuddin-nagar-mass-grave",
          "name": "Mohiuddin Nagar Martyrs' Mass Grave",
          "nameBn": "মহিউদ্দিন নগর গণকবর",
          "location": "Mohiuddin Nagar Bridge, Sultanpur Union, Brahmanbaria Sadar",
          "locationBn": "মহিউদ্দিন নগর পুল সংলগ্ন, সুলতানপুর, ব্রাহ্মণবাড়িয়া সদর",
          "adm3Pcode": "BGD.002.002.004",
          "upazila": "Brahmanbaria Sadar",
          "upazilaBn": "ব্রাহ্মণবাড়িয়া সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.885629,
            "lng": 91.13469
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 5,
          "casualtiesDisplayBn": "৫ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "5 freedom fighters",
          "date": "1971-10",
          "dateDisplayBn": "অক্টোবর ১৯৭১",
          "dateDisplayEn": "October 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-kalachhara-bijoynagar-mass-graves",
          "name": "Kalachhara Tea Garden & Bijoynagar Mass Graves",
          "nameBn": "কালাছড়া চা বাগান ও বিজয়নগর গণকবরসমূহ",
          "location": "Kalachhara Tea Garden (Bishnupur), Paharpur, Aulia Bazar & Chandura Dakbangla, Bijoynagar",
          "locationBn": "কালাছড়া চা বাগান (বিষ্ণুপুর), পাহাড়পুর, আউলিয়া বাজার ও চান্দুরা ডাকবাংলো, বিজয়নগর",
          "adm3Pcode": "BGD.002.002.003",
          "upazila": "Bijoynagar",
          "upazilaBn": "বিজয়নগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.97046,
            "lng": 91.21935
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 5,
          "casualtiesDisplayBn": "কালাছড়ায় ৩ জনসহ বিজয়নগরে আরও একাধিক গণকবর",
          "casualtiesDisplayEn": "3 at Kalachhara plus multiple graves across Bijoynagar",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "brahmanbaria-uttar-singarbil-mass-grave",
          "name": "Uttar Singarbil Bazar Mass Grave",
          "nameBn": "উত্তর সিঙ্গারবিল বাজার গণকবর",
          "location": "Uttar Singarbil Bazar, Singarbil Union, Bijoynagar",
          "locationBn": "উত্তর সিঙ্গারবিল বাজার, সিঙ্গারবিল ইউনিয়ন, বিজয়নগর",
          "adm3Pcode": "BGD.002.002.003",
          "upazila": "Bijoynagar",
          "upazilaBn": "বিজয়নগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.97046,
            "lng": 91.21935
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-lalpur-mass-grave",
          "name": "Lalpur Mass Grave",
          "nameBn": "লালপুর গণকবর",
          "location": "Lalpur, Purba Sharifpur, Ashuganj",
          "locationBn": "লালপুর, পূর্ব শরীফপুর, আশুগঞ্জ",
          "adm3Pcode": "BGD.002.002.005",
          "upazila": "Ashuganj",
          "upazilaBn": "আশুগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.988698,
            "lng": 91.025551
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-senarbadi-mass-grave",
          "name": "Senarbadi Border Mass Grave",
          "nameBn": "সেনারবাদী গণকবর",
          "location": "Senarbadi, ~20 yards south of Pillar 2021 (IS Bangla), south of Akhaura–Agartala checkpost",
          "locationBn": "সেনারবাদী, ২০২১ আইএস বাংলা পিলারের দক্ষিণে (আখাউড়া–আগরতলা চেকপোস্ট সংলগ্ন)",
          "adm3Pcode": "BGD.002.002.001",
          "upazila": "Akhaura",
          "upazilaBn": "আখাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.840394,
            "lng": 91.252444
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু অজ্ঞাতনামা শহীদ",
          "casualtiesDisplayEn": "Numerous unidentified martyrs",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "brahmanbaria-nilkhad-mass-grave",
          "name": "Nilkhad Massacre & Mass Grave",
          "nameBn": "নিলখাদ গণহত্যা ও গণকবর",
          "location": "East side of Nilkhad village along Colonel Bazar Road, Akhaura",
          "locationBn": "নিলখাদ গ্রামের পূর্ব পাড়ে কর্নেল বাজার সড়কের পাশে, আখাউড়া",
          "adm3Pcode": "BGD.002.002.001",
          "upazila": "Akhaura",
          "upazilaBn": "আখাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.86812,
            "lng": 91.20888
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 5,
          "casualtiesDisplayBn": "৫ জন",
          "casualtiesDisplayEn": "5",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "brahmanbaria-moniondo-railway-bridge",
          "name": "Moniondo Railway Bridge & Aziz Sardar Bari Mass Graves",
          "nameBn": "মনিয়ন্দ রেলওয়ে ব্রিজ ও আজিজ সর্দারের বাড়ি বধ্যভূমি",
          "location": "West side of Moniondo Railway Bridge & Uttar Moniondo Aziz Sardar Bari, Akhaura",
          "locationBn": "মনিয়ন্দ রেলওয়ে ব্রিজের পশ্চিম পাশে ও উত্তর মনিয়ন্দ আজিজ সর্দারের বাড়ি, আখাউড়া",
          "adm3Pcode": "BGD.002.002.001",
          "upazila": "Akhaura",
          "upazilaBn": "আখাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.86812,
            "lng": 91.20888
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 203,
          "casualtiesDisplayBn": "প্রায় ২০০+ জন (মনিয়ন্দ ব্রিজে ~২০০ ও আজিজ সর্দারের বাড়িতে ৩)",
          "casualtiesDisplayEn": "~203 (~200 at Moniondo Railway Bridge + 3 at Aziz Sardar Bari)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "brahmanbaria-narayanpur-bridge-massacre",
          "name": "Narayanpur Bridge Massacre & Mass Grave",
          "nameBn": "নারায়ণপুর ব্রিজ গণহত্যা ও গণকবর",
          "location": "Narayanpur Bridge, Akhaura South Union (and Durgapur, Akhaura North), Akhaura",
          "locationBn": "নারায়ণপুর ব্রিজ, আখাউড়া (দক্ষিণ) ও দুর্গাপুর (উত্তর), আখাউড়া",
          "adm3Pcode": "BGD.002.002.001",
          "upazila": "Akhaura",
          "upazilaBn": "আখাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.86812,
            "lng": 91.20888
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 27,
          "casualtiesDisplayBn": "নারায়ণপুর ব্রিজে ২৭ জন (৭ নারীসহ) ও দুর্গাপুরে আরও বহু শহীদ",
          "casualtiesDisplayEn": "27+ (27 incl. 7 women at Narayanpur Bridge + additional victims at Durgapur)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১ (ও মুক্তিযুদ্ধজুড়ে)",
          "dateDisplayEn": "April 1971 (and ongoing)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-tantor-dharkhar-mass-graves",
          "name": "Tantor Bridge & Dharkhar Mass Graves",
          "nameBn": "তন্তর ব্রিজ ও ধরখার গণকবর",
          "location": "Southwest of Tantor Bridge & Gauranga Karmakar's pond south of Dharkhar, Akhaura",
          "locationBn": "তন্তর ব্রিজের দক্ষিণ-পশ্চিম পাশে ও ধরখার দক্ষিণে গৌরাঙ্গ কর্মকারের পুকুরপাড়, আখাউড়া",
          "adm3Pcode": "BGD.002.002.001",
          "upazila": "Akhaura",
          "upazilaBn": "আখাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.86812,
            "lng": 91.20888
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 6,
          "casualtiesDisplayBn": "৬ জন (তন্তর ব্রিজে ৩ মুক্তিযোদ্ধা ও ধরখারে ৩ বেসামরিক)",
          "casualtiesDisplayEn": "6 (3 freedom fighters at Tantor Bridge & 3 civilians at Dharkhar)",
          "date": "1971-08",
          "dateDisplayBn": "আগস্ট – সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "August – September 1971",
          "sources": [
            "songramernotebook",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "brahmanbaria-hariabaha-killing-field",
          "name": "Hariabaha Killing Field & Mass Grave",
          "nameBn": "হরিয়াবহ বধ্যভূমি ও গণকবর",
          "location": "Hariabaha & Chandidwar (southern moth, Yunus Khan's & Sona Mia's houses), Gopinathpur, Kasba",
          "locationBn": "হরিয়াবহ ও চণ্ডিদ্বার (দক্ষিণের মঠ, ইউনুছ খাঁ ও সোনা মিয়ার বাড়ি), গোপীনাথপুর, কসবা",
          "adm3Pcode": "BGD.002.002.006",
          "upazila": "Kasba",
          "upazilaBn": "কসবা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.74672,
            "lng": 91.14589
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 1000,
          "casualtiesDisplayBn": "সহস্রাধিক",
          "casualtiesDisplayEn": "1,000+",
          "date": "1971-06",
          "dateDisplayBn": "জুন – নভেম্বর ১৯৭১ (পাঁচ মাসব্যাপী)",
          "dateDisplayEn": "June – November 1971 (5-month period)",
          "sources": [
            "gyankosh-vol10",
            "songramernotebook",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "brahmanbaria-shahpur-camp-killing-field",
          "name": "Shahpur Pakistan Army Camp Killing Field",
          "nameBn": "শাহপুর পাকবাহিনী ক্যাম্প বধ্যভূমি",
          "location": "Former residence of T. Ali at Shahpur, Kasba",
          "locationBn": "শাহপুর (টি আলীর সাবেক বাড়ি ও সংলগ্ন জমি), কসবা",
          "adm3Pcode": "BGD.002.002.006",
          "upazila": "Kasba",
          "upazilaBn": "কসবা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.74672,
            "lng": 91.14589
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 200,
          "casualtiesDisplayBn": "কয়েক শত (শতাধিক নির্যাতিত নারী উদ্ধার)",
          "casualtiesDisplayEn": "Several hundred killed (100+ abused women rescued)",
          "date": "1971-09",
          "dateDisplayBn": "১৯৭১ (বিশেষত সেপ্টেম্বর)",
          "dateDisplayEn": "1971 (notably September)",
          "sources": [
            "gyankosh-vol9",
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-kullapathar-martyrs-cemetery",
          "name": "Kullapathar Freedom Fighters' Mass Grave",
          "nameBn": "কুল্লাপাথর মুক্তিযোদ্ধা গণকবর",
          "location": "Kullapathar border hillock, Kasba",
          "locationBn": "কুল্লাপাথর (ভারতীয় সীমান্ত সংলগ্ন), কসবা",
          "adm3Pcode": "BGD.002.002.006",
          "upazila": "Kasba",
          "upazilaBn": "কসবা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.74672,
            "lng": 91.14589
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 51,
          "casualtiesDisplayBn": "৫১ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "51 freedom fighters",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "brahmanbaria-chak-chandrapur-mass-grave",
          "name": "Chak Chandrapur Massacre & Mass Grave",
          "nameBn": "চকচন্দ্রপুর গণহত্যা ও গণকবর",
          "location": "Chak Chandrapur, Binaouti Union, Kasba",
          "locationBn": "চকচন্দ্রপুর, বিনাউটি ইউনিয়ন, কসবা",
          "adm3Pcode": "BGD.002.002.006",
          "upazila": "Kasba",
          "upazilaBn": "কসবা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.790404,
            "lng": 91.158098
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 5,
          "casualtiesDisplayBn": "বিপুলসংখ্যক সাধারণ মানুষ (সেপ্টেম্বরে ৫ জনসহ)",
          "casualtiesDisplayEn": "Large number of civilians (incl. 5 scouts in September)",
          "date": "1971-09",
          "dateDisplayBn": "সেপ্টেম্বর ১৯৭১ (ও মুক্তিযুদ্ধজুড়ে)",
          "dateDisplayEn": "September 1971 (and ongoing)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-khirnal-mass-grave",
          "name": "Khirnal Martyrs' Mass Grave",
          "nameBn": "খিরনাল গণকবর",
          "location": "Khirnal border village, Gopinathpur Union, Kasba",
          "locationBn": "খিরনাল, গোপীনাথপুর ইউনিয়ন, কসবা",
          "adm3Pcode": "BGD.002.002.006",
          "upazila": "Kasba",
          "upazilaBn": "কসবা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.74672,
            "lng": 91.14589
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 28,
          "casualtiesDisplayBn": "২৮ জন অজ্ঞাত মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "28 unidentified freedom fighters",
          "date": "1971-09",
          "dateDisplayBn": "সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "September 1971",
          "sources": [
            "songramernotebook",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "brahmanbaria-binaouti-massacre",
          "name": "Binaouti Massacre & Mass Grave",
          "nameBn": "বিনাউটি গণহত্যা ও গণকবর",
          "location": "Binaouti, Binaouti Union, Kasba",
          "locationBn": "বিনাউটি, বিনাউটি ইউনিয়ন, কসবা",
          "adm3Pcode": "BGD.002.002.006",
          "upazila": "Kasba",
          "upazilaBn": "কসবা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.790404,
            "lng": 91.158098
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 14,
          "casualtiesDisplayBn": "১৪ জন",
          "casualtiesDisplayEn": "14",
          "date": "1971-05",
          "dateDisplayBn": "মে ১৯৭১",
          "dateDisplayEn": "May 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-askina-massacre",
          "name": "Askina Massacre & Mass Grave",
          "nameBn": "আসকিনা গণহত্যা ও গণকবর",
          "location": "Askina village, Kasba",
          "locationBn": "আসকিনা গ্রাম, কসবা",
          "adm3Pcode": "BGD.002.002.006",
          "upazila": "Kasba",
          "upazilaBn": "কসবা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.74672,
            "lng": 91.14589
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 17,
          "casualtiesDisplayBn": "১৭ জন",
          "casualtiesDisplayEn": "17",
          "date": "1971-08",
          "dateDisplayBn": "আগস্ট ১৯৭১",
          "dateDisplayEn": "August 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-kasba-border-mass-graves",
          "name": "Kasba (Araibari, Mandabhag, Akbarpur, Kharera & Bayek) Mass Graves",
          "nameBn": "কসবা (আড়াইবাড়ি, মন্দভাগ, আকবরপুর, খাড়েরা ও বায়েক) গণকবরসমূহ",
          "location": "Araibari, Mandabhag, Akbarpur, Kharera High School pond, Bishnauri, Madla & Raghunathpur, Kasba",
          "locationBn": "আড়াইবাড়ি, মন্দভাগ, আকবরপুর, খাড়েরা হাইস্কুল পুকুরপাড়, বিষ্ণুউরি, মাদলা ও রঘুনাথপুর, কসবা",
          "adm3Pcode": "BGD.002.002.006",
          "upazila": "Kasba",
          "upazilaBn": "কসবা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.74672,
            "lng": 91.14589
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 18,
          "casualtiesDisplayBn": "১৮+ জন (মন্দভাগে ৭–৮, আকবরপুরে ৬–৭, মাদলায় ৩, রঘুনাথপুরে ২ ও আড়াইবাড়ি-বিষ্ণুউরি-খাড়েরায় বহু শহীদ)",
          "casualtiesDisplayEn": "18+ (7–8 at Mandabhag, 6–7 at Akbarpur, 3 at Madla, 2 at Raghunathpur + many at Araibari, Bishnauri & Kharera)",
          "date": "1971-06",
          "dateDisplayBn": "জুন – ডিসেম্বর ১৯৭১ (বিশেষত আগস্ট)",
          "dateDisplayEn": "June – December 1971 (notably August)",
          "sources": [
            "songramernotebook",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "brahmanbaria-shahbazpur-camp-killing-field",
          "name": "Shahbazpur Camp & Titas Bridge Killing Field",
          "nameBn": "শাহবাজপুর ক্যাম্প ও তিতাস ব্রিজ বধ্যভূমি",
          "location": "Shahbazpur WAPDA Rest House camp & adjacent Titas Bridge, Sarail",
          "locationBn": "শাহবাজপুর ওয়াপদা রেস্ট হাউজ ক্যাম্প ও সংলগ্ন তিতাস ব্রিজ, সরাইল",
          "adm3Pcode": "BGD.002.002.009",
          "upazila": "Sarail",
          "upazilaBn": "সরাইল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.045225,
            "lng": 91.1774
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 2000,
          "casualtiesDisplayBn": "কয়েক হাজার",
          "casualtiesDisplayEn": "Several thousand",
          "date": "1971-06-16",
          "dateDisplayBn": "এপ্রিল – ডিসেম্বর ১৯৭১ (১৬ জুন নিয়াজির সফরের পর তীব্রতর)",
          "dateDisplayEn": "April – December 1971 (escalating after 16 June)",
          "sources": [
            "gyankosh-vol9"
          ]
        },
        {
          "id": "brahmanbaria-shahbazpur-mass-grave",
          "name": "Shahbazpur Village Mass Grave",
          "nameBn": "শাহবাজপুর গণকবর",
          "location": "Near Shahbazpur village, Sarail",
          "locationBn": "শাহবাজপুর গ্রাম সংলগ্ন, সরাইল",
          "adm3Pcode": "BGD.002.002.009",
          "upazila": "Sarail",
          "upazilaBn": "সরাইল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.052144,
            "lng": 91.171662
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 9,
          "casualtiesDisplayBn": "৯ জন (৪ নারী ও ৫ পুরুষ)",
          "casualtiesDisplayEn": "9 (4 women & 5 men)",
          "date": "1971-05",
          "dateDisplayBn": "মে ১৯৭১ (জুন ১৯৭২ আবিষ্কৃত)",
          "dateDisplayEn": "May 1971 (exhumed June 1972)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "brahmanbaria-kuchni-massacre",
          "name": "Kuchni Village Massacre & Mass Grave",
          "nameBn": "কুচনি গ্রাম গণহত্যা ও গণকবর",
          "location": "Kuchki Playground (Kuchni Primary School), Kuchni, Noagaon Union, Sarail",
          "locationBn": "কুচকি খেলার মাঠ (কুচনি প্রাথমিক বিদ্যালয়), কুচনি, নোয়াগাঁও ইউনিয়ন, সরাইল",
          "adm3Pcode": "BGD.002.002.009",
          "upazila": "Sarail",
          "upazilaBn": "সরাইল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.07424,
            "lng": 91.11226
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 9,
          "casualtiesDisplayBn": "৯ জন (১ নারীসহ)",
          "casualtiesDisplayEn": "9 (incl. 1 woman)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১ (প্রথম সপ্তাহ)",
          "dateDisplayEn": "Early April 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "brahmanbaria-kharghar-massacre",
          "name": "Kharghar–Barail Massacre & Mass Grave",
          "nameBn": "খারঘর–বড়াইল গণহত্যা ও বধ্যভূমি",
          "location": "Kharghar steamer ghat & Barail village, Nabinagar",
          "locationBn": "খারঘর ঘাট ও বড়াইল গ্রাম, নবীনগর",
          "adm3Pcode": "BGD.002.002.007",
          "upazila": "Nabinagar",
          "upazilaBn": "নবীনগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.8847,
            "lng": 90.96999
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 44,
          "casualtiesDisplayBn": "৪৪–৫৩ জন নিহত, ১১৭ আহত (সূত্রভেদে)",
          "casualtiesDisplayEn": "44–53 killed, 117 wounded (varies by source)",
          "date": "1971-10-10",
          "dateDisplayBn": "১০ অক্টোবর ১৯৭১",
          "dateDisplayEn": "10 October 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-darilapang-nabinagar-mass-graves",
          "name": "Darilapang, Dakshin Lakshmipur & Nabinagar Mass Graves",
          "nameBn": "দরিলাপাং, দক্ষিণ লক্ষ্মীপুর ও নবীনগর গণকবরসমূহ",
          "location": "Darilapang, Dakshin Lakshmipur, Baghaura, Srirampur (Konaghat), Aleyabad & Khajanagar, Nabinagar",
          "locationBn": "দরিলাপাং, দক্ষিণ লক্ষ্মীপুর, বাঘাউড়া, শ্রীরামপুর, আলেয়াবাদ ও খাজানগর, নবীনগর",
          "adm3Pcode": "BGD.002.002.007",
          "upazila": "Nabinagar",
          "upazilaBn": "নবীনগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.8847,
            "lng": 90.96999
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 20,
          "casualtiesDisplayBn": "২০+ জন (দরিলাপাংয়ে ১১, দ. লক্ষ্মীপুরে ৭, আলেয়াবাদে ২ ও খাজানগর-বাঘাউড়া-শ্রীরামপুরে আরও শহীদ)",
          "casualtiesDisplayEn": "20+ (11 at Darilapang, 7 at Dakshin Lakshmipur, 2 at Aleyabad + victims at Khajanagar, Baghaura & Srirampur)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল – অক্টোবর ১৯৭১",
          "dateDisplayEn": "April – October 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "brahmanbaria-guniauk-nasirnagar-massacres",
          "name": "Guniauk (Daura, Gutma, Barura, Nishchintapur, Chitna) & Kulikunda Massacres",
          "nameBn": "গুনিয়াউক (দাউরা, গুটমা, বরুড়া, নিশ্চিন্তপুর, চিতনা) ও কুলিকুন্ডা গণহত্যা",
          "location": "Daura, Gutma, Barura, Nishchintapur, Chitna (Guniauk Union) & Kulikunda crematoria, Nasirnagar",
          "locationBn": "দাউরা, গুটমা, বরুড়া, নিশ্চিন্তপুর, চিতনা (গুনিয়াউক ইউনিয়ন) ও কুলিকুন্ডা শ্মশান, নাসিরনগর",
          "adm3Pcode": "BGD.002.002.008",
          "upazila": "Nasirnagar",
          "upazilaBn": "নাসিরনগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.19285,
            "lng": 91.19464
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 35,
          "casualtiesDisplayBn": "৩৫ জন (৩০ জন চিহ্নিত)",
          "casualtiesDisplayEn": "35 (30 named)",
          "date": "1971-11",
          "dateDisplayBn": "নভেম্বর ১৯৭১",
          "dateDisplayEn": "November 1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 43,
      "adm2Pcode": "BGD.001.003",
      "bbsCode": "BD1009",
      "adm1Pcode": "BGD.001",
      "name": "Bhola",
      "nameBn": "ভোলা",
      "division": "Barishal",
      "divisionBn": "বরিশাল",
      "centroid": {
        "lng": 90.76579,
        "lat": 22.50779
      },
      "siteCount": 3,
      "enrichedCount": 2,
      "sites": [
        {
          "id": "bhola-wapda-colony",
          "name": "WAPDA Colony & Jogirghol Mass Grave",
          "nameBn": "ওয়াপদা কলোনি ও যোগীরঘোল বধ্যভূমি",
          "location": "Water Development Board (WAPDA) Colony & adjacent Jogirghol, Bhola Sadar",
          "locationBn": "পানি উন্নয়ন বোর্ড (ওয়াপদা) কলোনি ও সংলগ্ন যোগীরঘোল, ভোলা সদর",
          "adm3Pcode": "BGD.001.003.001",
          "upazila": "Bhola Sadar",
          "upazilaBn": "ভোলা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.75345,
            "lng": 90.63497
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 6,
          "casualtiesDisplayBn": "অসংখ্য (প্রতিরাতে ১০–১৫ জন; ২৬+ শহীদের নাম শনাক্ত)",
          "casualtiesDisplayEn": "Hundreds / uncounted (10–15 nightly; 26+ named martyrs)",
          "date": "1971-05",
          "dateDisplayBn": "মে – ৯ ডিসেম্বর ১৯৭১ (তীব্রতা অক্টোবর–নভেম্বর)",
          "dateDisplayEn": "May – 9 December 1971 (peak Oct–Nov)",
          "sources": [
            "gyankosh-vol9",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol3",
            "dalilpatra-vol8",
            "daily-purbodesh-1972-02-17"
          ]
        },
        {
          "id": "bhola-ferry-ghat-killing-field",
          "name": "Ferry Ghat Killing Field",
          "nameBn": "খেয়াঘাট বধ্যভূমি",
          "location": "Bhola Khal",
          "locationBn": "ভোলা খাল",
          "adm3Pcode": "BGD.001.003.001",
          "upazila": "Bhola Sadar",
          "upazilaBn": "ভোলা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.75345,
            "lng": 90.63497
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 200,
          "casualtiesDisplayBn": "কয়েকশ (৩০+ শহীদের নাম শনাক্ত)",
          "casualtiesDisplayEn": "Several hundred (30+ martyrs identified)",
          "date": "1971-06",
          "dateDisplayBn": "জুন – নভেম্বর ১৯৭১",
          "dateDisplayEn": "June – November 1971",
          "sources": [
            "gyankosh-vol7",
            "songramernotebook"
          ]
        },
        {
          "id": "bhola-borhanuddin",
          "name": "Borhanuddin",
          "nameBn": "বোরহানউদ্দিন",
          "location": "Borhanuddin Thana area",
          "locationBn": "বোরহানউদ্দিন থানা এলাকা",
          "adm3Pcode": "BGD.001.003.002",
          "upazila": "Borhanuddin",
          "upazilaBn": "বোরহান উদ্দিন",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.50125,
            "lng": 90.72933
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 44,
      "adm2Pcode": "BGD.005.002",
      "bbsCode": "BD4561",
      "adm1Pcode": "BGD.005",
      "name": "Mymensingh",
      "nameBn": "ময়মনসিংহ",
      "division": "Mymensingh",
      "divisionBn": "ময়মনসিংহ",
      "centroid": {
        "lng": 90.38372,
        "lat": 24.6693
      },
      "siteCount": 25,
      "enrichedCount": 23,
      "sites": [
        {
          "id": "mymensingh-agricultural-university",
          "name": "Agricultural University (Rest House) Killing Field",
          "nameBn": "কৃষি বিশ্ববিদ্যালয় (রেস্ট হাউজ সংলগ্ন) বধ্যভূমি",
          "location": "Brahmaputra riverbank beside the Agricultural University rest house, Mymensingh",
          "locationBn": "কৃষি বিশ্ববিদ্যালয় রেস্ট হাউজ সংলগ্ন ব্রহ্মপুত্র নদের পাড়, ময়মনসিংহ",
          "adm3Pcode": "BGD.005.002.014",
          "upazila": "Mymensingh City Corporation",
          "upazilaBn": "ময়মনসিংহ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.723167,
            "lng": 90.43032
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য",
          "casualtiesDisplayEn": "Countless",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "mymensingh-shambhuganj-killing-field",
          "name": "Shambhuganj Killing Field",
          "nameBn": "শম্ভুগঞ্জ বধ্যভূমি",
          "location": "Shambhuganj Bridge area",
          "locationBn": "শম্ভুগঞ্জ ব্রিজ এলাকা",
          "adm3Pcode": "BGD.005.002.014",
          "upazila": "Mymensingh City Corporation",
          "upazilaBn": "ময়মনসিংহ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.763296,
            "lng": 90.449804
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "mymensingh-muktagacha",
          "name": "Muktagacha",
          "nameBn": "মুক্তাগাছা",
          "location": "Zamindar Bari and Satrashia",
          "locationBn": "জমিদার বাড়ি ও সত্রাশিয়া",
          "adm3Pcode": "BGD.005.002.009",
          "upazila": "Muktagachha",
          "upazilaBn": "মুক্তাগাছা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.76516,
            "lng": 90.25837
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "mymensingh-nandail",
          "name": "Nandail Baruigram Mass Grave",
          "nameBn": "নান্দাইল বারুইগ্রাম গণকবর",
          "location": "Baruigram, Chandipasha union, 4 km east of Nandail upazila sadar beside the Mymensingh–Kishoreganj highway, Nandail",
          "locationBn": "বারুইগ্রাম, চণ্ডীপাশা ইউনিয়ন, ময়মনসিংহ-কিশোরগঞ্জ মহাসড়কের পাশে নান্দাইল উপজেলা সদর থেকে ৪ কিমি পূর্বে, নান্দাইল",
          "adm3Pcode": "BGD.005.002.010",
          "upazila": "Nandail",
          "upazilaBn": "নান্দাইল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.589479,
            "lng": 90.719745
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অনেক",
          "casualtiesDisplayEn": "Many",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "mymensingh-sarchapur-godaraghat-killing-field",
          "name": "Sarchapur Godaraghat Camp Killing Field",
          "nameBn": "সরচাপুর গোদারাঘাট বধ্যভূমি",
          "location": "Pakistan Army camp at Sarchapur Godaraghat on the bank of the Kangsha River, on the Phulpur–Haluaghat thana border, Phulpur",
          "locationBn": "কংস নদীর তীরে সরচাপুর গোদারাঘাটের পাকিস্তানি সেনা ক্যাম্প, ফুলপুর-হালুয়াঘাট থানার সীমান্ত, ফুলপুর",
          "adm3Pcode": "BGD.005.002.011",
          "upazila": "Fulpur",
          "upazilaBn": "ফুলপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.95245,
            "lng": 90.35883
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য; প্রতিদিন প্রায় ৮০–৯০ জনকে হত্যা করা হতো বলে উল্লেখ",
          "casualtiesDisplayEn": "Countless; the source states about 80–90 people were killed daily",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (৪ আগস্ট বাখাই গ্রামের ৯ জন নিহত)",
          "dateDisplayEn": "1971 (nine Bakhai villagers killed on 4 August)",
          "sources": [
            "gyankosh-vol10"
          ]
        },
        {
          "id": "mymensingh-boroikandi-killing-field",
          "name": "Boroikandi Razakar Camp Killing Field",
          "nameBn": "বড়ইকান্দি বধ্যভূমি",
          "location": "Razakar camp and ferry ghat at Boroikandi village (Balia union), east bank of the Kangsha River, Phulpur",
          "locationBn": "কংস নদীর পূর্বপাড়ে বালিয়া ইউনিয়নের বড়ইকান্দি গ্রামের রাজাকার ক্যাম্প ও খেয়াঘাট, ফুলপুর",
          "adm3Pcode": "BGD.005.002.011",
          "upazila": "Fulpur",
          "upazilaBn": "ফুলপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.95245,
            "lng": 90.35883
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য",
          "casualtiesDisplayEn": "Countless",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "mymensingh-fatepur-mass-grave",
          "name": "Fatepur Mass Grave",
          "nameBn": "ফতেপুর গণকবর",
          "location": "Pond bank north of Hafiz Uddin's house, Fatepur, Sadar union, Phulpur",
          "locationBn": "হাফিজ উদ্দিনের বাড়ির উত্তর পাশে পুকুরপাড়, ফতেপুর, সদর ইউনিয়ন, ফুলপুর",
          "adm3Pcode": "BGD.005.002.011",
          "upazila": "Fulpur",
          "upazilaBn": "ফুলপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.95245,
            "lng": 90.35883
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 6,
          "casualtiesDisplayBn": "৬ জন নিহত (৪ জন এই গণকবরে সমাহিত)",
          "casualtiesDisplayEn": "6 killed (4 buried in this mass grave)",
          "date": "1971-12-07",
          "dateDisplayBn": "৭ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "7 December 1971",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "mymensingh-bakhai-mass-grave",
          "name": "Bakhai Mass Grave",
          "nameBn": "বাখাই গণকবর",
          "location": "Beside Rafiqul Islam's house, Bakhai village (border area near Madhyanagar), Tarakanda",
          "locationBn": "রফিকুল ইসলামের বাড়ি সংলগ্ন স্থান, বাখাই গ্রাম (মধ্যনগর সংলগ্ন সীমান্তবর্তী এলাকা), তারাকান্দা",
          "adm3Pcode": "BGD.005.002.012",
          "upazila": "Tarakanda",
          "upazilaBn": "তারাকান্দা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.86288,
            "lng": 90.42639
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 5,
          "casualtiesDisplayBn": "৫ জন (মুক্তিযোদ্ধা, গ্রামবাসী ও একজন ভারতীয় সৈন্য)",
          "casualtiesDisplayEn": "5 (freedom fighters, a villager and an Indian soldier)",
          "date": "1971-12-08",
          "dateDisplayBn": "৮ ডিসেম্বর ১৯৭১ (১০ ডিসেম্বর গণকবর দেয়া হয়)",
          "dateDisplayEn": "8 December 1971 (buried 10 December)",
          "sources": [
            "gyankosh-vol6",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "mymensingh-shubhkhila-kaliganj-rail-bridge-killing-field",
          "name": "Shubhkhila (Kaliganj) Rail Bridge Killing Field",
          "nameBn": "শুভখিলা (কালীগঞ্জ) রেলব্রিজ বধ্যভূমি",
          "location": "Railway bridge over the Narsunda River at Shubhkhila on the Bhairab–Mymensingh line, Mushulli union, Nandail",
          "locationBn": "ভৈরব-ময়মনসিংহ রেলপথে নরসুন্দা নদীর ওপর শুভখিলা রেলসেতু (কালীগঞ্জ সেতু), মুশুল্লী ইউনিয়ন, নান্দাইল",
          "adm3Pcode": "BGD.005.002.010",
          "upazila": "Nandail",
          "upazilaBn": "নান্দাইল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.57033,
            "lng": 90.68667
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "অসংখ্য (হাজার হাজার থেকে শত শত — সূত্রভেদে); স্থানীয় ভাষ্যে প্রতিদিন কমপক্ষে ৫০–৬০ জন",
          "casualtiesDisplayEn": "Countless (thousands to hundreds, by source); local accounts say at least 50–60 a day",
          "date": "1971",
          "dateDisplayBn": "২২ এপ্রিল ১৯৭১-এর পর থেকে ডিসেম্বর পর্যন্ত",
          "dateDisplayEn": "From late April to December 1971",
          "sources": [
            "gyankosh-vol9",
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "mymensingh-dangribandh-brickfield-killing-field",
          "name": "Dangribandh Brickfield Killing Field",
          "nameBn": "ডাংরীবন্দ ইটখোলা বধ্যভূমি",
          "location": "Abandoned Dangribandh brickfield beside the Baruigram madrasa camp, 4 km east of Nandail upazila sadar, Nandail",
          "locationBn": "বারুইগ্রাম মাদ্রাসা ক্যাম্পের পাশে পরিত্যক্ত ডাংরীবন্দ ইটখোলা, নান্দাইল উপজেলা সদর থেকে ৪ কিমি পূর্বে, নান্দাইল",
          "adm3Pcode": "BGD.005.002.010",
          "upazila": "Nandail",
          "upazilaBn": "নান্দাইল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.57033,
            "lng": 90.68667
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 27,
          "casualtiesDisplayBn": "২ জন, পরে নভেম্বরে আরও ২৫–৩০ জন",
          "casualtiesDisplayEn": "2, then another 25–30 in November",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (নভেম্বরে আরও ২৫–৩০ জন নিহত)",
          "dateDisplayEn": "1971 (25–30 more killed in November)",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "mymensingh-dakbangla-killing-field",
          "name": "Mymensingh Dak Bungalow Torture Centre & Killing Field",
          "nameBn": "ময়মনসিংহ ডাকবাংলো বধ্যভূমি",
          "location": "Mymensingh District Council Dak Bungalow and the adjoining Brahmaputra riverbank, Mymensingh town",
          "locationBn": "ময়মনসিংহ জেলা পরিষদ ডাকবাংলো ও সংলগ্ন ব্রহ্মপুত্র নদের পাড়, ময়মনসিংহ শহর",
          "adm3Pcode": "BGD.005.002.014",
          "upazila": "Mymensingh City Corporation",
          "upazilaBn": "ময়মনসিংহ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.757387,
            "lng": 90.412915
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 7,
          "casualtiesDisplayBn": "অসংখ্য",
          "casualtiesDisplayEn": "Countless",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল–ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April–December 1971",
          "sources": [
            "gyankosh-vol7",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-03",
            "muktijuddho-kosh-vol3",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "mymensingh-barabazar-kalibari-killing-field",
          "name": "Barabazar Kalibari Killing Field & Mass Grave",
          "nameBn": "বড়বাজার কালীবাড়ী বধ্যভূমি ও গণকবর",
          "location": "Kali temple (Kalibari) at Barabazar, facing the Brahmaputra ferry ghat, Mymensingh town",
          "locationBn": "বড়বাজার কালীবাড়ী (কালীমন্দির), ব্রহ্মপুত্র ফেরিঘাটের সামনে, ময়মনসিংহ শহর",
          "adm3Pcode": "BGD.005.002.014",
          "upazila": "Mymensingh City Corporation",
          "upazilaBn": "ময়মনসিংহ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.755402,
            "lng": 90.414124
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 9,
          "casualtiesDisplayBn": "অসংখ্য; পাঁচ শতাধিক বলে অনুমান",
          "casualtiesDisplayEn": "Countless; estimated at over 500",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol6",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-03",
            "muktijuddho-kosh-vol3"
          ]
        },
        {
          "id": "mymensingh-keowatkhali-railway-colony-killing-field",
          "name": "Keowatkhali Railway Colony Killing Field",
          "nameBn": "কেওয়াটখালী রেলওয়ে কলোনি বধ্যভূমি",
          "location": "Keowatkhali railway colony on the Brahmaputra bank, east of Mymensingh railway station, Mymensingh town",
          "locationBn": "ময়মনসিংহ রেলওয়ে স্টেশনের পূর্বদিকে ব্রহ্মপুত্র নদের পাড়ের কেওয়াটখালী রেলওয়ে কলোনি, ময়মনসিংহ শহর",
          "adm3Pcode": "BGD.005.002.014",
          "upazila": "Mymensingh City Corporation",
          "upazilaBn": "ময়মনসিংহ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.74252,
            "lng": 90.41982
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 7,
          "casualtiesDisplayBn": "অসংখ্য",
          "casualtiesDisplayEn": "Countless",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (৩০ নভেম্বরের পর পলাশকান্দা থেকে আটককৃতদের হত্যা)",
          "dateDisplayEn": "1971 (including detainees from Palashkanda after 30 November)",
          "sources": [
            "gyankosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-03",
            "muktijuddho-kosh-vol3",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "mymensingh-brahmaputra-riverbank-killing-field",
          "name": "Brahmaputra Riverbank Killing Fields (Circuit House to Agricultural University)",
          "nameBn": "ব্রহ্মপুত্র নদের পাড় বধ্যভূমি",
          "location": "Brahmaputra riverbank beside Mymensingh town, about 5 km from the Circuit House field to the Agricultural University",
          "locationBn": "ময়মনসিংহ শহর সংলগ্ন ব্রহ্মপুত্র নদের পাড়, সার্কিট হাউজ মাঠ থেকে কৃষি বিশ্ববিদ্যালয় পর্যন্ত প্রায় ৫ কিমি",
          "adm3Pcode": "BGD.005.002.014",
          "upazila": "Mymensingh City Corporation",
          "upazilaBn": "ময়মনসিংহ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.74252,
            "lng": 90.41982
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "অসংখ্য",
          "casualtiesDisplayEn": "Countless",
          "date": "1971",
          "dateDisplayBn": "এপ্রিল–ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "April–December 1971",
          "sources": [
            "gyankosh-vol7",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "mymensingh-kachari-ghat-killing-field",
          "name": "Kachari Ghat Killing Field",
          "nameBn": "কাচারি ঘাট বধ্যভূমি",
          "location": "Kachari Ghat on the Brahmaputra bank near Mymensingh town",
          "locationBn": "ময়মনসিংহ শহরের অদূরে ব্রহ্মপুত্র নদী তীর সংলগ্ন কাচারি ঘাট",
          "adm3Pcode": "BGD.005.002.014",
          "upazila": "Mymensingh City Corporation",
          "upazilaBn": "ময়মনসিংহ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.762919,
            "lng": 90.399088
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "অজ্ঞাত; অধিকাংশ লাশ নদীতে ফেলে দেয়া হয়",
          "casualtiesDisplayEn": "Unknown; most bodies were thrown into the river",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-03",
            "muktijuddho-kosh-vol3",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "mymensingh-new-market-killing-field",
          "name": "New Market Killing Field & Mass Grave",
          "nameBn": "নিউ মার্কেট বধ্যভূমি ও গণকবর",
          "location": "New Market area (lane of Kalibari New Market), Mymensingh town",
          "locationBn": "নিউ মার্কেট এলাকা (কালীবাড়ি নিউ মার্কেটের গলি), ময়মনসিংহ শহর",
          "adm3Pcode": "BGD.005.002.014",
          "upazila": "Mymensingh City Corporation",
          "upazilaBn": "ময়মনসিংহ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.74252,
            "lng": 90.41982
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অজ্ঞাত; দুটি কুয়োভর্তি নরমুণ্ডু ও কঙ্কাল",
          "casualtiesDisplayEn": "Unknown; two wells full of skulls and skeletons",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তির পর আবিষ্কৃত)",
          "dateDisplayEn": "1971 (found after liberation)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "mymensingh-saheb-ali-road-pond-mass-grave",
          "name": "Saheb Ali Road (Saheb Quarter) Pond Mass Grave",
          "nameBn": "সাহেব আলী রোড (সাহেব কোয়ার্টার) পুকুর গণকবর",
          "location": "Pond on Saheb Ali Road / Saheb Quarter, Mymensingh town",
          "locationBn": "সাহেব আলী রোড / সাহেব কোয়ার্টারের পুকুর, ময়মনসিংহ শহর",
          "adm3Pcode": "BGD.005.002.014",
          "upazila": "Mymensingh City Corporation",
          "upazilaBn": "ময়মনসিংহ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.766054,
            "lng": 90.393635
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অজ্ঞাত; বাক্সভর্তি নরকঙ্কাল",
          "casualtiesDisplayEn": "Unknown; boxes of skeletons",
          "date": "1971-12",
          "dateDisplayBn": "ডিসেম্বর ১৯৭১ (মুক্তির পর আবিষ্কৃত)",
          "dateDisplayEn": "December 1971 (found after liberation)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "mymensingh-notun-bazar-hannan-house-killing-site",
          "name": "Notun Bazar Abdul Hannan's House Killing Site",
          "nameBn": "নতুন বাজার আব্দুল হান্নানের বাড়ি বধ্যভূমি",
          "location": "59/A Notun Bazar (Rambabu Road), Mymensingh town",
          "locationBn": "৫৯/এ নতুন বাজার (রামবাবু রোড), ময়মনসিংহ শহর",
          "adm3Pcode": "BGD.005.002.014",
          "upazila": "Mymensingh City Corporation",
          "upazilaBn": "ময়মনসিংহ সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.74252,
            "lng": 90.41982
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "শত শত মানুষের হত্যার নির্দেশ এখান থেকে জারি হতো বলে উল্লেখ",
          "casualtiesDisplayEn": "Source says orders to kill hundreds were issued from here",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol5"
          ]
        },
        {
          "id": "mymensingh-bhalukjan-bridge-killing-field",
          "name": "Bhalukjan Bridge Killing Field",
          "nameBn": "ভালুকজান ব্রিজ বধ্যভূমি",
          "location": "Bhalukjan bridge over the Akhila River, Bhalukjan area of the upazila sadar, Fulbaria",
          "locationBn": "আখিলা নদীর ওপর ভালুকজান ব্রিজ, উপজেলা সদরের ভালুকজান এলাকা, ফুলবাড়িয়া",
          "adm3Pcode": "BGD.005.002.003",
          "upazila": "Fulbaria",
          "upazilaBn": "ফুলবাড়ীয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.63609,
            "lng": 90.27178
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 31,
          "casualtiesDisplayBn": "কয়েক শত (৩১ জনের পরিচয় জানা গেছে)",
          "casualtiesDisplayEn": "Several hundred (31 identified)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মে–জুনে হত্যাকাণ্ড তীব্র হয়)",
          "dateDisplayEn": "1971 (intensified in May–June)",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "mymensingh-fulbaria-cnb-dakbangla-mass-grave",
          "name": "Fulbaria C&B Dak Bungalow Mass Grave (Well)",
          "nameBn": "ফুলবাড়িয়া সিএন্ডবি ডাকবাংলো গণকবর",
          "location": "C&B Dak Bungalow (now District Council Dak Bungalow) and its well, Fulbaria sadar, Fulbaria",
          "locationBn": "সিএন্ডবি ডাকবাংলো (বর্তমান জেলা পরিষদ ডাকবাংলো) ও এর কুয়া, ফুলবাড়িয়া সদর, ফুলবাড়িয়া",
          "adm3Pcode": "BGD.005.002.003",
          "upazila": "Fulbaria",
          "upazilaBn": "ফুলবাড়ীয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.63609,
            "lng": 90.27178
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "বহু (সংখ্যা নিরূপণ সম্ভব হয়নি)",
          "casualtiesDisplayEn": "Many (number could not be determined)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "mymensingh-aymon-riverbank-killing-field",
          "name": "Aymon Riverbank (Moylakhana) Killing Field",
          "nameBn": "আয়মন নদীতীর (ময়লাখানা) বধ্যভূমি",
          "location": "Bank of the Aymon River beside the Muktagachha–Begunbari road (Dauwakhola), Muktagachha",
          "locationBn": "মুক্তাগাছা-বেগুনবাড়ী রাস্তার পাশে আয়মন নদীর তীর (ডওয়াখোলা), মুক্তাগাছা",
          "adm3Pcode": "BGD.005.002.009",
          "upazila": "Muktagachha",
          "upazilaBn": "মুক্তাগাছা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.76516,
            "lng": 90.25837
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য",
          "casualtiesDisplayEn": "Countless",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol1",
            "songramernotebook"
          ]
        },
        {
          "id": "mymensingh-borogram-katalsar-massacre",
          "name": "Borogram Union (Katalsar Koyabil) Massacre Site",
          "nameBn": "বড়গ্রাম ইউনিয়নের (কাতলসার কয়াবিল) বধ্যভূমি",
          "location": "Bank of Koyabil, Katalsar village, Borogram union, Muktagachha",
          "locationBn": "কয়াবিলের পাড়, কাতলসার গ্রাম, বড়গ্রাম ইউনিয়ন, মুক্তাগাছা",
          "adm3Pcode": "BGD.005.002.009",
          "upazila": "Muktagachha",
          "upazilaBn": "মুক্তাগাছা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.76516,
            "lng": 90.25837
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 500,
          "casualtiesDisplayBn": "পাঁচ শতাধিক (একদিনে ১০টি গ্রামে)",
          "casualtiesDisplayEn": "Over 500 (in one day across 10 villages)",
          "date": "1971-08-02",
          "dateDisplayBn": "২ আগস্ট ১৯৭১",
          "dateDisplayEn": "2 August 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "mymensingh-gouripur-kalipur-killing-site",
          "name": "Gouripur Kalipur Mor Killing Site",
          "nameBn": "গৌরীপুর কালীপুর মোড় হত্যাস্থল",
          "location": "Kalipur crossroads (Kalipur Mor), Gouripur",
          "locationBn": "কালীপুর মোড়, গৌরীপুর",
          "adm3Pcode": "BGD.005.002.005",
          "upazila": "Gouripur",
          "upazilaBn": "গৌরীপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.76007,
            "lng": 90.57039
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 1,
          "casualtiesDisplayBn": "১ জন",
          "casualtiesDisplayEn": "1",
          "date": "1971-05-23",
          "dateDisplayBn": "২৩ মে ১৯৭১",
          "dateDisplayEn": "23 May 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "mymensingh-bhaluka-mallik-bari-mass-grave",
          "name": "Bhaluka Mallik Bari Mass Grave",
          "nameBn": "ভালুকা মল্লিক বাড়ি গণকবর",
          "location": "Mallik Bari, Bhaluka thana, Bhaluka",
          "locationBn": "মল্লিক বাড়ি, ভালুকা থানা, ভালুকা",
          "adm3Pcode": "BGD.005.002.001",
          "upazila": "Bhaluka",
          "upazilaBn": "ভালুকা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.388216,
            "lng": 90.356118
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "mymensingh-shasha-killing-field",
          "name": "Shasha (Sreepur Maijhati) Killing Field",
          "nameBn": "শশা (শ্রীপুর মাইজহাটি) বধ্যভূমি",
          "location": "Sreepur Maijhati, Mymensingh (upazila not stated in source)",
          "locationBn": "শ্রীপুর মাইজহাটি, ময়মনসিংহ (উপজেলা উৎসে উল্লেখ নেই)",
          "adm3Pcode": "BGD.005.002.008",
          "upazila": "Mymensingh Sadar",
          "upazilaBn": "ময়মনসিংহ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.8466,
            "lng": 90.28052
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 4,
          "casualtiesDisplayBn": "৪ জন যুবক",
          "casualtiesDisplayEn": "4 young men",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 45,
      "adm2Pcode": "BGD.004.007",
      "bbsCode": "BD4055",
      "adm1Pcode": "BGD.004",
      "name": "Magura",
      "nameBn": "মাগুরা",
      "division": "Khulna",
      "divisionBn": "খুলনা",
      "centroid": {
        "lng": 89.40625,
        "lat": 23.40851
      },
      "siteCount": 13,
      "enrichedCount": 12,
      "sites": [
        {
          "id": "magura-pti-killing-field",
          "name": "PTI Killing Field & Mass Grave",
          "nameBn": "পিটিআই বধ্যভূমি ও গণকবর",
          "location": "PTI building, the field behind it and the nearby Satdoha Nabaganga ghat, Magura town",
          "locationBn": "পিটিআই ভবন, পেছনের মাঠ ও সাতদোহা নবগঙ্গা নদীর ঘাট, মাগুরা শহর",
          "adm3Pcode": "BGD.004.007.001",
          "upazila": "Magura Sadar",
          "upazilaBn": "মাগুরা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.46836,
            "lng": 89.39868
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 7,
          "casualtiesDisplayBn": "অসংখ্য (সুনির্দিষ্ট সংখ্যা অজ্ঞাত; একটি সূত্রমতে রিজু-কবীরের হাতে প্রতিদিন ১০–১২ জন নিহত হতো)",
          "casualtiesDisplayEn": "Numerous (no total given; one compilation says Riju and Kabir killed 10–12 people a day)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-03-29"
          ]
        },
        {
          "id": "magura-nabaganga-river",
          "name": "Nabaganga River",
          "nameBn": "নবগঙ্গা নদী",
          "location": "Nabaganga River through Magura town",
          "locationBn": "মাগুরা শহরের মধ্য দিয়ে প্রবাহিত নবগঙ্গা নদী",
          "adm3Pcode": "BGD.004.007.001",
          "upazila": "Magura Sadar",
          "upazilaBn": "মাগুরা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.492625,
            "lng": 89.379539
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "শত শত (মাগুরা শহরে; সুনির্দিষ্ট সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Hundreds (in Magura town; no exact figure)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "magura-sripur-killing-field",
          "name": "Sripur Killing Field",
          "nameBn": "শ্রীপুর বধ্যভূমি",
          "location": "Sripur Bahini Office",
          "locationBn": "শ্রীপুর বাহিনী অফিস",
          "adm3Pcode": "BGD.004.007.004",
          "upazila": "Sreepur",
          "upazilaBn": "শ্রীপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.59218,
            "lng": 89.39586
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "magura-binodpur-bazar-ghat-killing-field",
          "name": "Binodpur Bazar Ghat Killing Field",
          "nameBn": "বিনোদপুর বাজারঘাট বধ্যভূমি",
          "location": "Binodpur Chourasta bazar-ghat, Mohammadpur",
          "locationBn": "বিনোদপুর চৌরাস্তা বাজার-ঘাট, মহম্মদপুর",
          "adm3Pcode": "BGD.004.007.002",
          "upazila": "Mohammadpur",
          "upazilaBn": "মহম্মদপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.40033,
            "lng": 89.59746
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক (অধিকাংশের পরিচয় অজ্ঞাত); সাহাপাড়ায় ১২–১৩ জন (স্থানীয় মুক্তিযোদ্ধাদের বিবরণ)",
          "casualtiesDisplayEn": "100+ (most unidentified); 12–13 in Sahapara (per local freedom fighters)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিলের শেষ সপ্তাহ থেকে অক্টোবরের শেষ পর্যন্ত, ১৯৭১",
          "dateDisplayEn": "Late April to late October 1971",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "magura-paka-setu-killing-field",
          "name": "Paka Setu (Dhaka Road Bridge) Killing Field",
          "nameBn": "পাকা সেতু (ঢাকা রোড ব্রিজ) বধ্যভূমি",
          "location": "Dhaka–Magura road bridge over the Nabaganga (Dhaka Road sluice gate), Magura town",
          "locationBn": "নবগঙ্গার ওপর ঢাকা-মাগুরা সড়কের পাকা সেতু (ঢাকারোড স্লুইচ গেট), মাগুরা শহর",
          "adm3Pcode": "BGD.004.007.001",
          "upazila": "Magura Sadar",
          "upazilaBn": "মাগুরা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.46836,
            "lng": 89.39868
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualtiesDisplayBn": "অসংখ্য (সুনির্দিষ্ট সংখ্যা অজ্ঞাত; স্বাধীনতার পর সেতুর আশপাশে বহু নরকঙ্কাল পাওয়া যায়)",
          "casualtiesDisplayEn": "Numerous (no exact figure; many skeletons found around the bridge after liberation)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-03-29"
          ]
        },
        {
          "id": "magura-dinanta-club-killing-field",
          "name": "Dinanta Club Killing Field",
          "nameBn": "দিনান্ত ক্লাব বধ্যভূমি",
          "location": "Dinanta Club area beside Nomani Maidan, Magura town",
          "locationBn": "নোমানী ময়দান সংলগ্ন দিনান্ত ক্লাব এলাকা, মাগুরা শহর",
          "adm3Pcode": "BGD.004.007.001",
          "upazila": "Magura Sadar",
          "upazilaBn": "মাগুরা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.48808,
            "lng": 89.42018
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "অজ্ঞাত (বহু মানুষ)",
          "casualtiesDisplayEn": "Unknown (many people)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-03-29",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "magura-kaligang-wooden-bridge-killing-field",
          "name": "Kaligang Wooden Bridge Killing Field",
          "nameBn": "কালিগাঙের কাঠের পুল বধ্যভূমি",
          "location": "Wooden bridge over the Kaligang (branch river), Magura town",
          "locationBn": "শাখা নদী কালিগাঙের ওপর নির্মিত কাঠের পুল, মাগুরা শহর",
          "adm3Pcode": "BGD.004.007.001",
          "upazila": "Magura Sadar",
          "upazilaBn": "মাগুরা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.46836,
            "lng": 89.39868
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "magura-parnanduali-canal-killing-field",
          "name": "Parnanduali Canal Killing Field",
          "nameBn": "পারনান্দুয়ালী ক্যানেল বধ্যভূমি",
          "location": "Parnanduali canal area near the present Palli Bidyut office, outskirts of Magura town",
          "locationBn": "বর্তমান পল্লী বিদ্যুৎ কার্যালয়ের অদূরে পারনান্দুয়ালী ক্যানেল এলাকা, মাগুরা শহরতলী",
          "adm3Pcode": "BGD.004.007.001",
          "upazila": "Magura Sadar",
          "upazilaBn": "মাগুরা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.46836,
            "lng": 89.39868
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "কমপক্ষে ৩ শতাধিক (জেলা মুক্তিযোদ্ধা কমান্ডার মোল্লা নবুয়ত আলীর ভাষ্য)",
          "casualtiesDisplayEn": "At least 300+ (per District Muktijoddha Commander Molla Nabuyat Ali)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "magura-shalikha-old-thana-killing-field",
          "name": "Shalikha Old Thana Building Razakar Camp & Chitra River Killing Site",
          "nameBn": "শালিখা পুরাতন থানা ভবন রাজাকার ক্যাম্প ও চিত্রা নদী হত্যাস্থল",
          "location": "Old Shalikha thana building and the adjoining Chitra River",
          "locationBn": "শালিখা পুরাতন থানা ভবন ও সংলগ্ন চিত্রা নদী",
          "adm3Pcode": "BGD.004.007.003",
          "upazila": "Shalikha",
          "upazilaBn": "শালিখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.30127,
            "lng": 89.37603
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য (সুনির্দিষ্ট সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Numerous (no exact figure)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "magura-arpara-dak-bungalow-ghat-killing-field",
          "name": "Arpara Dak Bungalow Ghat Killing Site",
          "nameBn": "আড়পাড়া ডাকবাংলো ঘাট হত্যাস্থল",
          "location": "Dak bungalow beside Arpara bazar and the Fatki River ghat, Shalikha",
          "locationBn": "আড়পাড়া বাজার সংলগ্ন ডাকবাংলো ও ফটকি নদীর ঘাট, শালিখা",
          "adm3Pcode": "BGD.004.007.003",
          "upazila": "Shalikha",
          "upazilaBn": "শালিখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.30127,
            "lng": 89.37603
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "magura-hazrahati-mass-grave",
          "name": "Hazrahati Mass Grave",
          "nameBn": "হাজরাহাটি গণকবর",
          "location": "Hazrahati village, bank of the Chitra River, Shalikha",
          "locationBn": "হাজরাহাটি গ্রাম, চিত্রা নদীর পাড়, শালিখা",
          "adm3Pcode": "BGD.004.007.003",
          "upazila": "Shalikha",
          "upazilaBn": "শালিখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.30127,
            "lng": 89.37603
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 8,
          "casualtiesDisplayBn": "৮ জন (একজনের পরিচয় অজ্ঞাত)",
          "casualtiesDisplayEn": "8 (one unidentified)",
          "date": "1971-12-07",
          "dateDisplayBn": "৭ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "7 December 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "magura-chhoyghoria-mass-grave",
          "name": "Chhoyghoria Mass Graves",
          "nameBn": "ছয়ঘরিয়া গণকবর",
          "location": "Chhoyghoria, Shalikha",
          "locationBn": "ছয়ঘরিয়া, শালিখা",
          "adm3Pcode": "BGD.004.007.003",
          "upazila": "Shalikha",
          "upazilaBn": "শালিখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.30127,
            "lng": 89.37603
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 6,
          "casualtiesDisplayBn": "৬ জন (২ জনের পরিচয় অজ্ঞাত)",
          "casualtiesDisplayEn": "6 (2 unidentified)",
          "date": "1971-12-09",
          "dateDisplayBn": "৯ ডিসেম্বর ১৯৭১ (ভারত থেকে বাড়ি ফেরার পথে)",
          "dateDisplayEn": "9 December 1971 (while returning from India)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "magura-talkhari-mass-grave",
          "name": "Talkhari Mass Grave",
          "nameBn": "তালখড়ি গণকবর",
          "location": "Talkhari (upazila not stated in source)",
          "locationBn": "তালখড়ি (উৎসে উপজেলার উল্লেখ নেই)",
          "adm3Pcode": "BGD.004.007.003",
          "upazila": "Shalikha",
          "upazilaBn": "শালিখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.30127,
            "lng": 89.37603
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 7,
          "casualtiesDisplayBn": "৭ জন মুক্তিযোদ্ধা (নাম অজ্ঞাত)",
          "casualtiesDisplayEn": "7 freedom fighters (names unknown)",
          "date": "1971-11",
          "dateDisplayBn": "নভেম্বর ১৯৭১",
          "dateDisplayEn": "November 1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 46,
      "adm2Pcode": "BGD.003.006",
      "bbsCode": "BD3054",
      "adm1Pcode": "BGD.003",
      "name": "Madaripur",
      "nameBn": "মাদারীপুর",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 90.13914,
        "lat": 23.21762
      },
      "siteCount": 12,
      "enrichedCount": 11,
      "sites": [
        {
          "id": "madaripur-ar-howladar-jute-mill",
          "name": "AR Howladar Jute Mill Torture Camp, Killing Field & Mass Grave",
          "nameBn": "এ আর হাওলাদার জুট মিল নির্যাতনকেন্দ্র, বধ্যভূমি ও গণকবর",
          "location": "A. R. Howladar Jute Mills, Iter Pul area on the west side of Madaripur town (jetty on the Arial Khan river behind the mill), Madaripur Sadar",
          "locationBn": "এ আর হাওলাদার জুট মিলস, মাদারীপুর শহরের পশ্চিমে ইটের পুল এলাকা (মিলের পেছনে আড়িয়াল খাঁ নদীর জেটি), মাদারীপুর সদর",
          "adm3Pcode": "BGD.003.006.003",
          "upazila": "Madaripur Sadar",
          "upazilaBn": "মাদারীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19778,
            "lng": 90.19646
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 12,
          "casualties": 1000,
          "casualtiesDisplayBn": "এক হাজারের বেশি (জ্ঞানকোষ); অন্য বর্ণনায় ‘কয়েক হাজার’ ও ‘অগণিত’; জেটির নিচে ১৮৩টি নরমুণ্ডু পাওয়া যায়",
          "casualtiesDisplayEn": "More than 1,000 (Gyankosh); other accounts say 'several thousand' or 'countless'; 183 skulls found below the jetty",
          "date": "1971",
          "dateDisplayBn": "মে – ৮ ডিসেম্বর ১৯৭১ (ক্যাম্প স্থাপন ২৪ এপ্রিল; ৯ ডিসেম্বর গণকবর ও কঙ্কাল আবিষ্কৃত)",
          "dateDisplayEn": "May – 8 December 1971 (camp set up 24 April; remains found after liberation on 9 December)",
          "sources": [
            "gyankosh-vol1",
            "songramernotebook",
            "biswas-2000",
            "hasan-2001",
            "daily-purbodesh-1972-02-20",
            "daily-sangbad-1993-08-27",
            "daily-sangbad-1993-12-10",
            "muktijuddho-kosh-vol1"
          ]
        },
        {
          "id": "madaripur-shakuni-lake",
          "name": "Shakuni Lake",
          "nameBn": "শকুনী লেক",
          "location": "Madaripur town",
          "locationBn": "মাদারীপুর শহর",
          "adm3Pcode": "BGD.003.006.003",
          "upazila": "Madaripur Sadar",
          "upazilaBn": "মাদারীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.165935,
            "lng": 90.208071
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "madaripur-sendia-massacre",
          "name": "Sendia Massacre & Mass Graves (Barikadar Bari pond, Burir Vita)",
          "nameBn": "সেনদিয়া গণহত্যা ও গণকবর (বারিকাদার বাড়ির পুকুর পাড়, বুড়ির ভিটা)",
          "location": "Sendia village (Barikadar Bari pond north & east banks; Burir Vita bamboo grove & banana grove), Rajoir",
          "locationBn": "সেনদিয়া গ্রাম (বারিকাদার বাড়ির পুকুরের উত্তর ও পূর্ব পাড়; বুড়ির ভিটার বাশতলা ও কলাতলা), রাজৈর",
          "adm3Pcode": "BGD.003.006.004",
          "upazila": "Rajoir",
          "upazilaBn": "রাজৈর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.2095,
            "lng": 90.04741
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 110,
          "casualtiesDisplayBn": "১১০ জনের বেশি (চার গণকবরে যথাক্রমে ২৫+, ২৫+, ৩০+ ও ৩০+ জন)",
          "casualtiesDisplayEn": "More than 110 (four graves: 25+, 25+, 30+ and 30+)",
          "date": "1971-05",
          "dateDisplayBn": "৫ জ্যৈষ্ঠ (বাংলা সন), ১৯৭১",
          "dateDisplayEn": "5 Jyoishtho (Bengali calendar), May 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "madaripur-lalbridge-killing-field",
          "name": "Lalbridge (Red Bridge) Killing Field",
          "nameBn": "লালব্রিজ বধ্যভূমি",
          "location": "Lalbridge beside Bhurghata village on the Kalkini–Bhurghata road, Kalkini",
          "locationBn": "কালকিনি-ভুরঘাটা সড়কে ভুরঘাটা (ভুরাঘাটা) গ্রামের পাশে লালব্রিজ, কালকিনি",
          "adm3Pcode": "BGD.003.006.002",
          "upazila": "Kalkini",
          "upazilaBn": "কালকিনি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.07813,
            "lng": 90.22174
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 200,
          "casualtiesDisplayBn": "অন্তত দুশতাধিক",
          "casualtiesDisplayEn": "At least 200",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালে বিভিন্ন সময়)",
          "dateDisplayEn": "1971 (at various times during the war)",
          "sources": [
            "gyankosh-vol9"
          ]
        },
        {
          "id": "madaripur-mithapur-shikdar-bari-mass-grave",
          "name": "Mithapur Shikdar Bari Mass Grave",
          "nameBn": "মিঠাপুর শিকদার বাড়ি বধ্যভূমি ও গণকবর",
          "location": "Shikdar Bari, Mithapur village, Madaripur Sadar",
          "locationBn": "শিকদার বাড়ি, মিঠাপুর গ্রাম, মাদারীপুর সদর",
          "adm3Pcode": "BGD.003.006.003",
          "upazila": "Madaripur Sadar",
          "upazilaBn": "মাদারীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19778,
            "lng": 90.19646
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 16,
          "casualtiesDisplayBn": "১৬ জন",
          "casualtiesDisplayEn": "16",
          "date": "1971-05",
          "dateDisplayBn": "৫ জ্যৈষ্ঠ (বাংলা সন), ১৯৭১",
          "dateDisplayEn": "5 Jyoishtho (Bengali calendar), May 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "madaripur-mithapur-ghosh-bari-mass-grave",
          "name": "Mithapur Ghosh Bari Mass Grave",
          "nameBn": "মিঠাপুর ঘোষ বাড়ি বধ্যভূমি ও গণকবর",
          "location": "Ghosh Bari, Mithapur village, Madaripur Sadar",
          "locationBn": "ঘোষ বাড়ি, মিঠাপুর গ্রাম, মাদারীপুর সদর",
          "adm3Pcode": "BGD.003.006.003",
          "upazila": "Madaripur Sadar",
          "upazilaBn": "মাদারীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19778,
            "lng": 90.19646
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 22,
          "casualtiesDisplayBn": "২২ জন",
          "casualtiesDisplayEn": "22",
          "date": "1971",
          "dateDisplayBn": "১৭ আষাঢ় (বাংলা সন), ১৯৭১",
          "dateDisplayEn": "17 Asharh (Bengali calendar), 1971 (around the turn of June/July)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "madaripur-kamalapur-boidya-bari-mass-grave",
          "name": "Kamalapur Keshto Boidya Bari Pond Mass Grave",
          "nameBn": "কমলাপুর কেষ্ট বৈদ্যের বাড়ির পুকুর পাড় বধ্যভূমি ও গণকবর",
          "location": "Pond bank of Keshto Boidya's house, Kamalapur village, Madaripur (upazila not stated in source)",
          "locationBn": "কেষ্ট বৈদ্যের বাড়ির পুকুর পাড়, কমলাপুর গ্রাম, মাদারীপুর (উপজেলা উল্লেখ নেই)",
          "adm3Pcode": "BGD.003.006.003",
          "upazila": "Madaripur Sadar",
          "upazilaBn": "মাদারীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19778,
            "lng": 90.19646
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 15,
          "casualtiesDisplayBn": "১৫ জনের বেশি অজ্ঞাতনামা (অন্য তালিকায় সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "More than 15 unidentified (another list: number unknown)",
          "date": "1971",
          "dateDisplayBn": "৫ কার্তিক (অন্য তালিকায় ১৫ কার্তিক), ১৯৭১",
          "dateDisplayEn": "5 Kartik (15 Kartik in another list), 1971 (October/November)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "madaripur-bahadurpur-shikari-bari-mass-grave",
          "name": "Bahadurpur Shikari Bari Pond Mass Grave",
          "nameBn": "বাহাদুরপুর শিকারী বাড়ির পুকুর পাড় বধ্যভূমি ও গণকবর",
          "location": "Pond bank of Shikari Bari, Bahadurpur, Madaripur (upazila not stated in source)",
          "locationBn": "শিকারী বাড়ির পুকুর পাড়, বাহাদুরপুর, মাদারীপুর (উপজেলা উল্লেখ নেই)",
          "adm3Pcode": "BGD.003.006.003",
          "upazila": "Madaripur Sadar",
          "upazilaBn": "মাদারীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19778,
            "lng": 90.19646
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 29,
          "casualtiesDisplayBn": "২৯ জন",
          "casualtiesDisplayEn": "29",
          "date": "1971",
          "dateDisplayBn": "১৫ কার্তিক (বাংলা সন), ১৯৭১",
          "dateDisplayEn": "15 Kartik (Bengali calendar), 1971 (late October / early November)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "madaripur-chouhoddi-hatkhola-mass-grave",
          "name": "Chouhoddi Hatkhola Mass Grave",
          "nameBn": "চৌহদ্দি হাটখোলা বধ্যভূমি ও গণকবর",
          "location": "Hatkhola (market ground), Chouhoddi village, Madaripur (upazila not stated in source)",
          "locationBn": "হাটখোলা, চৌহদ্দি গ্রাম, মাদারীপুর (উপজেলা উল্লেখ নেই)",
          "adm3Pcode": "BGD.003.006.003",
          "upazila": "Madaripur Sadar",
          "upazilaBn": "মাদারীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19778,
            "lng": 90.19646
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 12,
          "casualtiesDisplayBn": "১২ জন",
          "casualtiesDisplayEn": "12",
          "date": "1971",
          "dateDisplayBn": "১৫ কার্তিক (বাংলা সন), ১৯৭১",
          "dateDisplayEn": "15 Kartik (Bengali calendar), 1971 (late October / early November)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "madaripur-purba-kalagachhia-sushen-haldar-bari-mass-grave",
          "name": "Purba Kalagachhdia Sushen Haldar Bari Mass Grave",
          "nameBn": "পূর্ব কলাগাছদিয়া সুষেণ হালদারের বাড়ির বধ্যভূমি ও গণকবর",
          "location": "Sushen Haldar's house, Purba Kalagachhdia (Purba Kalagachhi), Madaripur (upazila not stated in source)",
          "locationBn": "সুষেণ হালদারের বাড়ি, পূর্ব কলাগাছদিয়া (পূর্ব কলাগাছি), মাদারীপুর (উপজেলা উল্লেখ নেই)",
          "adm3Pcode": "BGD.003.006.003",
          "upazila": "Madaripur Sadar",
          "upazilaBn": "মাদারীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19778,
            "lng": 90.19646
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 10,
          "casualtiesDisplayBn": "১০ জন",
          "casualtiesDisplayEn": "10",
          "date": "1971",
          "dateDisplayBn": "১৫ কার্তিক (বাংলা সন), ১৯৭১",
          "dateDisplayEn": "15 Kartik (Bengali calendar), 1971 (late October / early November)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "madaripur-pakhulla-rashu-gatia-bari-mass-grave",
          "name": "Pakhulla Rashu Gatia Bari Pond Mass Grave",
          "nameBn": "পাখুল্যা রাশু গাটিয়ার বাড়ি পুকুর পাড় বধ্যভূমি ও গণকবর",
          "location": "Pond bank of Rashu Gatia's house, Pakhulla, Rajoir",
          "locationBn": "রাশু গাটিয়ার বাড়ির পুকুর পাড়, পাখুল্যা, রাজৈর",
          "adm3Pcode": "BGD.003.006.004",
          "upazila": "Rajoir",
          "upazilaBn": "রাজৈর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.2095,
            "lng": 90.04741
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অনেক (সঠিক সংখ্যা জানা যায়নি)",
          "casualtiesDisplayEn": "Many (exact number not established)",
          "date": "1971",
          "dateDisplayBn": "১৫ কার্তিক (বাংলা সন), ১৯৭১",
          "dateDisplayEn": "15 Kartik (Bengali calendar), 1971 (late October / early November)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "madaripur-kadambari-ganesh-pagol-ashram-mass-grave",
          "name": "Kadambari Ganesh Pagol Ashram Mass Grave",
          "nameBn": "কদমবাড়ী গণেশ পাগলের আশ্রম বধ্যভূমি ও গণকবর",
          "location": "Ganesh Pagol's Ashram, Kadambari, Rajoir",
          "locationBn": "গণেশ পাগলের আশ্রম, কদমবাড়ী, রাজৈর",
          "adm3Pcode": "BGD.003.006.004",
          "upazila": "Rajoir",
          "upazilaBn": "রাজৈর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.2095,
            "lng": 90.04741
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 10,
          "casualtiesDisplayBn": "১০ জনের বেশি",
          "casualtiesDisplayEn": "More than 10",
          "date": "1971-05",
          "dateDisplayBn": "৫ জ্যৈষ্ঠ (বাংলা সন), ১৯৭১",
          "dateDisplayEn": "5 Jyoishtho (Bengali calendar), May 1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 47,
      "adm2Pcode": "BGD.003.007",
      "bbsCode": "BD3056",
      "adm1Pcode": "BGD.003",
      "name": "Manikganj",
      "nameBn": "মানিকগঞ্জ",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 89.94563,
        "lat": 23.83737
      },
      "siteCount": 4,
      "enrichedCount": 3,
      "sites": [
        {
          "id": "manikganj-saturia-killing-field",
          "name": "Saturia Killing Field & Mass Grave (Saturia Hat, beside Pilot High School camp)",
          "nameBn": "সাটুরিয়া বধ্যভূমি ও গণকবর (সাটুরিয়া হাট, পাইলট উচ্চ বিদ্যালয় সংলগ্ন)",
          "location": "Open ground and canal north of Saturia Pilot High School (Pakistan Army camp), including Md. Monowar Hossain's homestead near Saturia Hat, Saturia",
          "locationBn": "সাটুরিয়া পাইলট উচ্চ বিদ্যালয়ের (পাকবাহিনীর ক্যাম্প) উত্তর পাশের ফাঁকা জায়গা ও খাল, সাটুরিয়া হাট সংলগ্ন মো. মনোয়ার হোসেনের বাড়ির ভিটাসহ, সাটুরিয়া",
          "adm3Pcode": "BGD.003.007.005",
          "upazila": "Saturia",
          "upazilaBn": "সাটুরিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.97143,
            "lng": 90.03719
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 7,
          "casualtiesDisplayBn": "শত শত মানুষ (মুক্তিযুদ্ধ কোষ); অসংখ্য লাশ মাটিচাপা দেয়া হয়",
          "casualtiesDisplayEn": "Hundreds of people (Muktijuddho Kosh); countless bodies buried",
          "date": "1971",
          "dateDisplayBn": "১৫ আগস্ট ১৯৭১-এর পর থেকে (পাকবাহিনীর ক্যাম্প স্থাপনের পর); স্বাধীনতার পর গণকবর খনন",
          "dateDisplayEn": "From 15 August 1971 (after the Pakistan Army camp was set up); graves excavated after liberation",
          "sources": [
            "gyankosh-vol10",
            "muktijuddho-kosh-vol2",
            "songramernotebook",
            "biswas-2000",
            "hasan-2001",
            "daily-bangla-1972-02-16",
            "muktijuddho-kosh-vol4"
          ]
        },
        {
          "id": "manikganj-tara-ghat-killing-field",
          "name": "Tara Ghat Killing Field",
          "nameBn": "তরাঘাট বধ্যভূমি",
          "location": "Tara Ghat on the bank of the Kaliganga River (a branch of the Dhaleshwari) (upazila not stated in source)",
          "locationBn": "কালীগঙ্গা নদীর (ধলেশ্বরীর শাখা) তীরে তরাঘাট",
          "adm3Pcode": "BGD.003.007.002",
          "upazila": "Ghior",
          "upazilaBn": "ঘিওর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.861885,
            "lng": 89.959922
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অসংখ্য (প্রতিদিন ১০-১২ জন করে ধরে এনে হত্যা)",
          "casualtiesDisplayEn": "Countless (10–12 people brought and killed daily)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকাল জুড়ে)",
          "dateDisplayEn": "1971 (throughout the war)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "manikganj-pti-killing-field",
          "name": "PTI Killing Field & Pond-side Mass Grave",
          "nameBn": "পিটিআই বধ্যভূমি ও পুকুরপাড় গণকবর",
          "location": "Primary Training Institute (PTI), west side of Manikganj bus stand on the Dhaka–Aricha highway, Manikganj town",
          "locationBn": "প্রাইমারি ট্রেনিং ইন্সটিটিউট (পিটিআই), ঢাকা-আরিচা মহাসড়কের মানিকগঞ্জ বাসস্ট্যান্ডের পশ্চিম পাশ, মানিকগঞ্জ শহর",
          "adm3Pcode": "BGD.003.007.004",
          "upazila": "Manikganj Sadar",
          "upazilaBn": "মানিকগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.86948,
            "lng": 89.998188
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য; পুকুরপাড়ের গণকবরে প্রত্যক্ষদর্শীদের মতে কমপক্ষে ১২-১৪টি লাশ",
          "casualtiesDisplayEn": "Countless; at least 12–14 bodies in the pond-side mass grave according to eyewitnesses",
          "date": "1971",
          "dateDisplayBn": "৮ এপ্রিল – ১৩ ডিসেম্বর ১৯৭১ (পুকুরপাড় গণকবরের নিহতদের ১২ ডিসেম্বর রাতে বা ১৩ ডিসেম্বর সকালে হত্যা করা হয় বলে ধারণা)",
          "dateDisplayEn": "8 April – 13 December 1971 (victims in the pond-side grave believed killed on the night of 12 or morning of 13 December)",
          "sources": [
            "gyankosh-vol6",
            "songramernotebook"
          ]
        },
        {
          "id": "manikganj-barangail-killing-field",
          "name": "Barangail Killing Field",
          "nameBn": "বরংগাইল বধ্যভূমি",
          "location": "Ghior",
          "locationBn": "ঘিওর",
          "adm3Pcode": "BGD.003.007.006",
          "upazila": "Shibalay",
          "upazilaBn": "শিবালয়",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.85233,
            "lng": 89.87204
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 48,
      "adm2Pcode": "BGD.003.008",
      "bbsCode": "BD3059",
      "adm1Pcode": "BGD.003",
      "name": "Munshiganj",
      "nameBn": "মুন্সিগঞ্জ",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 90.31254,
        "lat": 23.54556
      },
      "siteCount": 10,
      "enrichedCount": 10,
      "sites": [
        {
          "id": "munshiganj-keoar-killing-field",
          "name": "Keoar Canal (Satanikhil Canal) Killing Field",
          "nameBn": "কেওয়ার খাল (সাতানিখিল খাল) বধ্যভূমি",
          "location": "Satanikhil canal beside Keoar village, Munshiganj Sadar",
          "locationBn": "কেওয়াড় গ্রামের পাশে সাতানিখিল খাল, মুন্সীগঞ্জ সদর",
          "adm3Pcode": "BGD.003.008.003",
          "upazila": "Munshiganj Sadar",
          "upazilaBn": "মুন্সিগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.52789,
            "lng": 90.52253
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "১৪ জন বুদ্ধিজীবী (মুক্তিযোদ্ধাদের ভাষ্য); অসংখ্য নরকঙ্কাল (১৯৭২)",
          "casualtiesDisplayEn": "14 intellectuals (per freedom fighters' account); countless skeletons (1972 report)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (১৯৭২-এ নরকঙ্কাল দেখা যায়)",
          "dateDisplayEn": "1971 (skeletons reported in 1972)",
          "sources": [
            "songramernotebook",
            "daily-sangbad-1972-02-11",
            "dalilpatra-vol8"
          ]
        },
        {
          "id": "munshiganj-bhoberchar-killing-field",
          "name": "Bhoberchar College Road Killing Field & Mass Grave",
          "nameBn": "ভবেরচর কলেজ রোড বধ্যভূমি ও গণকবর",
          "location": "College Road, Bhoberchar, Gazaria",
          "locationBn": "কলেজ রোড, ভবেরচর, গজারিয়া",
          "adm3Pcode": "BGD.003.008.001",
          "upazila": "Gazaria",
          "upazilaBn": "গজারিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.559117,
            "lng": 90.655576
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 11,
          "casualtiesDisplayBn": "১১ জনের গণকবর",
          "casualtiesDisplayEn": "Mass grave of 11 people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "munshiganj-c-b-ghat",
          "name": "Old C&B Ferry Ghat (Baushia Ferry Ghat) Killing Field & Mass Graves",
          "nameBn": "পুরনো সিএন্ডবি ফেরিঘাট (বাউশিয়া ফেরিঘাট) বধ্যভূমি ও গণকবর",
          "location": "Beside the Meghna–Gomti Bridge on the Dhaka–Chattogram highway, Baushia, Gazaria",
          "locationBn": "ঢাকা-চট্টগ্রাম মহাসড়কে মেঘনা-গোমতী সেতুর পাশে, বাউশিয়া, গজারিয়া",
          "adm3Pcode": "BGD.003.008.001",
          "upazila": "Gazaria",
          "upazilaBn": "গজারিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.55769,
            "lng": 90.65238
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অসংখ্য মানুষ (দুটি বৃহৎ গণকবর)",
          "casualtiesDisplayEn": "Countless people (two large mass graves)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (স্বাধীনতার পর গণকবর আবিষ্কৃত)",
          "dateDisplayEn": "1971 (mass graves found after independence)",
          "sources": [
            "songramernotebook",
            "hasan-2001",
            "daily-purbodesh-1972-04-08"
          ]
        },
        {
          "id": "munshiganj-gazaria-gosairchar-massacre",
          "name": "Gazaria Massacre & Gosairchar Mass Grave",
          "nameBn": "গজারিয়া গণহত্যা ও গোসইরচর গণকবর",
          "location": "Gosairchar mass grave near the paved bridge by Gazaria T&T office; massacre across Gosaichar, Nayanagar, Baluchar, Bashgaon & Gazaria villages, Gazaria",
          "locationBn": "গজারিয়া টিএন্ডটি অফিসের কাছের পাকা সেতুর কাছে গোসইরচর; গোসাই চর, নয়ানগর, বালুচর, বাশগাও ও গজারিয়া গ্রাম, গজারিয়া",
          "adm3Pcode": "BGD.003.008.001",
          "upazila": "Gazaria",
          "upazilaBn": "গজারিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.55769,
            "lng": 90.65238
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 360,
          "casualtiesDisplayBn": "৩৬০ জন নিহত (দুই শতাধিক আহত); গোসইরচর গণকবরে প্রায় ৮০ জন শায়িত",
          "casualtiesDisplayEn": "360 killed (200+ wounded); about 80 buried in the Gosairchar mass grave",
          "date": "1971-05-09",
          "dateDisplayBn": "৯ মে ১৯৭১",
          "dateDisplayEn": "9 May 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "munshiganj-mathabhanga-khal-killing-field",
          "name": "Mathabhanga Canal Killing Field",
          "nameBn": "মাথাভাঙ্গা খাল বধ্যভূমি",
          "location": "Former Mathabhanga canal, east of Sonali Market, Gazaria",
          "locationBn": "সোনালী মার্কেটের পূর্ব পাশে সাবেক মাথাভাঙ্গা খাল, গজারিয়া",
          "adm3Pcode": "BGD.003.008.001",
          "upazila": "Gazaria",
          "upazilaBn": "গজারিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.55769,
            "lng": 90.65238
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 30,
          "casualtiesDisplayBn": "একটি হিন্দু পরিবারের ৩০ জন; সংলগ্ন ফলুদীতে আরও অসংখ্য",
          "casualtiesDisplayEn": "30 members of a Hindu family; countless more at adjoining Faludi",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "munshiganj-baluakandi-meghna-ferry-ghat-killing-field",
          "name": "Baluakandi Old Meghna Ferry Ghat Killing Field",
          "nameBn": "বালুয়াকান্দি সাবেক মেঘনা ফেরিঘাট বধ্যভূমি",
          "location": "East side of the former Meghna ferry ghat (now Meghna Bridge), Baluakandi, Gazaria",
          "locationBn": "সাবেক মেঘনা ফেরিঘাটের (বর্তমানে মেঘনা সেতু) পূর্ব পাশ, বালুয়াকান্দি, গজারিয়া",
          "adm3Pcode": "BGD.003.008.001",
          "upazila": "Gazaria",
          "upazilaBn": "গজারিয়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.55769,
            "lng": 90.65238
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অনেক মানুষ (সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "Many people (number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "munshiganj-abdullapur-palbari-killing-field",
          "name": "Abdullapur Palbari Killing Field",
          "nameBn": "আব্দুল্লাপুর পালবাড়ি বধ্যভূমি",
          "location": "Palbari pond bank, Abdullapur, Tongibari",
          "locationBn": "পালবাড়ি পুকুরপাড়, আব্দুল্লাপুর, টঙ্গীবাড়ি",
          "adm3Pcode": "BGD.003.008.006",
          "upazila": "Tongibari",
          "upazilaBn": "টংগীবাড়ি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.51029,
            "lng": 90.46597
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 17,
          "casualtiesDisplayBn": "অন্তত ১৭ জন",
          "casualtiesDisplayEn": "At least 17",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "munshiganj-harganga-college-killing-field",
          "name": "Government Harganga College Killing Field",
          "nameBn": "সরকারি হরগঙ্গা কলেজ বধ্যভূমি",
          "location": "Government Harganga College, Munshiganj (upazila not stated in source)",
          "locationBn": "সরকারি হরগঙ্গা কলেজ, মুন্সীগঞ্জ (সূত্রে উপজেলা উল্লেখ নেই)",
          "adm3Pcode": "BGD.003.008.003",
          "upazila": "Munshiganj Sadar",
          "upazilaBn": "মুন্সিগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.54867,
            "lng": 90.53795
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অগণিত মুক্তিকামী মানুষ",
          "casualtiesDisplayEn": "Countless pro-liberation people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "munshiganj-panchghariyakandi-khal-killing-field",
          "name": "Panchghariyakandi Canal Killing Field",
          "nameBn": "পাঁচঘরিয়াকান্দি খাল বধ্যভূমি",
          "location": "Panchghariyakandi canal beside Harganga College, Munshiganj (upazila not stated in source)",
          "locationBn": "হরগঙ্গা কলেজের পাশে পাঁচঘরিয়াকান্দি খাল, মুন্সীগঞ্জ (সূত্রে উপজেলা উল্লেখ নেই)",
          "adm3Pcode": "BGD.003.008.003",
          "upazila": "Munshiganj Sadar",
          "upazilaBn": "মুন্সিগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.54867,
            "lng": 90.53795
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু বাঙালি",
          "casualtiesDisplayEn": "Many Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "munshiganj-high-school-hostel-mass-grave",
          "name": "Munshiganj High School Hostel Mass Grave",
          "nameBn": "মুন্সিগঞ্জ উচ্চ বিদ্যালয় ছাত্রাবাস গণকবর",
          "location": "Hostel of Munshiganj High School (army camp), Munshiganj (upazila not stated in source)",
          "locationBn": "মুন্সিগঞ্জ উচ্চ বিদ্যালয় ছাত্রাবাস, মুন্সিগঞ্জ (সূত্রে উপজেলা উল্লেখ নেই)",
          "adm3Pcode": "BGD.003.008.003",
          "upazila": "Munshiganj Sadar",
          "upazilaBn": "মুন্সিগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.52789,
            "lng": 90.52253
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ",
          "casualtiesDisplayEn": "Many people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (স্বাধীনতার পরপর গণকবর দেখা যায়)",
          "dateDisplayEn": "1971 (graves seen soon after independence)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        }
      ]
    },
    {
      "id": 49,
      "adm2Pcode": "BGD.004.008",
      "bbsCode": "BD4057",
      "adm1Pcode": "BGD.004",
      "name": "Meherpur",
      "nameBn": "মেহেরপুর",
      "division": "Khulna",
      "divisionBn": "খুলনা",
      "centroid": {
        "lng": 88.68995,
        "lat": 23.7753
      },
      "siteCount": 16,
      "enrichedCount": 16,
      "sites": [
        {
          "id": "meherpur-meherpur-college",
          "name": "Meherpur (Government) College Field Torture Camp & Killing Field",
          "nameBn": "মেহেরপুর সরকারি কলেজ মাঠ বধ্যভূমি",
          "location": "Meherpur Government College campus and field (behind/north of the college), beside the Meherpur–Kushtia road, east end of Meherpur town, Meherpur Sadar",
          "locationBn": "মেহেরপুর সরকারি কলেজ ক্যাম্পাস ও কলেজ মাঠ (কলেজের পেছন/উত্তর দিক), মেহেরপুর-কুষ্টিয়া সড়কের পাশে, মেহেরপুর শহরের পূর্ব প্রান্ত, মেহেরপুর সদর",
          "adm3Pcode": "BGD.004.008.003",
          "upazila": "Meherpur Sadar",
          "upazilaBn": "মেহেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.768291,
            "lng": 88.64248
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 8,
          "casualties": 500,
          "casualtiesDisplayBn": "৫ শতাধিক নারী-পুরুষ (কলেজের উত্তরের বধ্যভূমিতে কমপক্ষে প্রায় পাঁচশ জনকে হত্যার অনুমান)",
          "casualtiesDisplayEn": "500+ men and women (an estimated at least ~500 killed at the killing field north of the college)",
          "date": "1971",
          "dateDisplayBn": "১৯–২০ এপ্রিল ১৯৭১-এ ঘাঁটি স্থাপনের পর মুক্তিযুদ্ধজুড়ে",
          "dateDisplayEn": "From the base's establishment on 19–20 April 1971 through the war",
          "sources": [
            "gyankosh-vol8",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "daily-sangbad-1993-05-21"
          ]
        },
        {
          "id": "meherpur-wapda-mor",
          "name": "WAPDA Mor Killing Field",
          "nameBn": "ওয়াপদা মোড় বধ্যভূমি",
          "location": "WAPDA Mor, Meherpur town, Meherpur Sadar",
          "locationBn": "ওয়াপদা মোড়, মেহেরপুর শহর, মেহেরপুর সদর",
          "adm3Pcode": "BGD.004.008.003",
          "upazila": "Meherpur Sadar",
          "upazilaBn": "মেহেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.768819,
            "lng": 88.636752
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত; শহর ও আশপাশের বহু মানুষ",
          "casualtiesDisplayEn": "Unknown; many people from the town and its surroundings",
          "date": "1971-04-18",
          "dateDisplayBn": "১৮ এপ্রিল ১৯৭১ (প্রথম গণহত্যা) ও পরবর্তী মাসগুলো",
          "dateDisplayEn": "18 April 1971 (first massacre) and the following months",
          "sources": [
            "gyankosh-vol8",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "daily-sangbad-1993-05-21"
          ]
        },
        {
          "id": "meherpur-bhatpara-nilkuthi",
          "name": "Bhatpara Nilkuthi (Bhatpara Kuthi) Camp Killing Field",
          "nameBn": "ভাটপাড়া নীলকুঠি (ভাটপাড়া কুঠি) বধ্যভূমি",
          "location": "Old indigo kuthi on the bank of the Kazla river, Bhatpara village, north of Gangni, Gangni",
          "locationBn": "কাজলা নদীর তীরে ভাটপাড়া গ্রামের নীলকুঠি, গাংনী উপজেলার উত্তর দিক, গাংনী",
          "adm3Pcode": "BGD.004.008.001",
          "upazila": "Gangni",
          "upazilaBn": "গাংনী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.843178,
            "lng": 88.702015
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 6,
          "casualtiesDisplayBn": "বহু; স্থানীয় ৬ জনের নাম-পরিচয় জানা গেছে",
          "casualtiesDisplayEn": "Many; six local victims identified by name",
          "date": "1971",
          "dateDisplayBn": "মে-র প্রথমার্ধ – ৩ ডিসেম্বর ১৯৭১ (নামপরিচয় জানা ৬ জন নিহত ১৫ আগস্ট)",
          "dateDisplayEn": "First half of May – 3 December 1971 (six identified victims killed on 15 August)",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "meherpur-college-mor-mass-grave",
          "name": "Meherpur College Mor Mass Grave",
          "nameBn": "মেহেরপুর কলেজ মোড় গণকবর",
          "location": "South of Meherpur College, beside the Meherpur–Chuadanga road (College Mor), Meherpur Sadar",
          "locationBn": "মেহেরপুর কলেজের দক্ষিণে মেহেরপুর-চুয়াডাঙ্গা সড়কের পাশে (কলেজ মোড়), মেহেরপুর সদর",
          "adm3Pcode": "BGD.004.008.003",
          "upazila": "Meherpur Sadar",
          "upazilaBn": "মেহেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.76829,
            "lng": 88.64248
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অসংখ্য অশনাক্ত শহীদের দেহাবশেষ (কলেজ বধ্যভূমির আনুমানিক প্রায় ৫০০ শহীদের অধিকাংশ)",
          "casualtiesDisplayEn": "Remains of countless unidentified victims (most of the estimated ~500 killed at the college killing field)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তির পর দেহাবশেষ এখানে সমাহিত)",
          "dateDisplayEn": "1971 (remains reburied here after liberation)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "gyankosh-vol8"
          ]
        },
        {
          "id": "meherpur-court-building-mass-grave",
          "name": "Meherpur Court Building Massacre & Mass Grave",
          "nameBn": "মেহেরপুর কোর্ট বিল্ডিং গণকবর",
          "location": "In front of the old court building, Meherpur town, Meherpur Sadar",
          "locationBn": "মেহেরপুর কোর্ট বিল্ডিং (পুরাতন)-এর সামনে, মেহেরপুর শহর, মেহেরপুর সদর",
          "adm3Pcode": "BGD.004.008.003",
          "upazila": "Meherpur Sadar",
          "upazilaBn": "মেহেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.7795,
            "lng": 88.64137
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 8,
          "casualtiesDisplayBn": "৮ জন গ্রামবাসী (গোভীপুর)",
          "casualtiesDisplayEn": "8 villagers (from Gobhipur)",
          "date": "1971-04-29",
          "dateDisplayBn": "২৯ এপ্রিল ১৯৭১",
          "dateDisplayEn": "29 April 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "meherpur-dc-office-killing-field",
          "name": "Meherpur District Administration Office Killing Field",
          "nameBn": "মেহেরপুর জেলা প্রশাসন কার্যালয় বধ্যভূমি",
          "location": "District Administration Office compound, Meherpur town, Meherpur Sadar",
          "locationBn": "জেলা প্রশাসন কার্যালয় চত্বর, মেহেরপুর শহর, মেহেরপুর সদর",
          "adm3Pcode": "BGD.004.008.003",
          "upazila": "Meherpur Sadar",
          "upazilaBn": "মেহেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.7795,
            "lng": 88.64137
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত; যুদ্ধ শেষে বহু নরকঙ্কাল উদ্ধার",
          "casualtiesDisplayEn": "Unknown; many skeletons recovered after the war",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "daily-sangbad-1993-05-21"
          ]
        },
        {
          "id": "meherpur-vocational-killing-field",
          "name": "Meherpur Vocational Training Institute Torture Center & Killing Field",
          "nameBn": "মেহেরপুর ভকেশনাল (ভোকেশনাল ট্রেনিং ইনস্টিটিউট) বধ্যভূমি",
          "location": "Vocational Training Institute (college), Meherpur town, Meherpur Sadar",
          "locationBn": "ভোকেশনাল ট্রেনিং ইনস্টিটিউট (কলেজ), মেহেরপুর শহর, মেহেরপুর সদর",
          "adm3Pcode": "BGD.004.008.003",
          "upazila": "Meherpur Sadar",
          "upazilaBn": "মেহেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.7795,
            "lng": 88.64137
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 100,
          "casualtiesDisplayBn": "শত শত মুক্তিযোদ্ধা (স্বাধীনতার পর শতাধিক মানুষের মাথা ও কঙ্কাল উদ্ধার)",
          "casualtiesDisplayEn": "Hundreds of freedom fighters (remains of 100+ people recovered after independence)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "azam-meherpurer-itihas-vol1",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "meherpur-bus-stand-killing-field",
          "name": "Meherpur Bus Stand Killing Field",
          "nameBn": "মেহেরপুর বাসস্ট্যান্ড বধ্যভূমি",
          "location": "Bus stand area, Meherpur town, Meherpur Sadar",
          "locationBn": "বাসস্ট্যান্ড এলাকা, মেহেরপুর শহর, মেহেরপুর সদর",
          "adm3Pcode": "BGD.004.008.003",
          "upazila": "Meherpur Sadar",
          "upazilaBn": "মেহেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.769361,
            "lng": 88.636023
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত; বহু যাত্রী",
          "casualtiesDisplayEn": "Unknown; many travellers",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "daily-sangbad-1993-05-21"
          ]
        },
        {
          "id": "meherpur-gorosthan-para-killing-field",
          "name": "Gorosthan Para Killing Field & Central Mass Grave",
          "nameBn": "গোরস্থান পাড়া বধ্যভূমি ও কেন্দ্রীয় গণকবর",
          "location": "Gorosthan Para, beside the municipal graveyard, Meherpur town, Meherpur Sadar",
          "locationBn": "গোরস্থান পাড়া, পৌর কবরস্থানের পাশে, মেহেরপুর শহর, মেহেরপুর সদর",
          "adm3Pcode": "BGD.004.008.003",
          "upazila": "Meherpur Sadar",
          "upazilaBn": "মেহেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.7795,
            "lng": 88.64137
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "daily-sangbad-1993-05-21"
          ]
        },
        {
          "id": "meherpur-kalachandpur-killing-field",
          "name": "Kalachandpur Killing Field",
          "nameBn": "কালাচাঁদপুর বধ্যভূমি",
          "location": "Beside the Kalachandpur road, Kalachandpur, Meherpur (upazila not stated in source)",
          "locationBn": "কালাচাঁদপুর সড়ক সংলগ্ন স্থান, কালাচাঁদপুর, মেহেরপুর",
          "adm3Pcode": "BGD.004.008.003",
          "upazila": "Meherpur Sadar",
          "upazilaBn": "মেহেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.7795,
            "lng": 88.64137
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 50,
          "casualtiesDisplayBn": "অর্ধশত মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "About 50 freedom fighters",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "islam-meherpurer-itihas-vol1"
          ]
        },
        {
          "id": "meherpur-terghoria-killing-field",
          "name": "Terghoria (Bil Kulbati) Killing Field",
          "nameBn": "তেড়ঘড়িয়া বধ্যভূমি",
          "location": "Bil Kulbati, Terghoria village, border area, Meherpur Sadar",
          "locationBn": "বিল কুলবতী, তেড়ঘড়িয়া গ্রাম, সীমান্ত এলাকা, মেহেরপুর সদর",
          "adm3Pcode": "BGD.004.008.003",
          "upazila": "Meherpur Sadar",
          "upazilaBn": "মেহেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.7795,
            "lng": 88.64137
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "সংখ্যা অজ্ঞাত; অনেক মুক্তিযোদ্ধা ও সাধারণ নারী-পুরুষ",
          "casualtiesDisplayEn": "Unknown; many freedom fighters and ordinary men and women",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "azam-meherpurer-itihas-vol1"
          ]
        },
        {
          "id": "meherpur-kola-mass-grave",
          "name": "Kola Massacre & Mass Grave",
          "nameBn": "কোলা গণহত্যা ও গণকবর",
          "location": "Banyan tree near Kader Member's house, Kola village, Meherpur (upazila not stated in source)",
          "locationBn": "কাদের মেম্বারের বাড়ির কাছে বটতলা, কোলা গ্রাম, মেহেরপুর",
          "adm3Pcode": "BGD.004.008.003",
          "upazila": "Meherpur Sadar",
          "upazilaBn": "মেহেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.7795,
            "lng": 88.64137
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 6,
          "casualtiesDisplayBn": "৬ জন (মহাজনপুরের ৪ জন মুজাহিদ ও কোলা গ্রামের ২ জন)",
          "casualtiesDisplayEn": "6 (four Mujahids from Mahajanpur and two men of Kola)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "meherpur-bamundi-school-killing-field",
          "name": "Bamundi Primary School Killing Field & Mass Grave",
          "nameBn": "বামুন্দি প্রাইমারি স্কুল বধ্যভূমি ও গণকবর",
          "location": "Behind Bamundi Primary School, on the Meherpur–Kushtia highway, Bamundi, Gangni",
          "locationBn": "বামুন্দি প্রাইমারি স্কুলের পেছনে, মেহেরপুর-কুষ্টিয়া মহাসড়ক, বামুন্দি, গাংনী",
          "adm3Pcode": "BGD.004.008.001",
          "upazila": "Gangni",
          "upazilaBn": "গাংনী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.890302,
            "lng": 88.80545
          },
          "precision": "exact",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অসংখ্য; সংখ্যা ও পরিচয় জানা যায়নি",
          "casualtiesDisplayEn": "Countless; numbers and identities unknown",
          "date": "1971",
          "dateDisplayBn": "মে-র প্রথমার্ধ – ৩ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "First half of May – 3 December 1971",
          "sources": [
            "gyankosh-vol6",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "meherpur-kazipur-mass-grave",
          "name": "Kazipur Massacre & Mass Grave",
          "nameBn": "কাজীপুর গণহত্যা ও গণকবর",
          "location": "Open field of Kazipur village near the Indian border (killings at neighbouring Sahebnagar), Gangni",
          "locationBn": "কাজীপুর গ্রামের ফাঁকা মাঠ, সীমান্তবর্তী (হত্যাকাণ্ড পার্শ্ববর্তী সাহেবনগরে), গাংনী",
          "adm3Pcode": "BGD.004.008.001",
          "upazila": "Gangni",
          "upazilaBn": "গাংনী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.892195,
            "lng": 88.805489
          },
          "precision": "locality",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 6,
          "casualtiesDisplayBn": "গণকবরে ৬ জন (৩ মুক্তিযোদ্ধা ও ৩ গ্রামবাসী); কাজীপুর গ্রামের মোট কমপক্ষে ১৬ জন",
          "casualtiesDisplayEn": "6 in the mass grave (3 freedom fighters, 3 villagers); at least 16 villagers of Kazipur killed in all",
          "date": "1971-08-15",
          "dateDisplayBn": "১৫ আগস্ট ১৯৭১ (১৬ আগস্ট সমাহিত); গ্রামে ৩০ মে ও ২ জুনেও গণহত্যা",
          "dateDisplayEn": "15 August 1971 (buried 16 August); the village also suffered massacres on 30 May and 2 June",
          "sources": [
            "gyankosh-vol2",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "meherpur-tepur-math-mass-grave",
          "name": "Tepur Math Massacre & Mass Grave",
          "nameBn": "টেপুর মাঠ গণকবর",
          "location": "Tepur Math, between Kulbaria and Hinda villages (upazila not stated in source; killers came from the Bhatpara Kuthi camp, Gangni)",
          "locationBn": "টেপুর মাঠ, কুলবাড়িয়া ও হিন্দা গ্রামের মাঝখানে",
          "adm3Pcode": "BGD.004.008.001",
          "upazila": "Gangni",
          "upazilaBn": "গাংনী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.81787,
            "lng": 88.74971
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 8,
          "casualtiesDisplayBn": "৮ জন গ্রামবাসী",
          "casualtiesDisplayEn": "8 villagers",
          "date": "1971-10-15",
          "dateDisplayBn": "১৫ অক্টোবর ১৯৭১",
          "dateDisplayEn": "15 October 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "meherpur-jorpukuria-killing-field",
          "name": "Jorpukuria Killing Field",
          "nameBn": "জোড়পুকুরিয়া বধ্যভূমি",
          "location": "Jorpukuria–Sholotaka road junction on the Meherpur–Kushtia road, Gangni",
          "locationBn": "মেহেরপুর-কুষ্টিয়া সড়কের জোড়পুকুরিয়া ষোলটাকা রাস্তার সংযোগস্থল, গাংনী",
          "adm3Pcode": "BGD.004.008.001",
          "upazila": "Gangni",
          "upazilaBn": "গাংনী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.81787,
            "lng": 88.74971
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 100,
          "casualtiesDisplayBn": "শত শত নারী-পুরুষ-শিশু (স্বাধীনতার পর শতাধিক মাথার খুলি উদ্ধার)",
          "casualtiesDisplayEn": "Hundreds of men, women and children (100+ skulls recovered after independence)",
          "date": "1971-07-28",
          "dateDisplayBn": "২৮ জুলাই ১৯৭১",
          "dateDisplayEn": "28 July 1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol2",
            "daily-sangbad-1993-05-21",
            "daily-sangbad-1995-11-25"
          ]
        }
      ]
    },
    {
      "id": 50,
      "adm2Pcode": "BGD.008.002",
      "bbsCode": "BD6058",
      "adm1Pcode": "BGD.008",
      "name": "Moulvibazar",
      "nameBn": "মৌলভীবাজার",
      "division": "Sylhet",
      "divisionBn": "সিলেট",
      "centroid": {
        "lng": 91.7865,
        "lat": 24.4337
      },
      "siteCount": 42,
      "enrichedCount": 41,
      "sites": [
        {
          "id": "moulvibazar-shamshernagar-killing-field",
          "name": "Shamshernagar Airbase Killing Field and Mass Grave",
          "nameBn": "শমশেরনগর বিমানঘাঁটি বধ্যভূমি ও গণকবর",
          "location": "Shamshernagar airbase (British-era airfield), Shamshernagar union, Kamalganj",
          "locationBn": "শমশেরনগর বিমানঘাঁটি, শমশেরনগর ইউনিয়ন, কমলগঞ্জ",
          "adm3Pcode": "BGD.008.002.003",
          "upazila": "Kamalganj",
          "upazilaBn": "কমলগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.39904,
            "lng": 91.912727
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 8,
          "casualtiesDisplayBn": "অজ্ঞাত; প্রায় প্রতিদিন হত্যা করা হতো",
          "casualtiesDisplayEn": "Unknown; killings almost daily",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (একটি তালিকায় ১৭ মে-র হত্যাকাণ্ডের উল্লেখ)",
          "dateDisplayEn": "1971 (one list records killings on 17 May)",
          "sources": [
            "songramernotebook",
            "muktijuddho-kosh-vol2",
            "tajul-sylhete-muktijuddher-smarok",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4"
          ]
        },
        {
          "id": "moulvibazar-panchgaon-massacre",
          "name": "Panchgaon Massacre and Mass Grave",
          "nameBn": "পাঁচগাঁও গণহত্যা ও গণকবর",
          "location": "Pond of Hiranmoy Das, Panchgaon village, Panchgaon union, about 4 km north of Rajnagar upazila sadar",
          "locationBn": "হিরন্ময় দাসের দিঘির পাড়, পাঁচগাঁও গ্রাম, পাঁচগাঁও ইউনিয়ন, রাজনগর উপজেলা সদর থেকে প্রায় ৪ কিমি উত্তরে",
          "adm3Pcode": "BGD.008.002.006",
          "upazila": "Rajnagar",
          "upazilaBn": "রাজনগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52286,
            "lng": 91.87223
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 58,
          "casualtiesDisplayBn": "৫৯ জন (মুক্তিযুদ্ধ কোষ); জেলা তালিকায় ৭০-৮০ জনকে ধরে আনার পর ৫৮ জনকে গণকবর",
          "casualtiesDisplayEn": "59 (Muktijuddho Kosh); the district list: 70-80 rounded up, 58 buried in the mass grave",
          "date": "1971-05-07",
          "dateDisplayBn": "৭ মে ১৯৭১ (জেলা তালিকায় ১২ বৈশাখ ১৩৭৮, শুক্রবার)",
          "dateDisplayEn": "7 May 1971 (the district list gives 12 Baishakh 1378 BS, a Friday)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "tajul-sylhete-gonohotya",
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-bharaura-killing-field",
          "name": "Bharaura (Rahamara) Tea Garden Killing Field",
          "nameBn": "ভাড়াউড়া (রাহামারা) চা বাগান বধ্যভূমি",
          "location": "Rahamara, Bharaura tea garden, beside Sreemangal Government College, Sreemangal",
          "locationBn": "রাহামারা, ভাড়াউড়া চা বাগান, শ্রীমঙ্গল সরকারি কলেজ সংলগ্ন, শ্রীমঙ্গল",
          "adm3Pcode": "BGD.008.002.007",
          "upazila": "Sreemangal",
          "upazilaBn": "শ্রীমঙ্গল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.31854,
            "lng": 91.729747
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 10,
          "casualties": 50,
          "casualtiesDisplayBn": "৫০ জন চা শ্রমিক",
          "casualtiesDisplayEn": "50 tea workers",
          "date": "1971-05-01",
          "dateDisplayBn": "১ মে ১৯৭১",
          "dateDisplayEn": "1 May 1971",
          "sources": [
            "songramernotebook",
            "tajul-sylhete-gonohotya",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "dalilpatra-vol8",
            "daily-purbodesh-1972-02-26",
            "daily-sangbad-1972-02-26",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "moulvibazar-dhorkapon-killing-field",
          "name": "Dhorkapon Killing Field",
          "nameBn": "ধরকাপন বধ্যভূমি",
          "location": "Kulaura",
          "locationBn": "কুলাউড়া",
          "adm3Pcode": "BGD.008.002.004",
          "upazila": "Kulaura",
          "upazilaBn": "কুলাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52263,
            "lng": 92.03407
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "moulvibazar-juri-killing-field",
          "name": "Juri Killing Field (behind Janata Bank)",
          "nameBn": "জুড়ী বধ্যভূমি (জনতা ব্যাংক ভবনের পেছনে)",
          "location": "Pond behind the Janata Bank building, Juri upazila sadar",
          "locationBn": "জনতা ব্যাংক ভবনের পেছনের পুকুর, জুড়ী উপজেলা সদর",
          "adm3Pcode": "BGD.008.002.002",
          "upazila": "Juri",
          "upazilaBn": "জুড়ী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.59731,
            "lng": 92.11877
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 5,
          "casualtiesDisplayBn": "অনেক; বহু নরকঙ্কাল উদ্ধার, অন্তত ৫ জনের নাম জানা",
          "casualtiesDisplayEn": "Many; numerous skeletons recovered, at least 5 named victims",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol3"
          ]
        },
        {
          "id": "moulvibazar-deorachhara-tea-garden-massacre",
          "name": "Deorachhara (Deowachhara) Tea Garden Massacre",
          "nameBn": "দেওড়াছড়া (দেওয়াছড়া) চা বাগান গণহত্যা ও গণকবর",
          "location": "Deorachhara tea garden (section 25 per district list), Rahimpur union, Kamalganj",
          "locationBn": "দেওড়াছড়া চা বাগান, রহিমপুর ইউনিয়ন, কমলগঞ্জ",
          "adm3Pcode": "BGD.008.002.003",
          "upazila": "Kamalganj",
          "upazilaBn": "কমলগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.35249,
            "lng": 91.85557
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "প্রায় ৭০ জন শ্রমিককে গুলি করা হয়; ১২ জন বেঁচে যান",
          "casualtiesDisplayEn": "About 70 workers shot; 12 survived",
          "date": "1971",
          "dateDisplayBn": "৩ এপ্রিল ১৯৭১ (জাদুঘর সংকলন); জেলা তালিকায় ৩ মে (সোমবার)",
          "dateDisplayEn": "3 April 1971 (museum compilation); the district list gives 3 May (Monday)",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "tajul-sylhete-gonohotya",
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-patrakola-tea-garden-killing-field",
          "name": "Patrakola Tea Garden Killing Field",
          "nameBn": "পাত্রকলা চা বাগান বধ্যভূমি",
          "location": "Field north-east of the manager's bungalow (Pakistan Army camp), Patrakola tea garden, Kamalganj border area",
          "locationBn": "পাত্রকলা চা বাগানের ব্যবস্থাপকের বাংলোর উত্তর-পূর্ব দিকের মাঠ, কমলগঞ্জ সীমান্ত এলাকা",
          "adm3Pcode": "BGD.008.002.003",
          "upazila": "Kamalganj",
          "upazilaBn": "কমলগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.35249,
            "lng": 91.85557
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত; অসংখ্য মানুষকে বন্দি ও নির্যাতন",
          "casualtiesDisplayEn": "Unknown; numerous people detained and tortured",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকাল)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-chaitraghat-killing-field",
          "name": "Chaitraghat Killing Field",
          "nameBn": "চৈত্রাঘাট বধ্যভূমি",
          "location": "Chaitraghat village on the bank of the Dhalai river, Kamalganj",
          "locationBn": "ধলাই নদীর তীরে চৈত্রাঘাট গ্রাম, কমলগঞ্জ",
          "adm3Pcode": "BGD.008.002.003",
          "upazila": "Kamalganj",
          "upazilaBn": "কমলগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.35249,
            "lng": 91.85557
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "১৩ জন (স্থানীয় ব্যক্তির ভাষ্য অনুযায়ী)",
          "casualtiesDisplayEn": "13 (according to a local informant)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকাল)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-pancheshwar-langu-chhara-killing-site",
          "name": "Pancheshwar (Langu Chhara) Killing Site",
          "nameBn": "পঞ্চেশ্বর (লঙ্গু ছড়ার পাড়) হত্যাকাণ্ডস্থল",
          "location": "Bank of Langu Chhara, Pancheshwar village, Mansurnagar union, Rajnagar (archive post titled 'Khalagaon killing field')",
          "locationBn": "লঙ্গু ছড়ার পাড়, পঞ্চেশ্বর গ্রাম, মনসুরনগর ইউনিয়ন, রাজনগর",
          "adm3Pcode": "BGD.008.002.006",
          "upazila": "Rajnagar",
          "upazilaBn": "রাজনগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52286,
            "lng": 91.87223
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 2,
          "casualtiesDisplayBn": "পঞ্চেশ্বরে ২ জন; একই দিনে মুন্সিবাজার এলাকায় আরও ৫ জন",
          "casualtiesDisplayEn": "2 at Pancheshwar; 5 more in the Munshibazar area the same day",
          "date": "1971-05-01",
          "dateDisplayBn": "১ মে ১৯৭১",
          "dateDisplayEn": "1 May 1971",
          "sources": [
            "songramernotebook",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "moulvibazar-khalagaon-dharbari-mass-grave",
          "name": "Khalagaon Dharbari Mass Grave",
          "nameBn": "খালগাঁও ধরবাড়ির গণকবর",
          "location": "House of Surati Dhar, Khalagaon village, Munshibazar union, Rajnagar",
          "locationBn": "সুরতি ধর বাবুর বাড়ি, খালগাঁও গ্রাম, মুন্সিবাজার ইউনিয়ন, রাজনগর",
          "adm3Pcode": "BGD.008.002.006",
          "upazila": "Rajnagar",
          "upazilaBn": "রাজনগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52286,
            "lng": 91.87223
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 14,
          "casualtiesDisplayBn": "১৪ জন",
          "casualtiesDisplayEn": "14",
          "date": "1971-12-03",
          "dateDisplayBn": "৩ ডিসেম্বর ১৯৭১ (ভোর)",
          "dateDisplayEn": "3 December 1971 (dawn)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-loyauni-tea-garden-killing-field",
          "name": "Loyauni Tea Garden Killing Field",
          "nameBn": "লোয়াইউনি চা বাগান বধ্যভূমি",
          "location": "Near Hatubhanga hill, Loyauni tea garden, Kulaura",
          "locationBn": "হাটুভাঙ্গা পাহাড়ের কাছে, লোয়াইউনি চা বাগান, কুলাউড়া",
          "adm3Pcode": "BGD.008.002.004",
          "upazila": "Kulaura",
          "upazilaBn": "কুলাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52263,
            "lng": 92.03407
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 4,
          "casualtiesDisplayBn": "৪ জন",
          "casualtiesDisplayEn": "4",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকাল)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-sadhubabar-bottola-killing-field",
          "name": "Sadhubabar Bottola (Bhurbhuria Chhara) Killing Field",
          "nameBn": "সাধুবাবার বটগাছতলা (ভুরভুরিয়া ছড়া) বধ্যভূমি",
          "location": "Beside Bhurbhuria Chhara, east of Sreemangal town by the Sreemangal-Bhanugachh road (now within the BGB camp), Sreemangal",
          "locationBn": "ভুরভুরিয়া ছড়ার কাছে, শ্রীমঙ্গল শহরের পূর্বপাশে শ্রীমঙ্গল-ভানুগাছ সড়কের পাশে (বর্তমানে বিজিবি ক্যাম্প এলাকা), শ্রীমঙ্গল",
          "adm3Pcode": "BGD.008.002.007",
          "upazila": "Sreemangal",
          "upazilaBn": "শ্রীমঙ্গল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.30986,
            "lng": 91.73087
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 8,
          "casualtiesDisplayBn": "শত শত মানুষ; জ্ঞানকোষে ৪০ জনের বেশি শহীদের নাম",
          "casualtiesDisplayEn": "Hundreds; the encyclopedia names more than 40 victims",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকাল)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol10",
            "songramernotebook",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "dalilpatra-vol8",
            "daily-sangbad-1972-02-26",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "moulvibazar-purbasha-killing-site",
          "name": "Purbasha Killing Site",
          "nameBn": "পূর্বাশা বধ্যভূমি",
          "location": "Hill-stream bank by the Dewan Shamsul Islam Primary School field, Purbasha residential area beside Bhurbhuria tea garden, Sreemangal upazila sadar",
          "locationBn": "দেওয়ান সামসুল ইসলাম প্রাথমিক বিদ্যালয়ের মাঠ ও পাহাড়ি ছড়ার পাড়, পূর্বাশা আবাসিক এলাকা (ভুরভুরিয়া চা বাগানের পাশে), শ্রীমঙ্গল",
          "adm3Pcode": "BGD.008.002.007",
          "upazila": "Sreemangal",
          "upazilaBn": "শ্রীমঙ্গল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.30986,
            "lng": 91.73087
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "৮ জন যুবক (স্থানীয় সাংবাদিকের ভাষ্য; ৬ জনের নাম উল্লেখিত)",
          "casualtiesDisplayEn": "8 young men (per a local journalist; 6 named)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকাল)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-sindurkhan-joy-bangla-killing-field",
          "name": "Sindurkhan (Joy Bangla) Killing Field",
          "nameBn": "সিন্দুরখান (জয়বাংলা) বধ্যভূমি",
          "location": "Section 5 of Sindurkhan tea garden near the BDR (now BGB) camp at the entrance of Sindurkhan bazar, near the Indian border, Sindurkhan union, Sreemangal",
          "locationBn": "সিন্দুরখান বাজারের প্রবেশপথে বিডিআর ক্যাম্পের কাছে সিন্দুরখান চা বাগানের ৫নং সেকশন, সিন্দুরখান ইউনিয়ন, শ্রীমঙ্গল",
          "adm3Pcode": "BGD.008.002.007",
          "upazila": "Sreemangal",
          "upazilaBn": "শ্রীমঙ্গল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.30986,
            "lng": 91.73087
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "শত শত নারী-পুরুষ; প্রত্যক্ষদর্শীর ভাষ্যমতে ১৩৫টি খুলি উদ্ধার",
          "casualtiesDisplayEn": "Hundreds of men and women; witnesses report 135 skulls recovered",
          "date": "1971",
          "dateDisplayBn": "১৫ এপ্রিল-মধ্য অক্টোবর ১৯৭১ (৮ ডিসেম্বর ১৩৫টি খুলি উদ্ধার)",
          "dateDisplayEn": "Mid-April to mid-October 1971 (135 skulls recovered on 8 December)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-pti-parjatan-college-quarters-killing-field",
          "name": "PTI-Parjatan Rest House-College Quarters Killing Field (Pakistan Army Brigade HQ)",
          "nameBn": "পিটিআই-পর্যটন রেস্ট হাউস-কলেজ কোয়ার্টার্স বধ্যভূমি",
          "location": "Primary Training Institute (PTI), Parjatan rest house and Moulvibazar College staff quarters, court area, Moulvibazar town",
          "locationBn": "প্রাইমারি টিচার্স ট্রেনিং ইনস্টিটিউট (পিটিআই), পর্যটন রেস্ট হাউস ও মৌলভীবাজার কলেজ স্টাফ কোয়ার্টার্স, কোর্ট এলাকা, মৌলভীবাজার শহর",
          "adm3Pcode": "BGD.008.002.005",
          "upazila": "Moulvibazar Sadar",
          "upazilaBn": "মৌলভীবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.48976,
            "lng": 91.71245
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 7,
          "casualties": 121,
          "casualtiesDisplayBn": "অসংখ্য; পালানোর আগের দিন ১২১ জন বন্দি (জ্ঞানকোষ); অন্য সূত্রে ৩৫ জন",
          "casualtiesDisplayEn": "Numerous; 121 prisoners on the eve of retreat (encyclopedia); other sources: 35",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (পাকিস্তানি বাহিনীর মৌলভীবাজার ত্যাগের আগের দিন ১২১ জন হত্যা)",
          "dateDisplayEn": "1971 (121 killed on the day before the Pakistan Army left Moulvibazar)",
          "sources": [
            "gyankosh-vol6",
            "songramernotebook",
            "biswas-2000",
            "hasan-2001",
            "dalilpatra-vol8",
            "daily-purbodesh-1972-02-26",
            "daily-sangbad-1972-02-26"
          ]
        },
        {
          "id": "moulvibazar-manu-bridge-killing-field",
          "name": "Manu Bridge Killing Field",
          "nameBn": "মনু সেতু বধ্যভূমি",
          "location": "Manu river bridge and the Roads & Highways dak bungalow (Pakistan Army camp) at the entrance of Moulvibazar town",
          "locationBn": "মনু নদীর সেতু ও সড়ক ও জনপথ বিভাগের ডাকবাংলো, মৌলভীবাজার শহরের প্রবেশপথ",
          "adm3Pcode": "BGD.008.002.005",
          "upazila": "Moulvibazar Sadar",
          "upazilaBn": "মৌলভীবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.48976,
            "lng": 91.71245
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 5,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971-05-14",
          "dateDisplayBn": "১৪ মে ১৯৭১ (প্রকাশ্য হত্যাকাণ্ড); যুদ্ধকালজুড়ে নির্যাতন",
          "dateDisplayEn": "14 May 1971 (public execution); torture throughout the war",
          "sources": [
            "tajul-sylhete-muktijuddher-shohid-smarok",
            "hasan-2001",
            "tajul-sylhete-juddhokotha",
            "dalilpatra-vol8",
            "daily-azad-1972-02-26"
          ]
        },
        {
          "id": "moulvibazar-berry-lake-mass-grave",
          "name": "Berry Lake Mass Grave",
          "nameBn": "বেরি লেকের গণকবর",
          "location": "South bank of Berry Lake, Moulvibazar town (victims shot at a brickfield workers' shed in Saiyarpur)",
          "locationBn": "বেরি লেকের দক্ষিণ পাড়, মৌলভীবাজার শহর (সৈয়ারপুরের ইটখোলা শ্রমিকদের ডেরায় হত্যা)",
          "adm3Pcode": "BGD.008.002.005",
          "upazila": "Moulvibazar Sadar",
          "upazilaBn": "মৌলভীবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.48976,
            "lng": 91.71245
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 7,
          "casualtiesDisplayBn": "৭ জন (৬ জন মুসলমান ও ১ জন হিন্দু)",
          "casualtiesDisplayEn": "7 (six Muslims and one Hindu)",
          "date": "1971-03-27",
          "dateDisplayBn": "২৭ মার্চ ১৯৭১",
          "dateDisplayEn": "27 March 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-barabari-killing-field",
          "name": "Barabari Killing Field",
          "nameBn": "বড়বাড়ি বধ্যভূমি",
          "location": "Barabari, about half a kilometre from Moulvibazar town (upazila not stated in source)",
          "locationBn": "বড়বাড়ি, মৌলভীবাজার শহর থেকে প্রায় আধা কিলোমিটার দূরে",
          "adm3Pcode": "BGD.008.002.005",
          "upazila": "Moulvibazar Sadar",
          "upazilaBn": "মৌলভীবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.48976,
            "lng": 91.71245
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অজ্ঞাত (সঠিক সংখ্যা জানা যায়নি)",
          "casualtiesDisplayEn": "Unknown (exact number never established)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "dalilpatra-vol8",
            "daily-purbodesh-1972-02-26",
            "daily-sangbad-1972-02-26"
          ]
        },
        {
          "id": "moulvibazar-shahbandar-killing-site",
          "name": "Shahbandar Killing Site",
          "nameBn": "শাহবন্দর বধ্যভূমি",
          "location": "Shahbandar, suburb of Moulvibazar town (now lost beneath the Manu river embankment)",
          "locationBn": "শাহবন্দর, মৌলভীবাজার শহরতলী (বর্তমানে মনু নদীর প্রতিরক্ষা বাঁধের নিচে)",
          "adm3Pcode": "BGD.008.002.005",
          "upazila": "Moulvibazar Sadar",
          "upazilaBn": "মৌলভীবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.498307,
            "lng": 91.73605
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 1,
          "casualtiesDisplayBn": "১ জন",
          "casualtiesDisplayEn": "1",
          "date": "1971-03-27",
          "dateDisplayBn": "২৭ মার্চ ১৯৭১",
          "dateDisplayEn": "27 March 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-govt-high-school-mass-grave",
          "name": "Moulvibazar Government High School Mass Grave",
          "nameBn": "মৌলভীবাজার সরকারি উচ্চ বিদ্যালয় গণকবর",
          "location": "School field, Moulvibazar Government High School, Moulvibazar town",
          "locationBn": "স্কুলমাঠ, মৌলভীবাজার সরকারি উচ্চ বিদ্যালয়, মৌলভীবাজার শহর",
          "adm3Pcode": "BGD.008.002.005",
          "upazila": "Moulvibazar Sadar",
          "upazilaBn": "মৌলভীবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.48976,
            "lng": 91.71245
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 31,
          "casualtiesDisplayBn": "৩১ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "31 freedom fighters",
          "date": "1971-12-20",
          "dateDisplayBn": "২০ ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "20 December 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "moulvibazar-noria-massacre",
          "name": "Noria Massacre and Mass Grave",
          "nameBn": "নড়িয়া গণহত্যা ও গণকবর",
          "location": "South of Kamini Deb's house, Noria village, Upper Kagabala union (western Moulvibazar Sadar)",
          "locationBn": "কামিনী দেবের বাড়ির দক্ষিণ পাশ, নড়িয়া গ্রাম, আপার কাগাবালা ইউনিয়ন, মৌলভীবাজার সদর",
          "adm3Pcode": "BGD.008.002.005",
          "upazila": "Moulvibazar Sadar",
          "upazilaBn": "মৌলভীবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.48976,
            "lng": 91.71245
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 26,
          "casualtiesDisplayBn": "২৬ জন",
          "casualtiesDisplayEn": "26",
          "date": "1971-05-05",
          "dateDisplayBn": "৫ মে ১৯৭১",
          "dateDisplayEn": "5 May 1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "tajul-sylhete-gonohotya",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "moulvibazar-baranti-naliuri-road-mass-grave",
          "name": "Baranti-Naliuri Road Mass Grave",
          "nameBn": "বাড়ন্তি-নালিউড়ি সড়কের গণকবর",
          "location": "North side of the Baranti-Naliuri road, Kamalpur union, Moulvibazar Sadar",
          "locationBn": "বাড়ন্তি-নালিউড়ি সড়কের উত্তর পাশ, কামালপুর ইউনিয়ন, মৌলভীবাজার সদর",
          "adm3Pcode": "BGD.008.002.005",
          "upazila": "Moulvibazar Sadar",
          "upazilaBn": "মৌলভীবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.48976,
            "lng": 91.71245
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (স্বাধীনতার পর চিহ্নিত)",
          "dateDisplayEn": "1971 (identified after liberation)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "moulvibazar-sherpur-jetty-killing-field",
          "name": "Sherpur Jetty Killing Field",
          "nameBn": "শেরপুর জেটি বধ্যভূমি",
          "location": "Sherpur jetty on the Kushiyara river beside the Dhaka-Sylhet highway (upazila not stated in source)",
          "locationBn": "ঢাকা-সিলেট মহাসড়কের পাশে কুশিয়ারা নদীর শেরপুর জেটি",
          "adm3Pcode": "BGD.008.002.005",
          "upazila": "Moulvibazar Sadar",
          "upazilaBn": "মৌলভীবাজার সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.48976,
            "lng": 91.71245
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualtiesDisplayBn": "প্রায় দুই হাজার (সংকলিত সূত্র অনুযায়ী)",
          "casualtiesDisplayEn": "About two thousand (according to the compiled sources)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "dalilpatra-vol8",
            "daily-purbodesh-1972-02-26",
            "daily-azad-1972-02-26"
          ]
        },
        {
          "id": "moulvibazar-sunai-river-bank-killing-field",
          "name": "Sunai River Bank Killing Field",
          "nameBn": "সুনাই নদীর তীর বধ্যভূমি",
          "location": "Bank of the Sunai river west of Guluwa village, Daser Bazar union, Barlekha",
          "locationBn": "গুলুয়া গ্রামের পশ্চিমে সুনাই নদীর তীর, দাসের বাজার ইউনিয়ন, বড়লেখা",
          "adm3Pcode": "BGD.008.002.001",
          "upazila": "Baralekha",
          "upazilaBn": "বড়লেখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.7049,
            "lng": 92.19305
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 1,
          "casualtiesDisplayBn": "ডা. নৃপেন্দ্র দাসসহ আরও অনেকে",
          "casualtiesDisplayEn": "Dr Nripendra Das and many others",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol3",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "moulvibazar-barlekha-co-office-killing-field",
          "name": "Barlekha CO Office Killing Field",
          "nameBn": "বড়লেখা সি.ও অফিস সংলগ্ন বধ্যভূমি",
          "location": "Below the hillock east of the CO office (Pakistan Army camp), Barlekha",
          "locationBn": "সিও অফিস (পাকিস্তানি ক্যাম্প)-এর পূর্ব পাশে টিলার নিচে, বড়লেখা",
          "adm3Pcode": "BGD.008.002.001",
          "upazila": "Baralekha",
          "upazilaBn": "বড়লেখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.7049,
            "lng": 92.19305
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অনেক; বেঁচে যাওয়া মন্তজির আলীর বর্ণনায় নরসুন্দর সম্প্রদায়ের ৬ জন",
          "casualtiesDisplayEn": "Many; survivor Montajir Ali describes 6 men of the Narasundar community killed",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol3",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "moulvibazar-shahbajpur-high-school-killing-field",
          "name": "Shahbajpur High School Killing Field and Mass Grave",
          "nameBn": "শাহবাজপুর উচ্চ বিদ্যালয় বধ্যভূমি ও গণকবর",
          "location": "North-west corner of Shahbajpur High School grounds (near Latu camp), Shahbajpur union, Barlekha",
          "locationBn": "শাহবাজপুর উচ্চ বিদ্যালয়ের উত্তর-পশ্চিম প্রান্ত (লাতু ক্যাম্পের কাছে), শাহবাজপুর ইউনিয়ন, বড়লেখা",
          "adm3Pcode": "BGD.008.002.001",
          "upazila": "Baralekha",
          "upazilaBn": "বড়লেখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.80305,
            "lng": 92.2431
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 8,
          "casualtiesDisplayBn": "অনেক; জুলাইয়ে ৭ জন ও ডা. আবদুন নূর",
          "casualtiesDisplayEn": "Many; 7 men in July plus Dr Abdun Nur",
          "date": "1971-07",
          "dateDisplayBn": "জুলাই ১৯৭১",
          "dateDisplayEn": "July 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol3"
          ]
        },
        {
          "id": "moulvibazar-latu-shahbajpur-camp-killing-field",
          "name": "Latu (Shahbajpur) BDR Camp Killing Field",
          "nameBn": "লাতু (শাহবাজপুর) বিডিআর ক্যাম্প বধ্যভূমি",
          "location": "Hillock camp (present BDR/BGB camp) a few hundred yards from Shahbajpur High School, Shahbajpur union, Barlekha",
          "locationBn": "শাহবাজপুর উচ্চ বিদ্যালয় থেকে কয়েকশ গজ দূরে টিলার ওপর ক্যাম্প (বর্তমান বিডিআর ক্যাম্প), শাহবাজপুর ইউনিয়ন, বড়লেখা",
          "adm3Pcode": "BGD.008.002.001",
          "upazila": "Baralekha",
          "upazilaBn": "বড়লেখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.80305,
            "lng": 92.2431
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অজ্ঞাত; স্বাধীনতার পর হাড়গোড় ও খুলি পাওয়া যায়",
          "casualtiesDisplayEn": "Unknown; bones and skulls found after liberation",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol3",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "moulvibazar-hajiganj-bazar-mosque-killing-field",
          "name": "Hajiganj Bazar Jame Masjid Killing Field",
          "nameBn": "হাজীগঞ্জ বাজার জামে মসজিদ বধ্যভূমি",
          "location": "In front of Hajiganj Bazar Jame Masjid, Barlekha thana sadar",
          "locationBn": "হাজীগঞ্জ বাজার জামে মসজিদের সামনে, বড়লেখা থানা সদর",
          "adm3Pcode": "BGD.008.002.001",
          "upazila": "Baralekha",
          "upazilaBn": "বড়লেখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.703916,
            "lng": 92.191112
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 2,
          "casualtiesDisplayBn": "ইব্রাহিম আলী ও জছির আলী; একটি সূত্রে 'অনেকেই'",
          "casualtiesDisplayEn": "Ibrahim Ali and Jasir Ali; one source says 'many'",
          "date": "1971",
          "dateDisplayBn": "১১ জ্যৈষ্ঠ (শুক্রবার), ১৯৭১ (উৎসে বাংলা সন ১৩৮৭ লেখা)",
          "dateDisplayEn": "11 Jyoishtha (a Friday), 1971 (the source prints the Bengali year as 1387)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol3",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "moulvibazar-barlekha-thana-premises-killing-field",
          "name": "Barlekha Thana Premises Killing Field",
          "nameBn": "বড়লেখা থানা চত্বর সংলগ্ন বধ্যভূমি",
          "location": "West of teacher Prankrishna Acharya's house, south of the thana veterinary hospital, Barlekha",
          "locationBn": "থানা পশু হাসপাতালের দক্ষিণে প্রাণকৃষ্ণ আচার্যের বাড়ির পশ্চিম পাশ, বড়লেখা",
          "adm3Pcode": "BGD.008.002.001",
          "upazila": "Baralekha",
          "upazilaBn": "বড়লেখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.7049,
            "lng": 92.19305
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 1,
          "casualtiesDisplayBn": "বলাই দাসসহ আরও অনেকে",
          "casualtiesDisplayEn": "Balai Das and many others",
          "date": "1971-05",
          "dateDisplayBn": "মে ১৯৭১ (প্রথমদিকে)",
          "dateDisplayEn": "Early May 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol3",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "moulvibazar-daser-bazar-killing-field",
          "name": "Daser Bazar Killing Field",
          "nameBn": "দাসের বাজার বধ্যভূমি",
          "location": "Beside the mosque adjoining Daser Bazar, Barlekha",
          "locationBn": "দাসের বাজারসংলগ্ন মসজিদের পাশে, বড়লেখা",
          "adm3Pcode": "BGD.008.002.001",
          "upazila": "Baralekha",
          "upazilaBn": "বড়লেখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.7049,
            "lng": 92.19305
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 5,
          "casualtiesDisplayBn": "অন্তত ৫ জন; আরও অনেকে নিহত হয়েছেন বলে ধারণা",
          "casualtiesDisplayEn": "At least 5; more are believed to have been killed",
          "date": "1971-05",
          "dateDisplayBn": "মে ১৯৭১ (মধ্যভাগ)",
          "dateDisplayEn": "Mid-May 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol3",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "moulvibazar-khagowala-killing-field",
          "name": "Khagowala (Khagaowala) Killing Field",
          "nameBn": "খাগয়ালা (খাগাওয়ালা) বধ্যভূমি",
          "location": "Khagowala, on the way into Chhotolekha tea garden, about 9-10 km from Barlekha thana sadar",
          "locationBn": "ছোটলেখা চা বাগানে প্রবেশের পথে খাগয়ালা, বড়লেখা থানা সদর থেকে প্রায় ৯-১০ কিমি",
          "adm3Pcode": "BGD.008.002.001",
          "upazila": "Baralekha",
          "upazilaBn": "বড়লেখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.7049,
            "lng": 92.19305
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 5,
          "casualtiesDisplayBn": "৫ জন; আরও অনেকে নিহত হয়েছেন বলে অনেকের ধারণা",
          "casualtiesDisplayEn": "5; many believe more were killed",
          "date": "1971-05",
          "dateDisplayBn": "মে ১৯৭১ (প্রথমভাগ)",
          "dateDisplayEn": "Early May 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol3",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "moulvibazar-khagteka-akhra-killing-field",
          "name": "Khagteka Akhra Killing Field",
          "nameBn": "খাগটেকা আখড়ার পূর্বপাশের বধ্যভূমি",
          "location": "Pond east of Khagteka Akhra, Khagteka village, Sujanagar union, Barlekha",
          "locationBn": "খাগটেকা আখড়ার পূর্বপাশের ডোবা, খাগটেকা গ্রাম, সুজানগর ইউনিয়ন, বড়লেখা",
          "adm3Pcode": "BGD.008.002.001",
          "upazila": "Baralekha",
          "upazilaBn": "বড়লেখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.7049,
            "lng": 92.19305
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 2,
          "casualtiesDisplayBn": "২ জন নিহত, ১ জন বেঁচে যান; আরেকজন নিখোঁজ",
          "casualtiesDisplayEn": "2 killed, 1 survived; one more disappeared",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১ (শেষদিকে)",
          "dateDisplayEn": "Late April 1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "regional-history-bd-vol3",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "moulvibazar-saypur-mass-grave",
          "name": "Saypur Mass Grave",
          "nameBn": "সায়পুর গণকবর",
          "location": "Saypur, Uttar Shahbajpur union, Barlekha",
          "locationBn": "সায়পুর, উত্তর শাহবাজপুর ইউনিয়ন, বড়লেখা",
          "adm3Pcode": "BGD.008.002.001",
          "upazila": "Baralekha",
          "upazilaBn": "বড়লেখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.7049,
            "lng": 92.19305
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "moulvibazar-kechhri-gul-mass-grave",
          "name": "Kechhri Gul Mass Grave",
          "nameBn": "কেছরী গুল গণকবর",
          "location": "Kechhri Gul, Barlekha union, Barlekha",
          "locationBn": "কেছরী গুল, বড়লেখা ইউনিয়ন, বড়লেখা",
          "adm3Pcode": "BGD.008.002.001",
          "upazila": "Baralekha",
          "upazilaBn": "বড়লেখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.7049,
            "lng": 92.19305
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-uttar-bhabanipur-mass-grave",
          "name": "Uttar Bhabanipur Mass Grave",
          "nameBn": "উত্তর ভবানীপুর গণকবর",
          "location": "Uttar Bhabanipur, Paschim Juri union, Barlekha (1971 thana)",
          "locationBn": "উত্তর ভবানীপুর, পশ্চিম জুরী ইউনিয়ন, বড়লেখা থানা (১৯৭১)",
          "adm3Pcode": "BGD.008.002.001",
          "upazila": "Baralekha",
          "upazilaBn": "বড়লেখা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.7049,
            "lng": 92.19305
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-kulaura-town-killing-sites",
          "name": "Kulaura Town Massacre and Killing Sites",
          "nameBn": "কুলাউড়া শহর গণহত্যা ও বধ্যভূমি",
          "location": "Kulaura town: thana health centre (hospital), Nabin Chandra High School, girls' high school and Chatalgaon graveyard, Kulaura",
          "locationBn": "কুলাউড়া শহর: থানা স্বাস্থ্যকেন্দ্র (হাসপাতাল), নবীন চন্দ্র উচ্চ বিদ্যালয়, বালিকা উচ্চ বিদ্যালয় ও চাতলগাঁওয়ের গোরস্থান, কুলাউড়া",
          "adm3Pcode": "BGD.008.002.004",
          "upazila": "Kulaura",
          "upazilaBn": "কুলাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52263,
            "lng": 92.03407
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অসংখ্য; হাসপাতালের ৭৭ জন বন্দির মধ্য থেকে প্রতিদিন ১০-১৫ জনকে বধ্যভূমিতে নেওয়া হতো",
          "casualtiesDisplayEn": "Countless; 10-15 of the 77 prisoners held at the hospital were taken to the killing grounds each day",
          "date": "1971-05-07",
          "dateDisplayBn": "৭ মে ১৯৭১ থেকে (পাকিস্তানি বাহিনীর কুলাউড়ায় প্রবেশ)",
          "dateDisplayEn": "From 7 May 1971 (Pakistan Army entry into Kulaura)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-kulaura-railway-crossing-mass-grave",
          "name": "Kulaura Railway Crossing Killing Field and Mass Grave",
          "nameBn": "কুলাউড়া রেলওয়ে ক্রসিং বধ্যভূমি ও গণকবর",
          "location": "East side of the railway line south of Kulaura railway station, Kulaura",
          "locationBn": "কুলাউড়া রেলস্টেশনের দক্ষিণে রেললাইনের পূর্ব পাশ, কুলাউড়া",
          "adm3Pcode": "BGD.008.002.004",
          "upazila": "Kulaura",
          "upazilaBn": "কুলাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52263,
            "lng": 92.03407
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 40,
          "casualtiesDisplayBn": "একটি কবর থেকে ৪০টি নরকঙ্কাল",
          "casualtiesDisplayEn": "40 skeletons recovered from one grave",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (স্বাধীনতার পর আবিষ্কৃত)",
          "dateDisplayEn": "1971 (discovered after liberation)",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "dalilpatra-vol8",
            "daily-purbodesh-1972-01-26",
            "daily-sangbad-1972-02-26",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "moulvibazar-kulaura-choumuhani-rail-gate-mass-grave",
          "name": "Choumuhani Rail Gate Mass Grave",
          "nameBn": "চৌমুহনী রেলগেট গণকবর",
          "location": "East side of the line at the rail gate south of Choumuhani, Kulaura municipality",
          "locationBn": "চৌমুহনীর দক্ষিণে রেলগেটের লাইনের পূর্বপার্শ্ব, কুলাউড়া পৌরসভা",
          "adm3Pcode": "BGD.008.002.004",
          "upazila": "Kulaura",
          "upazilaBn": "কুলাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52263,
            "lng": 92.03407
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 5,
          "casualtiesDisplayBn": "৫-৭ জন",
          "casualtiesDisplayEn": "5-7",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-kulaura-kachhimbari-mass-grave",
          "name": "Kachhimbari Mass Grave (Ram Biriz Goala's Homestead)",
          "nameBn": "কাছিমবাড়ি গণকবর (রাম বিরিজ গোয়ালার বসত)",
          "location": "Ram Biriz Goala's homestead, Kachhimbari, Kulaura municipality",
          "locationBn": "রাম বিরিজ গোয়ালার বসত, কাছিমবাড়ি, কুলাউড়া পৌরসভা",
          "adm3Pcode": "BGD.008.002.004",
          "upazila": "Kulaura",
          "upazilaBn": "কুলাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52263,
            "lng": 92.03407
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-kulaura-girls-high-school-mass-grave",
          "name": "Kulaura Girls' High School Mass Grave",
          "nameBn": "কুলাউড়া বালিকা উচ্চ বিদ্যালয় গণকবর",
          "location": "South-east corner of Kulaura Girls' High School, Kulaura municipality",
          "locationBn": "কুলাউড়া বালিকা উচ্চ বিদ্যালয়ের দক্ষিণ-পূর্ব কোণ, কুলাউড়া পৌরসভা",
          "adm3Pcode": "BGD.008.002.004",
          "upazila": "Kulaura",
          "upazilaBn": "কুলাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52263,
            "lng": 92.03407
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 2,
          "casualtiesDisplayBn": "২ জন",
          "casualtiesDisplayEn": "2",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-kulaura-bicharkandi-mass-grave",
          "name": "Bicharkandi Village Mass Grave",
          "nameBn": "বিচারকান্দি গ্রামের গণকবর",
          "location": "Bicharkandi village, Kulaura municipality",
          "locationBn": "বিচারকান্দি গ্রাম, কুলাউড়া পৌরসভা",
          "adm3Pcode": "BGD.008.002.004",
          "upazila": "Kulaura",
          "upazilaBn": "কুলাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52263,
            "lng": 92.03407
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বেশ কিছু মানুষ (সংখ্যা অজ্ঞাত)",
          "casualtiesDisplayEn": "A number of people (count unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "moulvibazar-kulaura-hakatir-dighi-mass-grave",
          "name": "Hakatir Dighi Mass Grave",
          "nameBn": "হাকাতির দিঘির পাড়ের গণকবর",
          "location": "Bank of Hakatir Dighi (pond), Kulaura (exact locality not stated)",
          "locationBn": "হাকাতির দিঘির পাড়, কুলাউড়া থানা",
          "adm3Pcode": "BGD.008.002.004",
          "upazila": "Kulaura",
          "upazilaBn": "কুলাউড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52263,
            "lng": 92.03407
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (স্বাধীনতার পর চিহ্নিত)",
          "dateDisplayEn": "1971 (identified after liberation)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        }
      ]
    },
    {
      "id": 51,
      "adm2Pcode": "BGD.004.003",
      "bbsCode": "BD4041",
      "adm1Pcode": "BGD.004",
      "name": "Jashore",
      "nameBn": "যশোর",
      "division": "Khulna",
      "divisionBn": "খুলনা",
      "centroid": {
        "lng": 89.1986,
        "lat": 23.10403
      },
      "siteCount": 25,
      "enrichedCount": 24,
      "sites": [
        {
          "id": "jashore-shankarpur-killing-field",
          "name": "Shankarpur Government Poultry Farm Killing Field",
          "nameBn": "শংকরপুর সরকারি হাঁস-মুরগি খামার বধ্যভূমি",
          "location": "Government poultry farm at Shankarpur, south side of Jashore Sadar",
          "locationBn": "শংকরপুরের সরকারি হাঁস-মুরগি খামার, যশোর সদর উপজেলার দক্ষিণ পাশ",
          "adm3Pcode": "BGD.004.003.006",
          "upazila": "Jashore Sadar",
          "upazilaBn": "যশোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19005,
            "lng": 89.19723
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অসংখ্য (শত শত মানুষ)",
          "casualtiesDisplayEn": "Countless (hundreds of people)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol9",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jashore-jhikargachha-killing-field",
          "name": "Jhikargachha Killing Field",
          "nameBn": "ঝিকরগাছা বধ্যভূমি",
          "location": "Jhikargachha Bazar and Bridge",
          "locationBn": "ঝিকরগাছা বাজার ও ব্রিজ",
          "adm3Pcode": "BGD.004.003.004",
          "upazila": "Jhikargachha",
          "upazilaBn": "ঝিকরগাছা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.10292,
            "lng": 89.10072
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "jashore-sharsha-and-benapole",
          "name": "Navaron Camp Killing Field & Mass Graves",
          "nameBn": "নাভারনের বধ্যভূমি ও গণকবর",
          "location": "Pakistan Army / Al-Badr camp (Tobi Khan office) west of Navaron Jame Masjid behind the Upazila Food Office, with graves behind Navaron High School, the Kachari and the hospital and at Shimultala on the Betrabati riverbank, Navaron, Sharsha",
          "locationBn": "নাভারন জামে মসজিদের পশ্চিমে উপজেলা ফুড অফিসের পেছনে পাকবাহিনী ও আলবদর ক্যাম্প (তবি খান অফিস); নাভারন হাইস্কুল, কাচারী ও হাসপাতালের পেছনে এবং বেত্রাবতী নদীর তীরে শিমুলতলায় গণকবর, নাভারন, শার্শা",
          "adm3Pcode": "BGD.004.003.008",
          "upazila": "Sharsha",
          "upazilaBn": "শার্শা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.057948,
            "lng": 88.992536
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাতসংখ্যক মানুষ (প্রতিদিন হত্যাকাণ্ড চলত)",
          "casualtiesDisplayEn": "Unknown number (killings took place daily)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jashore-chaugachha-killing-field",
          "name": "Chaugachha Dak Bungalow Killing Field & Mass Graves",
          "nameBn": "চৌগাছা ডাকবাংলো বধ্যভূমি ও গণকবর",
          "location": "British-era Dak Bungalow on the Kopotakkho riverbank and the mass graves behind it, Chaugachha upazila sadar (described as under Jhikargachha thana in one 1971-era account)",
          "locationBn": "কপোতাক্ষ নদের তীরে ব্রিটিশ আমলের ডাকবাংলো ও এর পেছনের গণকবর, চৌগাছা উপজেলা সদর",
          "adm3Pcode": "BGD.004.003.003",
          "upazila": "Chaugachha",
          "upazilaBn": "চৌগাছা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.27016,
            "lng": 89.0219
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 25,
          "casualtiesDisplayBn": "২৫–৩০ জন মুক্তিযোদ্ধা (প্রত্যক্ষদর্শীর হিসাবে ২২); অন্য ভুক্তিতে গণকবরে শতাধিক মানুষ মাটিচাপার কথা বলা হয়েছে",
          "casualtiesDisplayEn": "25–30 freedom fighters (an eyewitness counted 22); another entry reports over 100 buried in the mass graves",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jashore-sarathi-mill-bhairab-killing-field",
          "name": "Sarathi Mill Bhairab Riverbank Killing Field",
          "nameBn": "সারথি মিল সংলগ্ন ভৈরব নদীতীর বধ্যভূমি",
          "location": "Bhairab riverbank beside Sarathi Mill, about 3.5 km from Jashore Sadar (north past Upashahar, beside the Degree College)",
          "locationBn": "সারথি মিল সংলগ্ন ভৈরব নদীতীর, যশোর সদর থেকে প্রায় সাড়ে ৩ কিলোমিটার (উপশহর পেরিয়ে ডিগ্রি কলেজের পাশ দিয়ে উত্তরে)",
          "adm3Pcode": "BGD.004.003.006",
          "upazila": "Jashore Sadar",
          "upazilaBn": "যশোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19005,
            "lng": 89.19723
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ (সঠিক সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many people (exact number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol10"
          ]
        },
        {
          "id": "jashore-rupdia-nilkuthi-killing-field",
          "name": "Rupdia Nilkuthi & Riverbank Killing Field",
          "nameBn": "রূপদিয়া নীলকুঠি ও নদীতীর বধ্যভূমি",
          "location": "Old indigo factory (Nilkuthi) and riverbank by Rupdia Bazar, about 10 km east of Jashore town on the north side of the Jashore–Khulna highway",
          "locationBn": "রূপদিয়া বাজার-সংলগ্ন নীলকুঠি ও নদীতীর, যশোর শহর থেকে ১০ কি.মি. পূর্বে যশোর-খুলনা মহাসড়কের উত্তর পাশে",
          "adm3Pcode": "BGD.004.003.006",
          "upazila": "Jashore Sadar",
          "upazilaBn": "যশোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19005,
            "lng": 89.19723
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অসংখ্য/অগণিত মানুষ (সঠিক সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Countless people (exact number unknown)",
          "date": "1971-03-28",
          "dateDisplayBn": "২৮ মার্চ ১৯৭১ (জীবিত সাক্ষীর বিবরণ) ও পরবর্তী সময়",
          "dateDisplayEn": "28 March 1971 (survivor's account) and after",
          "sources": [
            "gyankosh-vol9",
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "jashore-murli-massacre",
          "name": "Murli Mor Killing Field & Mass Grave",
          "nameBn": "মুড়লি (মুড়লির মোড়) বধ্যভূমি ও গণকবর",
          "location": "Murli intersection on the outskirts of Jashore town, where the Jashore, Khulna and Benapole highways meet; mass grave behind the fuel station",
          "locationBn": "যশোর শহরের উপকণ্ঠে মুড়লির মোড় (যশোর-খুলনা-বেনাপোল মহাসড়কের সংযোগস্থল), তেলপাম্পের পেছনের গণকবর",
          "adm3Pcode": "BGD.004.003.006",
          "upazila": "Jashore Sadar",
          "upazilaBn": "যশোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19005,
            "lng": 89.19723
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 35,
          "casualtiesDisplayBn": "৩৫–৪০ জন (৬ এপ্রিল, জ্ঞানকোষ) থেকে শতাধিক (৫ এপ্রিল, মুক্তিযুদ্ধ কোষ)",
          "casualtiesDisplayEn": "35–40 (6 April, Gyankosh) to more than 100 (5 April, Muktijuddho Kosh)",
          "date": "1971-04",
          "dateDisplayBn": "৫–৬ এপ্রিল ১৯৭১ (সূত্রভেদে) ও পরবর্তী সময়",
          "dateDisplayEn": "5–6 April 1971 (sources differ) and afterwards",
          "sources": [
            "gyankosh-vol8",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jashore-birampur-killing-field",
          "name": "Birampur (Kartik Chandra De's House) Killing Field & Well Grave",
          "nameBn": "বিরামপুর (কার্তিক চন্দ্র দে'র বাড়ি) বধ্যভূমি ও কুয়া-গণকবর",
          "location": "Kartik Chandra De's house on the Bhairab riverbank, Birampur village, north of Jashore town (3–6 km per sources)",
          "locationBn": "ভৈরব নদের তীরে কার্তিক চন্দ্র দে'র বাড়ি, বিরামপুর গ্রাম, যশোর শহরের উত্তরে (সূত্রভেদে ৩–৬ কি.মি.)",
          "adm3Pcode": "BGD.004.003.006",
          "upazila": "Jashore Sadar",
          "upazilaBn": "যশোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.183901,
            "lng": 89.205393
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অসংখ্য মানুষ (কুয়া থেকে ১০টি মাথার খুলি উদ্ধার)",
          "casualtiesDisplayEn": "Countless people (10 skulls recovered from the well)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol7",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jashore-chanchra-raypara-killing-field",
          "name": "Chanchra Raypara Killing Field",
          "nameBn": "চাঁচড়া রায়পাড়া বধ্যভূমি",
          "location": "Chanchra Raypara, south of Jashore railway station (behind the station school and madrasa)",
          "locationBn": "যশোর রেলস্টেশনের দক্ষিণে চাঁচড়া রায়পাড়া (স্টেশনের স্কুল ও মাদ্রাসার পেছনে)",
          "adm3Pcode": "BGD.004.003.006",
          "upazila": "Jashore Sadar",
          "upazilaBn": "যশোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.144365,
            "lng": 89.196638
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "শত শত বাঙালি",
          "casualtiesDisplayEn": "Hundreds of Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (৬ ডিসেম্বর এলাকায় অসংখ্য লাশ দেখা যায়)",
          "dateDisplayEn": "1971 (numerous bodies found on 6 December)",
          "sources": [
            "gyankosh-vol3",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jashore-raypara-madrasa-massacre",
          "name": "Raypara Madrasa Massacre & Mass Grave",
          "nameBn": "রায়পাড়া মাদ্রাসা বধ্যভূমি ও গণকবর",
          "location": "Raypara Madrasa, beside the Chanchra killing field, Jashore",
          "locationBn": "চাঁচড়া বধ্যভূমির পাশে রায়পাড়া মাদ্রাসা, যশোর",
          "adm3Pcode": "BGD.004.003.006",
          "upazila": "Jashore Sadar",
          "upazilaBn": "যশোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19005,
            "lng": 89.19723
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 23,
          "casualtiesDisplayBn": "২৩ জন (১২ জনের নাম জানা যায়)",
          "casualtiesDisplayEn": "23 killed (12 identified by name)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১ (এক সকালে)",
          "dateDisplayEn": "April 1971 (one morning)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jashore-khajura-killing-field",
          "name": "Khajura Killing Field",
          "nameBn": "খাজুরা বধ্যভূমি",
          "location": "Khajura, on the Chitra riverbank 7–8 km from Jashore Sadar (detainees held at Khajura school ground)",
          "locationBn": "যশোর সদর থেকে ৭-৮ কিলোমিটার দূরে চিত্রা নদীর তীরে খাজুরা (খাজুরা স্কুল মাঠ)",
          "adm3Pcode": "BGD.004.003.006",
          "upazila": "Jashore Sadar",
          "upazilaBn": "যশোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.275173,
            "lng": 89.251513
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ (সঠিক সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Many people (exact number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol2"
          ]
        },
        {
          "id": "jashore-horticulture-centre-killing-field",
          "name": "Khayertala Horticulture Centre (Udyan Unnayan Board) Killing Field",
          "nameBn": "খয়েরতলা উদ্যান উন্নয়ন বোর্ড (হর্টিকালচার সেন্টার) বধ্যভূমি",
          "location": "Horticulture Development Board office beside the cantonment, Khayertala, on the Jashore–Jhenaidah road",
          "locationBn": "যশোর-ঝিনাইদহ সড়কের পাশে সেনানিবাস সংলগ্ন খয়েরতলা উদ্যান উন্নয়ন বোর্ড (হর্টিকালচার সেন্টার)",
          "adm3Pcode": "BGD.004.003.006",
          "upazila": "Jashore Sadar",
          "upazilaBn": "যশোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19005,
            "lng": 89.19723
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অগণিত বাঙালি (৫ জনের নাম ফলকে লেখা)",
          "casualtiesDisplayEn": "Countless Bengalis (5 named on the plaque)",
          "date": "1971",
          "dateDisplayBn": "মার্চ – ডিসেম্বরের প্রথম সপ্তাহ, ১৯৭১",
          "dateDisplayEn": "March – first week of December 1971",
          "sources": [
            "gyankosh-vol2",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jashore-cantonment-killing-field",
          "name": "Jashore Cantonment Killing Field & Mass Graves",
          "nameBn": "যশোর সেনানিবাস বধ্যভূমি ও গণকবর",
          "location": "Jashore Cantonment (mass graves at several places within)",
          "locationBn": "যশোর সেনানিবাস (ভেতরের বিভিন্ন স্থানে গণকবর)",
          "adm3Pcode": "BGD.004.003.006",
          "upazila": "Jashore Sadar",
          "upazilaBn": "যশোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19005,
            "lng": 89.19723
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "হাজার হাজার মানুষ (সূত্রের বর্ণনা)",
          "casualtiesDisplayEn": "Thousands of people (as described by the source)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন; স্বাধীনতার পর গণকবর আবিষ্কৃত)",
          "dateDisplayEn": "1971 (mass graves found after liberation)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jashore-bakchar-massacre",
          "name": "Bakchar Massacre & Mass Grave",
          "nameBn": "বকচর বধ্যভূমি ও গণকবর",
          "location": "Natabar Babu's bamboo grove, Bakchar area, Jashore town",
          "locationBn": "নটবর বাবুর বাঁশবাগান, বকচর এলাকা, যশোর শহর",
          "adm3Pcode": "BGD.004.003.006",
          "upazila": "Jashore Sadar",
          "upazilaBn": "যশোর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19005,
            "lng": 89.19723
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 27,
          "casualtiesDisplayBn": "কয়েকশ মানুষ (বড় বাড়ির ২৭ জনসহ; সুনির্দিষ্ট সংখ্যা অজানা)",
          "casualtiesDisplayEn": "Several hundred (including 27 of the Bara Bari household; exact number unknown)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধের শুরুতে, একদিনে)",
          "dateDisplayEn": "1971 (early in the war, in a single day)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jashore-masila-killing-field",
          "name": "Masila Village Killing Field",
          "nameBn": "মাশিলা গ্রাম বধ্যভূমি",
          "location": "Paddy field past the teak grove beside Masila, a border village 30 km from Jashore town; Pakistan Army camp at nearby Khateshwar Akhra (upazila not stated in source)",
          "locationBn": "যশোর শহর থেকে ৩০ কি.মি. দূরে সীমান্তবর্তী মাশিলা গ্রামের পাশে সেগুন বাগানের পরের ধানক্ষেত; নিকটবর্তী খাতেশ্বর আখড়ায় পাকসেনা ক্যাম্প (সূত্রে উপজেলার উল্লেখ নেই)",
          "adm3Pcode": "BGD.004.003.003",
          "upazila": "Chaugachha",
          "upazilaBn": "চৌগাছা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.2379,
            "lng": 88.982
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু গ্রামবাসী (পরে মাইন বিস্ফোরণে আরও অনেকে)",
          "casualtiesDisplayEn": "Many villagers (and many more later killed by mines)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jashore-mangalkot-bridge-killing-field",
          "name": "Mangalkot Bridge Killing Field",
          "nameBn": "মঙ্গলকোট ব্রিজ বধ্যভূমি",
          "location": "Mangalkot Bridge over the Buribhadra River beside Mangalkot Bazar, No. 5 Mangalkot Union, Jashore–Chuknagar road, Keshabpur",
          "locationBn": "যশোর-চুকনগর রোডে মঙ্গলকোট বাজার সংলগ্ন বুড়িভদ্রা নদীর ওপর মঙ্গলকোট ব্রিজ, ৫নং মঙ্গলকোট ইউনিয়ন, কেশবপুর",
          "adm3Pcode": "BGD.004.003.005",
          "upazila": "Keshabpur",
          "upazilaBn": "কেশবপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.90697,
            "lng": 89.21871
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য মানুষ",
          "casualtiesDisplayEn": "Countless people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "jashore-noapara-wapda-bhairab-killing-field",
          "name": "Noapara WAPDA Building Camp & Bhairab Riverbank Killing Field",
          "nameBn": "ভৈরব নদের পাড় বধ্যভূমি (নওয়াপাড়া ওয়াপদা ভবন)",
          "location": "WAPDA building on the Bhairab riverbank, Noapara, Abhaynagar",
          "locationBn": "ভৈরব নদের তীরে ওয়াপদা ভবন, নওয়াপাড়া, অভয়নগর",
          "adm3Pcode": "BGD.004.003.001",
          "upazila": "Abhaynagar",
          "upazilaBn": "অভয়নগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.048704,
            "lng": 89.387236
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য মানুষ (অনেকের পরিচয় অজানা)",
          "casualtiesDisplayEn": "Countless people (many unidentified)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (বিশেষত সেপ্টেম্বর মাসের ঘটনাসহ)",
          "dateDisplayEn": "1971 (including documented incidents in September)",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "jashore-noapara-railway-station-mass-grave",
          "name": "Noapara Railway Station Massacre & Mass Grave",
          "nameBn": "নওয়াপাড়া রেলওয়ে স্টেশন গণকবর (অভয়নগর গণকবর)",
          "location": "East side of Noapara railway station, Abhaynagar",
          "locationBn": "নওয়াপাড়া রেলওয়ে স্টেশনের পূর্বপাশ, অভয়নগর",
          "adm3Pcode": "BGD.004.003.001",
          "upazila": "Abhaynagar",
          "upazilaBn": "অভয়নগর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.033233,
            "lng": 89.395243
          },
          "precision": "exact",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 5,
          "casualtiesDisplayBn": "অন্তত ৫ জন রেলকর্মী",
          "casualtiesDisplayEn": "At least 5 railway employees",
          "date": "1971-03-29",
          "dateDisplayBn": "২৯ মার্চ ১৯৭১",
          "dateDisplayEn": "29 March 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jashore-kapalia-kheyaghat-massacre",
          "name": "Kapalia Ferry Ghat Massacre (Killing Field)",
          "nameBn": "কপালিয়া খেয়াঘাট বধ্যভূমি",
          "location": "Kapalia ferry ghat on the Shree River, Kapalia, Manirampur (detainees held at Monoharpur Kachari Bari)",
          "locationBn": "শ্রী নদীর তীরে কপালিয়া খেয়াঘাট, কপালিয়া, মণিরামপুর (মনোহরপুর কাছারি বাড়িতে আটক রাখা হয়)",
          "adm3Pcode": "BGD.004.003.007",
          "upazila": "Manirampur",
          "upazilaBn": "মণিরামপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.02456,
            "lng": 89.23304
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 13,
          "casualtiesDisplayBn": "৫ অক্টোবর ১২ জন যুবক ও ১ জন নারী; পরের কয়েকদিনে অন্তত আরও ১২ জন",
          "casualtiesDisplayEn": "12 young men and 1 woman on 5 October; at least 12 more in the following days",
          "date": "1971-10-05",
          "dateDisplayBn": "৫ অক্টোবর ১৯৭১ ও পরবর্তী কয়েকদিন",
          "dateDisplayEn": "5 October 1971 and the following days",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jashore-bagharpara-killing-field",
          "name": "Bagharpara Razakar Killings",
          "nameBn": "বাঘারপাড়া বধ্যভূমি",
          "location": "Bagharpara thana on the Chitra River, about 30 km north of Jashore (victims from Chanpur, Bandabila, Gaidghata, Arokandi and nearby villages)",
          "locationBn": "যশোর থেকে ৩০ কি.মি. উত্তরে চিত্রা নদীর তীরে বাঘারপাড়া থানা (চানপুর, বন্দবিলা, গাইদঘাটা, আড়োকান্দি প্রভৃতি গ্রাম)",
          "adm3Pcode": "BGD.004.003.002",
          "upazila": "Bagharpara",
          "upazilaBn": "বাঘারপাড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.22053,
            "lng": 89.3465
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বহু মানুষ (৭ জন মুক্তিযোদ্ধাসহ; অনেকের নাম জানা যায়)",
          "casualtiesDisplayEn": "Many people (including 7 freedom fighters; many named)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "jashore-sharsha-thana-killing-field",
          "name": "Sharsha Thana Killing Field & Mass Graves",
          "nameBn": "শার্শা থানার বধ্যভূমি ও গণকবর",
          "location": "Sharsha: north-west corner of Burujbagan hospital, the large well behind the Upazila Social Services office opposite the thana, and behind Sharsha Pilot High School and its hostel",
          "locationBn": "শার্শা: বুরুজবাগান হাসপাতালের উত্তর-পশ্চিম কোণ, থানার সামনে উপজেলা সমাজসেবা কার্যালয়ের পেছনের বড় পাতকুয়া এবং শার্শা পাইলট হাইস্কুল ও ছাত্রাবাসের পেছন",
          "adm3Pcode": "BGD.004.003.008",
          "upazila": "Sharsha",
          "upazilaBn": "শার্শা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.04461,
            "lng": 88.90406
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাতসংখ্যক মুক্তিযোদ্ধা ও স্বাধীনতাপন্থী মানুষ",
          "casualtiesDisplayEn": "Unknown number of freedom fighters and pro-independence civilians",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jashore-benapole-gayra-mass-grave",
          "name": "Gayra Freedom Fighters' Mass Grave, Benapole",
          "nameBn": "বেনাপোলের গয়ড়ার গণকবর",
          "location": "West side of Gayra Mosque, Kagajpukur–Gayra area, Benapole, Sharsha",
          "locationBn": "গয়ড়া মসজিদের পশ্চিম পাশ, কাগজপুকুর-গয়ড়া এলাকা, বেনাপোল, শার্শা",
          "adm3Pcode": "BGD.004.003.008",
          "upazila": "Sharsha",
          "upazilaBn": "শার্শা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.044612,
            "lng": 88.904059
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "১০ জন মুক্তিযোদ্ধা (সম্মুখযুদ্ধে শহীদ; স্থানীয় মুক্তিযোদ্ধা নেতার ভাষ্য)",
          "casualtiesDisplayEn": "10 freedom fighters (killed in combat; per a local freedom-fighter leader)",
          "date": "1971-04-23",
          "dateDisplayBn": "২৩ এপ্রিল ১৯৭১ থেকে ১৫ দিন",
          "dateDisplayEn": "15 days from 23 April 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jashore-jamtala-mass-grave",
          "name": "Jamtala Mass Grave ('Panch Kobor')",
          "nameBn": "জামতলার গণকবর (পাঁচ কবর)",
          "location": "Beside the Jashore–Satkhira highway near Jamtala Bazar, Sharsha (about 35 km by road from the district town)",
          "locationBn": "যশোর-সাতক্ষীরা মহাসড়কের পাশে জামতলা বাজারের কাছে, শার্শা (জেলা সদর থেকে সড়কপথে ৩৫ কিলোমিটার)",
          "adm3Pcode": "BGD.004.003.008",
          "upazila": "Sharsha",
          "upazilaBn": "শার্শা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.04461,
            "lng": 88.90406
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "৫ জন যুবক (প্রত্যক্ষদর্শীর ভাষ্য অনুযায়ী)",
          "casualtiesDisplayEn": "5 young men (per eyewitness account)",
          "date": "1971-11",
          "dateDisplayBn": "নভেম্বর ১৯৭১ (মুক্তিযুদ্ধের শেষ পর্যায়)",
          "dateDisplayEn": "November 1971 (late in the war)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jashore-kashipur-freedom-fighters-graves",
          "name": "Kashipur Freedom Fighters' Graves (Bir Sreshtho Nur Mohammad Sheikh)",
          "nameBn": "কাশিপুরে মুক্তিযোদ্ধাদের কবর",
          "location": "Kashipur, border village about 30 km west of Jashore town, Sharsha",
          "locationBn": "যশোর শহর থেকে ৩০ কিলোমিটার পশ্চিমে সীমান্তঘেঁষা কাশিপুর গ্রাম, শার্শা",
          "adm3Pcode": "BGD.004.003.008",
          "upazila": "Sharsha",
          "upazilaBn": "শার্শা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.04461,
            "lng": 88.90406
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "বীরশ্রেষ্ঠ নূর মোহাম্মদ শেখসহ ৬ জন শহীদ মুক্তিযোদ্ধার কবর (সম্মুখযুদ্ধে শহীদ)",
          "casualtiesDisplayEn": "Graves of 6 freedom fighters killed in combat, including Bir Sreshtho Nur Mohammad Sheikh",
          "date": "1971",
          "dateDisplayBn": "২৭ জুন – ২৭ নভেম্বর ১৯৭১ (বীরশ্রেষ্ঠ নূর মোহাম্মদ শেখ শহীদ হন ৫ সেপ্টেম্বর)",
          "dateDisplayEn": "27 June – 27 November 1971 (Bir Sreshtho Nur Mohammad Sheikh fell on 5 September)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "jashore-bagachra-mass-grave",
          "name": "Bagachra Girls' School & Betrabati Riverbank Mass Grave",
          "nameBn": "বাগআচড়া বালিকা বিদ্যালয় ও বেত্রাবতী নদীর তীরে গণকবর",
          "location": "East side of Bagachra Girls' School on the Betrabati riverbank (upazila not stated in source)",
          "locationBn": "বাগআচড়া বালিকা বিদ্যালয়ের পুব পাশে বেত্রাবতী নদীর তীর (সূত্রে উপজেলার উল্লেখ নেই)",
          "adm3Pcode": "BGD.004.003.008",
          "upazila": "Sharsha",
          "upazilaBn": "শার্শা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.04461,
            "lng": 88.90406
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "৩ জন মুক্তিযোদ্ধা (মুক্তিযোদ্ধা সিরাজুল ইসলামের ভাষ্য)",
          "casualtiesDisplayEn": "3 freedom fighters (per freedom fighter Sirajul Islam)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 52,
      "adm2Pcode": "BGD.007.007",
      "bbsCode": "BD5585",
      "adm1Pcode": "BGD.007",
      "name": "Rangpur",
      "nameBn": "রংপুর",
      "division": "Rangpur",
      "divisionBn": "রংপুর",
      "centroid": {
        "lng": 89.25195,
        "lat": 25.67287
      },
      "siteCount": 6,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "rangpur-town-hall-killing-field",
          "name": "Town Hall Killing Field",
          "nameBn": "টাউন হল বধ্যভূমি",
          "location": "Rangpur town",
          "locationBn": "রংপুর শহর",
          "adm3Pcode": "BGD.007.007.009",
          "upazila": "Rangpur City Corporation",
          "upazilaBn": "রংপুর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 25.754033,
            "lng": 89.251015
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "rangpur-nisbetganj-killing-field",
          "name": "Nisbetganj Killing Field",
          "nameBn": "নিসবেতগঞ্জ বধ্যভূমি",
          "location": "Near Rangpur Cantonment",
          "locationBn": "রংপুর সেনানিবাসের কাছে",
          "adm3Pcode": "BGD.007.007.009",
          "upazila": "Rangpur City Corporation",
          "upazilaBn": "রংপুর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 25.75881,
            "lng": 89.23951
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "rangpur-domdoma-killing-field",
          "name": "Domdoma Killing Field",
          "nameBn": "দমদমা বধ্যভূমি",
          "location": "Domdoma Bridge",
          "locationBn": "দমদমা ব্রিজ",
          "adm3Pcode": "BGD.007.007.005",
          "upazila": "Mithapukur",
          "upazilaBn": "মিঠাপুকুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.679433,
            "lng": 89.273717
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "rangpur-dokhiganj-crematorium",
          "name": "Dokhiganj Crematorium",
          "nameBn": "দখিগঞ্জ শ্মশান",
          "location": "Rangpur town",
          "locationBn": "রংপুর শহর",
          "adm3Pcode": "BGD.007.007.009",
          "upazila": "Rangpur City Corporation",
          "upazilaBn": "রংপুর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 25.75881,
            "lng": 89.23951
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "rangpur-sahebganj-killing-field",
          "name": "Sahebganj Killing Field",
          "nameBn": "সাহেবগঞ্জ বধ্যভূমি",
          "location": "Haragachh Road",
          "locationBn": "হারাগাছ রোড",
          "adm3Pcode": "BGD.007.007.009",
          "upazila": "Rangpur City Corporation",
          "upazilaBn": "রংপুর সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 25.75881,
            "lng": 89.23951
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "rangpur-lahirirhat-killing-field",
          "name": "Lahirirhat Killing Field",
          "nameBn": "লাহিড়ীরহাট বধ্যভূমি",
          "location": "Sadar upazila",
          "locationBn": "সদর উপজেলা",
          "adm3Pcode": "BGD.007.007.004",
          "upazila": "Rangpur Sadar",
          "upazilaBn": "রংপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.74263,
            "lng": 89.1421
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 53,
      "adm2Pcode": "BGD.002.011",
      "bbsCode": "BD2084",
      "adm1Pcode": "BGD.002",
      "name": "Rangamati",
      "nameBn": "রাঙ্গামাটি",
      "division": "Chattogram",
      "divisionBn": "চট্টগ্রাম",
      "centroid": {
        "lng": 92.23272,
        "lat": 22.77195
      },
      "siteCount": 2,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "rangamati-manikchhari-killing-field",
          "name": "Manikchhari Killing Field",
          "nameBn": "মানিকছড়ি বধ্যভূমি",
          "location": "Manikchhari",
          "locationBn": "মানিকছড়ি",
          "adm3Pcode": "BGD.002.011.010",
          "upazila": "Rangamati Sadar",
          "upazilaBn": "রাঙ্গামাটি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.59587,
            "lng": 92.22668
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "rangamati-notun-court-killing-field",
          "name": "Notun Court Killing Field",
          "nameBn": "নতুন কোর্ট বধ্যভূমি",
          "location": "Rangamati town",
          "locationBn": "রাঙ্গামাটি শহর",
          "adm3Pcode": "BGD.002.011.010",
          "upazila": "Rangamati Sadar",
          "upazilaBn": "রাঙ্গামাটি সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.59587,
            "lng": 92.22668
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 54,
      "adm2Pcode": "BGD.003.011",
      "bbsCode": "BD3082",
      "adm1Pcode": "BGD.003",
      "name": "Rajbari",
      "nameBn": "রাজবাড়ী",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 89.548,
        "lat": 23.70748
      },
      "siteCount": 3,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "rajbari-goalanda-killing-field",
          "name": "Goalanda Killing Field",
          "nameBn": "গোয়ালন্দ বধ্যভূমি",
          "location": "Banks of Padma River",
          "locationBn": "পদ্মার পাড়",
          "adm3Pcode": "BGD.003.011.002",
          "upazila": "Goalanda",
          "upazilaBn": "গোয়ালন্দ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.72003,
            "lng": 89.75893
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "rajbari-locoshed-killing-field",
          "name": "Locoshed Killing Field",
          "nameBn": "লোকোশেড বধ্যভূমি",
          "location": "Rajbari Railway",
          "locationBn": "রাজবাড়ী রেলওয়ে",
          "adm3Pcode": "BGD.003.011.005",
          "upazila": "Rajbari Sadar",
          "upazilaBn": "রাজবাড়ী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.74794,
            "lng": 89.65454
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "rajbari-bhandaria-killing-field",
          "name": "Bhandaria Killing Field",
          "nameBn": "ভাণ্ডারিয়া বধ্যভূমি",
          "location": "Rajbari Sadar",
          "locationBn": "রাজবাড়ী সদর",
          "adm3Pcode": "BGD.003.011.005",
          "upazila": "Rajbari Sadar",
          "upazilaBn": "রাজবাড়ী সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.74794,
            "lng": 89.65454
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 55,
      "adm2Pcode": "BGD.006.007",
      "bbsCode": "BD5081",
      "adm1Pcode": "BGD.006",
      "name": "Rajshahi",
      "nameBn": "রাজশাহী",
      "division": "Rajshahi",
      "divisionBn": "রাজশাহী",
      "centroid": {
        "lng": 88.72893,
        "lat": 24.47268
      },
      "siteCount": 5,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "rajshahi-joha-hall-killing-field",
          "name": "Joha Hall Killing Field",
          "nameBn": "জোহা হল বধ্যভূমি",
          "location": "Rajshahi University",
          "locationBn": "রাজশাহী বিশ্ববিদ্যালয়",
          "adm3Pcode": "BGD.006.007.010",
          "upazila": "Rajshahi City Corporation",
          "upazilaBn": "রাজশাহী সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.373056,
            "lng": 88.644444
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "rajshahi-bablabon-killing-field",
          "name": "Bablabon Killing Field",
          "nameBn": "বাবলাবন বধ্যভূমি",
          "location": "Banks of Padma River",
          "locationBn": "পদ্মার তীর",
          "adm3Pcode": "BGD.006.007.010",
          "upazila": "Rajshahi City Corporation",
          "upazilaBn": "রাজশাহী সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.378471,
            "lng": 88.62258
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "rajshahi-upashahar-killing-field",
          "name": "Upashahar Killing Field",
          "nameBn": "উপশহর বধ্যভূমি",
          "location": "Satellite Town",
          "locationBn": "স্যাটেলাইট টাউন",
          "adm3Pcode": "BGD.006.007.010",
          "upazila": "Rajshahi City Corporation",
          "upazilaBn": "রাজশাহী সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.380509,
            "lng": 88.598535
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "rajshahi-gogonbaria",
          "name": "Gogonbaria",
          "nameBn": "গগনবাড়িয়া",
          "location": "Paba upazila",
          "locationBn": "পবা উপজেলা",
          "adm3Pcode": "BGD.006.007.007",
          "upazila": "Paba",
          "upazilaBn": "পবা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.45694,
            "lng": 88.61429
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "rajshahi-raninagar-killing-field",
          "name": "Raninagar Killing Field",
          "nameBn": "রানীনগর বধ্যভূমি",
          "location": "Rajshahi town",
          "locationBn": "রাজশাহী শহর",
          "adm3Pcode": "BGD.006.007.010",
          "upazila": "Rajshahi City Corporation",
          "upazilaBn": "রাজশাহী সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.366797,
            "lng": 88.619256
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 56,
      "adm2Pcode": "BGD.002.009",
      "bbsCode": "BD2051",
      "adm1Pcode": "BGD.002",
      "name": "Lakshmipur",
      "nameBn": "লক্ষ্মীপুর",
      "division": "Chattogram",
      "divisionBn": "চট্টগ্রাম",
      "centroid": {
        "lng": 90.82773,
        "lat": 22.91324
      },
      "siteCount": 10,
      "enrichedCount": 8,
      "sites": [
        {
          "id": "lakshmipur-madam-bridge-killing-field",
          "name": "Madam Bridge Killing Field & Mass Grave",
          "nameBn": "মাদাম ব্রিজ বধ্যভূমি ও গণকবর",
          "location": "Madam Bridge over the Rahmatkhali canal, east of the district town on the Begumganj–Chowmuhani road, Lakshmipur Municipality, Lakshmipur Sadar",
          "locationBn": "রহমতখালী খালের ওপর মাদাম ব্রিজ, জেলা সদরের পূর্বদিকে বেগমগঞ্জ-চৌমুহনী মহাসড়ক, লক্ষ্মীপুর পৌরসভা, লক্ষ্মীপুর সদর",
          "adm3Pcode": "BGD.002.009.002",
          "upazila": "Lakshmipur Sadar",
          "upazilaBn": "লক্ষ্মীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.942254,
            "lng": 90.838198
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অসংখ্য মানুষ; একটি বিবরণ অনুযায়ী আশপাশের গর্তে ২ শতাধিক শহীদের লাশ পুঁতে রাখা হয়",
          "casualtiesDisplayEn": "Countless people; one account states over 200 bodies were buried in pits nearby",
          "date": "1971",
          "dateDisplayBn": "মে – ডিসেম্বর ১৯৭১",
          "dateDisplayEn": "May – December 1971",
          "sources": [
            "gyankosh-vol7",
            "songramernotebook"
          ]
        },
        {
          "id": "lakshmipur-bashabari-killing-field",
          "name": "Bashabari Killing Field",
          "nameBn": "বাসাবাড়ি বধ্যভূমি",
          "location": "Ramganj",
          "locationBn": "রামগঞ্জ",
          "adm3Pcode": "BGD.002.009.004",
          "upazila": "Ramganj",
          "upazilaBn": "রামগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.10268,
            "lng": 90.85882
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "lakshmipur-piarapur-bridge",
          "name": "Piarapur Bridge",
          "nameBn": "পিয়ারাপুর ব্রিজ",
          "location": "Raipur",
          "locationBn": "রায়পুর",
          "adm3Pcode": "BGD.002.009.003",
          "upazila": "Raipur",
          "upazilaBn": "রায়পুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.03839,
            "lng": 90.76807
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "lakshmipur-mandari-bazar-bridge-killing-field",
          "name": "Mandari Bazar Bridge Killing Field",
          "nameBn": "মান্দারী বাজার ব্রিজ বধ্যভূমি",
          "location": "Mandari Bridge on the Lakshmipur–Noakhali road, south-east of Mandari Bazar, Mandari Union, Lakshmipur Sadar",
          "locationBn": "মান্দারী বাজারের দক্ষিণ-পূর্বে লক্ষ্মীপুর-নোয়াখালী সড়কের মান্দারী ব্রিজ, মান্দারী ইউনিয়ন, লক্ষ্মীপুর সদর",
          "adm3Pcode": "BGD.002.009.002",
          "upazila": "Lakshmipur Sadar",
          "upazilaBn": "লক্ষ্মীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.92673,
            "lng": 90.87217
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অনেক নিরীহ মানুষ; স্বাধীনতার পর বহু মানুষের হাড়গোড় পাওয়া যায়",
          "casualtiesDisplayEn": "Many civilians; remains of numerous people found after independence",
          "date": "1971",
          "dateDisplayBn": "মে – নভেম্বর ১৯৭১",
          "dateDisplayEn": "May – November 1971",
          "sources": [
            "gyankosh-vol8"
          ]
        },
        {
          "id": "lakshmipur-bagbari-mass-grave",
          "name": "Bagbari Fertilizer Godown Torture Centre, Killing Field & Mass Grave",
          "nameBn": "বাগবাড়ি বধ্যভূমি ও গণকবর",
          "location": "Bagbari fertilizer godown (Pakistan Army headquarters camp) and mass grave east of the Meghna road just north of it, Lakshmipur Municipality, Lakshmipur Sadar",
          "locationBn": "বাগবাড়ির সারের গুদাম (পাকবাহিনীর প্রধান ঘাঁটি) ও এর অল্প উত্তরে মেঘনা সড়কের পূর্ব পাশের গণকবর, লক্ষ্মীপুর পৌরসভা, লক্ষ্মীপুর সদর",
          "adm3Pcode": "BGD.002.009.002",
          "upazila": "Lakshmipur Sadar",
          "upazilaBn": "লক্ষ্মীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.92673,
            "lng": 90.87217
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 400,
          "casualtiesDisplayBn": "৪০০–৫০০ জনের গণকবর (একটি তালিকা অনুযায়ী); অক্টোবরের শেষদিকে একদিনেই ৬০ জনের অধিকাংশ নিহত",
          "casualtiesDisplayEn": "Mass grave of 400–500 people (per one list); most of 60 people shot on a single day in late October",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (নয় মাস; অক্টোবরের শেষদিকে ধর্মপুরের ৬০ জনকে গুলি)",
          "dateDisplayEn": "1971 (throughout the war; 60 people from Dharmapur shot in late October)",
          "sources": [
            "gyankosh-vol6",
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "lakshmipur-kuruarchar-mass-grave",
          "name": "Kuruarchar Mass Grave (north of Baganbari)",
          "nameBn": "বাগানবাড়ীর কুরুয়ারচর গণকবর",
          "location": "Kuruarchar, north of the then Baganbari, beside Shaheed Smriti primary school, Lakshmipur Sadar",
          "locationBn": "তৎকালীন বাগানবাড়ীর উত্তর দিকে কুরুয়ারচর, শহীদ স্মৃতি প্রাথমিক বিদ্যালয়ের পার্শ্ববর্তী, লক্ষ্মীপুর সদর",
          "adm3Pcode": "BGD.002.009.002",
          "upazila": "Lakshmipur Sadar",
          "upazilaBn": "লক্ষ্মীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.92673,
            "lng": 90.87217
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "স্থানীয় মুক্তিযোদ্ধাদের ভাষ্যমতে গর্ত থেকে ৭০ জনের হাড়গোড় এবং পাশে আরো ১০টি মাথার খুলি",
          "casualtiesDisplayEn": "Per local freedom fighters: remains of 70 people from the pit and 10 more skulls nearby",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (স্বাধীনতার পর গণকবর উদ্ধার)",
          "dateDisplayEn": "1971 (grave uncovered after independence)",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "lakshmipur-basubazar-mass-grave",
          "name": "Basubazar Mass Grave",
          "nameBn": "বাসুবাজার গণকবর",
          "location": "Beside the No. 1 Uttar Hamchhadi Union Board office, west of the Ramganj road, Lakshmipur Sadar",
          "locationBn": "১নং উত্তর হামছাদি ইউনিয়ন বোর্ড অফিস সংলগ্ন রামগঞ্জ সড়কের পশ্চিম দিক, লক্ষ্মীপুর সদর",
          "adm3Pcode": "BGD.002.009.002",
          "upazila": "Lakshmipur Sadar",
          "upazilaBn": "লক্ষ্মীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.92673,
            "lng": 90.87217
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 4,
          "casualtiesDisplayBn": "৪ জন শহীদের নাম উল্লেখিত",
          "casualtiesDisplayEn": "4 named martyrs",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol7"
          ]
        },
        {
          "id": "lakshmipur-happy-road-shaheed-minar-killing-field",
          "name": "Happy Road Shaheed Minar Killing Field",
          "nameBn": "হ্যাপি রোডের পাশে শহীদ মিনার বধ্যভূমি",
          "location": "South of the Shaheed Minar beside Happy Road, Lakshmipur (upazila not stated in source; Lakshmipur town assumed)",
          "locationBn": "হ্যাপি রোডের পাশে শহীদ মিনারের দক্ষিণ, লক্ষ্মীপুর",
          "adm3Pcode": "BGD.002.009.002",
          "upazila": "Lakshmipur Sadar",
          "upazilaBn": "লক্ষ্মীপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.92673,
            "lng": 90.87217
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য মানুষ",
          "casualtiesDisplayEn": "Countless people",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (নয় মাস)",
          "dateDisplayEn": "1971 (throughout the war)",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "lakshmipur-raipur-lm-high-school-bridge-mass-grave",
          "name": "L M High School Bridge Mass Grave",
          "nameBn": "এল এম হাইস্কুল ব্রিজ সংলগ্ন গণকবর",
          "location": "Beside the bridge south-east of L M High School, Raipur municipal town, Raipur",
          "locationBn": "এল এম হাইস্কুলের পূর্ব-দক্ষিণে ব্রিজের পাশে, রায়পুর পৌর শহর, রায়পুর",
          "adm3Pcode": "BGD.002.009.003",
          "upazila": "Raipur",
          "upazilaBn": "রায়পুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.03839,
            "lng": 90.76807
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 6,
          "casualtiesDisplayBn": "৬-৭ জন মুক্তিযোদ্ধা ও আওয়ামী লীগ নেতা-কর্মী",
          "casualtiesDisplayEn": "6–7 freedom fighters and Awami League activists",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol2"
          ]
        },
        {
          "id": "lakshmipur-raipur-ana-mia-hajir-mor-mass-grave",
          "name": "Ana Mia Hajir Mor Mass Grave",
          "nameBn": "আনা মিয়া হাজীর মোড় গণকবর",
          "location": "West side of Ana Mia Hajir Mor on the Raipur–Haiderganj road, Raipur",
          "locationBn": "রায়পুর-হায়দরগঞ্জ রোডের আনা মিয়া হাজীর মোড়ের পশ্চিম পাশ, রায়পুর",
          "adm3Pcode": "BGD.002.009.003",
          "upazila": "Raipur",
          "upazilaBn": "রায়পুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.03839,
            "lng": 90.76807
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "সংখ্যা উল্লেখ নেই",
          "casualtiesDisplayEn": "Number not stated",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol1"
          ]
        }
      ]
    },
    {
      "id": 57,
      "adm2Pcode": "BGD.007.004",
      "bbsCode": "BD5552",
      "adm1Pcode": "BGD.007",
      "name": "Lalmonirhat",
      "nameBn": "লালমনিরহাট",
      "division": "Rangpur",
      "divisionBn": "রংপুর",
      "centroid": {
        "lng": 89.40093,
        "lat": 25.91673
      },
      "siteCount": 21,
      "enrichedCount": 21,
      "sites": [
        {
          "id": "lalmonirhat-railway-killing-field",
          "name": "Railway Killing Field (Trolleyland, beside the Railway Overbridge)",
          "nameBn": "রেলওয়ে বধ্যভূমি (রেলওয়ে ওভার ব্রিজ সংলগ্ন ট্রলিল্যান্ড)",
          "location": "Trolleyland beside the railway overbridge west of Lalmonirhat Railway Station (now the rickshaw stand), Lalmonirhat town",
          "locationBn": "লালমনিরহাট রেলস্টেশনের পশ্চিমে রেলওয়ে ওভার ব্রিজ সংলগ্ন ট্রলিল্যান্ড (বর্তমান রিকশা স্ট্যান্ড), লালমনিরহাট শহর",
          "adm3Pcode": "BGD.007.004.004",
          "upazila": "Lalmonirhat Sadar",
          "upazilaBn": "লালমনিরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.911516,
            "lng": 89.444672
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 11,
          "casualties": 1000,
          "casualtiesDisplayBn": "সহস্রাধিক (রেলওয়ের শতাধিক কর্মকর্তা-কর্মচারীসহ)",
          "casualtiesDisplayEn": "Over 1,000 (including 100+ railway officers and staff)",
          "date": "1971-04-04",
          "dateDisplayBn": "৪–৫ এপ্রিল ১৯৭১ (পরে মুক্তিযুদ্ধজুড়ে বধ্যভূমি হিসেবে ব্যবহৃত)",
          "dateDisplayEn": "4–5 April 1971 (used as a killing ground throughout the war)",
          "sources": [
            "gyankosh-vol9",
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "daily-bangla-1972-01-22",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "lalmonirhat-tista-bridge-killing-field",
          "name": "Tista Bridge Killing Field",
          "nameBn": "তিস্তা ব্রিজ বধ্যভূমি",
          "location": "Tista Bridge, Tista area, Lalmonirhat Sadar (as given in S. M. Abraham's district list)",
          "locationBn": "তিস্তা ব্রিজ, তিস্তা, লালমনিরহাট সদর (এসএম আব্রাহামের জেলা তালিকা অনুযায়ী)",
          "adm3Pcode": "BGD.007.004.004",
          "upazila": "Lalmonirhat Sadar",
          "upazilaBn": "লালমনিরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.800973,
            "lng": 89.44579
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "lalmonirhat-borokhata-killing-field",
          "name": "Borokhata Killing Field (Borokhata Station Mass Grave)",
          "nameBn": "বড়খাতা বধ্যভূমি (বড়খাতা স্টেশন সংলগ্ন গণকবর)",
          "location": "Borokhata, Hatibandha; a mass grave beside Borokhata station",
          "locationBn": "বড়খাতা, হাতীবান্ধা; বড়খাতা স্টেশনের পাশে গণকবর",
          "adm3Pcode": "BGD.007.004.002",
          "upazila": "Hatibandha",
          "upazilaBn": "হাতীবান্ধা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.20231,
            "lng": 89.11126
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "abraham-uttar-ranangane",
            "songramernotebook"
          ]
        },
        {
          "id": "lalmonirhat-railway-wireless-colony-mass-grave",
          "name": "Railway Mass Grave (Wireless Colony)",
          "nameBn": "লালমনিরহাট রেলওয়ে গণকবর (ওয়ারলেস কলোনি)",
          "location": "Wireless Colony, a short distance from Lalmonirhat Railway Station, Lalmonirhat town",
          "locationBn": "ওয়ারলেস কলোনি, লালমনিরহাট রেলস্টেশন থেকে কিছুটা দূরে, লালমনিরহাট শহর",
          "adm3Pcode": "BGD.007.004.004",
          "upazila": "Lalmonirhat Sadar",
          "upazilaBn": "লালমনিরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.911516,
            "lng": 89.444672
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 1000,
          "casualtiesDisplayBn": "সহস্রাধিক (স্থানীয়দের মতে কমপক্ষে ২৫,০০০)",
          "casualtiesDisplayEn": "Over 1,000 (local residents: at least 25,000)",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল–ডিসেম্বর ১৯৭১ (৪–৫ এপ্রিলের গণহত্যা থেকে)",
          "dateDisplayEn": "April–December 1971 (from the 4–5 April massacre onward)",
          "sources": [
            "gyankosh-vol9",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "lalmonirhat-divisional-office-wetland-killing-field",
          "name": "Divisional Office Wetland Killing Field",
          "nameBn": "ডিভিশনাল অফিস জলাভূমি বধ্যভূমি",
          "location": "Wetland south of the railway Divisional Office, at Alorupa Mor, Lalmonirhat town",
          "locationBn": "ডিভিশনাল অফিসের দক্ষিণে জলাভূমি, আলোরুপা মোড়, লালমনিরহাট শহর",
          "adm3Pcode": "BGD.007.004.004",
          "upazila": "Lalmonirhat Sadar",
          "upazilaBn": "লালমনিরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.89126,
            "lng": 89.47181
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "অসংখ্য (একজন প্রত্যক্ষদর্শী কমপক্ষে আড়াইশ লাশ দেখেছেন)",
          "casualtiesDisplayEn": "Countless (one eyewitness saw at least 250 bodies)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "biswas-2000",
            "hasan-2001",
            "daily-bangla-1972-01-22",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "lalmonirhat-fire-service-road-killing-field",
          "name": "Fire Service Road Killing Field",
          "nameBn": "লালমনিরহাট ফায়ার সার্ভিস রোড বধ্যভূমি",
          "location": "Fire Service Road (from the municipality via Babupara towards the fire station) and the present Lebu Bagan area, Lalmonirhat town",
          "locationBn": "ফায়ার সার্ভিস রোড (পৌরসভা থেকে বাবুপাড়া হয়ে ফায়ার সার্ভিসের দিকে) ও বর্তমান লেবু বাগান এলাকা, লালমনিরহাট শহর",
          "adm3Pcode": "BGD.007.004.004",
          "upazila": "Lalmonirhat Sadar",
          "upazilaBn": "লালমনিরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.89126,
            "lng": 89.47181
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "বহু (প্রত্যক্ষদর্শীর মতে লেবু বাগান এলাকায় শতাধিক মানুষের খুলি-হাড়গোড়)",
          "casualtiesDisplayEn": "Many (a witness saw remains of over 100 people in the Lebu Bagan area)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol9",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "lalmonirhat-church-killing-field",
          "name": "Lalmonirhat Church Killing Field",
          "nameBn": "লালমনিরহাট গির্জা বধ্যভূমি",
          "location": "Small disused church beside the railway station, Lalmonirhat town",
          "locationBn": "স্টেশনের পার্শ্বে ছোট পরিত্যক্ত গির্জা, লালমনিরহাট শহর",
          "adm3Pcode": "BGD.007.004.004",
          "upazila": "Lalmonirhat Sadar",
          "upazilaBn": "লালমনিরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.91159,
            "lng": 89.43584
          },
          "precision": "locality",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "শত শত",
          "casualtiesDisplayEn": "Hundreds",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "lalmonirhat-aerodrome-torture-and-killing-site",
          "name": "Lalmonirhat Aerodrome Killing Field & Torture Centre",
          "nameBn": "লালমনিরহাট এরোড্রাম (বিমানবন্দর) বধ্যভূমি ও নির্যাতনকেন্দ্র",
          "location": "Lalmonirhat aerodrome (airport), Lalmonirhat Sadar",
          "locationBn": "লালমনিরহাট এরোড্রাম (বিমানবন্দর), লালমনিরহাট সদর",
          "adm3Pcode": "BGD.007.004.004",
          "upazila": "Lalmonirhat Sadar",
          "upazilaBn": "লালমনিরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.89126,
            "lng": 89.47181
          },
          "precision": "upazila",
          "category": "torture_and_killing_site",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "muktijuddho-kosh-vol2",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "lalmonirhat-sahebpara-mass-grave",
          "name": "Sahebpara Mass Graves",
          "nameBn": "সাহেবপাড়া গণকবর",
          "location": "Several spots in the Sahebpara area, Lalmonirhat town",
          "locationBn": "সাহেবপাড়া এলাকার বিভিন্ন স্থান, লালমনিরহাট শহর",
          "adm3Pcode": "BGD.007.004.004",
          "upazila": "Lalmonirhat Sadar",
          "upazilaBn": "লালমনিরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.89126,
            "lng": 89.47181
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 4,
          "casualties": 50,
          "casualtiesDisplayBn": "৫০ জন",
          "casualtiesDisplayEn": "50",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "hasan-2001",
            "muktijuddho-kosh-vol4",
            "gyankosh-vol9",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "lalmonirhat-ratnai-bridge-killing-field",
          "name": "Ratnai Bridge Killing Field",
          "nameBn": "রত্নাই ব্রিজ বধ্যভূমি",
          "location": "Ratnai railway bridge over the Ratnai river and surroundings, Karnapur village, on the Lalmonirhat–Mogalhat line, Lalmonirhat Sadar",
          "locationBn": "কর্ণপুর গ্রামে রত্নাই নদীর ওপর রত্নাই রেল ব্রিজ ও আশপাশ (লালমনিরহাট–মোঘলহাট রেলপথ), লালমনিরহাট সদর",
          "adm3Pcode": "BGD.007.004.004",
          "upazila": "Lalmonirhat Sadar",
          "upazilaBn": "লালমনিরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.89126,
            "lng": 89.47181
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "কয়েকশ",
          "casualtiesDisplayEn": "Several hundred",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (নভেম্বরের শেষে মুক্ত)",
          "dateDisplayEn": "1971 (area freed in late November)",
          "sources": [
            "gyankosh-vol9"
          ]
        },
        {
          "id": "lalmonirhat-batrishhazari-killing-field",
          "name": "Batrishhazari Killing Field",
          "nameBn": "বত্রিশহাজারী বধ্যভূমি",
          "location": "Batrishhazari, from the Government Primary and High School ground to Batrishhazari graveyard, Lalmonirhat Sadar",
          "locationBn": "বত্রিশহাজারী সরকারি প্রাইমারি স্কুল ও হাইস্কুল মাঠ থেকে বত্রিশহাজারী কবরস্থান পর্যন্ত, লালমনিরহাট সদর",
          "adm3Pcode": "BGD.007.004.004",
          "upazila": "Lalmonirhat Sadar",
          "upazilaBn": "লালমনিরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.89126,
            "lng": 89.47181
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualtiesDisplayBn": "অজ্ঞাত (অসংখ্য লাশ)",
          "casualtiesDisplayEn": "Unknown (countless bodies)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "lalmonirhat-airkhamar-barabari-hat-mass-grave",
          "name": "Airkhamar Killing Field & Barobari Hat Mass Graves",
          "nameBn": "আইরখামার বধ্যভূমি ও বড়বাড়ি হাট গণকবর",
          "location": "Airkhamar, around Barobari Hat (tin-shed room beside Airkhamar Primary School, now the Union Parishad office), Barobari Union, Lalmonirhat Sadar",
          "locationBn": "আইরখামার, বড়বাড়ি হাট এলাকা (আইরখামার প্রাথমিক বিদ্যালয়ের পাশের টিনশেড ঘর, বর্তমান ইউনিয়ন পরিষদ কার্যালয়), বড়বাড়ি ইউনিয়ন, লালমনিরহাট সদর",
          "adm3Pcode": "BGD.007.004.004",
          "upazila": "Lalmonirhat Sadar",
          "upazilaBn": "লালমনিরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.89126,
            "lng": 89.47181
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক (অন্তত ১০০)",
          "casualtiesDisplayEn": "Over 100 (at least 100)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol1",
            "hasan-2001",
            "muktijuddho-kosh-vol3",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "lalmonirhat-swarnamati-bridge-killing-field",
          "name": "Swarnamati Bridge (Lalpul) Killing Field",
          "nameBn": "স্বর্ণমতি ব্রিজ (লালপুল) বধ্যভূমি",
          "location": "Swarnamati railway bridge (Lalpul) over the Swarnamati river, Kanteshwar Para, Sarpukur Union, Aditmari",
          "locationBn": "স্বর্ণমতি নদীর ওপর স্বর্ণমতি রেল ব্রিজ (লালপুল), কান্তেশ্বর পাড়া, সারপুকুর ইউনিয়ন, আদিতমারী",
          "adm3Pcode": "BGD.007.004.001",
          "upazila": "Aditmari",
          "upazilaBn": "আদিতমারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.92225,
            "lng": 89.35097
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 4,
          "casualtiesDisplayBn": "স্থানীয়দের মতে ২০ থেকে ৫০ হাজার",
          "casualtiesDisplayEn": "Local estimate: 20,000–50,000",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol10",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "lalmonirhat-bdr-line-mass-grave",
          "name": "BDR Line Mass Grave (near Swarnamati Bridge)",
          "nameBn": "বিডিআর লাইন বধ্যভূমি (স্বর্ণামতি সেতুর পাশে)",
          "location": "A short distance from the BDR lines, beside the Swarnamati bridge, Aditmari",
          "locationBn": "বিডিআর লাইনের সামান্য দূরে, স্বর্ণামতি সেতুর পাশে, আদিতমারী",
          "adm3Pcode": "BGD.007.004.001",
          "upazila": "Aditmari",
          "upazilaBn": "আদিতমারী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.92225,
            "lng": 89.35097
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 5,
          "casualties": 32,
          "casualtiesDisplayBn": "৩২ জন",
          "casualtiesDisplayEn": "32",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (একই দিনে)",
          "dateDisplayEn": "1971 (on a single day)",
          "sources": [
            "muktijuddho-kosh-vol2",
            "biswas-2000",
            "hasan-2001",
            "muktijuddho-kosh-vol3",
            "daily-bangla-1972-01-22"
          ]
        },
        {
          "id": "lalmonirhat-borokhata-bus-stand-mass-grave",
          "name": "Borokhata Bus Stand Mass Grave",
          "nameBn": "বড়খাতা বাসস্ট্যান্ড গণকবর",
          "location": "Beside Borokhata bus stand, Hatibandha",
          "locationBn": "বড়খাতা বাসস্ট্যান্ডের পাশে, হাতীবান্ধা",
          "adm3Pcode": "BGD.007.004.002",
          "upazila": "Hatibandha",
          "upazilaBn": "হাতীবান্ধা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.203815,
            "lng": 89.110778
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 6,
          "casualtiesDisplayBn": "৬ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "6 freedom fighters",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol6"
          ]
        },
        {
          "id": "lalmonirhat-jamgram-mass-grave",
          "name": "Jamgram Mass Grave",
          "nameBn": "জমগ্রাম গণকবর",
          "location": "Jamgram, Baura Union, Patgram",
          "locationBn": "জমগ্রাম, বাউরা ইউনিয়ন, পাটগ্রাম",
          "adm3Pcode": "BGD.007.004.005",
          "upazila": "Patgram",
          "upazilaBn": "পাটগ্রাম",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.25125,
            "lng": 89.07566
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 6,
          "casualtiesDisplayBn": "৬ জন মুক্তিযোদ্ধা",
          "casualtiesDisplayEn": "6 freedom fighters",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "gyankosh-vol4"
          ]
        },
        {
          "id": "lalmonirhat-sindurna-mass-grave",
          "name": "Sindurna Mass Grave",
          "nameBn": "সিন্দুর্না গণকবর",
          "location": "Sindurna area, Hatibandha",
          "locationBn": "সিন্দুর্না এলাকা, হাতীবান্ধা",
          "adm3Pcode": "BGD.007.004.002",
          "upazila": "Hatibandha",
          "upazilaBn": "হাতীবান্ধা",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.105636,
            "lng": 89.116935
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "lalmonirhat-baura-mass-grave",
          "name": "Baura Mass Grave",
          "nameBn": "বাউরা গণকবর",
          "location": "Baura area, Patgram",
          "locationBn": "বাউরা এলাকা, পাটগ্রাম",
          "adm3Pcode": "BGD.007.004.005",
          "upazila": "Patgram",
          "upazilaBn": "পাটগ্রাম",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 26.251285,
            "lng": 89.074155
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "lalmonirhat-mogalhat-mass-grave",
          "name": "Mogalhat Mass Grave",
          "nameBn": "মোগলহাট গণকবর",
          "location": "Mogalhat, Lalmonirhat Sadar",
          "locationBn": "মোগলহাট, লালমনিরহাট সদর",
          "adm3Pcode": "BGD.007.004.004",
          "upazila": "Lalmonirhat Sadar",
          "upazilaBn": "লালমনিরহাট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.991494,
            "lng": 89.451134
          },
          "precision": "locality",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "lalmonirhat-bhotmari-killing-pond",
          "name": "Bhotmari Killing Pond (Badhyapukur)",
          "nameBn": "ভোটমারী বধ্যপুকুর",
          "location": "Small pond in front of freedom fighter Sirajul Haque Master's house, about seven minutes' walk north-east of Bhotmari railway station, Kaliganj",
          "locationBn": "মুক্তিযোদ্ধা সিরাজুল হক মাস্টারের বাড়ির সামনের ছোট মজা পুকুর, ভোটমারী রেলস্টেশনের উত্তর-পূর্বে মিনিট সাতেকের হাঁটাপথ, কালীগঞ্জ",
          "adm3Pcode": "BGD.007.004.003",
          "upazila": "Kaliganj",
          "upazilaBn": "কালীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.988059,
            "lng": 89.179136
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 6,
          "casualties": 100,
          "casualtiesDisplayBn": "শতাধিক (স্থানীয়দের মতে প্রতিদিন ১৫-২০ জন)",
          "casualtiesDisplayEn": "Over 100 (residents: 15–20 killed daily)",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (৬ ডিসেম্বর লালমনিরহাট মুক্ত)",
          "dateDisplayEn": "1971 (Lalmonirhat freed on 6 December)",
          "sources": [
            "songramernotebook",
            "abraham-uttar-ranangane"
          ]
        },
        {
          "id": "lalmonirhat-kup-degree-college-mass-grave",
          "name": "KUP Degree College Mass Grave",
          "nameBn": "কেইউপি ডিগ্রী কলেজ সংলগ্ন গণকবর",
          "location": "Beside KUP Degree College, Kaliganj",
          "locationBn": "কেইউপি ডিগ্রী কলেজের পাশে, কালীগঞ্জ",
          "adm3Pcode": "BGD.007.004.003",
          "upazila": "Kaliganj",
          "upazilaBn": "কালীগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.96787,
            "lng": 89.20823
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাত",
          "casualtiesDisplayEn": "Unknown",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    },
    {
      "id": 58,
      "adm2Pcode": "BGD.003.012",
      "bbsCode": "BD3086",
      "adm1Pcode": "BGD.003",
      "name": "Shariatpur",
      "nameBn": "শরীয়তপুর",
      "division": "Dhaka",
      "divisionBn": "ঢাকা",
      "centroid": {
        "lng": 90.41808,
        "lat": 23.2665
      },
      "siteCount": 3,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "shariatpur-mazar-killing-field",
          "name": "Mazar Killing Field",
          "nameBn": "মাজার বধ্যভূমি",
          "location": "Shariatpur Sadar",
          "locationBn": "শরীয়তপুর সদর",
          "adm3Pcode": "BGD.003.012.005",
          "upazila": "Shariatpur Sadar",
          "upazilaBn": "শরিয়তপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19787,
            "lng": 90.3333
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "shariatpur-bhedarganj-killing-field",
          "name": "Bhedarganj Killing Field",
          "nameBn": "ভেদরগঞ্জ বধ্যভূমি",
          "location": "Bhedarganj",
          "locationBn": "ভেদরগঞ্জ",
          "adm3Pcode": "BGD.003.012.001",
          "upazila": "Bhedarganj",
          "upazilaBn": "ভেদরগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19676,
            "lng": 90.44541
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "shariatpur-monohor-bazar",
          "name": "Monohor Bazar",
          "nameBn": "মনোহর বাজার",
          "location": "Sadar upazila",
          "locationBn": "সদর উপজেলা",
          "adm3Pcode": "BGD.003.012.005",
          "upazila": "Shariatpur Sadar",
          "upazilaBn": "শরিয়তপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 23.19787,
            "lng": 90.3333
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 59,
      "adm2Pcode": "BGD.005.004",
      "bbsCode": "BD4589",
      "adm1Pcode": "BGD.005",
      "name": "Sherpur",
      "nameBn": "শেরপুর",
      "division": "Mymensingh",
      "divisionBn": "ময়মনসিংহ",
      "centroid": {
        "lng": 90.08052,
        "lat": 25.07224
      },
      "siteCount": 4,
      "enrichedCount": 1,
      "sites": [
        {
          "id": "sherpur-sohagpur-massacre",
          "name": "Sohagpur Massacre",
          "nameBn": "সোহাগপুর গণহত্যা",
          "location": "Nalitabari (Widow Village)",
          "locationBn": "নালিতাবাড়ী (বিধবা পল্লী)",
          "adm3Pcode": "BGD.005.004.003",
          "upazila": "Nalitabari",
          "upazilaBn": "নালিতাবাড়ী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.08966,
            "lng": 90.1943
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sherpur-surjodi-killing-field",
          "name": "Surjodi Killing Field",
          "nameBn": "সুর্যদী বধ্যভূমি",
          "location": "Sherpur Sadar",
          "locationBn": "শেরপুর সদর",
          "adm3Pcode": "BGD.005.004.004",
          "upazila": "Sherpur Sadar",
          "upazilaBn": "শেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.98786,
            "lng": 90.04697
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sherpur-ahmednagar-killing-field",
          "name": "Ahmednagar Killing Field",
          "nameBn": "আহমদনগর বধ্যভূমি",
          "location": "Jhenaigati",
          "locationBn": "ঝিনাইগাতী",
          "adm3Pcode": "BGD.005.004.001",
          "upazila": "Jhenaigati",
          "upazilaBn": "ঝিনাইগাতী",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.1845,
            "lng": 90.06709
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sherpur-gorosthan-river-ghat-killing-field",
          "name": "Sherpur Graveyard River Ghat Killing Field",
          "nameBn": "শেরপুর গোরস্থান নদীর ঘাট বধ্যভূমি",
          "location": "River ghat near the graveyard, Sherpur (1971 thana)",
          "locationBn": "গোরস্থানের কাছে নদীর ঘাট, শেরপুর থানা (১৯৭১)",
          "adm3Pcode": "BGD.005.004.004",
          "upazila": "Sherpur Sadar",
          "upazilaBn": "শেরপুর সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.98786,
            "lng": 90.04697
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অজ্ঞাতপরিচয় অনেক বাঙালি",
          "casualtiesDisplayEn": "Many unidentified Bengalis",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "hasan-2001",
            "daily-bangla-1972-02-12"
          ]
        }
      ]
    },
    {
      "id": 60,
      "adm2Pcode": "BGD.004.010",
      "bbsCode": "BD4087",
      "adm1Pcode": "BGD.004",
      "name": "Satkhira",
      "nameBn": "সাতক্ষীরা",
      "division": "Khulna",
      "divisionBn": "খুলনা",
      "centroid": {
        "lng": 89.10028,
        "lat": 22.6465
      },
      "siteCount": 4,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "satkhira-jhaudanga-killing-field",
          "name": "Jhaudanga Killing Field",
          "nameBn": "ঝাউডাঙ্গা বধ্যভূমি",
          "location": "Satkhira Sadar",
          "locationBn": "সাতক্ষীরা সদর",
          "adm3Pcode": "BGD.004.010.005",
          "upazila": "Satkhira Sadar",
          "upazilaBn": "সাতক্ষীরা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.771275,
            "lng": 89.064617
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "satkhira-bokchora-killing-field",
          "name": "Bokchora Killing Field",
          "nameBn": "বকচরা বধ্যভূমি",
          "location": "Satkhira Sadar",
          "locationBn": "সাতক্ষীরা সদর",
          "adm3Pcode": "BGD.004.010.005",
          "upazila": "Satkhira Sadar",
          "upazilaBn": "সাতক্ষীরা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.74216,
            "lng": 89.02277
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "satkhira-bankal-killing-field",
          "name": "Bankal Killing Field",
          "nameBn": "বাঁকাল বধ্যভূমি",
          "location": "Satkhira town",
          "locationBn": "সাতক্ষীরা শহর",
          "adm3Pcode": "BGD.004.010.005",
          "upazila": "Satkhira Sadar",
          "upazilaBn": "সাতক্ষীরা সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.690109,
            "lng": 89.05171
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "satkhira-ashashuni-killing-field",
          "name": "Ashashuni Killing Field",
          "nameBn": "আশাশুনি বধ্যভূমি",
          "location": "Ashashuni",
          "locationBn": "আশাশুনি",
          "adm3Pcode": "BGD.004.010.001",
          "upazila": "Ashashuni",
          "upazilaBn": "আশাশুনি",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 22.52986,
            "lng": 89.17652
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 61,
      "adm2Pcode": "BGD.006.008",
      "bbsCode": "BD5088",
      "adm1Pcode": "BGD.006",
      "name": "Sirajganj",
      "nameBn": "সিরাজগঞ্জ",
      "division": "Rajshahi",
      "divisionBn": "রাজশাহী",
      "centroid": {
        "lng": 89.5857,
        "lat": 24.37711
      },
      "siteCount": 4,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "sirajganj-baghabari-killing-field",
          "name": "Baghabari Killing Field",
          "nameBn": "বাঘাবাড়ি বধ্যভূমি",
          "location": "Shahjadpur",
          "locationBn": "শাহজাদপুর",
          "adm3Pcode": "BGD.006.008.006",
          "upazila": "Shahjadpur",
          "upazilaBn": "শাহজাদপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.133638,
            "lng": 89.588199
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sirajganj-china-bandh-killing-field",
          "name": "China Bandh Killing Field",
          "nameBn": "চায়না বাঁধ বধ্যভূমি",
          "location": "Sirajganj Sadar",
          "locationBn": "সিরাজগঞ্জ সদর",
          "adm3Pcode": "BGD.006.008.007",
          "upazila": "Sirajganj Sadar",
          "upazilaBn": "সিরাজগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.486149,
            "lng": 89.70003
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sirajganj-barakandi-killing-field",
          "name": "Barakandi Killing Field",
          "nameBn": "বারাকান্দি বধ্যভূমি",
          "location": "Ullapara",
          "locationBn": "উল্লাপাড়া",
          "adm3Pcode": "BGD.006.008.009",
          "upazila": "Ullapara",
          "upazilaBn": "উল্লাপাড়া",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.31331,
            "lng": 89.56968
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sirajganj-ismailpur-killing-field",
          "name": "Ismailpur Killing Field",
          "nameBn": "ইসমাইলপুর বধ্যভূমি",
          "location": "Tarash",
          "locationBn": "তাড়াশ",
          "adm3Pcode": "BGD.006.008.008",
          "upazila": "Tarash",
          "upazilaBn": "তাড়াশ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.42913,
            "lng": 89.37045
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 62,
      "adm2Pcode": "BGD.008.004",
      "bbsCode": "BD6091",
      "adm1Pcode": "BGD.008",
      "name": "Sylhet",
      "nameBn": "সিলেট",
      "division": "Sylhet",
      "divisionBn": "সিলেট",
      "centroid": {
        "lng": 91.9374,
        "lat": 24.94602
      },
      "siteCount": 6,
      "enrichedCount": 1,
      "sites": [
        {
          "id": "sylhet-cadet-college-killing-field",
          "name": "Cadet College Killing Field",
          "nameBn": "ক্যাডেট কলেজ বধ্যভূমি",
          "location": "Sylhet Cadet College area",
          "locationBn": "সিলেট ক্যাডেট কলেজ এলাকা",
          "adm3Pcode": "BGD.008.004.012",
          "upazila": "Sylhet Sadar",
          "upazilaBn": "সিলেট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.946182,
            "lng": 91.871091
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sylhet-mc-college-killing-field",
          "name": "MC College Killing Field",
          "nameBn": "এমসি কলেজ বধ্যভূমি",
          "location": "MC College hostel",
          "locationBn": "এমসি কলেজ ছাত্রাবাস",
          "adm3Pcode": "BGD.008.004.014",
          "upazila": "Sylhet City Corporation",
          "upazilaBn": "সিলেট সিটি কর্পোরেশন",
          "adm3Type": "city_corporation",
          "coordinates": {
            "lat": 24.901187,
            "lng": 91.897495
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sylhet-khadimnagar-killing-field",
          "name": "Khadimnagar Killing Field",
          "nameBn": "খাদিমনগর বধ্যভূমি",
          "location": "Tea garden area",
          "locationBn": "চা বাগান এলাকা",
          "adm3Pcode": "BGD.008.004.012",
          "upazila": "Sylhet Sadar",
          "upazilaBn": "সিলেট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.97394,
            "lng": 91.86144
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sylhet-malnicharra-tea-garden",
          "name": "Malnicharra Tea Garden",
          "nameBn": "মালনিছড়া চা বাগান",
          "location": "Sylhet suburb",
          "locationBn": "সিলেট শহরতলী",
          "adm3Pcode": "BGD.008.004.012",
          "upazila": "Sylhet Sadar",
          "upazilaBn": "সিলেট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.930278,
            "lng": 91.866667
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sylhet-lakkatura-tea-garden",
          "name": "Lakkatura Tea Garden",
          "nameBn": "লাক্কাতুরা চা বাগান",
          "location": "Sylhet suburb",
          "locationBn": "সিলেট শহরতলী",
          "adm3Pcode": "BGD.008.004.012",
          "upazila": "Sylhet Sadar",
          "upazilaBn": "সিলেট সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.920556,
            "lng": 91.874167
          },
          "precision": "exact",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sylhet-zakiganj-palbari-mass-grave",
          "name": "Palbari Killing Field & Mass Grave (Bilerbanda, Zakiganj)",
          "nameBn": "পালবাড়ি বধ্যভূমি ও গণকবর (বিলেরবন্দ, জকিগঞ্জ)",
          "location": "Houses of Satish Pal, Sudhir Pal and Karuna Pal, Bilerbanda village, Zakiganj municipal area",
          "locationBn": "জকিগঞ্জ পৌর এলাকার বিলেরবন্দ গ্রাম, সতীশ পাল, সুধীর পাল ও করুণা পালের বাড়ি",
          "adm3Pcode": "BGD.008.004.013",
          "upazila": "Zakiganj",
          "upazilaBn": "জকিগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.87746,
            "lng": 92.36988
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 27,
          "casualtiesDisplayBn": "অন্তত ২৭ জন (সতীশ পালের বাড়িতে ১৫, করুণা পালের বাড়িতে ১২), এছাড়া যুদ্ধে শহীদ মুক্তিযোদ্ধাদের মাটিচাপা",
          "casualtiesDisplayEn": "At least 27 (15 at Satish Pal's house, 12 at Karuna Pal's house), plus freedom fighters killed in battle buried here",
          "date": "1971",
          "dateDisplayBn": "১৯৭১ (মুক্তিযুদ্ধকালীন)",
          "dateDisplayEn": "1971 (during the Liberation War)",
          "sources": [
            "gyankosh-vol5"
          ]
        }
      ]
    },
    {
      "id": 63,
      "adm2Pcode": "BGD.008.003",
      "bbsCode": "BD6090",
      "adm1Pcode": "BGD.008",
      "name": "Sunamganj",
      "nameBn": "সুনামগঞ্জ",
      "division": "Sylhet",
      "divisionBn": "সিলেট",
      "centroid": {
        "lng": 91.37665,
        "lat": 24.92523
      },
      "siteCount": 4,
      "enrichedCount": 0,
      "sites": [
        {
          "id": "sunamganj-dolura-mass-grave",
          "name": "Dolura Mass Grave",
          "nameBn": "ডলুরা গণকবর",
          "location": "Dolura border",
          "locationBn": "ডলুরা সীমান্ত",
          "adm3Pcode": "BGD.008.003.011",
          "upazila": "Sunamganj Sadar",
          "upazilaBn": "সুনামগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.01075,
            "lng": 91.36866
          },
          "precision": "upazila",
          "category": "mass_grave",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sunamganj-pti-killing-field",
          "name": "PTI Killing Field",
          "nameBn": "পিটিআই বধ্যভূমি",
          "location": "Sunamganj town",
          "locationBn": "সুনামগঞ্জ শহর",
          "adm3Pcode": "BGD.008.003.011",
          "upazila": "Sunamganj Sadar",
          "upazilaBn": "সুনামগঞ্জ সদর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.01075,
            "lng": 91.36866
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sunamganj-chhatak-cement-factory",
          "name": "Chhatak Cement Factory",
          "nameBn": "ছাতক সিমেন্ট ফ্যাক্টরি",
          "location": "Chhatak",
          "locationBn": "ছাতক",
          "adm3Pcode": "BGD.008.003.002",
          "upazila": "Chhatak",
          "upazilaBn": "ছাতক",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 25.015943,
            "lng": 91.642648
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "sunamganj-raniganj-massacre",
          "name": "Raniganj Massacre",
          "nameBn": "রানিগঞ্জ গণহত্যা",
          "location": "Jagannathpur",
          "locationBn": "জগন্নাথপুর",
          "adm3Pcode": "BGD.008.003.006",
          "upazila": "Jagannathpur",
          "upazilaBn": "জগন্নাথপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.78191,
            "lng": 91.55702
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": false,
          "citationCount": 0
        }
      ]
    },
    {
      "id": 64,
      "adm2Pcode": "BGD.008.001",
      "bbsCode": "BD6036",
      "adm1Pcode": "BGD.008",
      "name": "Habiganj",
      "nameBn": "হবিগঞ্জ",
      "division": "Sylhet",
      "divisionBn": "সিলেট",
      "centroid": {
        "lng": 91.42353,
        "lat": 24.4673
      },
      "siteCount": 11,
      "enrichedCount": 10,
      "sites": [
        {
          "id": "habiganj-chunarughat-killing-field",
          "name": "Chunarughat Killing Field (Khowai Riverbank)",
          "nameBn": "চুনারুঘাট বধ্যভূমি",
          "location": "Bank of the Khowai River, Chunarughat",
          "locationBn": "খোয়াই নদীর তীর, চুনারুঘাট",
          "adm3Pcode": "BGD.008.001.004",
          "upazila": "Chunarughat",
          "upazilaBn": "চুনারুঘাট",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.19732,
            "lng": 91.52024
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 2,
          "casualtiesDisplayBn": "অজ্ঞাতসংখ্যক; ১০ জনের বেশি নাম উল্লিখিত",
          "casualtiesDisplayEn": "Unknown; more than 10 victims named",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১ থেকে প্রায় সাত মাস",
          "dateDisplayEn": "From April 1971, for about seven months",
          "sources": [
            "tajul-sylhete-gonohotya",
            "biswas-2000"
          ]
        },
        {
          "id": "habiganj-teliapara-killing-field",
          "name": "Teliapara Killing Field",
          "nameBn": "তেলিয়াপাড়া বধ্যভূমি",
          "location": "Madhabpur, Tea garden",
          "locationBn": "মাধবপুর, চা বাগান",
          "adm3Pcode": "BGD.008.001.007",
          "upazila": "Madhabpur",
          "upazilaBn": "মাধবপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.130425,
            "lng": 91.366041
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": false,
          "citationCount": 0
        },
        {
          "id": "habiganj-foyzabad-hill",
          "name": "Foyzabad Hill Killing Field",
          "nameBn": "ফয়েজাবাদ হিল বধ্যভূমি",
          "location": "Foyzabad Hill, beside Rashidpur tea garden and gas field on the Dhaka–Sylhet highway, Bahubal",
          "locationBn": "ফয়েজাবাদ হিল, ঢাকা-সিলেট মহাসড়কের রশিদপুর চা-বাগান ও গ্যাস কূপের পাশে, বাহুবল",
          "adm3Pcode": "BGD.008.001.002",
          "upazila": "Bahubal",
          "upazilaBn": "বাহুবল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.33862,
            "lng": 91.53863
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 150,
          "casualtiesDisplayBn": "১৫০-এরও বেশি মুক্তিযোদ্ধা ও অসংখ্য সাধারণ মানুষ (স্বাধীনতার পর শত শত কঙ্কাল উদ্ধার; ১৬ জন শনাক্ত)",
          "casualtiesDisplayEn": "150+ freedom fighters and countless civilians (hundreds of skeletons found after liberation; 16 identified)",
          "date": "1971",
          "dateDisplayBn": "২০ এপ্রিল ১৯৭১-এর পর থেকে মুক্তিযুদ্ধকাল জুড়ে",
          "dateDisplayEn": "From 20 April 1971 through the war",
          "sources": [
            "gyankosh-vol6",
            "muktijuddho-kosh-vol2",
            "songramernotebook"
          ]
        },
        {
          "id": "habiganj-krishnapur-massacre",
          "name": "Krishnapur Massacre (Nani Gopal Roy's House)",
          "nameBn": "কৃষ্ণপুর গণহত্যা ও বধ্যভূমি (ননীগোপাল রায়বাড়ি)",
          "location": "Nani Gopal Roy's house, Krishnapur village, three miles south of Lakhai Upazila HQ, Lakhai",
          "locationBn": "ননী গোপাল রায়ের বাড়ি, কৃষ্ণপুর গ্রাম, লাখাই উপজেলা সদর থেকে তিন মাইল দক্ষিণে, লাখাই",
          "adm3Pcode": "BGD.008.001.006",
          "upazila": "Lakhai",
          "upazilaBn": "লাখাই",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.2848,
            "lng": 91.25069
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 2,
          "casualties": 28,
          "casualtiesDisplayBn": "প্রায় ২৮ জন (৩২ জনকে জড়ো করা হয়); অন্য সূত্রে প্রায় ৪০ জনের নাম",
          "casualtiesDisplayEn": "About 28 killed (32 rounded up); another source names about 40",
          "date": "1971-09-21",
          "dateDisplayBn": "২১ সেপ্টেম্বর ১৯৭১",
          "dateDisplayEn": "21 September 1971",
          "sources": [
            "tajul-sylhete-gonohotya",
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "habiganj-laskarpur-railway-bridge-killing-field",
          "name": "Laskarpur Railway Bridge Killing Field",
          "nameBn": "লস্করপুর রেলওয়ে ব্রিজ বধ্যভূমি",
          "location": "Laskarpur railway bridge over the Khowai River, near Shayestaganj Puran Bazar, Shayestaganj",
          "locationBn": "খোয়াই নদীর ওপর লস্করপুর রেলওয়ে ব্রিজ, শায়েস্তাগঞ্জ পুরাণ বাজারের সন্নিকটে, শায়েস্তাগঞ্জ",
          "adm3Pcode": "BGD.008.001.009",
          "upazila": "Shayestaganj",
          "upazilaBn": "শায়েস্তাগঞ্জ",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.27721,
            "lng": 91.45026
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য মানুষ (অধিকাংশের পরিচয় অজানা; ২৬ জনের নাম উল্লিখিত)",
          "casualtiesDisplayEn": "Countless people (most unidentified; 26 victims named)",
          "date": "1971",
          "dateDisplayBn": "৩০ এপ্রিল ১৯৭১ থেকে প্রায় সাত মাস",
          "dateDisplayEn": "From 30 April 1971, for about seven months",
          "sources": [
            "gyankosh-vol9"
          ]
        },
        {
          "id": "habiganj-lamatashi-massacre",
          "name": "Lamatashi Union Massacre",
          "nameBn": "লামাতাশী গণহত্যা ও বধ্যভূমি",
          "location": "Villages of Lamatashi Union, Bahubal",
          "locationBn": "লামাতাশী ইউনিয়নের গ্রামসমূহ, বাহুবল",
          "adm3Pcode": "BGD.008.001.002",
          "upazila": "Bahubal",
          "upazilaBn": "বাহুবল",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.33862,
            "lng": 91.53863
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "১১ জন নিহতের নাম উল্লিখিত; ২২টি গ্রামে বাড়িঘর ভস্মীভূত",
          "casualtiesDisplayEn": "11 victims named; homes burned in 22 villages",
          "date": "1971-11",
          "dateDisplayBn": "নভেম্বর ১৯৭১",
          "dateDisplayEn": "November 1971",
          "sources": [
            "muktijuddho-kosh-vol2"
          ]
        },
        {
          "id": "habiganj-nojipur-massacre",
          "name": "Nojipur Massacre",
          "nameBn": "নজিপুর গণহত্যা ও বধ্যভূমি",
          "location": "Nojipur village, Baniachong",
          "locationBn": "নজিপুর গ্রাম, বানিয়াচং",
          "adm3Pcode": "BGD.008.001.003",
          "upazila": "Baniachong",
          "upazilaBn": "বানিয়াচং",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52592,
            "lng": 91.36267
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 1,
          "casualties": 50,
          "casualtiesDisplayBn": "প্রায় ৫০ জন",
          "casualtiesDisplayEn": "About 50",
          "date": "1971-08-16",
          "dateDisplayBn": "১৬ আগস্ট ১৯৭১",
          "dateDisplayEn": "16 August 1971",
          "sources": [
            "tajul-sylhete-gonohotya"
          ]
        },
        {
          "id": "habiganj-makalkandi-massacre",
          "name": "Makalkandi Massacre",
          "nameBn": "মাকালকান্দি গণহত্যা ও বধ্যভূমি",
          "location": "Chandimandap, Makalkandi village in Makalkandi haor, north-west of Baniachong village, Baniachong",
          "locationBn": "চণ্ডীমণ্ডপ, মাকালকান্দি গ্রাম, মাকালকান্দি হাওর (বানিয়াচং গ্রামের উত্তর-পশ্চিম সীমান্তে), বানিয়াচং",
          "adm3Pcode": "BGD.008.001.003",
          "upazila": "Baniachong",
          "upazilaBn": "বানিয়াচং",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.52592,
            "lng": 91.36267
          },
          "precision": "upazila",
          "category": "massacre",
          "hasDetails": true,
          "citationCount": 3,
          "casualties": 82,
          "casualtiesDisplayBn": "প্রায় ৮২–৮৭ জন",
          "casualtiesDisplayEn": "About 82–87",
          "date": "1971-08-17",
          "dateDisplayBn": "১৭ আগস্ট ১৯৭১",
          "dateDisplayEn": "17 August 1971",
          "sources": [
            "tajul-sylhete-gonohotya",
            "biswas-2000",
            "hasan-2001"
          ]
        },
        {
          "id": "habiganj-surma-tea-garden-killing-field",
          "name": "Surma Tea Garden Killing Field",
          "nameBn": "সুরমা চা বাগান বধ্যভূমি",
          "location": "Surma tea garden, beside the Sylhet–Dhaka highway, Madhabpur",
          "locationBn": "সুরমা চা বাগান, সিলেট-ঢাকা মহাসড়কের পাশে, মাধবপুর",
          "adm3Pcode": "BGD.008.001.007",
          "upazila": "Madhabpur",
          "upazilaBn": "মাধবপুর",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.09573,
            "lng": 91.2888
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অসংখ্য চা শ্রমিক ও বাঙালি",
          "casualtiesDisplayEn": "Countless tea workers and Bengalis",
          "date": "1971-04",
          "dateDisplayBn": "এপ্রিল ১৯৭১ থেকে যুদ্ধকাল জুড়ে",
          "dateDisplayEn": "From April 1971 through the war",
          "sources": [
            "tajul-sylhete-gonohotya"
          ]
        },
        {
          "id": "habiganj-gazipur-sagardighi-killing-field",
          "name": "Gazipur Sagardighi Killing Field",
          "nameBn": "গাজীপুরের সাগরদিঘী বধ্যভূমি",
          "location": "Bank of Sagardighi, Gazipur border union, Chunarughat",
          "locationBn": "সাগরদিঘীর পাড়, গাজীপুর সীমান্ত ইউনিয়ন, চুনারুঘাট",
          "adm3Pcode": "BGD.008.001.004",
          "upazila": "Chunarughat",
          "upazilaBn": "চুনারুঘাট",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.19732,
            "lng": 91.52024
          },
          "precision": "upazila",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাতসংখ্যক (নালুয়া চা বাগানে ১৫/২০ জন)",
          "casualtiesDisplayEn": "Unknown (15–20 at Nalua tea garden)",
          "date": "1971-05-02",
          "dateDisplayBn": "২ মে ১৯৭১",
          "dateDisplayEn": "2 May 1971",
          "sources": [
            "songramernotebook"
          ]
        },
        {
          "id": "habiganj-lalchand-tea-garden-killing-field",
          "name": "Lalchand Tea Garden Killing Field",
          "nameBn": "লালচান্দ চা বাগান বধ্যভূমি",
          "location": "Lalchand tea garden, Shankhola Union (Chunarughat thana per post context)",
          "locationBn": "লালচান্দ চা বাগান, শানখলা ইউপি (চুনারুঘাট থানা)",
          "adm3Pcode": "BGD.008.001.004",
          "upazila": "Chunarughat",
          "upazilaBn": "চুনারুঘাট",
          "adm3Type": "upazila",
          "coordinates": {
            "lat": 24.238259,
            "lng": 91.409122
          },
          "precision": "locality",
          "category": "killing_field",
          "hasDetails": true,
          "citationCount": 1,
          "casualtiesDisplayBn": "অজ্ঞাতসংখ্যক (ফুলপুরের একই পরিবারের ৮ জনসহ; স্মৃতিফলক 'ওরা এগার জন')",
          "casualtiesDisplayEn": "Unknown (incl. 8 members of one Fulpur family; memorial 'Ora Egaro Jon')",
          "date": "1971",
          "dateDisplayBn": "১৯৭১",
          "dateDisplayEn": "1971",
          "sources": [
            "songramernotebook"
          ]
        }
      ]
    }
  ]
};

// Export for use in Node.js scripts and tests
if (typeof module !== 'undefined' && module.exports) {
  module.exports = genocideData;
}
