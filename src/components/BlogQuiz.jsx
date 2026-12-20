// src/components/BlogQuiz.jsx — लेख के नीचे 5 सवालों का क्विज़ (owner, 20 Dec 2026).
// The widget lives on the Smart Health API (apps/api/assets/web-quiz.js in repo
// nadi-vaidya-smart-health-app). Login = Nadi Vaidya app account (mobile + PIN); ₹2 per right answer,
// one quiz a day on this site; these rupees work only for the online consultation.
// The quiz hides itself when an article has no questions yet.
import { useEffect, useRef } from "react";

const API = "https://nadi-vaidya-api.onrender.com";
let loading = null;
function loadWidget() {
  if (window.NvQuiz) return Promise.resolve(window.NvQuiz);
  if (!loading)
    loading = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `${API}/web-quiz.js`;
      s.async = true;
      s.onload = () => resolve(window.NvQuiz);
      s.onerror = () => {
        loading = null;
        reject(new Error("quiz widget not loaded"));
      };
      document.body.appendChild(s);
    });
  return loading;
}

export default function BlogQuiz({ slug, site = "clinic" }) {
  const ref = useRef(null);
  useEffect(() => {
    let off = false;
    loadWidget()
      .then((q) => {
        if (!off && q && ref.current) q.mount(ref.current, { site, slug });
      })
      .catch(() => {});
    return () => {
      off = true;
    };
  }, [slug, site]);
  return <div ref={ref} className="nv-quiz-slot" />;
}
