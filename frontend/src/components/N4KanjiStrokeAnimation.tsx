import { N4_KANJI_STROKE_PATHS } from "../data/jlpt/kanjiStrokePathsN4";
import KanjiStrokeAnimation from "./KanjiStrokeAnimation";

export default function N4KanjiStrokeAnimation({ kanji }: { kanji: string }) {
  const paths = N4_KANJI_STROKE_PATHS[kanji];
  if (!paths) throw new Error(`Thiếu dữ liệu thứ tự nét N4 cho Kanji ${kanji}`);

  return <KanjiStrokeAnimation kanji={kanji} paths={paths} />;
}
