"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Preloader from "./Preloader";

export default function GlobalPreloader() {
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const isComingSoon = pathname === "/coming-soon";

  useEffect(() => {
    if (isComingSoon) {
      setLoading(true);
      return;
    }

    // On the homepage, keep the preloader active until the 3D Hero Globe is loaded & rendered
    if (pathname === "/") {
      let dismissed = false;
      const finish = () => {
        if (dismissed) return;
        dismissed = true;
        setTimeout(() => setLoading(false), 150);
      };

      window.addEventListener("vl-hero-ready", finish, { once: true });
      // Safety fallback in case WebGL is unavailable or slow
      const fallbackTimer = setTimeout(finish, 6000);

      return () => {
        window.removeEventListener("vl-hero-ready", finish);
        clearTimeout(fallbackTimer);
      };
    }

    const handleLoad = () => {
      setTimeout(() => setLoading(false), 600);
    };

    if (document.readyState === "complete") {
      const timer = setTimeout(() => setLoading(false), 600);
      return () => clearTimeout(timer);
    } else {
      window.addEventListener("load", handleLoad);
      const timer = setTimeout(() => setLoading(false), 2500);
      return () => {
        window.removeEventListener("load", handleLoad);
        clearTimeout(timer);
      };
    }
  }, [isComingSoon, pathname]);

  return <Preloader loading={loading} isComingSoon={isComingSoon} />;
}
