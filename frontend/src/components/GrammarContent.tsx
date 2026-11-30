type GrammarSection = {
  label: string;
  lines: string[];
};

type GrammarBlock = {
  title: string;
  subtitle: string;
  sections: GrammarSection[];
  body: string[];
};

const sectionLabels = [
  "Ý nghĩa",
  "Dùng để",
  "Cấu trúc",
  "Ví dụ",
  "Lưu ý",
  "Lưu ý quan trọng",
  "Phân biệt",
  "So sánh",
  "Cách trả lời",
  "Một số cách dùng của の",
];

const labelPattern = new RegExp(
  `^\\s*(${sectionLabels.map((label) => label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\s*[:：]\\s*(.*)$`,
  "i",
);

function parseContent(content: string): { intro: string[]; blocks: GrammarBlock[] } {
  const intro: string[] = [];
  const blocks: GrammarBlock[] = [];
  let block: GrammarBlock | undefined;
  let section: GrammarSection | undefined;

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    const heading = line.match(/^\d+[.)]\s+(.+)$/);
    if (heading) {
      block = { title: heading[1], subtitle: "", sections: [], body: [] };
      blocks.push(block);
      section = undefined;
      continue;
    }

    if (!block) {
      intro.push(rawLine);
      continue;
    }

    const subtitle = line.match(/^Ngữ pháp\s+\d+\s*(.*)$/i);
    if (subtitle) {
      block.subtitle = subtitle[1];
      continue;
    }

    const labeled = line.match(labelPattern);
    if (labeled) {
      section = { label: labeled[1], lines: labeled[2] ? [labeled[2]] : [] };
      block.sections.push(section);
    } else if (section) {
      section.lines.push(rawLine);
    } else {
      block.body.push(rawLine);
    }
  }

  return { intro, blocks };
}

function Lines({ lines, examples = false }: { lines: string[]; examples?: boolean }) {
  const items = lines.filter((line) => line.trim());
  if (items.length === 0) return null;

  return (
    <div className="grid gap-2">
      {items.map((line, index) => {
        const text = line.trim().replace(/^[-•]\s*/, "");
        const pair = text.split(/\t+|\s{2,}/, 2);
        const isPair = pair.length === 2;
        const isList = /^[-•]\s*/.test(line.trim());

        if (isPair && examples) {
          return (
            <div key={index} className="grid gap-1 rounded-xl bg-[var(--card)]/70 px-3 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-4">
              <span className="font-semibold">{pair[0]}</span>
              <span className="text-[var(--mut)]">{pair[1]}</span>
            </div>
          );
        }

        return isList ? (
          <div key={index} className="flex gap-2">
            <span className="text-[var(--acc)]" aria-hidden="true">•</span>
            <span>{text}</span>
          </div>
        ) : (
          <p key={index} className="whitespace-pre-wrap">{line}</p>
        );
      })}
    </div>
  );
}

function sectionStyle(label: string) {
  if (/cấu trúc/i.test(label)) return "border-[var(--acc)] bg-[var(--acc)]/10";
  if (/ví dụ/i.test(label)) return "border-[var(--ok)] bg-[var(--okbg)]";
  if (/lưu ý/i.test(label)) return "border-amber-500 bg-amber-500/10";
  if (/phân biệt|so sánh/i.test(label)) return "border-violet-500 bg-violet-500/10";
  return "border-sky-500 bg-sky-500/10";
}

export default function GrammarContent({ content }: { content: string }) {
  const { intro, blocks } = parseContent(content);

  if (blocks.length === 0) {
    return <div className="whitespace-pre-wrap">{content}</div>;
  }

  return (
    <div className="grid gap-5">
      {intro.some((line) => line.trim()) && (
        <div className="whitespace-pre-wrap text-[var(--mut)]">{intro.join("\n")}</div>
      )}
      {blocks.map((block, index) => (
        <section key={index} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)]">
          <header className="flex items-start gap-3 border-b border-[var(--line)] bg-[var(--card)] px-4 py-4 sm:px-5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--acc)] text-sm font-bold text-[var(--onacc)]">
              {index + 1}
            </span>
            <div className="min-w-0">
              <h2 className="font-[var(--disp)] text-xl font-bold leading-snug">{block.title}</h2>
              {block.subtitle && (
                <span className="mt-1 inline-block rounded-full bg-[var(--acc)]/10 px-2.5 py-0.5 text-xs font-bold text-[var(--acc)]">
                  {block.subtitle}
                </span>
              )}
            </div>
          </header>
          <div className="grid gap-3 p-3 sm:p-4">
            {block.body.some((line) => line.trim()) && (
              <div className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-3">
                <Lines lines={block.body} />
              </div>
            )}
            {block.sections.map((item, sectionIndex) => (
              <div key={sectionIndex} className={`rounded-xl border-l-4 p-3 sm:p-4 ${sectionStyle(item.label)}`}>
                <h3 className="mb-2 text-sm font-bold">{item.label}</h3>
                <Lines lines={item.lines} examples={/ví dụ/i.test(item.label)} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
