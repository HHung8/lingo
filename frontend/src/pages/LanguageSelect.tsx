import { useNavigate } from "react-router-dom";
import { ACTIVE_LANGUAGES } from "../data/content";
import { setLanguagePreference } from "../languagePreference";

export default function LanguageSelect() {
  const navigate = useNavigate();

  const chooseLanguage = (lang: (typeof ACTIVE_LANGUAGES)[number]["code"]) => {
    setLanguagePreference(lang);
    navigate(`/${lang}`, { replace: true });
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[var(--bg)] px-4 py-10 font-[var(--font-body)] text-[var(--ink)]">
      <section className="w-full max-w-2xl">
        <p className="mb-2 text-sm font-bold uppercase tracking-wide text-[var(--acc)]">Lingo</p>
        <h1 className="text-3xl font-extrabold sm:text-4xl">Bạn muốn học ngôn ngữ nào?</h1>
        <p className="mt-2 text-[var(--mut)]">Hiện tại chỉ hỗ trợ học tiếng Nhật. Tiếng Anh sẽ được bổ sung sau.</p>
        <div className="mt-6 grid gap-4">
          {ACTIVE_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => chooseLanguage(lang.code)}
              className="flex min-h-36 cursor-pointer items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 text-left transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)]"
            >
              <span
                aria-hidden="true"
                className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[var(--acc)] font-[var(--disp)] text-3xl font-bold text-[var(--onacc)]"
              >
                {lang.logo}
              </span>
              <span>
                <span className="block text-lg font-bold">{lang.native}</span>
                <span className="mt-1 block text-sm text-[var(--mut)]">{lang.level}</span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
