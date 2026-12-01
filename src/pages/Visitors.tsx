import { useEffect, useRef } from "react";
import { useT } from "@/i18n";

const SRC = "https://mapmyvisitors.com/map.js?d=w5sJvatzL3GJIwhotI1_Lx1_HbH6CVeNwqvVV0x4nsM&cl=ffffff&w=a";

/** Load the MapMyVisitors script into `el`. The script counts the visit and inserts the map right after its own tag. */
function useMapScript() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || document.getElementById("mapmyvisitors")) return;
    const s = document.createElement("script");
    s.id = "mapmyvisitors";
    s.src = SRC;
    s.async = true;
    el.appendChild(s);
  }, []);
  return box;
}

/** The visible visitor map on the homepage. */
export function Visitors() {
  const t = useT();
  const box = useMapScript();
  return (
    <section aria-labelledby="visitors">
      <h2 id="visitors">{t({ en: "Visitors", zh: "访客" })}</h2>
      <div ref={box} className="visitors" />
    </section>
  );
}

/** The same counter on the other pages, with the map kept off screen. */
export function VisitorCounter() {
  const box = useMapScript();
  return (
    <div
      ref={box}
      aria-hidden="true"
      style={{ position: "absolute", left: -10000, top: 0, width: 1, height: 1, overflow: "hidden" }}
    />
  );
}
