const log = document.getElementById("log");
const form = document.getElementById("form");
const cmd = document.getElementById("cmd");
const term = document.getElementById("term");

const PROFILE = {
  name: "مصطفى",
  title: "مهندس واجهات & مطوّر إبداعي",
  location: "القاهرة، مصر",
  email: "mostafa.dev@example.com",
  github: "github.com/mostafa",
  bio: "أحوّل الأفكار إلى تجارب ويب سريعة وجذّابة. أحب الترميز النظيف والتصميم الهادف.",
  skills: [
    { name: "HTML / CSS", bar: 95 },
    { name: "JavaScript", bar: 88 },
    { name: "React", bar: 80 },
    { name: "Tailwind / Sass", bar: 85 },
    { name: "Node.js", bar: 70 },
    { name: "Git / GitHub", bar: 90 },
  ],
  projects: [
    { n: "dev-portfolio", d: "موقع شخصي بأسلوب الترمينال" },
    { n: "task-flow", d: "لوحة مهام تفاعلية بـ React" },
    { n: "weather-cli", d: "أداة طقس لسطر الأوامر" },
    { n: "ui-lab", d: "مكتبة مكوّنات واجهات مخصّصة" },
  ],
};

const BANNER = [
  "   __  __  ____  ____  _   _  ____  _____",
  "  |  \\/  ||_   _|/ ___|| | | |/ ___||_   _|",
  "  | |\\/| |  | |  \\___ \\| |_| |\\___ \\  | |",
  "  | |  | |  | |   ___) |  _  | ___) | | |",
  "  |_|  |_|  |_|  |____/|_| |_||____/  |_|",
].join("\n");

const typed = [
  "sudo apt update",
  "git status",
  "whoami",
  "ls -la",
  "neofetch",
  "cat about.md",
  "help",
];

const defs = {
  about: () => `مرحبًا، أنا <span class="c-acid">${PROFILE.name}</span> — ${PROFILE.title}.
${PROFILE.bio}
الموقع: <span class="c-orng">${PROFILE.location}</span>

> "التعليمات البرمجية التي تكتبها اليوم هي القرارات التي تفتخر بها غدًا."`,
  skills: () => {
    const rows = PROFILE.skills
      .map((s) => {
        const filled = Math.round((s.bar / 100) * 20);
        const bar = "█".repeat(filled) + "░".repeat(20 - filled);
        return `  <span class="c-blue">${s.name.padEnd(15)}</span> ${bar} <span class="c-orng">${s.bar}%</span>`;
      })
      .join("\n");
    return `المهارات التقنية:\n${rows}`;
  },
  projects: () => {
    const rows = PROFILE.projects
      .map((p, i) => `  <span class="c-pink">▸</span> <span class="c-acid">${p.n}</span> <span class="c-dim">—</span> ${p.d} `)
      .join("\n");
    return `<span class="c-blue">المشاريع (ls ./projects):</span>\n${rows}`;
  },
  contact: () => `طرق التواصل:
  <span class="c-dim">✉</span> البريد:   <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>
  <span class="c-dim">🐙</span> جيت هاب: <a href="https://${PROFILE.github}" target="_blank" rel="noopener">${PROFILE.github}</a>`,
  whoami: () => `guest — زائر على محطة <span class="c-acid">${PROFILE.name}</span> ✦`,
  sudo: () => `<span class="c-pink">!</span> صلاحية sudo محجوزة لـ <span class="c-acid">${PROFILE.name}</span> فقط`,
  uptime: () => `أعمار الخدمات: portfolio منذ <span class="c-acid">${Math.floor(Math.random() * 900) + 100} يومًا</span> ✨`,
  date: () => `اليوم: ${new Date().toLocaleDateString("ar-EG", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}`,
  help: () => `الأوامر المتاحة:
  <span class="c-acid">about</span>     نبذة تعريفية
  <span class="c-acid">skills</span>    المهارات مع نسب الإتقان
  <span class="c-acid">projects</span> المشاريع
  <span class="c-acid">contact</span>  طرق التواصل
  <span class="c-acid">whoami</span>   من أنت
  <span class="c-acid">sudo</span>     جرّبها
  <span class="c-acid">uptime</span>   مدة التشغيل
  <span class="c-acid">date</span>     التاريخ
  <span class="c-acid">clear</span>    مسح الشاشة
  <span class="c-acid">help</span>     هذه القائمة`,
  clear: () => { log.innerHTML = ""; return null; },
  ls: () => `about  skills  projects  contact  resume.pdf  README.md`,
  cat: () => `<span class="c-pink">محتوى</span> الملف: استخدم <span class="c-acid">about</span> أو <span class="c-acid">skills</span> لقراءة الأقسام.`,
};

const KNOWN = Object.keys(defs);

function print(html, cls = "line") {
  if (html === null) return;
  const div = document.createElement("div");
  div.className = cls;
  div.innerHTML = html;
  log.appendChild(div);
  term.scrollTop = term.scrollHeight;
}

function echo(raw) {
  const div = document.createElement("div");
  div.className = "line cmdecho";
  div.innerHTML = `<span class="ps1">mostafa@dev</span><span class="ps2"> ❯</span> ${raw}`;
  log.appendChild(div);
  term.scrollTop = term.scrollHeight;
}

function run(raw) {
  const value = raw.trim();
  if (!value) return;
  echo(value);
  const key = value.toLowerCase().split(" ")[0];
  if (defs[key]) print(defs[key]());
  else if (key === "help") { /* handled above */ }
  else print(`<span class="c-pink">zsh:</span> command not found: ${value}\nاكتب <span class="c-acid">help</span> لعرض الأوامر.`);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  run(cmd.value);
  cmd.value = "";
  cmd.focus();
});

cmd.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    e.preventDefault();
    const val = cmd.value.trim().toLowerCase();
    if (!val) return;
    const match = KNOWN.find((k) => k.startsWith(val));
    if (match) cmd.value = match;
  }
});

function typewriter(lines, i, li) {
  if (i < lines.length) {
    const div = document.createElement("div");
    div.className = "line banner";
    div.textContent = lines[i];
    log.appendChild(div);
    li.push(div);
    setTimeout(() => typewriter(lines, i + 1, li), 60);
    term.scrollTop = term.scrollHeight;
  } else {
    print(`   <span class="c-dim">تجربة تفاعلية بأسلوب الترمينال.</span>`);
    print(BANNER, "line banner");
    print(`<span class="c-acid">username:</span> ${PROFILE.name}  <span class="c-acid">role:</span> ${PROFILE.title}`);
    print(`<span class="c-dim">اكتب <span class="c-acid">help</span> للبدء، أو اضغط Enter لرؤية أوامر جاهزة.</span>\n`);
    bootDemo(0);
  }
}

function bootDemo(i) {
  if (i < typed.length) {
    echo(typed[i]);
    setTimeout(() => bootDemo(i + 1), 250);
  } else {
    cmd.removeAttribute("disabled");
    cmd.focus();
  }
}

const bannerLines = BANNER.split("\n");
const li = [];
for (let i = 0; i < bannerLines.length; i++) {
  const div = document.createElement("div");
  div.className = "line banner";
  div.textContent = bannerLines[i];
  log.appendChild(div);
  li.push(div);
}
li.forEach((d, idx) => {
  setTimeout(() => { d.classList.add("show"); term.scrollTop = term.scrollHeight; }, idx * 70);
});
setTimeout(() => {
  print(`   <span class="c-dim">تجربة تفاعلية بأسلوب الترمينال.</span>`);
  print(`<span class="c-acid">username:</span> ${PROFILE.name}  <span class="c-acid">role:</span> ${PROFILE.title}`);
  print(`<span class="c-dim">اكتب <span class="c-acid">help</span> للبدء، أو اضغط Enter لرؤية أوامر جاهزة.</span>\n`);
  bootDemo(0);
  cmd.removeAttribute("disabled");
  cmd.focus();
}, bannerLines.length * 70 + 300);

cmd.disabled = true;
