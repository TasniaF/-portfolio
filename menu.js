const menu = [["about","Intro"],["experiences","Experiences"],["projects","Projects"],["design","Design"],
  ["research","Research"],["presentations","Presentations"],["leadership","Leadership"],
  ["recognition","Recognition"],["extramurals","Extramurals"],["resume","Resume"]];
const current = location.pathname.split("/").pop().replace(".html", "");
const side = document.createElement("aside");
side.id = "side";
menu.forEach(([file, name]) => {
  const link = document.createElement("a");
  link.href = file + ".html";
  link.textContent = name;
  if (file === current) link.className = "active";
  side.appendChild(link);
});
document.body.appendChild(side);
const style = document.createElement("style");
style.textContent = `
#side{position:fixed;left:24px;top:170px;display:flex;flex-direction:column;gap:4px;font-size:14px}
#side a{text-decoration:none;padding:1px 10px;border-radius:20px;opacity:.7}
#side a.active{background:#fff;color:#111;opacity:1;font-weight:600}
main{margin-left:max(230px,calc(50% - 360px))}
@media(max-width:700px){#side{position:static;flex-direction:row;flex-wrap:wrap;padding:0 16px}main{margin-left:auto}}`;
document.head.appendChild(style);