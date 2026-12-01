import { N2_KANJI_STROKE_PATHS } from "../data/jlpt/kanjiStrokePathsN2";
import KanjiStrokeAnimation from "./KanjiStrokeAnimation";

export default function N2KanjiStrokeAnimation({ kanji }: { kanji: string }) {
  const paths = N2_KANJI_STROKE_PATHS[kanji];
  if (!paths) throw new Error(`Thiếu dữ liệu thứ tự nét N2 cho Kanji ${kanji}`);

  return <KanjiStrokeAnimation kanji={kanji} paths={paths} />;
}
