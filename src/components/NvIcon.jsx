// src/components/NvIcon.jsx
// पूरी साइट का एक ही आइकन-फ़ॉर्मेट (owner, 20 Dec 2026) — ऐप जैसा "Gold emblem":
// क्रीम गोल + सुनहरा घेरा + मरून Tabler line icon. कहीं भी emoji या पत्ती वाला आइकन न लगाएँ।
//   <NvIcon n="phone" />            → text/बटन के अंदर (font-size के अनुसार)
//   <NvIcon n="phone" size={52} />  → card का बड़ा आइकन
import {
  TbApple, TbArticle, TbAward, TbBan, TbBook, TbBooks, TbBowlSpoon, TbBrandFacebook,
  TbBrandInstagram, TbBrandWhatsapp, TbBrandYoutube, TbBriefcase, TbBuildingHospital,
  TbCalendar, TbCalendarEvent, TbChartBar, TbChartLine, TbCheck, TbClock, TbCup,
  TbDeviceTv, TbGrain, TbHeartHandshake, TbHeartbeat, TbHome, TbInbox, TbInfoCircle, TbLock,
  TbLogout, TbMail, TbMapPin, TbMenu2, TbMessageCircle, TbMilk, TbNotes, TbPencil, TbPepper,
  TbPhone, TbPlus, TbRefresh, TbSalad, TbSchool, TbSearch, TbSend, TbShoppingBag, TbSnowflake,
  TbSoup, TbStethoscope, TbSun, TbToolsKitchen2, TbTractor, TbUser, TbWalk, TbWheat, TbWorld,
  TbVideo, TbX, TbYoga, TbZzz,
} from "react-icons/tb";
import "./nvIcon.css";

const ICONS = {
  apple: TbApple, article: TbArticle, award: TbAward, ban: TbBan, book: TbBook, books: TbBooks,
  bowl: TbBowlSpoon, facebook: TbBrandFacebook, instagram: TbBrandInstagram,
  whatsapp: TbBrandWhatsapp, youtube: TbBrandYoutube, briefcase: TbBriefcase,
  clinic: TbBuildingHospital, calendar: TbCalendar, "calendar-event": TbCalendarEvent,
  "chart-bar": TbChartBar, "chart-line": TbChartLine, check: TbCheck, clock: TbClock, cup: TbCup,
  tv: TbDeviceTv, grain: TbGrain, "heart-handshake": TbHeartHandshake, heartbeat: TbHeartbeat,
  home: TbHome, inbox: TbInbox, info: TbInfoCircle, lock: TbLock, logout: TbLogout, mail: TbMail,
  "map-pin": TbMapPin, menu: TbMenu2, message: TbMessageCircle, milk: TbMilk, notes: TbNotes,
  pencil: TbPencil, pepper: TbPepper, phone: TbPhone, plus: TbPlus, refresh: TbRefresh,
  salad: TbSalad, school: TbSchool, search: TbSearch, send: TbSend, bag: TbShoppingBag,
  snowflake: TbSnowflake, soup: TbSoup, stethoscope: TbStethoscope, sun: TbSun,
  food: TbToolsKitchen2, tractor: TbTractor, user: TbUser, walk: TbWalk, wheat: TbWheat,
  video: TbVideo, world: TbWorld, x: TbX, yoga: TbYoga, sleep: TbZzz,
};

export default function NvIcon({ n, size, className = "" }) {
  const I = ICONS[n];
  if (!I) return null;
  return (
    <span
      className={`nv-ic ${className}`}
      style={size ? { "--nv-size": `${size}px` } : undefined}
      aria-hidden="true"
    >
      <I />
    </span>
  );
}
