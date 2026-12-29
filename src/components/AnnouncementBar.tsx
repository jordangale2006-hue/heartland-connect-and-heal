import { SCHEDULING_URL } from "@/lib/booking";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { X } from "lucide-react";

const STORAGE_KEY = "heartland-iowa-announcement-dismissed";

const AnnouncementBar = () => {
  const [dismissed, setDismissed] = useState(true);
  const { pathname } = useLocation();

  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(STORAGE_KEY) === "true");
    } catch {
      setDismissed(false);
    }
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // ignore storage errors
    }
  };

  // Keep the crisis page focused on crisis resources — no marketing banner
  if (dismissed || pathname.startsWith("/crisis")) return null;

  return (
    <div
      role="banner"
      className="bg-accent text-accent-foreground px-4 py-2.5 text-center text-sm relative"
    >
      <div className="container-narrow mx-auto flex items-center justify-center gap-3">
        <p className="leading-snug">
          <span className="font-semibold">New:</span>{" "}
          Now accepting Iowa patients — Medicare, Aetna, Cigna & self-pay.{" "}
          <a href={SCHEDULING_URL}
            className="font-semibold underline underline-offset-2 hover:text-white/90"
          >
            Book now
          </a>
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="shrink-0 p-1 rounded hover:bg-white/20 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default AnnouncementBar;
