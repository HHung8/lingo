import { N1_KANJI_STROKE_PATHS } from "../data/jlpt/kanjiStrokePathsN1";
import KanjiStrokeAnimation from "./KanjiStrokeAnimation";

export default function N1KanjiStrokeAnimation({ kanji }: { kanji: string }) {
  const paths = N1_KANJI_STROKE_PATHS[kanji];
  if (!paths) throw new Error(`Thiếu dữ liệu thứ tự nét N1 cho Kanji ${kanji}`);

  return <KanjiStrokeAnimation kanji={kanji} paths={paths} />;
}
