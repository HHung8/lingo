export const INTERVALS = [1, 3, 7, 14, 30]; // số ngày chờ theo từng hộp
export const MASTERED_BOX = INTERVALS.length - 1;

export type SrsItem = { box: number; due: string }; // due: YYYY-MM-DD theo giờ máy

export function addDays(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00`);
  d.setDate(d.getDate() + n);
  return d.toLocaleDateString("sv-SE");
}

export function reviewItem(item: SrsItem | undefined, right: boolean, today: string): SrsItem {
  if (!right) return { box: 0, due: addDays(today, INTERVALS[0]) };
  if (!item) return { box: 1, due: addDays(today, INTERVALS[1]) }; // lần đầu gặp mà đúng
  if (item.due > today) return item; // chưa đến hạn thì không tính lên hộp
  const box = Math.min(item.box + 1, MASTERED_BOX);
  return { box, due: addDays(today, INTERVALS[box]) };
}

export function applyReview(srs: Record<string, SrsItem>, id: string, right: boolean, today: string) {
  const next = reviewItem(srs[id], right, today);
  return next === srs[id] ? srs : { ...srs, [id]: next };
}