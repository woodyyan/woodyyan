import { CategoryIcon } from "@/components/category-icon";
import type { SectionItem, SectionLink } from "@/content/site-content";

type SectionCardProps = {
  item: SectionItem;
};

function EntryLink({ link }: { link: SectionLink }) {
  const mark = <span className="status-mark" aria-hidden="true" />;

  if (!link.href) {
    return (
      <span className="work-entry work-entry--pending">
        {mark}
        {link.label}
        <span className="sr-only">（即将上线）</span>
      </span>
    );
  }

  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className="work-entry">
      {mark}
      {link.label}
      <span className="sr-only">（在新窗口打开）</span>
    </a>
  );
}

export function SectionCard({ item }: SectionCardProps) {
  const primary = item.links.find((link) => link.href);

  return (
    <div className={`work-row ${primary ? "work-row--linked" : "work-row--soon"}`}>
      <span className="work-index" aria-hidden="true">{item.index}</span>
      <span className="work-heading">
        <span className="work-category" title={item.category}>
          <CategoryIcon category={item.category} />
          <span className="sr-only">分类：{item.category}，</span>
        </span>
        <span className="work-copy">
          {primary ? (
            <a href={primary.href} target="_blank" rel="noopener noreferrer" className="work-title">
              {item.title}
              <span className="sr-only">（在新窗口打开）</span>
            </a>
          ) : (
            <span className="work-title">{item.title}</span>
          )}
          <span className="work-description">{item.description}</span>
        </span>
      </span>
      <span className="work-entries">
        {item.links.map((link) => <EntryLink key={link.label} link={link} />)}
      </span>
      <span className="work-arrow" aria-hidden="true">
        {primary ? (
          <svg className="link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
            <path d="M8 18 16 6M6 6h10v12" />
          </svg>
        ) : (
          <span>—</span>
        )}
      </span>
    </div>
  );
}
