import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

const Layout = ({ children }) => {
  const router = useRouter();
  const [isViewerLoggedIn, setIsViewerLoggedIn] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }
    setIsViewerLoggedIn(document.cookie.includes("viewer_token="));
  }, [router.asPath]);

  const onViewerLogout = () => {
    document.cookie = "viewer_token=; Path=/; Max-Age=0; SameSite=Lax";
    setIsViewerLoggedIn(false);
    router.push("/");
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav">
          <Link href="/" className="brand">Northstar Blog</Link>
          <nav className="nav-links">
            <Link href="/about" className="nav-link">About</Link>
            <Link href="/contact" className="nav-link">Contact</Link>
            {!isViewerLoggedIn && (
              <Link href="/viewer-login" className="nav-link nav-link-accent">Viewer Login</Link>
            )}
            {isViewerLoggedIn && (
              <button type="button" className="nav-link nav-btn" onClick={onViewerLogout}>
                Viewer Logout
              </button>
            )}
          </nav>
        </div>
      </header>
      <main className="container main-content">{children}</main>
      <footer className="site-footer">
        <div className="container footer-row">
          <p>Built with MERN + Next.js SEO rendering</p>
          <p className="footer-soft">Fast pages, clean structure, production-ready metadata.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
