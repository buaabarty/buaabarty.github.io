import { useEffect, useState } from "react";
import { useT } from "@/i18n";

// Ids of the section headings on the homepage, in page order.
const sections = [
  { id: "about", label: { en: "About me", zh: "个人简介" } },
  { id: "interests", label: { en: "Research", zh: "研究方向" } },
  { id: "news", label: { en: "News", zh: "动态" } },
  { id: "publications", label: { en: "Publications", zh: "论文" } },
  { id: "services", label: { en: "Services", zh: "学术服务" } },
];

/** On-page contents for the homepage side column. Marks the section being read. */
export function SectionNav() {
  const t = useT();
  const [current, setCurrent] = useState(sections[0].id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // The last heading that has passed the reading line under the sticky header.
      let now = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= 140) now = s.id;
      }
      // At the bottom of the page the last section may never reach the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) now = sections[sections.length - 1].id;
      setCurrent(now);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav className="section-nav" aria-label={t({ en: "On this page", zh: "本页内容" })}>
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={current === s.id ? "location" : undefined}>{t(s.label)}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
