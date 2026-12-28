import { games } from "./games.js";

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const gameLink = (game, className, text) => {
  const a = el("a", className, text);
  a.href = `${game.id}/`;
  return a;
};

// 上部バーの時計
const clock = document.getElementById("clock");
const tick = () => {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = now.toLocaleString("ja-JP", {
    weekday: "short",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
tick();
setInterval(tick, 10_000);

// 技術メモ（BaroqueEngine/notes。/notes/ に置かれる）
const notes = { href: "notes/", text: "notes 技術メモ" };

// エディタ: 行番号つきの README。ゲーム名と技術メモの行はリンクにする
const readme = document.getElementById("readme");
const lines = [
  { cls: "md-h", text: "# BAROQUE ENGINE" },
  { text: "" },
  { cls: "md-dim", text: "ブラウザで遊べる小さなゲームと、技術メモを置いています。" },
  { text: "" },
  { cls: "md-h", text: "## Games" },
  { text: "" },
  ...games.map((game) => ({ game })),
  { text: "" },
  { cls: "md-h", text: "## Notes" },
  { text: "" },
  { notes: true },
  { text: "" },
  { cls: "md-dim", text: "<!-- release に push で追加 -->" },
];
for (const line of lines) {
  const li = el("li");
  if (line.notes) {
    const a = el("a", "md-link", notes.text);
    a.href = notes.href;
    li.append(el("span", "md-dim", "- "), a, el("span", "md-dim", ` (${notes.href})`));
  } else if (line.game) {
    li.append(el("span", "md-dim", "- "));
    li.append(gameLink(line.game, "md-link", `${line.game.title} ${line.game.subtitle}`));
    li.append(el("span", "md-dim", ` (${line.game.id}/)`));
  } else {
    li.append(el("span", line.cls, line.text || " "));
  }
  readme.append(li);
}
readme.lastElementChild.classList.add("is-cursor");
