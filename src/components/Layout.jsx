import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import CartDrawer from "./CartDrawer.jsx";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // لينك بهاشتاج (زي "المقاسات" في الفوتر): روح للقسم نفسه مش لأول الصفحة.
    if (hash) {
      const id = hash.slice(1);
      const t = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

// أقسام الصفحة بتطلع تدريجياً وانت بتنزل لتحت. الكلاس بيتضاف من الجافاسكريبت
// بس، فلو الجافاسكريبت أو الـ observer مشتغلش، الصفحة بتفضل باينة عادي.
function Reveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;
    const els = Array.from(document.querySelectorAll("main .sec, main .hero-full"));
    els.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

export default function Layout() {
  return (
    <>
      <a className="skip" href="#main">{"روح للمحتوى"}</a>
      <ScrollToTop />
      <Reveal />
      <Header />
      <main id="main">
        <Suspense fallback={<p className="page-fallback">{"لحظة…"}</p>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
