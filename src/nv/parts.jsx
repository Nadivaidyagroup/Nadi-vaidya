// src/nv/parts.jsx — नए डिज़ाइन के साझा हिस्से: header, footer, वैद्य कार्ड, नाड़ी-रेखा, OPD कैलेंडर।
// हर हिस्सा एक ही बार बना है, सब पेज यही इस्तेमाल करते हैं।
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLang, put } from "./lang.js";
import { ist, iso, firstDay, MH, ME, WH, WE } from "./time.js";
import { isOpdDay, NV_DOCTORS, PHONE, NV_CLINICS } from "../data/clinics.js";
import "./nv.css";

const RZ = "'Rozha One', serif";
const go = (place, date = "") => { put("nv-place", place === "vrindavan" ? "vrin" : place); put("nv-date", date); };
export const bookUrl = (place, date) => `/appointment?clinic=${place}${date ? `&date=${date}` : ""}`;
export { go as rememberPlace };

/** पेज का बाहरी डिब्बा: फ़ॉन्ट, रंग, भाषा */
export function NvRoot({ children, bg = "#0a332b" }) {
  const { lang } = useLang();
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return <div className="nv-root" lang={lang} style={{ background: bg, overflow: "hidden" }}>{children}</div>;
}

/** माउस के साथ पत्तियाँ हल्की हिलें (reduce motion में बंद) */
export function useParallax() {
  const el = useRef(null);
  const onMouseMove = (e) => {
    const n = el.current;
    if (!n || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = n.getBoundingClientRect();
    n.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    n.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  return { ref: el, onMouseMove };
}

const NAV = [
  { to: "/", hi: "होम", en: "Home", id: "home" },
  { to: "/karnal-clinic", hi: "करनाल क्लीनिक", en: "Karnal clinic", id: "karnal" },
  { to: "/vrindavan-clinic", hi: "वृंदावन क्लीनिक", en: "Vrindavan clinic", id: "vrindavan" },
  { to: "/appointment", hi: "अपॉइंटमेंट", en: "Appointments", id: "appointment" },
];
const HOME_NAV = [
  { href: "#dosha", hi: "नाड़ी विज्ञान", en: "Pulse science" },
  { href: "#vaidya", hi: "हमारे वैद्य", en: "Our Vaidyas" },
  { href: "#therapy", hi: "थेरेपी", en: "Therapies" },
  { href: "#clinics", hi: "क्लीनिक", en: "Clinics" },
];

/** Header. home=true → होम पेज वाला (अंदर के links + "समय लीजिए"); बाकी सब पेज: active = "karnal" | "vrindavan" | "appointment" | undefined */
export function SiteHeader({ home = false, active }) {
  const { L, flip } = useLang();
  return (
    <header style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px 28px", background: "#fbfaf3", color: "#0b3b31", borderRadius: "14px", padding: "10px 14px 10px 22px" }}>
      {home ? (
        <img src="/nv/logo-nadi-vaidya.png" alt="Nadi Vaidya" style={{ height: "60px", width: "126px", objectFit: "contain" }} />
      ) : (
        <Link to="/" style={{ display: "block" }}><img src="/nv/logo-nadi-vaidya.png" alt="Nadi Vaidya" style={{ display: "block", height: "60px", width: "126px", objectFit: "contain" }} /></Link>
      )}
      <nav aria-label="Main" style={{ display: "flex", flexWrap: "wrap", gap: "0 26px", fontWeight: "600" }}>
        {home
          ? HOME_NAV.map((n) => <a key={n.href} href={n.href} style={{ padding: "9px 0" }}>{L(n.hi, n.en)}</a>)
          : NAV.map((n) => (
              <Link key={n.id} to={n.to} aria-current={active === n.id ? "page" : undefined}
                style={{ padding: "9px 0", borderBottom: `3px solid ${active === n.id ? "#f7b563" : "transparent"}` }}>{L(n.hi, n.en)}</Link>
            ))}
      </nav>
      <div style={{ display: "flex", gap: "10px" }}>
        <button type="button" onClick={flip} style={{ minHeight: "46px", padding: "0 18px", borderRadius: "9px", border: "1.5px solid #0b3b31", background: "transparent", color: "#0b3b31", fontWeight: "700", fontSize: "16px" }}>{L("English", "हिन्दी")}</button>
        {home ? (
          <Link to="/appointment" style={{ background: "#0b3b31", color: "#fbfaf3", padding: "9px 22px", borderRadius: "9px", fontWeight: "700" }}>{L("समय लीजिए", "Book a visit")}</Link>
        ) : (
          <a href={PHONE.tel} style={{ background: "#0b3b31", color: "#fbfaf3", padding: "9px 22px", borderRadius: "9px", fontWeight: "700" }}>{PHONE.label}</a>
        )}
      </div>
    </header>
  );
}

/** पुराने सामग्री-पेजों (About, Blog, Contact…) के ऊपर header की पट्टी */
export function TopBar() {
  return (
    <div className="nv-root nv-topbar"><div><SiteHeader /></div></div>
  );
}

/** Footer (owner, 29 Dec 2026: हरा, "होम" लिंक भी). chat=true → नीचे जगह, ताकि तैरता चैट बटन लिंक न ढके */
export function SiteFooter({ chat = false }) {
  const { L } = useLang();
  const links = [["/", "होम", "Home"], ["/about-us", "हमारे बारे में", "About us"], ["/dosha-quiz", "दोष क्विज़", "Dosha quiz"], ["/blog", "स्वास्थ्य लेख", "Health blog"], ["/contact-us", "संपर्क", "Contact"]];
  return (
    <footer className="nv-root" style={{ background: "#0a332b", color: "#f4f3e6", borderTop: "4px solid #f7b563" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "60px 24px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "26px" }}>
        <p style={{ margin: "0", fontFamily: RZ, fontWeight: "400", fontSize: "clamp(32px, 4vw, 56px)", lineHeight: "1.25", color: "#fbfaf3" }}>{L("घर-घर नाड़ी, घर-घर आयुर्वेद", "A pulse in every home, Ayurveda in every home")}</p>
        <div className="nv-btnrow" style={{ flex: "1 1 340px", maxWidth: "460px" }}>
          <a href={PHONE.wa} className="nv-btn3d nv-btn3d--amber">WhatsApp</a>
          <a href={PHONE.tel} className="nv-btn3d nv-btn3d--outline">{PHONE.label}</a>
        </div>
      </div>
      <nav aria-label="More" style={{ maxWidth: "1280px", margin: "0 auto", padding: chat ? "0 24px 110px" : "0 24px 34px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "4px 28px", fontWeight: "600", borderTop: "1px solid #2b6355", paddingTop: "18px" }}>
        {links.map(([to, hi, en]) => <Link key={to} to={to} style={{ padding: "9px 0", color: "#f3c877" }}>{L(hi, en)}</Link>)}
      </nav>
    </footer>
  );
}

/** तीनों वैद्य — मेहराब जैसे कार्ड */
export function VaidyaCards() {
  const { L } = useLang();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 290px), 1fr))", gap: "40px" }}>
      {NV_DOCTORS.map((d) => (
        <figure key={d.src} className="nv-card" style={{ margin: "0", background: "#0b3b31", color: "#f4f3e6", borderRadius: "210px 210px 14px 14px", padding: "14px 14px 28px", boxShadow: "0 24px 50px rgba(11, 59, 49, .28)" }}>
          <img src={d.src} alt={L(d.name.hi, d.name.en)} style={{ display: "block", width: "100%", aspectRatio: "1 / 1.01", objectFit: "cover", borderRadius: "50% 50% 0 0" }} />
          <figcaption style={{ padding: "20px 10px 0", textAlign: "center" }}>
            <strong style={{ fontFamily: RZ, fontWeight: "400", fontSize: "29px", lineHeight: "1.25", display: "block" }}>{L(d.name.hi, d.name.en)}</strong>
            <span style={{ color: "#f3c877", fontWeight: "600", display: "block", marginTop: "4px" }}>{d.deg}</span>
            <span style={{ display: "block", lineHeight: "1.45", marginTop: "4px" }}>{L(d.role.hi, d.role.en)}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

const PULSE = "M0 90 H180 l18 -14 16 14 h20 l12 16 22 -92 24 112 16 -36 h36 l22 -20 24 20 H620 l18 -14 16 14 h20 l12 16 22 -92 24 112 16 -36 h36 l22 -20 24 20 H1060 l18 -14 16 14 h20 l12 16 22 -92 24 112 16 -36 h36 l22 -20 24 20 H1360";
/** चलती हुई नाड़ी-रेखा */
export function PulseLine({ height }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 1360 140" preserveAspectRatio="none" style={{ display: "block", width: "100%", height }}>
      <path d={PULSE} fill="none" stroke="#2b6355" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path className="nv-beat" d={PULSE} fill="none" stroke="#f3c877" strokeWidth="4" strokeLinecap="round" strokeDasharray="420 1780" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** अगली OPD वाले महीने का कैलेंडर; हरी तारीख़ → सीधे अपॉइंटमेंट पर वही दिन */
export function OpdCalendar({ place }) {
  const { en } = useLang();
  const M = en ? ME : MH, heads = en ? WE : WH;
  const from = firstDay();
  const nx = new Date(from); while (!isOpdDay(place, nx)) nx.setDate(nx.getDate() + 1);
  const y = nx.getFullYear(), m = nx.getMonth(), lead = new Date(y, m, 1).getDay(), len = new Date(y, m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push(<span key={"b" + i} aria-hidden="true"></span>);
  for (let i = 1; i <= len; i++) {
    const d = new Date(y, m, i), open = isOpdDay(place, d) && d >= from;
    cells.push(open ? (
      <Link key={i} to={bookUrl(place, iso(d))} onClick={() => go(place, iso(d))} aria-label={i + " " + M[m]} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "54px", borderRadius: "10px", background: "#0b3b31", color: "#f7b563", fontSize: "21px", fontWeight: "700" }}>{i}</Link>
    ) : (
      <span key={i} style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "54px", borderRadius: "10px", background: "#e2e3cf", color: "#5d6f62", fontSize: "19px" }}>{i}</span>
    ));
  }
  return (
    <>
      <p style={{ margin: "0 0 12px", fontWeight: "700", fontSize: "22px" }}>{M[m] + " " + y}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "6px" }}>
        {heads.map((w) => <span key={w} style={{ textAlign: "center", fontSize: "15px", fontWeight: "600", color: "#47645a" }}>{w}</span>)}
        {cells}
      </div>
    </>
  );
}

/** आज वैद्य जी कहाँ हैं / अगली OPD कब */
export function opdStatus(place, L, en) {
  const M = en ? ME : MH;
  const nx = new Date(firstDay()); while (!isOpdDay(place, nx)) nx.setDate(nx.getDate() + 1);
  const now = ist(), gap = Math.round((nx - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  return gap === 0 ? L("आज OPD यहाँ है, दोपहर 1 बजे तक", "OPD is here today, until 1 PM")
    : gap === 1 ? L("अगली OPD यहाँ कल सुबह 8 बजे से", "Next OPD here tomorrow from 8 AM")
    : L("अगली OPD यहाँ " + nx.getDate() + " " + M[nx.getMonth()] + " से", "Next OPD here from " + nx.getDate() + " " + M[nx.getMonth()]);
}
export { NV_CLINICS, PHONE, RZ };
