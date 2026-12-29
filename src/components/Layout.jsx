import { Outlet, useLocation } from "react-router-dom";
import { TopBar, SiteFooter } from "../nv/parts.jsx";
import FloatingContactButtons from "./FloatingContactButtons.jsx";
import "../nv/legacy.css";

// नए डिज़ाइन (29 Dec 2026): ये चार पेज अपना header/footer ख़ुद दिखाते हैं (src/nv/pages)।
const OWN_LAYOUT = new Set(["/", "/karnal-clinic", "/vrindavan-clinic", "/appointment"]);

export default function Layout() {
  const { pathname } = useLocation();
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  if (OWN_LAYOUT.has(path)) return <Outlet />;
  // बाकी पेज (About, Dosha Quiz, Blog, Contact…): सामग्री वही, ऊपर-नीचे नया header और footer
  return (
    <>
      <TopBar />
      <main className="nv-legacy">
        <Outlet />
      </main>
      <SiteFooter chat />
      <FloatingContactButtons />
    </>
  );
}
