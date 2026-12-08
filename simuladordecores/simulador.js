/* ============================================================
   COLOR VELOZ STUDIO — simulador.js
   Paleta oficial agrupada por família + quarto que "pinta" ao vivo
   + leque de tons + foto do ambiente + abertura direta no ChatGPT.
   Nada rola a página sozinho.
   ============================================================ */

const velozPalette = [
  {
    category: "Brancos e Neutros",
    colors: [
      { name: "Algodão Egípcio", hex: "#efeff0" },
      { name: "Branco Neve", hex: "#ebebeb" },
      { name: "Branco Gelo", hex: "#bebebe" },
      { name: "Gelo Seco", hex: "#dcdad7" },
      { name: "Pérola", hex: "#eee7d4" },
      { name: "Cinza Prata", hex: "#e0ddd3" },
      { name: "Palha", hex: "#d9d4c6" },
      { name: "Areia", hex: "#d7cbbd" },
      { name: "Areia do Araguaia", hex: "#ded6c0" },
      { name: "Cinza Neutro", hex: "#94918a" },
      { name: "Cinza Médio", hex: "#8b8b96" },
      { name: "Cinza Bronze", hex: "#b8b6b1" },
      { name: "Cinza Histórico", hex: "#7e807f" },
      { name: "Cinza Iluminado", hex: "#8cadc2" },
      { name: "Chuvisco", hex: "#a4aea7" },
      { name: "Aroma de Orvalho", hex: "#b8b5bb" },
      { name: "Viúva Negra", hex: "#bab9ba" },
      { name: "Renda Sicília", hex: "#969192" },
      { name: "Preto", hex: "#2e2e2d" }
    ]
  },
  {
    category: "Beges e Marrons",
    colors: [
      { name: "Cipó Seco", hex: "#bab1a3" },
      { name: "Castanha", hex: "#c9c0ae" },
      { name: "Camurça", hex: "#a69a85" },
      { name: "Palhoça do Norte", hex: "#856e43" },
      { name: "Cerrado", hex: "#87755d" },
      { name: "Casca de Amendoim", hex: "#92804b" },
      { name: "Amêndoa", hex: "#9e7e49" },
      { name: "Ocre Escuro", hex: "#b5965f" },
      { name: "Concreto", hex: "#80795c" },
      { name: "Meio Amargo", hex: "#7e5e50" },
      { name: "Marbom Absoluto", hex: "#434d32" }
    ]
  },
  {
    category: "Amarelos",
    colors: [
      { name: "Marfim", hex: "#f0ebc3" },
      { name: "Ipê Amarelo", hex: "#fef19c" },
      { name: "Amarelo Canário", hex: "#f0e372" },
      { name: "Margarida", hex: "#eccf5a" },
      { name: "Amarelo Ouro", hex: "#eec439" },
      { name: "El Royale", hex: "#f2ce5c" }
    ]
  },
  {
    category: "Laranjas",
    colors: [
      { name: "Damasco", hex: "#eabd81" },
      { name: "Pêssego", hex: "#e3b794" },
      { name: "Salmão", hex: "#dfb59a" },
      { name: "Tijolo Queimado", hex: "#986846" },
      { name: "Cerâmica Natural", hex: "#e3682b" },
      { name: "Fortaleza de Pedra", hex: "#a65d39" },
      { name: "Cerâmica", hex: "#692b1d" }
    ]
  },
  {
    category: "Vermelhos e Rosas",
    colors: [
      { name: "Rosa Bebê", hex: "#e89ba4" },
      { name: "Rosa Pálido", hex: "#eed1df" },
      { name: "Leveza", hex: "#df8dae" },
      { name: "Amora", hex: "#dfa097" },
      { name: "Vermelho Veneza", hex: "#d2786f" },
      { name: "Vermelho Rubi", hex: "#b4535e" },
      { name: "Licor Framboesa", hex: "#a54a4f" },
      { name: "Peroba", hex: "#cc9e9d" },
      { name: "Rosa Plissê", hex: "#bd93b2" }
    ]
  },
  {
    category: "Lilases",
    colors: [
      { name: "Azaléia", hex: "#cca1ba" },
      { name: "Lilás", hex: "#dcb7c7" },
      { name: "Lavanda", hex: "#967d93" },
      { name: "Rosa Açai", hex: "#806675" },
      { name: "Licor de Alfazema", hex: "#8aaef2" },
      { name: "Lilás Plenitude", hex: "#7899d6" }
    ]
  },
  {
    category: "Verdes",
    colors: [
      { name: "Cristal", hex: "#b1c3b2" },
      { name: "Chuva de Granizo", hex: "#c1d1ba" },
      { name: "Hortelã Selvagem", hex: "#b4d0a9" },
      { name: "Verde Limão", hex: "#b0d588" },
      { name: "Verde Angra", hex: "#99ad6e" },
      { name: "Verde Malva", hex: "#c3dcca" },
      { name: "Verde Malva", hex: "#5e8d98" },
      { name: "Verde Floresta", hex: "#3e7e60" },
      { name: "Verde Astral", hex: "#709ba6" },
      { name: "Verde Paisagem", hex: "#739ea8" },
      { name: "Verde Piscina", hex: "#a8c4bf" },
      { name: "Verde Aruana", hex: "#77aba8" },
      { name: "Lago Pesqueiro", hex: "#cde7dc" },
      { name: "Verde Norte", hex: "#cde7dc" }
    ]
  },
  {
    category: "Azuis",
    colors: [
      { name: "Safira", hex: "#c4dfe2" },
      { name: "Azul Fofura", hex: "#94d9f8" },
      { name: "Azul Céu", hex: "#c0d6e6" },
      { name: "Azul Celeste", hex: "#5092c2" },
      { name: "Azul Jeans", hex: "#80b1db" },
      { name: "Jeans Novo", hex: "#b1bdc9" },
      { name: "Jeans Novo", hex: "#8f9cbb" },
      { name: "Azul Tritom", hex: "#6b8391" },
      { name: "Superfície Lunar", hex: "#738c8c" },
      { name: "Azul Oceano", hex: "#466290" },
      { name: "Azul Oceano", hex: "#0986b1" },
      { name: "Azul Leal", hex: "#214182" },
      { name: "Verde Costeiro", hex: "#45bedf" },
      { name: "Chuva de Granizo", hex: "#6d769d" }
    ]
  }
];

/* ---------- Utilidades ---------- */
const $ = (sel) => document.querySelector(sel);
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function hexToRgb(hex) {
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16)
  };
}
function getLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

/* ---------- Estado ---------- */
const allColors = [];
velozPalette.forEach((group, gi) =>
  group.colors.forEach((c, ci) => {
    c.group = gi;
    c.id = gi + "-" + ci;
    c.lum = getLuminance(c.hex);
    allColors.push(c);
  })
);

let selectedColor = velozPalette[0].colors[0];
let currentGeneratedPrompt = "";
let filterGroup = "all";
let query = "";
let cardEls = new Map();
let fanGroup = -1;
let wallColor = null;
let paintTimer;
let photoBlobPromise = null;
let photoUrl = null;

/* ---------- Elementos ---------- */
const page = $("#colorVelozPage");
const container = $("#colorsContainer");
const chipsEl = $("#familyChips");
const searchEl = $("#colorSearch");
const emptyEl = $("#emptyState");
const roomEl = $("#room");
const wallBase = $("#wallBase");
const wallFresh = $("#wallFresh");
const canvasPanel = $("#canvasPanel");
const fanEl = $("#fan");

/* ---------- Chips de família ---------- */
function renderChips() {
  chipsEl.innerHTML = "";
  const make = (key, label, dot) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (filterGroup === key ? " active" : "");
    b.setAttribute("role", "tab");
    b.dataset.key = key;
    if (dot) {
      const i = document.createElement("i");
      i.className = "dot";
      i.style.setProperty("--dot", dot);
      b.appendChild(i);
    }
    b.appendChild(document.createTextNode(label));
    b.onclick = () => {
      filterGroup = key;
      chipsEl.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.key === String(key)));
      chipsEl.scrollTo({ left: b.offsetLeft - (chipsEl.clientWidth - b.offsetWidth) / 2, behavior: REDUCED ? "auto" : "smooth" });
      renderGrid();
    };
    chipsEl.appendChild(b);
  };
  make("all", "Todas", null);
  velozPalette.forEach((g, gi) => make(gi, g.category, g.colors[Math.floor(g.colors.length / 2)].hex));
}

/* ---------- Contador animado ---------- */
let counterFrame;
function tweenCounter(to) {
  const el = $("#colorsCounterTotal");
  const from = parseInt(el.dataset.v || "0", 10);
  el.dataset.v = to;
  cancelAnimationFrame(counterFrame);
  const label = (n) => n + (n === 1 ? " cor" : " cores");
  if (REDUCED || from === to) { el.textContent = label(to); return; }
  const start = performance.now();
  const step = (t) => {
    const p = Math.min(1, (t - start) / 450);
    el.textContent = label(Math.round(from + (to - from) * p));
    if (p < 1) counterFrame = requestAnimationFrame(step);
  };
  counterFrame = requestAnimationFrame(step);
}

/* ---------- Grade agrupada ---------- */
function renderGrid() {
  container.innerHTML = "";
  cardEls = new Map();
  const q = norm(query.trim());
  let shown = 0;

  velozPalette.forEach((group, gi) => {
    if (filterGroup !== "all" && filterGroup !== gi) return;
    const list = group.colors.filter((c) => !q || norm(c.name).includes(q));
    if (!list.length) return;

    const title = document.createElement("div");
    title.className = "color-group-title";
    title.textContent = group.category;
    container.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "color-group-grid";

    list.forEach((color) => {
      const card = document.createElement("div");
      card.className = "color-item-modern" + (color.id === selectedColor.id ? " selected" : "");
      card.style.setProperty("--i", Math.min(shown, 40));
      card.title = color.name;
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.onclick = (e) => setColor(color, { card, event: e });
      card.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setColor(color, { card });
        }
      };

      const swatch = document.createElement("div");
      swatch.className = "color-swatch";
      swatch.style.backgroundColor = color.hex;
      swatch.dataset.hex = color.hex;
      swatch.style.setProperty("--tone", color.lum > 0.6 ? "#000" : "#fff");
      swatch.innerHTML =
        '<div class="color-check"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg></div>';

      const name = document.createElement("span");
      name.className = "color-meta-name";
      name.textContent = color.name;

      card.appendChild(swatch);
      card.appendChild(name);
      grid.appendChild(card);
      cardEls.set(color.id, card);
      shown++;
    });
    container.appendChild(grid);
  });

  emptyEl.hidden = shown > 0;
  container.hidden = shown === 0;
  container.scrollTop = 0;
  tweenCounter(shown);
}

/* ---------- Pintar a parede (roller) ---------- */
function paintWall(hex, instant) {
  if (wallColor === null || instant || REDUCED) {
    wallBase.style.backgroundColor = hex;
    wallFresh.style.backgroundColor = hex;
    wallColor = hex;
    return;
  }
  wallBase.style.backgroundColor = wallColor;
  wallFresh.style.backgroundColor = hex;
  roomEl.classList.remove("painting");
  void roomEl.offsetWidth; // reinicia a animação
  roomEl.classList.add("painting");
  clearTimeout(paintTimer);
  paintTimer = setTimeout(() => {
    wallBase.style.backgroundColor = hex;
    roomEl.classList.remove("painting");
  }, 760);
  wallColor = hex;
}

/* ---------- Leque de tons (mesma família, do claro ao escuro) ---------- */
function renderFan() {
  const group = velozPalette[selectedColor.group];

  if (fanGroup === selectedColor.group) {
    fanEl.querySelectorAll(".fan-item").forEach((b) => b.classList.toggle("selected", b.dataset.id === selectedColor.id));
    return;
  }
  fanGroup = selectedColor.group;
  $("#fanFamily").textContent = group.category + " · " + group.colors.length + " tons";

  const sorted = [...group.colors].sort((a, b) => b.lum - a.lum);
  const n = sorted.length;
  const step = n > 1 ? Math.min(15, 84 / (n - 1)) : 0;
  fanEl.innerHTML = "";

  sorted.forEach((c, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "fan-item" + (c.id === selectedColor.id ? " selected" : "");
    b.dataset.id = c.id;
    b.title = c.name + " · " + c.hex.toUpperCase();
    b.setAttribute("aria-label", c.name);
    b.style.setProperty("--c", c.hex);
    b.style.setProperty("--i", i);
    b.style.setProperty("--a", ((i - (n - 1) / 2) * step).toFixed(1) + "deg");
    b.onclick = () => setColor(c, { card: cardEls.get(c.id) });
    fanEl.appendChild(b);
  });

  const items = fanEl.querySelectorAll(".fan-item");
  const open = () => {
    items.forEach((b) => b.classList.add("open"));
    setTimeout(() => items.forEach((b) => b.classList.add("settled")), 700 + n * 22);
  };
  REDUCED ? open() : requestAnimationFrame(() => requestAnimationFrame(open));
}

/* ---------- Seleção de cor (sem rolar a página) ---------- */
function setColor(color, opts = {}) {
  const prev = selectedColor;
  selectedColor = color;

  const prevCard = cardEls.get(prev.id);
  if (prevCard) prevCard.classList.remove("selected");
  const card = opts.card || cardEls.get(color.id);
  if (card) {
    card.classList.add("selected");
    if (opts.event && !REDUCED) {
      const sw = card.querySelector(".color-swatch");
      const r = sw.getBoundingClientRect();
      const dot = document.createElement("span");
      dot.className = "ripple";
      dot.style.left = opts.event.clientX - r.left + "px";
      dot.style.top = opts.event.clientY - r.top + "px";
      sw.appendChild(dot);
      setTimeout(() => dot.remove(), 700);
    }
  }

  page.style.setProperty("--cor", color.hex);
  paintWall(color.hex);

  canvasPanel.style.backgroundColor = color.hex;
  canvasPanel.classList.remove("pulse");
  void canvasPanel.offsetWidth;
  canvasPanel.classList.add("pulse");
  canvasPanel.classList.toggle("on-light", color.lum > 0.6);

  const rgb = hexToRgb(color.hex);
  $("#statusColorIndicator").style.backgroundColor = color.hex;
  const nameEl = $("#displayColorName");
  nameEl.textContent = color.name;
  $("#displayColorHex").textContent = color.hex.toUpperCase();
  $("#displayColorRgb").textContent = rgb.r + ", " + rgb.g + ", " + rgb.b;
  document.querySelector(".status-text-meta").classList.remove("text-swap");
  void nameEl.offsetWidth;
  document.querySelector(".status-text-meta").classList.add("text-swap");

  $("#photoChipName").textContent = color.name;
  $("#mcName").textContent = color.name;
  $("#mcHex").textContent = color.hex.toUpperCase();
  $("#mcDot").style.backgroundColor = color.hex;

  renderFan();
  updatePromptText();
  // Importante: nenhum scrollIntoView aqui. A página só rola se a pessoa rolar.
}

/* ---------- Prompt ---------- */
function updatePromptText() {
  const rgb = hexToRgb(selectedColor.hex);
  currentGeneratedPrompt = `Aja como um especialista em visualização arquitetônica e edição fotorealista.
Na imagem que vou enviar a seguir, identifique exclusivamente as superfícies de parede principais e aplique a cor oficial da marca Tintas Veloz (Nome: ${selectedColor.name}, HEX: ${selectedColor.hex}, RGB: ${rgb.r}, ${rgb.g}, ${rgb.b}).

Utilize exatamente os valores informados, sem qualquer ajuste, interpretação ou variação de tonalidade.

Preserve integralmente:
- iluminação natural e artificial
- sombras e oclusão de luz
- textura da alvenaria ou acabamento existente

A aplicação deve respeitar limites físicos reais da parede (quinas, portas, janelas), sem invadir móveis ou objetos.
Mantenha a imagem original como base absoluta e altere apenas a cor da parede com acabamento acetinado realista.`;
}

/* ---------- Foto do ambiente ---------- */
const photoInput = $("#photoInput");
const dropzone = $("#dropzone");
const photoPreview = $("#photoPreview");

function photoToPngBlob(img) {
  return new Promise((resolve, reject) => {
    const max = 1600;
    const s = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const cv = document.createElement("canvas");
    cv.width = Math.round(img.naturalWidth * s);
    cv.height = Math.round(img.naturalHeight * s);
    cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
    cv.toBlob((b) => (b ? resolve(b) : reject(new Error("png"))), "image/png");
  });
}

function setPhotoUI(hasPhoto) {
  dropzone.hidden = hasPhoto;
  photoPreview.hidden = !hasPhoto;
  $("#btnChatGPTLabel").textContent = hasPhoto ? "Simular com a minha foto" : "Simular no ChatGPT";
  $("#actionHint").textContent = hasPhoto
    ? "A foto vai copiada: quando o ChatGPT abrir, é só colar (Ctrl+V, ou toque e segure → Colar) e enviar."
    : "Ao abrir a IA, anexe a foto da sua parede na conversa e envie — a cor já estará descrita.";
}

function handleFile(file) {
  if (!file || !file.type.startsWith("image/")) {
    showToast("Escolha um arquivo de imagem (JPG, PNG...).");
    return;
  }
  if (file.size > 25 * 1024 * 1024) {
    showToast("A foto é muito grande. Use uma de até 25 MB.");
    return;
  }
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    $("#photoImg").src = photoUrl;
    photoBlobPromise = photoToPngBlob(img);
    photoBlobPromise.catch(() => {});
    setPhotoUI(true);
  };
  img.onerror = () => showToast("Não consegui abrir essa imagem. Tente outra.");
  img.src = photoUrl;
}

function clearPhoto() {
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = null;
  photoBlobPromise = null;
  photoInput.value = "";
  setPhotoUI(false);
}

photoInput.addEventListener("change", () => handleFile(photoInput.files[0]));
$("#photoRemove").addEventListener("click", clearPhoto);
dropzone.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); photoInput.click(); }
});
["dragenter", "dragover"].forEach((ev) =>
  dropzone.addEventListener(ev, (e) => { e.preventDefault(); dropzone.classList.add("drag"); })
);
["dragleave", "drop"].forEach((ev) =>
  dropzone.addEventListener(ev, (e) => { e.preventDefault(); dropzone.classList.remove("drag"); })
);
dropzone.addEventListener("drop", (e) => handleFile(e.dataTransfer.files[0]));
document.addEventListener("paste", (e) => {
  if (e.target && /input|textarea/i.test(e.target.tagName)) return;
  const item = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith("image/"));
  if (item) handleFile(item.getAsFile());
});

/* ---------- Ações ---------- */
function copyText(text) {
  try { return navigator.clipboard.writeText(text); } catch (e) { return Promise.reject(e); }
}

function openChatGPT() {
  const url = "https://chatgpt.com/?q=" + encodeURIComponent(currentGeneratedPrompt);

  // 1) Copia a foto (se houver) ainda dentro do clique, para o navegador permitir.
  let photoCopy = null;
  if (photoBlobPromise && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
    try {
      photoCopy = navigator.clipboard.write([new ClipboardItem({ "image/png": photoBlobPromise })]);
    } catch (e) { photoCopy = null; }
  }

  // 2) Abre o chat com o prompt (síncrono, para não ser bloqueado como pop-up).
  const win = window.open(url, "_blank");
  if (!win) showToast("O navegador bloqueou a nova aba. Permita pop-ups para este site.");

  // 3) Avisa o que fazer em seguida.
  if (photoCopy) {
    photoCopy
      .then(() => showToast("Foto copiada! No ChatGPT, cole com Ctrl+V (ou toque e segure → Colar)."))
      .catch(() => {
        copyText(currentGeneratedPrompt).catch(() => {});
        showToast("ChatGPT aberto com a cor pronta. Anexe a foto da sua parede e envie.");
      });
  } else {
    copyText(currentGeneratedPrompt).catch(() => {});
    showToast(photoBlobPromise
      ? "ChatGPT aberto com a cor pronta. Seu navegador não copia fotos: anexe-a no chat."
      : "ChatGPT aberto com a cor pronta. Agora anexe a foto da sua parede e envie.");
  }
}

function copyHex() {
  copyText(selectedColor.hex.toUpperCase())
    .then(() => showToast(selectedColor.name + " (" + selectedColor.hex.toUpperCase() + ") copiada."))
    .catch(() => showToast("Não foi possível copiar. Código: " + selectedColor.hex.toUpperCase()));
}
$("#copyHexBtn").addEventListener("click", copyHex);

/* ---------- Aviso flutuante (toast) ---------- */
let toastTimeout;
function showToast(message) {
  let toast = document.getElementById("velozToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "velozToast";
    toast.className = "veloz-toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 4200);
}

/* ---------- Efeitos: revelar ao rolar, inclinação do quarto, barra do celular ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || REDUCED) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }),
    { threshold: 0, rootMargin: "0px 0px -6% 0px" }
  );
  els.forEach((el) => io.observe(el));
}

function initRoomTilt() {
  if (REDUCED || !window.matchMedia("(hover: hover)").matches) return;
  roomEl.addEventListener("pointermove", (e) => {
    const r = roomEl.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    roomEl.style.transform = `perspective(800px) rotateY(${(x * 6).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(2)}deg)`;
  });
  roomEl.addEventListener("pointerleave", () => { roomEl.style.transform = ""; });
}

function initMobileBar() {
  const bar = $("#mobileCta");
  const btn = $("#btnChatGPT");
  const card = document.querySelector(".color-card-main");
  if (!("IntersectionObserver" in window)) { bar.classList.add("show"); return; }
  let btnVisible = false;
  let cardVisible = false;
  const update = () => bar.classList.toggle("show", cardVisible && !btnVisible);
  new IntersectionObserver((en) => { btnVisible = en[0].isIntersecting; update(); }, { rootMargin: "0px 0px -84px 0px" }).observe(btn);
  new IntersectionObserver((en) => { cardVisible = en[0].isIntersecting; update(); }, { threshold: 0 }).observe(card);
}

/* ---------- Famílias: setas, arrastar com o mouse e deslizar com o dedo ---------- */
function initChips() {
  const wrap = $("#chipsWrap");
  const behavior = REDUCED ? "auto" : "smooth";
  const upd = () => {
    const max = chipsEl.scrollWidth - chipsEl.clientWidth;
    wrap.classList.toggle("at-start", chipsEl.scrollLeft <= 2);
    wrap.classList.toggle("at-end", chipsEl.scrollLeft >= max - 2);
  };
  chipsEl.addEventListener("scroll", upd, { passive: true });
  window.addEventListener("resize", upd);
  $("#chipsPrev").addEventListener("click", () => chipsEl.scrollBy({ left: -Math.max(180, chipsEl.clientWidth * 0.7), behavior }));
  $("#chipsNext").addEventListener("click", () => chipsEl.scrollBy({ left: Math.max(180, chipsEl.clientWidth * 0.7), behavior }));

  let down = false, moved = false, sx = 0, sl = 0;
  chipsEl.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; moved = false; sx = e.clientX; sl = chipsEl.scrollLeft;
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 5) { moved = true; chipsEl.classList.add("dragging"); }
    if (moved) chipsEl.scrollLeft = sl - dx;
  });
  window.addEventListener("pointerup", () => { down = false; chipsEl.classList.remove("dragging"); });
  chipsEl.addEventListener("click", (e) => {
    if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; }
  }, true);

  upd();
  setTimeout(upd, 350);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(upd);
}

/* ---------- Inicialização ---------- */
window.addEventListener("DOMContentLoaded", () => {
  renderChips();
  renderGrid();
  setColor(selectedColor); // sem scroll, sem foco
  paintWall(selectedColor.hex, true);
  setPhotoUI(false);
  initReveal();
  initRoomTilt();
  initMobileBar();
  initChips();

  let debounce;
  searchEl.addEventListener("input", () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => { query = searchEl.value; renderGrid(); }, 140);
  });
});