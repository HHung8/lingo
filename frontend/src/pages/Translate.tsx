import { Link, Navigate } from "react-router-dom";
import { useLang } from "../useLang";
import Translator from "../components/Translator";
import Head from "../components/Head";

export default function Translate() {
    const meta = useLang();
    if (meta.code !== "ja") return <Navigate to="/ja" replace />;
    return (
        <> <Link to="/ja/path" className="mb-4 inline-block font-bold text-[var(--acc)]">← Lộ trình</Link>
            <Head title="Dịch Nhật ↔ Việt" sub="Nhập câu bất kỳ để dịch, xem cách đọc hiragana và nghe phát âm." />
            <Translator />
        </>
    )
}
