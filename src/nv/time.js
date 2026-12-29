// src/nv/time.js — "आज OPD कहाँ है" और कैलेंडर हमेशा भारतीय समय (Asia/Kolkata) से।
import { isOpdDay } from "../data/clinics.js";

export const MH = ["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"];
export const ME = ["January","February","March","April","May","June","July","August","September","October","November","December"];
export const WH = ["रवि","सोम","मंगल","बुध","गुरु","शुक्र","शनि"];
export const WE = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

export const iso = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
/** अभी का भारतीय समय (Date की घड़ी IST पर सेट) */
export const ist = () => new Date(Date.now() + (330 + new Date().getTimezoneOffset()) * 60000);
/** 12:45 के बाद आज की OPD पूरी — अगला दिन */
export const firstDay = () => {
  const d = ist();
  const late = d.getHours() * 60 + d.getMinutes() >= 765;
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + (late ? 1 : 0));
};
export const nextFor = (place) => { const d = firstDay(); while (!isOpdDay(place, d)) d.setDate(d.getDate() + 1); return d; };
export const todayPlace = () => (isOpdDay("karnal", ist()) ? "karnal" : "vrindavan");
