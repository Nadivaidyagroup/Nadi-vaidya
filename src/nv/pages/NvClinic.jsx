// src/nv/pages/NvClinic.jsx — /karnal-clinic और /vrindavan-clinic (एक ही component, नया डिज़ाइन ZIP 29 Dec 2026)
// पता, फ़ोन, तारीख़ें: src/data/clinics.js (NV_CLINICS) से।
import { Fragment } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../lang.js";
import { NvRoot, SiteHeader, SiteFooter, VaidyaCards, PulseLine, OpdCalendar, useParallax, opdStatus, bookUrl, rememberPlace, NV_CLINICS } from "../parts.jsx";

const HI = {"cta": "अपॉइंटमेंट लें", "map": "रास्ता देखें", "cal": "किस दिन आएँ?", "cal2": "हरी तारीख़ पर टैप कीजिए, सीधे समय चुनने पर पहुँचेंगे।", "l1": "पता", "l2": "तारीख़ें", "l3": "समय", "v3": "सुबह 8 से दोपहर 1 बजे तक", "call": "कॉल करें", "prep": "आने से पहले", "dr": "यहाँ आपसे कौन मिलेगा", "dr2": "तीनों वैद्य दोनों क्लीनिक में परामर्श देते हैं। आपके दिन कौन होंगे, यह अपॉइंटमेंट के समय पक्का कर लें।", "note": "नाड़ी परीक्षा पारंपरिक आयुर्वेदिक मूल्यांकन है, लैब टेस्ट या आधुनिक जाँचों का विकल्प नहीं। आपातकालीन या गंभीर लक्षणों में तुरंत नज़दीकी अस्पताल जाएँ।"};
const EN = {"cta": "Book an appointment", "map": "Get directions", "cal": "Which day suits you?", "cal2": "Tap a green date to go straight to choosing a time.", "l1": "Address", "l2": "Dates", "l3": "Hours", "v3": "8 AM to 1 PM", "call": "Call us", "prep": "Before you come", "dr": "Who you will meet here", "dr2": "All three Vaidyas consult at both clinics. Please confirm who is available on your day when you book.", "note": "Nadi Pariksha is a traditional Ayurvedic assessment and does not replace lab tests or modern investigations. For an emergency or severe symptoms, go to the nearest hospital at once."};
const PAGE = {
  karnal: { hi: {"lead": "नाड़ी वैद्य परिवार का करनाल क्लीनिक। नाड़ी से प्रकृति, दोष और अग्नि को समझकर परामर्श।", "o1": "10 तारीख़ के बाद?", "o2": "11 से महीने के अंत तक तीनों वैद्य वृंदावन स्वास्थ्य सेवा केंद्र में मिलते हैं।", "o3": "वृंदावन क्लीनिक देखें"}, en: {"lead": "The Nadi Vaidya family’s clinic in Karnal. Guidance based on your pulse, constitution, doshas and digestive fire.", "o1": "Coming after the 10th?", "o2": "From the 11th to month end, the Vaidyas are at Vrindavan Swasthya Seva Kendra.", "o3": "See the Vrindavan clinic"},
    heroBg: "#cbd3b9", heroFg: "#0a332b", scene: "/nv/scene-karnal.jpg", sceneAlt: "काग़ज़ की परतों से बना सुनहरा सूरज, हरी पहाड़ियाँ और गेहूँ की बालियाँ", scenePos: "72% 60%", glowL: "47%", glowT: "10%", leaf: "/nv/leaf-copper.webp",
    ctaBg: "#0a332b", ctaFg: "#f7b563", otherBg: "#0d3446", otherFg: "#fff", otherScene: "/nv/scene-vrindavan.jpg" },
  vrindavan: { hi: {"lead": "सेवा • संस्कार • संपूर्ण स्वास्थ्य। परिक्रमा मार्ग पर नाड़ी वैद्य परिवार का क्लीनिक।", "o1": "महीने की शुरुआत में?", "o2": "1 से 10 तारीख़ तक तीनों वैद्य आयुर वैद्य वेलनेस, करनाल में मिलते हैं।", "o3": "करनाल क्लीनिक देखें"}, en: {"lead": "Service, values and complete health. The Nadi Vaidya family’s clinic on Parikrama Marg.", "o1": "Coming early in the month?", "o2": "From the 1st to the 10th, the Vaidyas are at Ayur Vaidya Wellness, Karnal.", "o3": "See the Karnal clinic"},
    heroBg: "#0d3446", heroFg: "#fbfaf3", scene: "/nv/scene-vrindavan.jpg", sceneAlt: "नीली साँझ में जगमगाता घाट, मंदिर, छतरियाँ और पानी पर दीये", scenePos: "72% 100%", glowL: "18%", glowT: "38%", leaf: "/nv/leaf-lime.webp",
    ctaBg: "#f7b563", ctaFg: "#0a332b", otherBg: "#cbd3b9", otherFg: "#0a332b", otherScene: "/nv/scene-karnal.jpg" },
};

export default function NvClinic({ place }) {
  const { en, L } = useLang();
  const par = useParallax();
  const c = NV_CLINICS[place], T = PAGE[place], other = place === "karnal" ? "vrindavan" : "karnal";
  const t = { ...(en ? EN : HI), ...(en ? T.en : T.hi) };
  const status = opdStatus(place, L, en);
  const wa = "https://wa.me/919992242267?text=" + encodeURIComponent("Namaste, mujhe " + c.city.en + " clinic mein Nadi Pariksha appointment chahiye.");
  const steps = [
{ c: '#f7b563', icon: 'M24 14a10 10 0 1 0 .1 0M24 4v4M24 40v4M4 24h4M40 24h4M10 10l3 3M35 35l3 3M10 38l3-3M35 13l3-3', h: L('सुबह का समय चुनें', 'Choose a morning time'), p: L('नाड़ी देखने का उत्तम समय पारंपरिक रूप से प्रातःकाल माना गया है।', 'Early morning is traditionally held to be the best time to read the pulse.') },
{ c: '#8fd0e0', icon: 'M8 22h32a16 16 0 0 1-32 0M14 42h20M18 14c0-4 4-4 4-8M27 14c0-4 4-4 4-8', h: L('हो सके तो खाली पेट आएँ', 'Come on an empty stomach if you can'), p: L('डायबिटीज़ हो या खाली पेट दवा न ले सकते हों, तो पहले फ़ोन पर पूछ लें।', 'If you have diabetes or cannot take your medicine without food, call us first.') },
{ c: '#93dca0', icon: 'M12 5h17l9 9v29H12zM29 5v9h9M18 23h14M18 30h14M18 37h8', h: L('पुरानी रिपोर्ट साथ लाएँ', 'Bring your old reports'), p: L('हाल की जाँचें और डॉक्टर के पर्चे काम आते हैं।', 'Recent tests and prescriptions are useful.') },
{ c: '#f7b563', icon: 'M17 7h14v7H17zM14 14h20v28H14zM24 22v12M18 28h12', h: L('दवाइयों की सूची बनाएँ', 'List your medicines'), p: L('अपनी दवाएँ ख़ुद बंद न करें, वैद्य को सूची दिखाएँ।', 'Do not stop any medicine yourself. Show the Vaidya your list.') }];
  return (
<NvRoot>

<section className="nv-hero" {...par} style={{ position: "relative", background: T.heroBg, color: T.heroFg, minHeight: "820px", display: "flex" }}>
<div className="nv-rib" style={{ position: "absolute", right: "0", top: "0", width: "100%", height: "100%", overflow: "hidden" }}>
<img src={T.scene} alt={T.sceneAlt} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: T.scenePos }} />
<div className="nv-glow" aria-hidden="true" style={{ position: "absolute", left: T.glowL, top: T.glowT, width: "44%", height: "70%", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255, 190, 100, .5), rgba(255, 190, 100, 0))" }}></div>
</div>
<div className="nv-par nv-wideleaf" style={{ '--d': "40px", position: "absolute", right: "2%", top: "130px", width: "116px" }}><img className="nv-drift" src={T.leaf} alt="" style={{ display: "block", width: "100%" }} /></div>
<div style={{ position: "relative", width: "100%", maxWidth: "1280px", margin: "0 auto", padding: "20px 24px 56px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<SiteHeader active={place} light={place === "vrindavan"} />
<div className="nv-ht" style={{ margin: "0", padding: "76px 0 24px", maxWidth: "580px" }}>
<p style={{ margin: "0 0 14px", display: "inline-block", background: "#f7b563", color: "#0a332b", borderRadius: "9px", padding: "8px 16px", fontWeight: "700" }}>{status}</p>
<h1 style={{ margin: "0", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "clamp(66px, 9.6vw, 136px)", lineHeight: "1.1" }}>{L(c.city.hi, c.city.en)}</h1>
<p style={{ margin: "14px 0 0", fontSize: "26px", lineHeight: "1.4", fontWeight: "600" }}>{L(c.name.hi, c.name.en)}</p>
<p style={{ margin: "10px 0 0", fontSize: "20px", lineHeight: "1.55", maxWidth: "450px" }}>{t.lead}</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "28px" }}>
<Link to={bookUrl(place)} onClick={() => rememberPlace(place)} style={{ background: T.ctaBg, color: T.ctaFg, padding: "15px 30px", borderRadius: "9px", fontWeight: "700", fontSize: "19px" }}>{t.cta}</Link>
<a href={c.map} style={{ background: "#fbfaf3", color: "#0b3b31", padding: "15px 28px", borderRadius: "9px", fontWeight: "700", fontSize: "19px" }}>{t.map}</a>
</div>
</div>
</div>
</section>

<section style={{ background: "#f1f0e2" }}>
<div style={{ maxWidth: "1280px", margin: "0 auto", padding: "96px 24px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "56px 72px", alignItems: "start" }}>
<div>
<h2 style={{ margin: "0", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "clamp(38px, 4.4vw, 62px)", lineHeight: "1.2" }}>{t.cal}</h2>
<p style={{ margin: "12px 0 24px", fontSize: "20px" }}>{t.cal2}</p>
<OpdCalendar place={place} />
</div>
<div style={{ background: "#fff", borderRadius: "22px", padding: "clamp(24px, 3vw, 40px)", boxShadow: "0 30px 60px rgba(11, 59, 49, .16)" }}>
<img src={c.logo} alt={c.logoAlt} style={{ display: "block", height: "190px", width: "100%", objectFit: "contain" }} />
<dl style={{ margin: "26px 0 0", display: "grid", gridTemplateColumns: "auto minmax(0, 1fr)", gap: "0 20px" }}>
<dt style={{ padding: "14px 0", fontWeight: "700", color: "#8a4b0c", borderTop: "1px solid #dfe3d2" }}>{t.l1}</dt><dd style={{ margin: "0", padding: "14px 0", borderTop: "1px solid #dfe3d2" }}>{L(c.addr.hi, c.addr.en)}</dd>
<dt style={{ padding: "14px 0", fontWeight: "700", color: "#8a4b0c", borderTop: "1px solid #dfe3d2" }}>{t.l2}</dt><dd style={{ margin: "0", padding: "14px 0", borderTop: "1px solid #dfe3d2" }}>{L(c.days.hi, c.days.en)}</dd>
<dt style={{ padding: "14px 0", fontWeight: "700", color: "#8a4b0c", borderTop: "1px solid #dfe3d2" }}>{t.l3}</dt><dd style={{ margin: "0", padding: "14px 0", borderTop: "1px solid #dfe3d2" }}>{t.v3}</dd>
</dl>
<div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "18px" }}><a href={wa} style={{ flex: "1 1 150px", textAlign: "center", background: "#146c3c", color: "#fff", padding: "13px 20px", borderRadius: "9px", fontWeight: "700" }}>WhatsApp</a><a href="tel:+919992242267" style={{ flex: "1 1 150px", textAlign: "center", border: "1.5px solid #0b3b31", padding: "12px 20px", borderRadius: "9px", fontWeight: "700" }}>{t.call}</a></div>
</div>
</div>
</section>

<section style={{ position: "relative", background: "#0a332b", color: "#f4f3e6" }}>
<img className="nv-sway nv-wideleaf" src="/nv/leaf-emerald.webp" alt="" style={{ position: "absolute", right: "3%", top: "-64px", width: "108px", transformOrigin: "50% 100%" }} />
<div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "96px 24px", boxSizing: "border-box" }}>
<h2 style={{ margin: "0 0 40px", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "clamp(38px, 4.8vw, 68px)", lineHeight: "1.2" }}>{t.prep}</h2>
<ol style={{ margin: "0", padding: "0", listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 270px), 1fr))", gap: "32px 48px" }}>
{(steps || []).map((x, $index) => (<Fragment key={$index}><li><svg aria-hidden="true" viewBox="0 0 48 48" width="58" height="58" fill="none" stroke={x.c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={x.icon} /></svg><h3 style={{ margin: "12px 0 4px", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "30px", lineHeight: "1.3" }}>{x.h}</h3><p style={{ margin: "0", color: "#cfdccb" }}>{x.p}</p></li></Fragment>))}
</ol>
</div>
<PulseLine height="110px" />
</section>

<section style={{ background: "#cbd3b9" }}>
<div style={{ maxWidth: "1280px", margin: "0 auto", padding: "96px 24px", boxSizing: "border-box" }}>
<h2 style={{ margin: "0 0 14px", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "clamp(38px, 4.8vw, 68px)", lineHeight: "1.2" }}>{t.dr}</h2>
<p style={{ margin: "0 0 40px", fontSize: "20px", maxWidth: "640px" }}>{t.dr2}</p>
<VaidyaCards />
<p style={{ margin: "44px 0 0", fontSize: "17px", maxWidth: "760px" }}>{t.note}</p>
</div>
</section>

<section style={{ position: "relative", background: T.otherBg, color: T.otherFg, overflow: "hidden" }}>
<img className="nv-breathe" src={T.otherScene} alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "70% 60%" }} />
<div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "90px 24px", boxSizing: "border-box" }}>
<div style={{ background: "#fbfaf3", color: "#0b3b31", borderRadius: "20px", padding: "36px", maxWidth: "470px", boxSizing: "border-box" }}>
<h2 style={{ margin: "0", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "clamp(32px, 3.4vw, 46px)", lineHeight: "1.25" }}>{t.o1}</h2>
<p style={{ margin: "10px 0 22px" }}>{t.o2}</p>
<Link to={"/" + NV_CLINICS[other].slug} style={{ display: "inline-block", background: "#0b3b31", color: "#fbfaf3", padding: "13px 26px", borderRadius: "9px", fontWeight: "700" }}>{t.o3}</Link>
</div>
</div>
</section>
<SiteFooter />
</NvRoot>
  );
}
