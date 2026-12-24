import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import api from "../lib/api";

// Fire-and-forget visitor tracking for public pages.
// Skips admin routes and avoids logging the same path repeatedly
// within 30 minutes in the same browser session. Never blocks the UI.
function VisitTracker() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    if (path.startsWith("/admin")) return;

    try {
      const key = `visit-logged:${path}`;
      const last = Number(sessionStorage.getItem(key) || 0);
      if (Date.now() - last < 30 * 60 * 1000) return;
      sessionStorage.setItem(key, String(Date.now()));
    } catch {
      // sessionStorage unavailable: still log once per navigation
    }

    api
      .post("/visits", { path, referrer: document.referrer || null })
      .catch(() => {});
  }, [location.pathname]);

  return null;
}

export default VisitTracker;
