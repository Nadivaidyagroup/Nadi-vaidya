// src/nv/pages/NvHome.jsx — होम पेज (/) — owner के नए डिज़ाइन (ZIP, 29 Dec 2026) से
import { Fragment, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { TbCalendarEvent, TbVideo } from "react-icons/tb";
import { useLang } from "../lang.js";
import { ist, todayPlace } from "../time.js";
import HeartPulse from "../HeartPulse.jsx";
import { NvRoot, SiteHeader, SiteFooter, VaidyaCards, PulseLine, useParallax, NV_CLINICS, bookUrl, rememberPlace } from "../parts.jsx";
import { VIDEOS } from "../../data/videos.js";
import { BlogGrid } from "../../components/BlogCards.jsx";

const HI = {
other: 'English', n1: 'नाड़ी विज्ञान', n2: 'हमारे वैद्य', n3: 'थेरेपी', n4: 'क्लीनिक', book: 'समय लीजिए',
h1: 'जीवन की धारा, नाड़ी में.', sub: 'तीन उँगलियों से प्रकृति, दोष और अग्नि को समझने की पारंपरिक विद्या। करनाल, वृंदावन और ऑनलाइन।',
cta1: 'OPD अपॉइंटमेंट', cta2: 'वीडियो परामर्श · ₹500',
d1: 'नाड़ी में तीन शक्तियाँ बोलती हैं', d2: 'वैद्य की हर उँगली एक दोष को पढ़ती है। शास्त्रों में हर दोष की चाल एक जीव जैसी बताई गई है।',
v: 'वात', v1: 'तर्जनी · सर्प जैसी चाल', v2: 'गति, श्वास और तंत्रिका से जुड़ा दोष। नाड़ी टेढ़ी-मेढ़ी और चंचल।',
p: 'पित्त', p1: 'मध्यमा · मेंढक जैसी चाल', p2: 'पाचन, ताप और अग्नि से जुड़ा दोष। नाड़ी तेज़ और उछलती हुई।',
k: 'कफ', k1: 'अनामिका · हंस जैसी चाल', k2: 'स्थिरता, बल और पोषण से जुड़ा दोष। नाड़ी धीमी और स्थिर।',
note: 'नाड़ी परीक्षा पारंपरिक आयुर्वेदिक मूल्यांकन है। यह लैब टेस्ट या आधुनिक जाँचों का विकल्प नहीं है।',
dr: 'एक परिवार, दो पीढ़ियाँ,\nतीन वैद्य', q: '“नाड़ी को केवल छूना नहीं, नाड़ी से जुड़ना पड़ता है।”',
th: 'शास्त्रीय थेरेपी', th2: 'आपके लिए कौन-सी थेरेपी सही है, यह नाड़ी परीक्षा के बाद वैद्य तय करते हैं।',
more: 'साथ में: जलौका चिकित्सा, रक्तमोक्षण, एक्यूप्रेशर, कैटगट और पीआरपी थेरेपी',
c1: 'दो शहर,\nएक परंपरा', c2: 'OPD सुबह 8 से दोपहर 1 बजे तक। तीनों वैद्य दोनों क्लीनिक में।', map: 'रास्ता देखें', full: 'पूरी जानकारी',
ka: 'आयुर वैद्य वेलनेस, करनाल', ka1: 'हर महीने 1 से 10 तारीख़', ka2: '4, आर.के. पुरम, गली नंबर 10, करनाल – 132001, हरियाणा',
vr: 'वृंदावन स्वास्थ्य सेवा केंद्र', vr1: 'हर महीने 11 से महीने के अंत तक', vr2: 'शॉप नंबर 5, राधा रानी पैलेस, नज़दीक श्री राधा टीला, परिक्रमा मार्ग, वृंदावन – 281121',
foot: 'घर-घर नाड़ी, घर-घर आयुर्वेद'
};
const EN = {
other: 'हिन्दी', n1: 'Pulse science', n2: 'Our Vaidyas', n3: 'Therapies', n4: 'Clinics', book: 'Book a visit',
h1: 'Life runs through the pulse.', sub: 'The traditional art of reading constitution, doshas and digestive fire with three fingers. In Karnal, Vrindavan and online.',
cta1: 'Book an OPD visit', cta2: 'Video consult · ₹500',
d1: 'Three forces speak in the pulse', d2: 'Each of the Vaidya’s fingers reads one dosha. The classical texts compare each one to the way an animal moves.',
v: 'Vata', v1: 'Index finger · moves like a snake', v2: 'The dosha of movement, breath and nerves. Its pulse is winding and restless.',
p: 'Pitta', p1: 'Middle finger · leaps like a frog', p2: 'The dosha of digestion, heat and fire. Its pulse is quick and jumping.',
k: 'Kapha', k1: 'Ring finger · glides like a swan', k2: 'The dosha of stability, strength and nourishment. Its pulse is slow and steady.',
note: 'Nadi Pariksha is a traditional Ayurvedic assessment. It does not replace lab tests or modern investigations.',
dr: 'One family, two generations,\nthree Vaidyas', q: '“It is not enough to touch the pulse. You have to connect with it.”',
th: 'Classical therapies', th2: 'The Vaidya decides which therapy suits you after reading your pulse.',
more: 'Also available: Jaloka, Raktamokshana, Acupressure, Catgut and PRP therapy',
c1: 'Two cities,\none tradition', c2: 'OPD from 8 AM to 1 PM. All three Vaidyas see patients at both clinics.', map: 'Get directions', full: 'Clinic details',
ka: 'Ayur Vaidya Wellness, Karnal', ka1: '1st to 10th of every month', ka2: '4, R.K. Puram, Gali No. 10, Karnal – 132001, Haryana',
vr: 'Vrindavan Swasthya Seva Kendra', vr1: '11th to the end of every month', vr2: 'Shop No. 5, Radha Rani Palace, near Shri Radha Teela, Parikrama Marg, Vrindavan – 281121',
foot: 'A pulse in every home, Ayurveda in every home'
};
const TH = [
['मर्म चिकित्सा','Marma','शरीर के मर्म बिंदुओं पर कोमल स्पर्श।','Gentle touch on the body’s vital points.','M24 6v8M24 34v8M6 24h8M34 24h8M24 17a7 7 0 1 0 .1 0M24 23a1 1 0 1 0 .1 0'],
['अग्निकर्म','Agnikarma','दर्द के लिए नियंत्रित ऊष्मा।','Controlled heat for stubborn pain.','M24 5c3 9 13 13 13 24a13 13 0 0 1-26 0c0-6 4-9 6-13 2 3 3 5 4 6 2-5 4-10 3-17M24 41c-4-3-4-8 0-12 4 4 4 9 0 12'],
['नस्य कर्म','Nasyam','नाक से औषधीय तेल या घृत।','Medicated oil or ghee through the nose.','M24 6c7 10 12 16 12 23a12 12 0 0 1-24 0c0-7 5-13 12-23M18 30a6 6 0 0 0 6 6'],
['कपिंग','Cupping','मांसपेशियों का तनाव कम करने में सहायक।','Helps ease muscle tension.','M12 36V22a12 12 0 0 1 24 0v14M8 36h32M24 10V6M18 24a6 6 0 0 1 6-6'],
['विद्धकर्म','Viddhakarma','जोड़ों और कमर की जकड़न में सहायक।','Fine needling for stiff joints and back.','M38 8 14 32M14 32l-6 8M34 6l8 8M28 18l4 4M22 24l4 4'],
['एक्यूपंक्चर','Acupuncture','चुने हुए बिंदुओं पर सूक्ष्म सुइयाँ।','Very fine needles at chosen points.','M12 6v28M24 10v28M36 6v28M9 6h6M21 10h6M33 6h6M6 42c8-4 28-4 36 0'],
['योग एवं प्राणायाम','Yoga and Pranayama','शरीर, मन और श्वास का संतुलन।','Balance for body, mind and breath.','M24 6a4 4 0 1 0 .1 0M24 18v10M24 20c-5 2-9 6-13 11M24 20c5 2 9 6 13 11M8 40c6-10 26-10 32 0-10 2-22 2-32 0'],
['आहार मार्गदर्शन','Diet guidance','आपकी प्रकृति के अनुसार भोजन और दिनचर्या।','Food and routine matched to your nature.','M6 24h36a18 18 0 0 1-36 0M24 24c0-8 4-14 12-16 0 8-4 14-12 16M24 24c0-6-3-11-10-13 0 7 3 12 10 13'],
['जलौका चिकित्सा','Jalauka (leech) therapy','चिकित्सकीय जोंक से रक्तमोक्षण की पारंपरिक विधि।','Traditional bloodletting with medicinal leeches.','M24 6c6 9 10 14 10 20a10 10 0 0 1-20 0c0-6 4-11 10-20M8 41c4-3 8-3 12 0s8 3 12 0 6-2 8-2'],
['रक्तमोक्षण','Raktamokshana','दूषित रक्त निकालने की शास्त्रीय विधि।','Classical method of letting out vitiated blood.','M24 6c7 10 12 16 12 23a12 12 0 0 1-24 0c0-7 5-13 12-23M24 24v10M19 29h10'],
['एक्यूप्रेशर','Acupressure','हाथों से चुने हुए बिंदुओं पर दबाव।','Hand pressure on chosen points.','M16 40V24a3 3 0 0 1 6 0v6M22 24V14a3 3 0 0 1 6 0v16M28 18a3 3 0 0 1 6 0v12c0 6-4 10-10 10h-2c-4 0-6-2-6-4M37 6a3 3 0 1 0 .1 0'],
['कैटगट थेरेपी','Catgut therapy','बिंदुओं पर सूक्ष्म धागा, लंबे समय तक असर के लिए।','A fine thread at chosen points for a longer effect.','M8 38c6-6 7-14 15-14s8 8 15 2M38 8l3 3M36 10 23 23M31 6a3 3 0 1 0 .1 0'],
['पीआरपी थेरेपी','PRP therapy','आपके अपने रक्त से तैयार प्लाज़्मा का उपयोग।','Uses plasma prepared from your own blood.','M17 6h14M20 6v28a4 4 0 0 0 8 0V6M20 22h8M12 42h24']
];
const PAL = [['#0f4a3d','#f7f5e8','#d08a34'],['#a9bd8c','#0b3b31','#0f4a3d'],['#6b3a22','#fbf2e2','#c98a3e'],['#e8c689','#3b2210','#6b3a22']];
const ORD = [0,1,2,3,2,3,0,1,2,3,0,1,2];

export default function NvHome() {
  const { en, L } = useLang();
  const par = useParallax();
  const t = en ? EN : HI;
  const k = todayPlace() === "karnal";
  const today = L("आज वैद्य जी " + (k ? "करनाल" : "वृंदावन") + " में हैं", "Today the Vaidyas are in " + (k ? "Karnal" : "Vrindavan"));
  const facts = [{ n: "36+", c: "#f7b563", l: L("वर्षों का अनुभव", "years of practice") }, { n: "3", c: "#8fd0e0", l: L("नाड़ी वैद्य", "Nadi Vaidyas") }, { n: "2", c: "#93dca0", l: L("क्लीनिक", "clinics") }, { n: "13", c: "#f7b563", l: L("थेरेपी और मार्गदर्शन", "therapies and guidance") }];
  const ther = TH.map((x) => { const c = PAL[ORD[TH.indexOf(x)]]; return { name: L(x[0], x[1]), text: L(x[2], x[3]), icon: x[4], bg: c[0], fg: c[1], disc: c[2] }; });
  return (
<NvRoot>

<section className="nv-hero nv-hero--full" {...par} style={{ position: "relative", background: "#cbd3b9", minHeight: "940px", display: "flex" }}>
<picture className="nv-rib" style={{ position: "absolute", right: "3%", top: "0", width: "54%", height: "100%", display: "block" }}><source media="(prefers-reduced-motion: reduce)" srcSet="/nv/ribbon-still.webp" /><source media="(max-width: 820px)" srcSet="/nv/ribbon-phone.webp" /><img src="/nv/ribbon-desktop.webp" alt="हवा में लहराता हुआ पन्ना-हरे रंग का रेशमी रिबन, जिस पर सोने की कढ़ाई और कमल हैं" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent)", maskImage: "linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent)" }} /></picture>
<div className="nv-par nv-wideleaf" style={{ '--d': "26px", position: "absolute", left: "41%", top: "70px", width: "120px" }}><img className="nv-sway" src="/nv/leaf-sage.webp" alt="" style={{ display: "block", width: "100%" }} /></div>
<div className="nv-par nv-wideleaf" style={{ '--d': "40px", position: "absolute", right: "1%", top: "170px", width: "150px" }}><img className="nv-drift" src="/nv/leaf-copper.webp" alt="" style={{ display: "block", width: "100%" }} /></div>
<div className="nv-par nv-wideleaf" style={{ '--d': "54px", position: "absolute", left: "47%", bottom: "90px", width: "118px" }}><img className="nv-sway" src="/nv/leaf-gold.webp" alt="" style={{ display: "block", width: "100%" }} /></div>
<div className="nv-par nv-wideleaf" style={{ '--d': "30px", position: "absolute", right: "6%", bottom: "40px", width: "134px" }}><img className="nv-sway" src="/nv/leaf-lime.webp" alt="" style={{ display: "block", width: "100%" }} /></div>

<div style={{ position: "relative", width: "100%", maxWidth: "1280px", margin: "0 auto", padding: "20px 24px 56px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
<SiteHeader home />
<div className="nv-ht" style={{ margin: "auto 0", padding: "64px 0 48px", maxWidth: "620px" }}>
<div className="nv-hstack">
<h1 style={{ margin: "0", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: en ? "clamp(20px, 5.6vw, 42px)" : "clamp(26px, 9.4vw, 58px)", lineHeight: "1.15", whiteSpace: "nowrap" }}>{t.h1}</h1>
<HeartPulse labels={[L("वात", "Vata"), L("पित्त", "Pitta"), L("कफ", "Kapha")]} title={L("हृदय से उठी धारा नाड़ी में वात, पित्त और कफ बनकर बहती है", "The stream from the heart flows through the pulse as Vata, Pitta and Kapha")} />
<div className="nv-btnrow" style={{ marginTop: "34px" }}>
<Link to="/appointment" className="nv-btn3d nv-btn3d--amber"><TbCalendarEvent aria-hidden="true" className="nv-btn3d-ic" />{t.cta1}</Link>
<a href="https://nadi-vaidya-smart-health.expo.app/consult?from=site" className="nv-btn3d nv-btn3d--ivory"><TbVideo aria-hidden="true" className="nv-btn3d-ic" />{t.cta2}</a>
</div>
</div>
<p style={{ margin: "26px 0 0", fontSize: "22px", lineHeight: "1.55", maxWidth: "460px" }}>{t.sub}</p>
</div>
</div>
</section>

<section style={{ position: "relative", background: "#0a332b", color: "#f4f3e6", borderBottom: "1px solid #2b6355" }}>
<div style={{ maxWidth: "1280px", margin: "0 auto", padding: "34px 24px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "20px 32px" }}>
{(facts || []).map((f, $index) => (<Fragment key={$index}><div style={{ display: "flex", alignItems: "center", gap: "14px" }}><span style={{ fontFamily: "'Rozha One', serif", fontSize: "54px", lineHeight: "1", color: f.c }}>{f.n}</span><span style={{ lineHeight: "1.35", fontWeight: "500" }}>{f.l}</span></div></Fragment>))}
</div>
</section>

<section id="dosha" style={{ position: "relative", background: "#0a332b", color: "#f4f3e6" }}>
<div style={{ maxWidth: "1280px", margin: "0 auto", padding: "104px 24px 60px", boxSizing: "border-box" }}>
<h2 style={{ margin: "0", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "clamp(42px, 5.6vw, 80px)", lineHeight: "1.15", maxWidth: "820px" }}>{t.d1}</h2>
<p style={{ margin: "18px 0 0", fontSize: "21px", maxWidth: "620px", color: "#cfdccb" }}>{t.d2}</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "24px 48px", marginTop: "40px" }}>
<article>
<picture className="nv-bob" style={{ display: "block" }}><source media="(prefers-reduced-motion: reduce)" srcSet="/nv/vata-still.webp" /><img src="/nv/vata.webp" alt="" style={{ display: "block", width: "280px", height: "280px", marginLeft: "-24px" }} /></picture>
<h3 style={{ margin: "0", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "44px", lineHeight: "1.2", color: "#8fd0e0" }}>{t.v}</h3>
<p style={{ margin: "2px 0 8px", fontWeight: "600" }}>{t.v1}</p><p style={{ margin: "0", color: "#cfdccb" }}>{t.v2}</p>
</article>
<article>
<picture className="nv-bob" style={{ display: "block", animationDelay: "-2s" }}><source media="(prefers-reduced-motion: reduce)" srcSet="/nv/pitta-still.webp" /><img src="/nv/pitta.webp" alt="" style={{ display: "block", width: "280px", height: "280px", marginLeft: "-24px" }} /></picture>
<h3 style={{ margin: "0", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "44px", lineHeight: "1.2", color: "#f7b563" }}>{t.p}</h3>
<p style={{ margin: "2px 0 8px", fontWeight: "600" }}>{t.p1}</p><p style={{ margin: "0", color: "#cfdccb" }}>{t.p2}</p>
</article>
<article>
<picture className="nv-bob" style={{ display: "block", animationDelay: "-4s" }}><source media="(prefers-reduced-motion: reduce)" srcSet="/nv/kapha-still.webp" /><img src="/nv/kapha.webp" alt="" style={{ display: "block", width: "280px", height: "280px", marginLeft: "-24px" }} /></picture>
<h3 style={{ margin: "0", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "44px", lineHeight: "1.2", color: "#93dca0" }}>{t.k}</h3>
<p style={{ margin: "2px 0 8px", fontWeight: "600" }}>{t.k1}</p><p style={{ margin: "0", color: "#cfdccb" }}>{t.k2}</p>
</article>
</div>
</div>
<PulseLine height="130px" />
<p style={{ maxWidth: "1280px", margin: "0 auto", padding: "14px 24px 48px", boxSizing: "border-box", fontSize: "16px", color: "#cfdccb" }}>{t.note}</p>
</section>

<section id="vaidya" style={{ position: "relative", background: "#f1f0e2", overflow: "hidden" }}>
<svg aria-hidden="true" className="nv-breathe" viewBox="0 0 1360 900" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", opacity: ".8" }}>
<g style={{ mixBlendMode: "multiply" }}>
<ellipse cx="1140" cy="190" rx="170" ry="250" fill="#c4cf8e" transform="rotate(12 1140 190)" /><ellipse cx="1290" cy="330" rx="150" ry="230" fill="#e6bd72" transform="rotate(-10 1290 330)" /><ellipse cx="980" cy="60" rx="120" ry="190" fill="#a9c2a4" transform="rotate(-18 980 60)" />
<ellipse cx="60" cy="780" rx="170" ry="250" fill="#a9c2a4" transform="rotate(16 60 780)" /><ellipse cx="220" cy="880" rx="140" ry="200" fill="#dfe3a4" transform="rotate(-14 220 880)" />
</g>
<g fill="none" stroke="#fbfaf3" strokeWidth="3" strokeLinecap="round">
<g transform="rotate(12 1140 190)"><path d="M1140 420V-40M1140 330l-90-80M1140 330l90-80M1140 230l-110-90M1140 230l110-90M1140 130l-90-80M1140 130l90-80" /></g>
<g transform="rotate(-10 1290 330)"><path d="M1290 550V120M1290 460l-80-70M1290 460l80-70M1290 360l-95-80M1290 360l95-80M1290 260l-80-70M1290 260l80-70" /></g>
<g transform="rotate(16 60 780)"><path d="M60 1000V550M60 900l90-80M60 800l110-90M60 700l80-70M60 800l-110-90" /></g>
</g>
</svg>
<div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "104px 24px", boxSizing: "border-box" }}>
<h2 style={{ margin: "0 0 48px", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "clamp(42px, 5.6vw, 80px)", lineHeight: "1.15", whiteSpace: "pre-line" }}>{t.dr}</h2>
<VaidyaCards />
<blockquote style={{ margin: "72px auto 0", maxWidth: "900px", textAlign: "center", fontFamily: "'Rozha One', serif", fontSize: "clamp(30px, 3.6vw, 50px)", lineHeight: "1.35", textWrap: "balance" }}>{t.q}</blockquote>
</div>
</section>

<section id="therapy" style={{ position: "relative", background: "#5c7a4c" }}>
<img className="nv-sway nv-wideleaf" src="/nv/leaf-emerald.webp" alt="" style={{ position: "absolute", right: "-40px", top: "-90px", width: "260px", transformOrigin: "50% 100%" }} />
<img className="nv-drift nv-wideleaf" src="/nv/leaf-copper.webp" alt="" style={{ position: "absolute", left: "-70px", bottom: "-60px", width: "240px" }} />
<div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "104px 24px", boxSizing: "border-box" }}>
<div style={{ background: "#f7f5e8", borderRadius: "22px", padding: "clamp(24px, 4vw, 56px)", boxShadow: "0 40px 80px rgba(10, 40, 26, .4)" }}>
<h2 style={{ margin: "0", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "clamp(40px, 5vw, 70px)", lineHeight: "1.15" }}>{t.th}</h2>
<p style={{ margin: "14px 0 34px", fontSize: "20px", maxWidth: "640px" }}>{t.th2}</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 235px), 1fr))", gap: "14px" }}>
{(ther || []).map((x, $index) => (<Fragment key={$index}>
<article className="nv-card" style={{ background: x.bg, color: x.fg, borderRadius: "16px", padding: "24px", boxShadow: "0 12px 24px rgba(20, 40, 24, .22)" }}>
<span style={{ display: "flex", width: "72px", height: "72px", borderRadius: "50%", background: x.disc, alignItems: "center", justifyContent: "center", boxShadow: "0 8px 14px rgba(0, 0, 0, .28)" }}><svg aria-hidden="true" viewBox="0 0 48 48" width="42" height="42" fill="none" stroke="#fffdf2" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d={x.icon} /></svg></span>
<h3 style={{ margin: "18px 0 4px", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "28px", lineHeight: "1.25" }}>{x.name}</h3>
<p style={{ margin: "0", lineHeight: "1.5", fontSize: "17px" }}>{x.text}</p>
</article>
</Fragment>))}
</div>
</div>
</div>
</section>

<section id="clinics" className="nv-ghat" style={{ position: "relative", background: "#1d4b40", color: "#fbfaf3", minHeight: "765px" }}>
<div className="nv-scene" style={{ position: "absolute", inset: "0", height: "100%", overflow: "hidden" }}>
<img src="/nv/scene-ghat.jpg" alt="रात में जगमगाता घाट, मंदिर, छतरियाँ और पानी पर तैरते दीये" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "78% 100%" }} />
<div className="nv-glow" aria-hidden="true" style={{ position: "absolute", left: "40%", top: "38%", width: "34%", height: "46%", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255, 178, 84, .55), rgba(255, 178, 84, 0))" }}></div>
</div>
<div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "88px 24px 40px", boxSizing: "border-box" }}>
<h2 style={{ margin: "0", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "clamp(44px, 5.8vw, 84px)", lineHeight: "1.12", whiteSpace: "pre-line" }}>{t.c1}</h2>
<p style={{ margin: "18px 0 0", fontSize: "22px", lineHeight: "1.5", maxWidth: "400px" }}>{t.c2}</p>
<p style={{ margin: "22px 0 0", display: "inline-block", background: "#f3c877", color: "#0b3b31", borderRadius: "9px", padding: "10px 18px", fontWeight: "700" }}>{today}</p>
</div>
</section>

<section style={{ background: "#0a332b", color: "#0b3b31" }}>
<div style={{ maxWidth: "1280px", margin: "0 auto", padding: "56px 24px 96px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "24px" }}>
{["karnal", "vrindavan"].map((k) => { const c = NV_CLINICS[k]; return (
<article key={k} className="nv-plaque" style={{ borderRadius: "22px", padding: "30px" }}>
<img src={c.logoClear || c.logo} alt={c.logoAlt} style={{ height: "170px", width: "100%", objectFit: "contain" }} />
<h3 style={{ margin: "18px 0 4px", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "32px", lineHeight: "1.25" }}>{L(c.full.hi, c.full.en)}</h3>
<p style={{ margin: "0", fontWeight: "700", color: "#8a4b0c" }}>{L(c.days.hi, c.days.en)}</p><p style={{ margin: "6px 0 16px" }}>{L((c.addrHome || c.addr).hi, (c.addrHome || c.addr).en)}</p>
<div className="nv-btnrow nv-btnrow--3"><Link to={bookUrl(k)} onClick={() => rememberPlace(k)} className="nv-btn3d nv-btn3d--green nv-btn3d--sm">{t.book}</Link><Link to={"/" + c.slug} className="nv-btn3d nv-btn3d--ivory nv-btn3d--sm">{t.full}</Link><a href={c.map} className="nv-btn3d nv-btn3d--ivory nv-btn3d--sm">{t.map}</a></div>
</article>); })}
</div>
</section>

<NvExtras />
<SiteFooter />
</NvRoot>
  );
}

/* पुराने होम के वीडियो और नए लेख — इसी डिज़ाइन में (मालिक: वीडियो और लेख हटने नहीं चाहिए) */
function NvExtras() {
  const { L } = useLang();
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    let alive = true;
    axios.get("/api/clinic-blogs/list.php", { params: { limit: 3 } })
      .then((r) => { if (alive && r.data?.success) setPosts(r.data.data || []); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);
  const H = { margin: "0", fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "clamp(38px, 4.8vw, 68px)", lineHeight: "1.2" };
  return (
    <>
      {VIDEOS.length > 0 && (
        <section id="videos" style={{ background: "#f1f0e2" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "96px 24px", boxSizing: "border-box" }}>
            <h2 style={H}>{L("वीडियो", "Videos")}</h2>
            <p style={{ margin: "12px 0 36px", fontSize: "20px", maxWidth: "640px" }}>{L("रोगों पर नाड़ी वैद्य की सलाह। देखें और परिवार के साथ साझा करें।", "Advice from the Nadi Vaidyas on common illnesses. Watch and share with your family.")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "28px" }}>
              {VIDEOS.map((v) => (
                <figure key={v.src || v.youtubeId} style={{ margin: "0", background: "#0b3b31", color: "#f4f3e6", borderRadius: "18px", overflow: "hidden", boxShadow: "0 24px 50px rgba(11, 59, 49, .22)" }}>
                  <div style={{ position: "relative", aspectRatio: "16 / 9", background: "#06231d" }}>
                    {v.youtubeId ? (
                      <iframe src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?rel=0`} title={v.titleHi} loading="lazy" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen style={{ position: "absolute", inset: "0", width: "100%", height: "100%", border: "0" }} />
                    ) : (
                      <video src={v.src} poster={v.poster} controls preload="none" playsInline controlsList="nodownload" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", background: "#06231d" }}>
                        आपका browser यह वीडियो नहीं चला पा रहा।
                      </video>
                    )}
                  </div>
                  <figcaption style={{ padding: "18px 22px 22px" }}>
                    <strong style={{ fontFamily: "'Rozha One', serif", fontWeight: "400", fontSize: "24px", lineHeight: "1.3", display: "block" }}>{v.titleHi}</strong>
                    {v.titleEn && <span style={{ display: "block", marginTop: "6px", fontSize: "15px", lineHeight: "1.45", color: "#cfdccb" }}>{v.titleEn}</span>}
                    <span style={{ display: "block", marginTop: "8px", fontSize: "14px", color: "#cfdccb" }}>{L("दवा में कोई भी बदलाव केवल डॉक्टर/वैद्य की सलाह से करें।", "Change any medicine only on a doctor’s or Vaidya’s advice.")}</span>
                    {v.blogSlug && <Link to={`/blog/${v.blogSlug}`} style={{ display: "inline-block", marginTop: "12px", color: "#f3c877", fontWeight: "700" }}>{L("इस विषय पर पूरा लेख पढ़ें", "Read the full article")}</Link>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}
      {posts.length > 0 && (
        <section id="lekh" style={{ background: "#cbd3b9" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "96px 24px", boxSizing: "border-box" }}>
            <h2 style={H}>{L("स्वास्थ्य लेख", "Health articles")}</h2>
            <p style={{ margin: "12px 0 36px", fontSize: "20px" }}>{L("रोगों पर नाड़ी वैद्य की सलाह।", "The Nadi Vaidyas on common illnesses.")} <Link to="/blog" style={{ fontWeight: "700", textDecoration: "underline" }}>{L("सभी लेख देखें", "See all articles")}</Link></p>
            <BlogGrid posts={posts} />
          </div>
        </section>
      )}
    </>
  );
}
