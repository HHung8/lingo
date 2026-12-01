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

type LineGroup =
  | { type: "table"; key: number; rows: string[][] }
  | { type: "line"; key: number; line: string };

const tableHeaderLabels = new Set([
  "từ",
  "tiếng nhật",
  "nghĩa",
  "hiragana",
  "cách đọc",
  "số lượng",
  "số lần",
  "dạng",
  "cấu trúc",
  "ví dụ",
  "loại từ",
  "mẫu câu",
  "ý nghĩa",
  "cách dùng",
  "vị trí",
  "trợ từ",
  "chức năng",
  "khoảng",
  "thời gian",
  "đơn vị",
  "stt",
  "từ tiếng nhật",
  "từ chỉ vị trí",
]);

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
  const groups: LineGroup[] = [];

  for (let index = 0; index < items.length;) {
    const cells = items[index].trim().split(/\t+/).map((cell) => cell.trim());
    if (cells.length >= 2) {
      const rows = [cells];
      let nextIndex = index + 1;
      while (nextIndex < items.length) {
        const nextCells = items[nextIndex].trim().split(/\t+/).map((cell) => cell.trim());
        if (nextCells.length !== cells.length) break;
        rows.push(nextCells);
        nextIndex += 1;
      }
      if (rows.length >= 2) {
        groups.push({ type: "table", key: index, rows });
        index = nextIndex;
        continue;
      }
    }

    groups.push({ type: "line", key: index, line: items[index] });
    index += 1;
  }

  return (
    <div className="grid gap-2">
      {groups.map((group) => {
        if (group.type === "table") {
          const hasHeader = group.rows[0].every((cell) => tableHeaderLabels.has(cell.toLocaleLowerCase()));
          const rows = hasHeader ? group.rows.slice(1) : group.rows;
          return (
            <div key={group.key} className="overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--card)]">
              <table className="w-full border-collapse text-left text-sm">
                {hasHeader && (
                  <thead className="bg-[var(--line)]/60 text-[var(--ink)]">
                    <tr>
                      {group.rows[0].map((cell, index) => (
                        <th key={index} scope="col" className="border-b border-[var(--line)] px-3 py-2 font-bold sm:px-4">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                )}
                <tbody>
                  {rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="odd:bg-[var(--bg)]/50">
                      {row.map((cell, cellIndex) => cellIndex === 0 && !hasHeader ? (
                        <th key={cellIndex} scope="row" className="border-b border-r border-[var(--line)] px-3 py-2 font-semibold sm:px-4">
                          {cell}
                        </th>
                      ) : (
                        <td key={cellIndex} className="border-b border-r border-[var(--line)] px-3 py-2 last:border-r-0 sm:px-4">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        const { line } = group;
        const text = line.trim().replace(/^[-•]\s*/, "");
        const pair = text.split(/\t+|\s{2,}/, 2);
        const isPair = pair.length === 2;
        const isList = /^[-•]\s*/.test(line.trim());

        if (isPair && examples) {
          return (
            <div key={group.key} className="grid gap-1 rounded-xl bg-[var(--card)]/70 px-3 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-4">
              <span className="font-semibold">{pair[0]}</span>
              <span className="text-[var(--mut)]">{pair[1]}</span>
            </div>
          );
        }

        return isList ? (
          <div key={group.key} className="flex gap-2">
            <span className="text-[var(--acc)]" aria-hidden="true">•</span>
            <span>{text}</span>
          </div>
        ) : (
          <p key={group.key} className="whitespace-pre-wrap">{line}</p>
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
