import { N3_KANJI_STROKE_PATHS } from "../data/jlpt/kanjiStrokePathsN3";
import KanjiStrokeAnimation from "./KanjiStrokeAnimation";

export default function N3KanjiStrokeAnimation({ kanji }: { kanji: string }) {
  const paths = N3_KANJI_STROKE_PATHS[kanji];
  if (!paths) throw new Error(`Thiếu dữ liệu thứ tự nét N3 cho Kanji ${kanji}`);

  return <KanjiStrokeAnimation kanji={kanji} paths={paths} />;
}
