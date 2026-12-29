// src/data/clinics.js
// =====================================================
// क्लीनिक की सारी जानकारी एक ही जगह।
// समय, पता या नंबर बदलना हो तो सिर्फ़ यही फ़ाइल बदलें —
// पूरी वेबसाइट (होम, क्लीनिक पेज, footer, संपर्क, Google schema)
// अपने-आप अपडेट हो जाएगी।
// =====================================================

import ayurVaidyaLogo from "../assets/images/AyurVaidya.jpeg";
import drAjit from "../assets/images/doctors/ajit-singh-yadav.jpg";
import drMohit from "../assets/images/doctors/mohit-vashist.jpg";
import drSaloni from "../assets/images/doctors/saloni-yadav-vashist.jpg";

export const OPD_TIME = {
  label: "8:00 AM – 1:00 PM",
  labelHi: "सुबह 8 से दोपहर 1 बजे तक",
  opens: "08:00",
  closes: "13:00",
};

// WhatsApp पर पहले से लिखा संदेश
export const whatsappLink = (phone, clinicName) =>
  `https://wa.me/91${phone.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent(
    `Namaste, mujhe ${clinicName} mein Nadi Pariksha appointment chahiye.`
  )}`;

export const clinics = [
  {
    slug: "karnal-clinic",
    city: "Karnal",
    cityHi: "करनाल",
    name: "AyurVaidya Wellness",
    nameHi: "आयुर वैद्य वेलनेस",
    tagline: "Nadi Vaidya clinic in Karnal, Haryana",
    address: "4, R.K. Puram, Gali No. 10, Karnal – 132001, Haryana",
    addressHi: "4, आर.के. पुरम, गली नंबर 10, करनाल – 132001, हरियाणा",
    street: "4, R.K. Puram, Gali No. 10",
    locality: "Karnal",
    region: "Haryana",
    postalCode: "132001",
    phone: "99922 42267",
    opdDays: "1st – 10th of every month",
    opdDaysHi: "हर महीने 1 से 10 तारीख़",
    mapQuery: "4, RK Puram, Gali No 10, Kunjpura Road, Karnal, Haryana 132001",
    // क्लीनिक का असली Google Maps pin (मालिक ने भेजा)
    mapUrl: "https://maps.app.goo.gl/z2YwcKdLS9Q5JnwS9",
    logo: ayurVaidyaLogo,
  },
  {
    slug: "vrindavan-clinic",
    city: "Vrindavan",
    cityHi: "वृंदावन",
    name: "Vrindavan Swasthya Seva Kendra",
    nameHi: "वृंदावन स्वास्थ्य सेवा केंद्र",
    tagline: "Nadi Vaidya clinic in Vrindavan, Mathura",
    address:
      "Shop No. 5, Radha Rani Palace, near Shri Radha Teela, Parikrama Marg, Vrindavan, Mathura – 281121",
    addressHi:
      "शॉप नंबर 5, राधा रानी पैलेस, नज़दीक श्री राधा टीला, परिक्रमा मार्ग, वृंदावन, मथुरा – 281121",
    street: "Shop No. 5, Radha Rani Palace, near Shri Radha Teela, Parikrama Marg",
    locality: "Vrindavan",
    region: "Uttar Pradesh",
    postalCode: "281121",
    phone: "99922 42267", // मालिक: दोनों क्लीनिक का एक ही नंबर (कॉल + WhatsApp)
    opdDays: "11th to month-end (incl. 31st)",
    opdDaysHi: "हर महीने 11 तारीख़ से महीने के अंत (31 तारीख़) तक",
    // नाम से खोजने पर Google अपनी Business listing (Vrindavan Swasthya Seva Kendra) का pin दिखाता है
    mapQuery: "Vrindavan Swasthya Seva Kendra, Parikrama Marg, Vrindavan, Mathura 281121",
    // क्लीनिक का असली Google Maps pin (मालिक ने भेजा)
    mapUrl: "https://maps.app.goo.gl/CTKHXGrxZEyFbHdG9",
    logo: null,
  },
];

// नाड़ी वैद्य OPD का दिन (place: "karnal" | "vrindavan" | "vrin")
export const isOpdDay = (place, d) => (place === "karnal" ? d.getDate() <= 10 : d.getDate() > 10);

// नए डिज़ाइन (29 Dec 2026) के पेजों की क्लीनिक जानकारी — होम, क्लीनिक पेज, अपॉइंटमेंट यहीं से पढ़ते हैं।
export const PHONE = { label: "99922 42267", tel: "tel:+919992242267", wa: "https://wa.me/919992242267" };
export const NV_CLINICS = {
  karnal: {
    key: "karnal", slug: "karnal-clinic", api: "karnal",
    city: { hi: "करनाल", en: "Karnal" },
    name: { hi: "आयुर वैद्य वेलनेस", en: "Ayur Vaidya Wellness" },
    full: { hi: "आयुर वैद्य वेलनेस, करनाल", en: "Ayur Vaidya Wellness, Karnal" },
    addr: { hi: "4, आर.के. पुरम, गली नंबर 10, करनाल – 132001, हरियाणा", en: "4, R.K. Puram, Gali No. 10, Karnal – 132001, Haryana" },
    short: { hi: "4, आर.के. पुरम, गली नंबर 10, करनाल", en: "4, R.K. Puram, Gali No. 10, Karnal" },
    days: { hi: "हर महीने 1 से 10", en: "1st to 10th of every month" },
    daysLong: { hi: "हर महीने 1 से 10 तारीख़", en: "1st to 10th of every month" },
    daysShort: { hi: "हर महीने 1 से 10", en: "1st to 10th" },
    map: "https://maps.app.goo.gl/z2YwcKdLS9Q5JnwS9",
    logo: "/nv/logo-ayur-vaidya-wellness.png", logoAlt: "Ayur Vaidya Wellness",
  },
  vrindavan: {
    key: "vrindavan", slug: "vrindavan-clinic", api: "vrindavan",
    city: { hi: "वृंदावन", en: "Vrindavan" },
    name: { hi: "वृंदावन स्वास्थ्य सेवा केंद्र", en: "Vrindavan Swasthya Seva Kendra" },
    full: { hi: "वृंदावन स्वास्थ्य सेवा केंद्र", en: "Vrindavan Swasthya Seva Kendra" },
    addr: { hi: "शॉप नंबर 5, राधा रानी पैलेस, नज़दीक श्री राधा टीला, परिक्रमा मार्ग, वृंदावन, मथुरा – 281121", en: "Shop No. 5, Radha Rani Palace, near Shri Radha Teela, Parikrama Marg, Vrindavan, Mathura – 281121" },
    addrHome: { hi: "शॉप नंबर 5, राधा रानी पैलेस, नज़दीक श्री राधा टीला, परिक्रमा मार्ग, वृंदावन – 281121", en: "Shop No. 5, Radha Rani Palace, near Shri Radha Teela, Parikrama Marg, Vrindavan – 281121" },
    short: { hi: "राधा रानी पैलेस, श्री राधा टीला के पास, परिक्रमा मार्ग", en: "Radha Rani Palace, near Shri Radha Teela, Parikrama Marg" },
    days: { hi: "हर महीने 11 से महीने के अंत तक", en: "11th to the end of every month" },
    daysLong: { hi: "हर महीने 11 से महीने के अंत तक", en: "11th to the end of every month" },
    daysShort: { hi: "11 से महीने के अंत तक", en: "11th to month end" },
    map: "https://maps.app.goo.gl/CTKHXGrxZEyFbHdG9",
    logo: "/nv/logo-vrindavan-swasthya-seva-kendra.png", logoAlt: "वृंदावन स्वास्थ्य सेवा केंद्र", logoClear: "/nv/logo-vrindavan-swasthya-seva-kendra-t.png",
  },
};

// नए डिज़ाइन के वैद्य कार्ड — इसी क्रम में (owner)
export const NV_DOCTORS = [
  { src: "/nv/dr-ajit-singh-yadav.jpg", name: { hi: "डॉ. अजीत सिंह यादव", en: "Dr. Ajit Singh Yadav" }, deg: "BAMS", spec: { hi: "नाड़ी परीक्षा, आहार, विहार एवं चिकित्सा विशेषज्ञ", en: "Specialist in Nadi Pariksha, diet, lifestyle and therapy" }, role: { hi: "संस्थापक, 1989 से", en: "Founder, since 1989" } },
  { src: "/nv/dr-saloni-yadav-vashist.jpg", name: { hi: "डॉ. सलोनी यादव वशिष्ठ", en: "Dr. Saloni Yadav Vashist" }, deg: "BAMS, MD (DN)", spec: { hi: "नाड़ी परीक्षा, आहार, विहार एवं चिकित्सा विशेषज्ञ", en: "Specialist in Nadi Pariksha, diet, lifestyle and therapy" }, role: { hi: "आहार एवं जीवनशैली", en: "Diet and lifestyle" } },
  { src: "/nv/dr-mohit-vashist.jpg", name: { hi: "डॉ. मोहित वशिष्ठ", en: "Dr. Mohit Vashist" }, deg: "BAMS, MD (AM)", spec: { hi: "नाड़ी परीक्षा, आहार, विहार एवं चिकित्सा विशेषज्ञ", en: "Specialist in Nadi Pariksha, diet, lifestyle and therapy" }, role: { hi: "मर्म विशेषज्ञ", en: "Marma specialist" } },
];

export const getClinic = (slug) => clinics.find((c) => c.slug === slug);

// आज की तारीख़ के हिसाब से नाड़ी वैद्य OPD किस क्लीनिक में है
export const todaysClinic = (date = new Date(Date.now() + (330 + new Date().getTimezoneOffset()) * 60000)) => // भारतीय समय
  date.getDate() <= 10 ? clinics[0] : clinics[1];

// डॉक्टरों के नीचे दिखने वाली पंक्ति
export const CELEB_LINE = {
  hi: "अंतरराष्ट्रीय क्लाइंट्स, हॉलीवुड, बॉलीवुड, राजपरिवारों एवं शीर्ष व्यापारिक घरानों के परामर्शदाता",
  en: "Consultant to international clients, Hollywood, Bollywood, royal families and top business houses",
};

export const doctors = [
  {
    name: "Nadi Vaidya Dr. Ajit Singh Yadav",
    nameHi: "नाड़ी वैद्य डॉ. अजीत सिंह यादव",
    qual: "BAMS",
    role: "Founder & Chairman, Nadi Vaidya Group • 36+ years of clinical experience",
    roleHi: "संस्थापक एवं अध्यक्ष, नाड़ी वैद्य ग्रुप • 1989 से, 36 वर्षों का अनुभव",
    photo: drAjit,
  },
  {
    name: "Nadi Vaidya Dr. Saloni Yadav Vashist",
    nameHi: "नाड़ी वैद्य डॉ. सलोनी यादव वशिष्ठ",
    qual: "BAMS, MD (DN)",
    role: "Nadi Vaidya • Clinical Ayurveda",
    roleHi: "आहार, जीवनशैली एवं आयुर्वेदिक चिकित्सा • नाड़ी परीक्षा विशेषज्ञ",
    photo: drSaloni,
  },
  {
    name: "Nadi Vaidya Dr. Mohit Vashist",
    nameHi: "नाड़ी वैद्य डॉ. मोहित वशिष्ठ",
    qual: "BAMS, MD (AM)",
    role: "Nadi Vaidya • Clinical Ayurveda",
    roleHi: "आयुर्वेदिक चिकित्सा एवं मर्म विशेषज्ञ • नाड़ी परीक्षा विशेषज्ञ",
    photo: drMohit,
  },
];

// ऑनलाइन कंसल्टेशन (owner, 21 Dec 2026): वीडियो कॉल पर परामर्श — Smart Health ऐप में बुक होता है
// (ब्राउज़र में भी चलता है, डाउनलोड ज़रूरी नहीं)। क्लिनिक OPD की बुकिंग इससे अलग है (/appointment)।
export const ONLINE_CONSULT = {
  url: "https://nadi-vaidya-smart-health.expo.app/consult?from=site",
  fee: 500,
  hi: "ऑनलाइन वीडियो कंसल्टेशन",
  en: "Online consultation (video call)",
};
