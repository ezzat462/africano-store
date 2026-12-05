import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  return (
    <>
      <a className="skip" href="#main">{"روح للمحتوى"}</a>
      <ScrollToTop />
      <Header />
      <main id="main">
        <Suspense fallback={<p className="page-fallback">{"لحظة…"}</p>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
