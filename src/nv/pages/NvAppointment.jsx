// src/nv/pages/NvAppointment.jsx — /appointment (नया डिज़ाइन, ZIP 29 Dec 2026)
// रूप ZIP जैसा; बुकिंग पुराने सिस्टम से ही:
//   खाली समय  → GET  /api/appointments/slots.php?clinic=&date=   (भरे हुए और बीते समय नहीं दिखते)
//   बुकिंग    → POST /api/appointments/book.php                 (table clinic_appointments, admin → Appointments)
// पुराने लिंक /appointment?clinic=karnal | vrindavan चलते हैं; &date=YYYY-MM-DD भी।
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios";
import { useLang, get, put } from "../lang.js";
import { iso, firstDay, ist, MH, ME, WH, WE } from "../time.js";
import { isOpdDay } from "../../data/clinics.js";
import { NvRoot, SiteHeader, SiteFooter, NV_CLINICS, PHONE } from "../parts.jsx";

const RZ = "'Rozha One', serif";
const HI = { h1: "नाड़ी परीक्षा का\nसमय लीजिए", sub: "क्लीनिक, तारीख़ और समय चुनिए। बुकिंग तुरंत पक्की होगी और बुकिंग नंबर मिलेगा।", s1: "कहाँ मिलना है?", s2: "कौन-सी तारीख़?", s3: "कितने बजे?", s4: "आपका परिचय", nm: "नाम", ph: "मोबाइल नंबर (10 अंक)", sum: "आपकी अपॉइंटमेंट", send: "अपॉइंटमेंट पक्का करें", sending: "बुक हो रहा है…", conf: "आपकी जानकारी केवल अपॉइंटमेंट के लिए उपयोग होगी। बुकिंग के बाद चाहें तो WhatsApp पर पुष्टि भी भेज सकते हैं।", vd1: "घर बैठे वीडियो परामर्श", vd2: "फ़ीस ₹500। समय और भुगतान हमारे ऑनलाइन परामर्श ऐप में होता है।", vd3: "वीडियो परामर्श बुक करें", b1: "साथ क्या लाएँ", b2: "पुरानी रिपोर्ट और चल रही दवाइयों की सूची। हो सके तो खाली पेट आएँ; डायबिटीज़ हो या खाली पेट दवा न ले सकते हों, तो पहले फ़ोन पर पूछ लें। आपातकालीन या गंभीर लक्षणों में तुरंत नज़दीकी अस्पताल जाएँ।", more: "और जानकारी (वैकल्पिक)", age: "उम्र", gender: "लिंग", choose: "चुनें", male: "पुरुष", female: "महिला", other: "अन्य", city: "शहर", problem: "मुख्य तकलीफ़", loading: "खाली समय देखे जा रहे हैं…", full: "इस दिन सभी समय भर चुके हैं। कृपया दूसरी तारीख़ चुनिए।", slotErr: "समय लोड नहीं हो पाए। पेज दोबारा खोलें या 99922 42267 पर कॉल करें।", netErr: "सर्वर से जुड़ नहीं पाए। कृपया दोबारा कोशिश करें या कॉल करें।", done: "आपका अपॉइंटमेंट\nबुक हो गया", ref: "बुकिंग नंबर", tip1: "तय समय से 10 मिनट पहले पहुँचें, पुरानी रिपोर्ट और दवाइयाँ साथ लाएँ।", tip2: "न आ पाएँ तो क्लीनिक पर कॉल करके बता दें।", waConf: "WhatsApp पर पुष्टि भेजें", call: "कॉल करें", home: "मुख्य पृष्ठ" };
const EN = { h1: "Book your\npulse reading", sub: "Choose a clinic, date and time. Your booking is saved at once with a booking number.", s1: "Where shall we meet?", s2: "Which date?", s3: "What time?", s4: "About you", nm: "Name", ph: "Mobile number (10 digits)", sum: "Your appointment", send: "Confirm appointment", sending: "Booking…", conf: "Your details are used only for this appointment. After booking you can also send a confirmation on WhatsApp.", vd1: "Video consultation from home", vd2: "The fee is ₹500. You choose the time and pay in our online consultation app.", vd3: "Book a video consultation", b1: "What to bring", b2: "Your old reports and a list of current medicines. Come on an empty stomach if you can; if you have diabetes or cannot take your medicine without food, call us first. For an emergency or severe symptoms, go to the nearest hospital at once.", more: "More details (optional)", age: "Age", gender: "Gender", choose: "Choose", male: "Male", female: "Female", other: "Other", city: "City", problem: "Main problem", loading: "Checking free times…", full: "Every time on this day is taken. Please choose another date.", slotErr: "Could not load the times. Reload the page or call 99922 42267.", netErr: "Could not reach the server. Please try again or call us.", done: "Your appointment\nis booked", ref: "Booking number", tip1: "Please arrive 10 minutes early with your old reports and medicines.", tip2: "If you cannot come, please call the clinic.", waConf: "Send confirmation on WhatsApp", call: "Call us", home: "Home page" };

const ON = { bg: "#0b3b31", fg: "#f7b563", line: "#0b3b31" }, OFF = { bg: "#ffffff", fg: "#0b3b31", line: "#c3cfba" };
const DAYS_AHEAD = 30; // api/appointments/_common.php → APPT_DAYS_AHEAD
const FIELD = { width: "100%", boxSizing: "border-box", border: "1.5px solid #6f8a7c", borderRadius: "10px", background: "#fff", color: "#0b3b31", padding: "13px 16px", font: "500 19px Mukta, sans-serif" };
const LABEL = { display: "block", fontWeight: "700", marginBottom: "6px" };

const listFor = (place) => {
  const out = [], d = firstDay(), t = ist(), last = new Date(t.getFullYear(), t.getMonth(), t.getDate() + DAYS_AHEAD);
  for (let i = 0; i < 45 && out.length < 21 && d <= last; i++) { if (isOpdDay(place, d)) out.push(new Date(d)); d.setDate(d.getDate() + 1); }
  return out;
};

function Step({ n, title, children }) {
  return (
    <fieldset style={{ border: "0", margin: "0", padding: "0", minWidth: "0" }}>
      <legend style={{ padding: "0", display: "flex", alignItems: "center", gap: "14px", fontFamily: RZ, fontWeight: "400", fontSize: "32px", lineHeight: "1.3", marginBottom: "16px" }}>
        <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", flex: "none", borderRadius: "50%", background: "#0b3b31", color: "#f7b563", fontSize: "25px" }}>{n}</span>{title}
      </legend>
      {children}
    </fieldset>
  );
}
const Note = ({ children, role = "status" }) => (
  <p role={role} style={{ margin: "0", border: "1.5px dashed #6f8a7c", borderRadius: "9px", padding: "13px 16px", textAlign: "center", fontWeight: "600" }}>{children}</p>
);

export default function NvAppointment() {
  const { en, L } = useLang();
  const t = en ? EN : HI, M = en ? ME : MH, W = en ? WE : WH;
  const [params] = useSearchParams();

  const [at, setAt] = useState(() => {
    const q = params.get("clinic"), a = get("nv-place");
    if (q === "karnal" || q === "vrindavan") return q;
    if (q === "video") return "video";
    if (a === "karnal") return "karnal";
    if (a === "vrin" || a === "vrindavan") return "vrindavan";
    return isOpdDay("karnal", firstDay()) ? "karnal" : "vrindavan";
  });
  const [date, setDate] = useState(() => params.get("date") || get("nv-date") || "");
  const [time, setTime] = useState("");
  const [slots, setSlots] = useState([]);
  const [slotState, setSlotState] = useState("idle"); // idle | loading | ready | error
  const [form, setForm] = useState({ name: "", phone: "", age: "", gender: "", city: "", problem: "", website: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(null);

  const clinic = at !== "video";
  const k = at === "karnal";
  const c = NV_CLINICS[k ? "karnal" : "vrindavan"];
  const days = clinic ? listFor(at) : [];
  const d = days.find((x) => iso(x) === date);

  // उसी पेज पर नया लिंक खुले (?clinic=… &date=…) तो वही क्लीनिक/तारीख़ चुनो
  const qs = params.toString();
  useEffect(() => {
    const q = params.get("clinic"), qd = params.get("date");
    if (q === "karnal" || q === "vrindavan" || q === "video") { setAt(q); setDate(qd || ""); setTime(""); setDone(null); setError(""); }
  }, [qs]); // eslint-disable-line react-hooks/exhaustive-deps

  // ग़लत/पुरानी तारीख़ (localStorage या लिंक से) हो तो हटा दो
  useEffect(() => { if (clinic && date && !d) setDate(""); }, [at, date]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadSlots = () => {
    if (!clinic || !d) { setSlots([]); setSlotState("idle"); return () => {}; }
    let cancel = false;
    setSlotState("loading");
    axios.get("/api/appointments/slots.php", { params: { clinic: at, date } })
      .then((r) => { if (cancel) return; if (r.data?.success) { setSlots(r.data.slots || []); setSlotState("ready"); } else setSlotState("error"); })
      .catch(() => { if (!cancel) setSlotState("error"); });
    return () => { cancel = true; };
  };
  useEffect(loadSlots, [at, date, !!d]); // eslint-disable-line react-hooks/exhaustive-deps

  // भरे हुए और बीत चुके समय नहीं दिखते (नियम server तय करता है: slots.php → available)
  const free = slots.filter((s) => s.available);
  const slot = free.find((s) => s.time === time);
  const okPhone = /^[6-9]\d{9}$/.test(form.phone), okName = form.name.trim().length > 1;
  const ready = !!(d && slot && okName && okPhone);
  const hint = !d ? L("पहले तारीख़ चुनिए", "Choose a date first")
    : slotState === "loading" ? t.loading
    : slotState === "error" ? t.slotErr
    : slotState === "ready" && free.length === 0 ? t.full
    : !slot ? L("अब समय चुनिए", "Now choose a time")
    : !okName ? L("अपना नाम लिखिए", "Enter your name")
    : L("10 अंकों का मोबाइल नंबर लिखिए", "Enter a 10-digit mobile number");

  const pickPlace = (id) => { put("nv-place", id === "vrindavan" ? "vrin" : id); put("nv-date", ""); setAt(id); setDate(""); setTime(""); setError(""); };
  const pickDate = (x) => { put("nv-date", iso(x)); setDate(iso(x)); setTime(""); setError(""); };
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: key === "phone" ? e.target.value.replace(/\D/g, "").slice(0, 10) : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!ready || submitting) return;
    setError(""); setSubmitting(true);
    try {
      const r = await axios.post("/api/appointments/book.php", { clinic: at, date, time, ...form });
      if (r.data?.success) { setDone({ ...r.data, name: form.name.trim() }); put("nv-date", ""); window.scrollTo({ top: 0, behavior: "smooth" }); }
      else setError(r.data?.message || t.netErr);
    } catch (err) {
      setError(err?.response?.data?.message || t.netErr);
      if (err?.response?.status === 409) { setTime(""); loadSlots(); } // समय अभी-अभी भर गया
    } finally { setSubmitting(false); }
  };

  const places = [
    { id: "karnal", name: L("करनाल", "Karnal"), sub: L(NV_CLINICS.karnal.daysShort.hi, NV_CLINICS.karnal.daysShort.en) },
    { id: "vrindavan", name: L("वृंदावन", "Vrindavan"), sub: L(NV_CLINICS.vrindavan.daysShort.hi, NV_CLINICS.vrindavan.daysShort.en) },
    { id: "video", name: L("वीडियो", "Video"), sub: L("घर बैठे, ₹500", "From home, ₹500") },
  ];
  const dateLine = d ? W[d.getDay()] + ", " + d.getDate() + " " + M[d.getMonth()] : L("तारीख़ चुनिए", "Choose a date");
  const timeLine = slot ? slot.label : L("सुबह 8 से दोपहर 1 के बीच", "Between 8 AM and 1 PM");

  let card;
  if (done) {
    const [yy, mm, dd] = done.date.split("-").map(Number), dt = new Date(yy, mm - 1, dd);
    const msg = `Namaste, maine website se Nadi Pariksha appointment book kiya hai.\nBooking No: ${done.id}\nNaam: ${done.name}\nClinic: ${done.clinicName}\nTarikh: ${dd} ${ME[mm - 1]} ${yy}\nSamay: ${done.timeLabel}`;
    card = (
      <div role="status">
        <span aria-hidden="true" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "72px", height: "72px", borderRadius: "50%", background: "#0b3b31" }}>
          <svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="#f7b563" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M10 25l9 9 19-20" /></svg>
        </span>
        <h1 style={{ margin: "22px 0 0", fontFamily: RZ, fontWeight: "400", fontSize: "clamp(38px, 4.4vw, 58px)", lineHeight: "1.15", whiteSpace: "pre-line" }}>{t.done}</h1>
        <p style={{ margin: "16px 0 0", fontSize: "21px" }}>{t.ref}: <strong style={{ fontSize: "28px" }}>{done.id}</strong></p>
        <p style={{ margin: "6px 0 0", fontSize: "19px" }}>{W[dt.getDay()] + ", " + dd + " " + M[mm - 1] + " " + yy} · {done.timeLabel} · {done.name}</p>
        <ul style={{ margin: "22px 0 26px", paddingLeft: "22px", lineHeight: "1.6" }}><li>{t.tip1}</li><li>{t.tip2}</li></ul>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <a href={`https://wa.me/91${done.clinicPhone}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer" style={{ flex: "1 1 220px", textAlign: "center", background: "#146c3c", color: "#fff", padding: "14px 20px", borderRadius: "9px", fontWeight: "700", fontSize: "19px" }}>{t.waConf}</a>
          <a href={`tel:+91${done.clinicPhone}`} style={{ flex: "1 1 150px", textAlign: "center", border: "1.5px solid #0b3b31", padding: "13px 20px", borderRadius: "9px", fontWeight: "700", fontSize: "19px" }}>{t.call}</a>
        </div>
        <p style={{ margin: "20px 0 0" }}><Link to="/" style={{ fontWeight: "700", textDecoration: "underline" }}>{t.home}</Link></p>
      </div>
    );
  } else {
    card = (
      <>
        <Step n="1" title={t.s1}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: "12px" }}>
            {places.map((p) => { const S = at === p.id ? ON : OFF; return (
              <button key={p.id} type="button" onClick={() => pickPlace(p.id)} aria-pressed={at === p.id} style={{ textAlign: "left", padding: "18px 20px", borderRadius: "14px", border: `2px solid ${S.line}`, background: S.bg, color: S.fg, lineHeight: "1.4", fontSize: "17px" }}>
                <strong style={{ fontFamily: RZ, fontWeight: "400", fontSize: "29px", lineHeight: "1.3", display: "block" }}>{p.name}</strong>{p.sub}
              </button>); })}
          </div>
        </Step>
        {clinic && (
          <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: "44px", margin: "0" }}>
            <Step n="2" title={t.s2}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(76px, 1fr))", gap: "10px" }}>
                {days.map((x) => { const on = iso(x) === date, S = on ? ON : OFF; return (
                  <button key={iso(x)} type="button" onClick={() => pickDate(x)} aria-pressed={on} style={{ padding: "9px 4px", borderRadius: "12px", border: `2px solid ${S.line}`, background: S.bg, color: S.fg, lineHeight: "1.25", fontSize: "15px" }}>
                    {W[x.getDay()]}<strong style={{ display: "block", fontSize: "25px" }}>{x.getDate()}</strong>{en ? M[x.getMonth()].slice(0, 3) : M[x.getMonth()]}
                  </button>); })}
              </div>
            </Step>
            <Step n="3" title={t.s3}>
              {slotState === "ready" && free.length > 0 ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(92px, 1fr))", gap: "10px" }}>
                  {free.map((s) => { const on = s.time === time, S = on ? ON : OFF; return (
                    <button key={s.time} type="button" onClick={() => { setTime(s.time); setError(""); }} aria-pressed={on} style={{ minHeight: "48px", borderRadius: "10px", border: `2px solid ${S.line}`, background: S.bg, color: S.fg, fontWeight: "700", fontSize: "18px" }}>{s.label}</button>); })}
                </div>
              ) : (
                <Note>{!d ? L("पहले तारीख़ चुनिए", "Choose a date first") : slotState === "error" ? t.slotErr : slotState === "ready" ? t.full : t.loading}</Note>
              )}
            </Step>
            <Step n="4" title={t.s4}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "18px" }}>
                <div><label htmlFor="nm" style={LABEL}>{t.nm}</label><input id="nm" type="text" autoComplete="name" value={form.name} onChange={set("name")} style={FIELD} /></div>
                <div><label htmlFor="ph" style={LABEL}>{t.ph}</label><input id="ph" type="tel" inputMode="numeric" autoComplete="tel-national" value={form.phone} onChange={set("phone")} style={FIELD} /></div>
              </div>
              <details style={{ marginTop: "18px" }}>
                <summary style={{ cursor: "pointer", fontWeight: "700", padding: "6px 0" }}>{t.more}</summary>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: "18px", marginTop: "12px" }}>
                  <div><label htmlFor="ag" style={LABEL}>{t.age}</label><input id="ag" inputMode="numeric" value={form.age} onChange={set("age")} style={FIELD} /></div>
                  <div><label htmlFor="gn" style={LABEL}>{t.gender}</label>
                    <select id="gn" value={form.gender} onChange={set("gender")} style={FIELD}>
                      <option value="">{t.choose}</option><option value="male">{t.male}</option><option value="female">{t.female}</option><option value="other">{t.other}</option>
                    </select></div>
                  <div><label htmlFor="ct" style={LABEL}>{t.city}</label><input id="ct" autoComplete="address-level2" value={form.city} onChange={set("city")} style={FIELD} /></div>
                </div>
                <div style={{ marginTop: "18px" }}><label htmlFor="pb" style={LABEL}>{t.problem}</label><textarea id="pb" rows={3} value={form.problem} onChange={set("problem")} style={{ ...FIELD, resize: "vertical" }} /></div>
              </details>
              {/* spam bots के लिए छुपा field (book.php इसे देखता है) */}
              <label aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} /></label>
            </Step>
            <div>
              {error && <p role="alert" style={{ margin: "0 0 12px", background: "#fbe4e2", color: "#8c1d18", borderRadius: "9px", padding: "12px 16px", fontWeight: "600" }}>{error}</p>}
              {ready ? (
                <button type="submit" disabled={submitting} style={{ display: "block", width: "100%", textAlign: "center", border: "0", background: "#f7b563", color: "#0a332b", padding: "15px 20px", borderRadius: "9px", fontWeight: "700", fontSize: "19px", opacity: submitting ? 0.7 : 1 }}>{submitting ? t.sending : t.send}</button>
              ) : (
                <Note>{hint}</Note>
              )}
              <p style={{ margin: "16px 0 0", fontSize: "16px", lineHeight: "1.5", color: "#3f5a4d" }}>{t.conf}</p>
            </div>
          </form>
        )}
        {!clinic && (
          <div><h2 style={{ margin: "0 0 8px", fontFamily: RZ, fontWeight: "400", fontSize: "34px", lineHeight: "1.3" }}>{t.vd1}</h2><p style={{ margin: "0 0 22px", fontSize: "19px", maxWidth: "520px" }}>{t.vd2}</p><a href="https://nadi-vaidya-smart-health.expo.app/consult?from=site" style={{ display: "inline-block", background: "#f7b563", color: "#0a332b", padding: "15px 30px", borderRadius: "9px", fontWeight: "700", fontSize: "19px" }}>{t.vd3}</a></div>
        )}
      </>
    );
  }

  return (
    <NvRoot>
      <section className="nv-hero" style={{ position: "relative", background: "#cbd3b9", display: "flex" }}>
        <div className="nv-wideleaf" style={{ position: "absolute", right: "0", top: "0", width: "44%", height: "100%", overflow: "hidden" }}><picture><source media="(prefers-reduced-motion: reduce)" srcSet="/nv/ribbon-still.webp" /><img src="/nv/ribbon-desktop.webp" alt="" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 20%)", maskImage: "linear-gradient(90deg, transparent, #000 20%)" }} /></picture></div>
        <div style={{ position: "relative", width: "100%", maxWidth: "1280px", margin: "0 auto", padding: "20px 24px 130px", boxSizing: "border-box" }}>
          <SiteHeader active="appointment" />
          <h1 style={{ margin: "64px 0 0", fontFamily: RZ, fontWeight: "400", fontSize: "clamp(46px, 6.4vw, 92px)", lineHeight: "1.14", whiteSpace: "pre-line" }}>{t.h1}</h1>
          <p style={{ margin: "18px 0 0", fontSize: "21px", maxWidth: "480px" }}>{t.sub}</p>
        </div>
      </section>
      <section style={{ background: "#f1f0e2" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px 96px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start" }}>
          <div style={{ flex: "999 1 560px", minWidth: "0", marginTop: "-76px", position: "relative", background: "#fbfaf3", borderRadius: "22px", padding: "clamp(22px, 3.4vw, 48px)", boxSizing: "border-box", boxShadow: "0 30px 70px rgba(11, 59, 49, .2)", display: "flex", flexDirection: "column", gap: "44px" }}>
            {card}
          </div>
          {clinic && (
            <aside aria-label={t.sum} style={{ flex: "1 1 340px", minWidth: "0", marginTop: "32px", background: "#0a332b", color: "#f4f3e6", borderRadius: "22px", overflow: "hidden", boxShadow: "0 30px 60px rgba(11, 59, 49, .24)" }}>
              <div style={{ background: "#fff", padding: "22px" }}><img src={c.logo} alt={L(c.full.hi, c.full.en)} style={{ display: "block", width: "100%", height: "130px", objectFit: "contain" }} /></div>
              <div style={{ padding: "28px" }}>
                <h2 style={{ margin: "0", fontFamily: RZ, fontWeight: "400", fontSize: "31px", lineHeight: "1.3" }}>{L(c.full.hi, c.full.en)}</h2>
                <p style={{ margin: "4px 0 18px", color: "#cfdccb", lineHeight: "1.5" }}>{L(c.short.hi, c.short.en)}</p>
                <p style={{ margin: "0", padding: "16px 0", borderTop: "1px solid #2b6355", fontFamily: RZ, fontWeight: "400", fontSize: "38px", lineHeight: "1.25", color: "#f7b563" }}>{done ? (() => { const [y, m, dd] = done.date.split("-").map(Number); const x = new Date(y, m - 1, dd); return W[x.getDay()] + ", " + dd + " " + M[m - 1]; })() : dateLine}</p>
                <p style={{ margin: "0", fontSize: "22px", fontWeight: "700" }}>{done ? done.timeLabel : timeLine}</p>
              </div>
            </aside>
          )}
        </div>
      </section>
      <section style={{ background: "#0a332b", color: "#f4f3e6" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "64px 24px", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "20px 56px", alignItems: "baseline" }}>
          <h2 style={{ margin: "0", flex: "1 1 300px", fontFamily: RZ, fontWeight: "400", fontSize: "clamp(32px, 3.4vw, 46px)", lineHeight: "1.25" }}>{t.b1}</h2>
          <p style={{ margin: "0", flex: "2 1 460px", fontSize: "19px" }}>{t.b2}</p>
        </div>
      </section>
      <SiteFooter />
    </NvRoot>
  );
}
