import { Badge } from "@/components/arc/badge/badge";
import data from "@/content/publications.yml";
import { useT } from "@/i18n";

type Text = string | { en: string; zh: string };

type Pub = {
  id: string;
  tag: string;
  title: Text;
  authors: Text;
  conference_short?: Text;
  ccf?: string;
  conference: Text;
  pdf?: string;
  code?: string;
  slides?: string;
  page?: string;
  bibtex?: string;
  notes?: string;
};

// The homepage uses `compact`: one row per paper, the venue tag in a left gutter like the news dates,
// and the links on the author line. The Publications page keeps the full venue line.
export function PublicationList({ items = data.main as Pub[], legend = true, compact = false }: { items?: Pub[]; legend?: boolean; compact?: boolean }) {
  const t = useT();
  const L = (v: Text) => (typeof v === "string" ? v : t(v));
  const links = (p: Pub) => (
    <>
      {p.pdf && <a href={p.pdf} target="_blank" rel="noopener">{t({ en: "Paper", zh: "论文" })}</a>}
      {p.code && <a href={p.code} target="_blank" rel="noopener">{t({ en: "Code", zh: "代码" })}</a>}
      {p.slides && <a href={p.slides} target="_blank" rel="noopener">{t({ en: "Slides", zh: "幻灯片" })}</a>}
      {p.page && <a href={p.page} target="_blank" rel="noopener">{t({ en: "Project", zh: "项目主页" })}</a>}
      {p.bibtex && <a href={p.bibtex} target="_blank" rel="noopener">BibTeX</a>}
      {p.notes && <span>{p.notes}</span>}
    </>
  );
  const hasLinks = (p: Pub) => Boolean(p.pdf || p.code || p.slides || p.page || p.bibtex || p.notes);
  const title = (p: Pub) => (p.pdf ? <a href={p.pdf} target="_blank" rel="noopener">{L(p.title)}</a> : L(p.title));

  if (compact) {
    return (
      <>
        {legend && <p className="legend"><sup>#</sup> {t({ en: "Corresponding author", zh: "通讯作者" })}</p>}
        <ol className="pubs compact">
          {items.map((p) => (
            <li key={p.id} id={p.id} className="pub">
              {/* The a/b suffix only tells same-venue papers apart in the research map. */}
              <p className="pub-tag" title={L(p.conference)}>
                <span>{p.tag.replace(/[a-z]$/, "")}</span>
                {p.ccf && <span className="pub-ccf">{p.ccf}</span>}
              </p>
              <div>
                <p className="pub-title">{title(p)}</p>
                <p className="pub-authors">
                  <span dangerouslySetInnerHTML={{ __html: L(p.authors) }} />
                  {hasLinks(p) && <span className="pub-links-inline">{links(p)}</span>}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </>
    );
  }

  return (
    <>
      {legend && <p className="legend"><sup>#</sup> {t({ en: "Corresponding author", zh: "通讯作者" })}</p>}
      <ol className="pubs">
        {items.map((p) => (
          <li key={p.id} id={p.id} className="pub">
            <p className="pub-title">{title(p)}</p>
            {/* Author strings carry <strong> and <sup> from the site's own data file. */}
            <p className="pub-authors" dangerouslySetInnerHTML={{ __html: L(p.authors) }} />
            <p className="pub-venue">
              {p.conference_short && <Badge key={L(p.conference_short)} size="sm" tone="info">{L(p.conference_short)}</Badge>}
              {p.ccf && <Badge size="sm" outline>{p.ccf}</Badge>}
              <span>{L(p.conference)}</span>
            </p>
            {hasLinks(p) && <p className="pub-links">{links(p)}</p>}
          </li>
        ))}
      </ol>
    </>
  );
}
