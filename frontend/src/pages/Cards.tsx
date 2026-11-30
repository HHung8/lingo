import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Head from "../components/Head";
import { api } from "../api/client";
import type { Card, JlptLevel } from "../types";
import { useLang } from "../useLang";
import { useAccount } from "../auth/AccountContext";

const JLPT_LEVELS: { level: JlptLevel; description: string }[] = [
  { level: "N5", description: "Kanji cơ bản" },
  { level: "N4", description: "Kanji sơ cấp" },
  { level: "N3", description: "Kanji trung cấp" },
  { level: "N2", description: "Kanji trung cao" },
  { level: "N1", description: "Kanji nâng cao" },
];

export default function Cards() {
  const { level: levelParam } = useParams();
  const m = useLang();
  const { account, saveCards } = useAccount();
  const level = JLPT_LEVELS.find((item) => item.level === levelParam)?.level;
  const [deck, setDeck] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [known, setKnown] = useState(0);
  const [again, setAgain] = useState(0);

  useEffect(() => {
    if (m.code === "ja" && !level) return;
    let active = true;
    setLoading(true);
    setDeck([]);
    setI(0);
    setFlip(false);
    setKnown(0);
    setAgain(0);
    api.getDeck(m.code, m.code === "ja" ? level : undefined).then((nextDeck) => {
      if (active) setDeck(nextDeck);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [level, m.code]);

  if (m.code === "ja" && levelParam && !level) return <Navigate to="/ja/cards" replace />;
  if (m.code === "ja" && !levelParam) {
    return (
      <>
        <Head title="Kanji theo cấp độ JLPT" sub="Chọn cấp độ để mở bộ thẻ Kanji tương ứng." />
        <div className="grid gap-3">
          {JLPT_LEVELS.map(({ level: item, description }) => (
            <Link
              key={item}
              to={`/ja/cards/${item}`}
              className="flex items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-inherit no-underline transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] sm:px-5"
            >
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--bg)] font-[var(--disp)] text-xl font-extrabold">{item}</span>
                <div>
                  <b className="text-base">JLPT {item}</b>
                  <p className="mt-1 text-sm text-[var(--mut)]">{description}</p>
                </div>
              </div>
              <span className="text-lg font-bold text-[var(--acc)]" aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </>
    );
  }

  if (loading) return <p className="text-sm text-[var(--mut)]">Đang tải bộ thẻ...</p>;

  if (deck.length === 0 && m.code === "ja") {
    return (
      <>
        <Link to="/ja/cards" className="mb-4 inline-block font-bold text-[var(--acc)]">← Tất cả cấp độ Kanji</Link>
        <Head title={`Kanji JLPT ${level}`} sub="Cấp độ này hiện chưa có thẻ Kanji." />
        <p className="rounded-xl bg-[var(--bg)] p-4 text-sm text-[var(--mut)]">
          Chưa có dữ liệu Kanji cho JLPT {level}. Bộ Kanji hiện có được xếp vào N5.
        </p>
      </>
    );
  }
  if (deck.length === 0) return <p className="text-sm text-[var(--mut)]">Chưa có thẻ để ôn.</p>;

  const answer = (ok: boolean) => {
    const nextKnown = known + (ok ? 1 : 0);
    const nextAgain = again + (ok ? 0 : 1);
    if (i === deck.length - 1) saveCards(m.code, deck.length, nextKnown);
    setKnown(nextKnown);
    setAgain(nextAgain);
    setI(i + 1);
    setFlip(false);
  };
  const restart = () => { setI(0); setKnown(0); setAgain(0); setFlip(false); };
  const deckTitle = m.code === "ja" ? `Kanji JLPT ${level}` : m.deckTitle;

  if (i >= deck.length) {
    return (
      <>
        {m.code === "ja" && <Link to="/ja/cards" className="mb-4 inline-block font-bold text-[var(--acc)]">← Tất cả cấp độ Kanji</Link>}
        <Head title="Xong rồi!" sub={`Bạn đã ôn hết bộ ${deckTitle} hôm nay.`} />
        <div className="max-w-2xl rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm sm:p-8">
          <p className="text-4xl font-bold leading-tight text-[var(--acc)]">{known} / {deck.length}</p>
          <p className="mt-2 mb-5 text-sm text-[var(--mut)]">chữ đã nhớ. {again} chữ cần ôn lại.</p>
          {!account && <p className="mb-4 text-sm text-[var(--mut)]">Đăng nhập để lưu kết quả học tập.</p>}
          <button
            className="min-h-12 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-6 font-bold text-[var(--onacc)] transition-opacity motion-reduce:transition-none hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
            onClick={restart}
          >
            Ôn lại từ đầu
          </button>
        </div>
      </>
    );
  }

  const d = deck[i];
  return (
    <>
      {m.code === "ja" && <Link to="/ja/cards" className="mb-4 inline-block font-bold text-[var(--acc)]">← Tất cả cấp độ Kanji</Link>}
      <Head title={deckTitle} sub={`Thẻ ${i + 1} trên ${deck.length}`} />
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-[var(--line)]" role="progressbar" aria-label="Tiến độ ôn thẻ" aria-valuemin={0} aria-valuemax={deck.length} aria-valuenow={i}>
        <div className="h-full rounded-full bg-[var(--acc)] transition-[width] motion-reduce:transition-none" style={{ width: `${Math.round((i / deck.length) * 100)}%` }} />
      </div>
      <button
        className="flex min-h-[380px] w-full cursor-pointer flex-col items-center justify-center gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-7 text-center shadow-sm transition-colors motion-reduce:transition-none hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
        onClick={() => setFlip(!flip)}
        aria-label="Lật thẻ"
      >
        {flip ? (
          <>
            <p className="text-2xl font-bold">{d.meaning}</p>
            <p className="text-sm text-[var(--mut)]">{d.reading}</p>
            <p className="mt-3.5 font-[var(--disp)] text-[22px]">{d.ex}</p>
            <p className="text-sm text-[var(--mut)]">{d.tr}</p>
          </>
        ) : (
          <>
            <p className={`font-[var(--disp)] font-extrabold leading-none ${
              m.code === "en" ? "text-4xl sm:text-[3.5rem]" : "text-[7.5rem] sm:text-[9.375rem]"
            }`}>
              {d.front}
            </p>
            <p className="text-sm text-[var(--mut)]">{m.cardHint}</p>
          </>
        )}
      </button>
      <div className="mt-4 flex gap-3.5">
        <button
          className="min-h-12 flex-1 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-5 font-bold transition-colors motion-reduce:transition-none hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
          onClick={() => answer(false)}
        >
          Chưa nhớ
        </button>
        <button
          className="min-h-12 flex-1 cursor-pointer rounded-xl border border-[var(--acc)] bg-[var(--acc)] px-5 font-bold text-[var(--onacc)] transition-opacity motion-reduce:transition-none hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
          onClick={() => answer(true)}
        >
          Đã nhớ
        </button>
      </div>
    </>
  );
}
