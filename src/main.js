import { games } from "./games.js";

// 新しいゲームから順に並べる
const list = document.getElementById("games");
for (const game of games.toReversed()) {
  const image = document.createElement("img");
  image.src = `shots/${game.id}.webp`;
  image.alt = "";
  image.width = 880;
  image.height = 495;

  const name = document.createElement("strong");
  name.textContent = game.subtitle;
  name.className = "label";

  const link = document.createElement("a");
  link.className = "box";
  link.href = `${game.id}/`;
  link.append(name, image);

  const item = document.createElement("li");
  item.append(link);
  list.append(item);
}
