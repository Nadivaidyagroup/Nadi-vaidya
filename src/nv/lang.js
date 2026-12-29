// src/nv/lang.js — हिंदी/English: हर पेज पर एक ही बटन, चुनी भाषा localStorage "nv-lang" में याद रहती है।
import { useSyncExternalStore } from "react";

export const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
export const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };

let en = get("nv-lang") === "en";
const subs = new Set();
const sub = (f) => { subs.add(f); return () => subs.delete(f); };

export function useLang() {
  const isEn = useSyncExternalStore(sub, () => en, () => false);
  return {
    en: isEn,
    lang: isEn ? "en" : "hi",
    L: (hi, eng) => (isEn ? eng : hi),
    flip: () => { en = !en; put("nv-lang", en ? "en" : "hi"); subs.forEach((f) => f()); },
  };
}
