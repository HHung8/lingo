// import type { Unit } from "../../game/sentenceData";
import { Unit } from "../game/sentenceData";


export default function UnitsView({ units }: { units: Unit[] }) {
  return (
    <>
      {units.map((u, i) =>
        u.ruby ? (
          <ruby key={i}>
            {u.text}
            <rt className="text-[0.5em] font-normal text-[var(--mut)]">{u.ruby}</rt>
          </ruby>
        ) : (
          <span key={i}>{u.text}</span>
        ),
      )}
    </>
  );
}