import { fireworks } from "./fireworks";

function element<T extends HTMLElement = HTMLElement>(id: string) {
  return document.getElementById(id) as T;
}

const scene = element("top");
const switcher = element("switcher");
const pickup = element<HTMLButtonElement>("pickup");
const instructions = element<HTMLDialogElement>("instructions");
const sound = element("sound");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

let timer = 0;
function say(text: string) {
  element("message").textContent = text;
  clearTimeout(timer);
  timer = window.setTimeout(() => { element("message").textContent = ""; }, 3200);
}

let audio: AudioContext | undefined;
function chime(...notes: number[]) {
  if (!audio || sound.getAttribute("aria-pressed") !== "true") return;
  const context = audio;
  notes.forEach((frequency, i) => {
    const wave = context.createOscillator();
    const volume = context.createGain();
    const start = context.currentTime + i * .085;
    wave.type = "square";
    wave.frequency.value = frequency;
    volume.gain.setValueAtTime(.035, start);
    volume.gain.exponentialRampToValueAtTime(.0001, start + .24);
    wave.connect(volume).connect(context.destination);
    wave.start(start);
    wave.stop(start + .25);
  });
}
sound.onclick = async () => {
  const on = sound.getAttribute("aria-pressed") !== "true";
  if (on) {
    try {
      audio ??= new AudioContext();
      await audio.resume();
    } catch {
      say("当前浏览器无法开启声音");
      return;
    }
  }
  sound.title = on ? "关闭声音" : "开启声音";
  sound.setAttribute("aria-label", sound.title);
  sound.setAttribute("aria-pressed", String(on));
  chime(523, 659, 784);
};

const clues = ["云边", "火车上方", "橘猫头顶", "湖边", "电脑旁"];
const total = clues.length;
let coins = 0;
let night = false;
let unlocked = false;
try {
  const save = JSON.parse(localStorage.getItem("sangmu.valley") || "{}");
  if (Number.isInteger(save.coins) && save.coins >= 0 && save.coins <= total) coins = save.coins;
  unlocked = coins === total || save.unlocked === true;
  night = unlocked && save.night === true;
} catch {}

function sync() {
  element("score").textContent = coins + "/" + total;
  element("hint").setAttribute("aria-label", `已收集 ${coins} 枚金币，${coins === total ? "切换昼夜" : "查看提示"}`);
  pickup.hidden = coins === total;
  pickup.dataset.step = String(coins);
  element("start").textContent = coins === total ? "再玩一次" : coins ? "继续寻宝" : "开始寻宝";
  element("night").textContent = unlocked ? "星空山谷" : `星空 · ${coins}/${total}`;
  element("night").setAttribute("aria-pressed", String(night));
  element("day").setAttribute("aria-pressed", String(!night));
  scene.classList.toggle("night", night);
  document.documentElement.dataset.sky = night ? "night" : "day";
  document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", night ? "dark" : "light");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", night ? "#060648" : "#119efa");
  for (const layer of scene.querySelectorAll(".world")) {
    layer.setAttribute("aria-hidden", String(layer.classList.contains("dark") !== night));
  }
  try {
    localStorage.setItem("sangmu.valley", JSON.stringify({coins, night, unlocked}));
  } catch {}
}

function prepareScene(dark: boolean) {
  const selector = dark ? ".world.dark" : ".world:not(.dark)";
  let layer = scene.querySelector<HTMLPictureElement>(selector);
  if (!layer) {
    const template = element<HTMLTemplateElement>(dark ? "scene-night" : "scene-day");
    layer = template.content.querySelector("picture")!.cloneNode(true) as HTMLPictureElement;
    layer.setAttribute("aria-hidden", "true");
    scene.prepend(layer);
  }
  return layer.querySelector("img")!;
}

let change = 0;
async function light(dark: boolean) {
  const request = ++change;
  const image = prepareScene(dark);
  try {
    await image.decode();
  } catch {
    if (request !== change) return;
    image.parentElement?.remove();
    // 直接打开已解锁的夜景时，页面还没有白天的底图。
    if (dark && !scene.querySelector(".world")) {
      prepareScene(false);
      night = false;
      sync();
    }
    say(dark ? "夜景加载失败，请在切换主题里重试" : "日景加载失败，请在切换主题里重试");
    return;
  }
  if (request !== change) return;
  night = dark;
  sync();
}
sync();
if (night) void light(true);

const burst = fireworks(scene);
function celebrate(x: number, y: number) {
  if (night && !reduced.matches) {
    burst(x, y);
    chime(1047, 1319, 1568);
  }
}
scene.addEventListener("click", event => {
  if ((event.target as Element).closest("a,button,header,dialog")) return;
  const rect = scene.getBoundingClientRect();
  celebrate((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
});

function hint() {
  say(`第 ${coins + 1} 枚金币在${clues[coins]}，点一下试试！`);
  if (!reduced.matches) pickup.animate([{scale: 1}, {scale: 1.6}, {scale: 1}], {duration: 500, iterations: 2});
}
element("hint").onclick = () => coins === total ? void light(!night) : hint();
element("day").onclick = () => { switcher.focus(); void light(false); };
element("night").onclick = () => {
  switcher.focus();
  if (unlocked) void light(true);
  else say(`还差 ${total - coins} 枚金币就能点亮星空，下一枚在${clues[coins]}`);
};

function collect() {
  if (coins >= total) return;
  if (!reduced.matches) {
    const token = pickup.querySelector("svg")!.cloneNode(true) as SVGElement;
    const from = pickup.getBoundingClientRect();
    const to = element("score").getBoundingClientRect();
    token.style.cssText = `position:fixed;pointer-events:none;width:36px;left:${from.x + 11}px;top:${from.y + 11}px;z-index:5`;
    document.body.append(token);
    const flight = token.animate([
      { transform: "translateY(0)" },
      { transform: "translateY(-42px) rotateY(180deg)", offset: .25 },
      { transform: `translate(${to.x - from.x - 40}px,${to.y - from.y - 15}px) scale(.55)` },
    ], { duration: 540, easing: "ease-in" });
    flight.onfinish = () => token.remove();
  }
  coins++;
  element("message").textContent = "";
  if (coins === total - 1) prepareScene(true);
  if (coins === total) {
    unlocked = true;
    chime(523, 659, 784, 1047, 1319, 1568);
    say(reduced.matches ? "金币集齐！已解锁星空山谷" : "星空已点亮，点一下天空放烟花！");
    element("hint").focus({preventScroll:true});
    void light(true).then(() => {
      window.setTimeout(() => celebrate(.58, .22), 800);
      window.setTimeout(() => celebrate(.34, .16), 1190);
    });
  } else {
    chime(660, 988);
  }
  sync();
}
pickup.onclick = collect;

const phrases = ["我是桑木。这里的七件作品，都能在下面找到。", "我当过调酒师，现在写代码。", "试试摸摸旁边的橘猫。"];
let line = 0;
element("coder").onclick = () => { chime(440, 554); say(phrases[line++ % phrases.length]); };
element("cat").onclick = () => {
  chime(784, 1047, 932);
  element("cat").classList.add("happy");
  setTimeout(() => element("cat").classList.remove("happy"), 1400);
  say(coins === total ? "喵，陪我再看一会儿星星吧。" : `喵！去${clues[coins]}找找。`);
};

element("help").onclick = () => instructions.showModal();
element("support").onclick = () => element<HTMLDialogElement>("thanks").showModal();
for (const dialog of document.querySelectorAll("dialog")) {
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  };
}
element("start").onclick = () => {
  instructions.close();
  if (coins === total) {
    coins = 0;
    void light(false);
  }
  pickup.focus({preventScroll:true});
  hint();
};
