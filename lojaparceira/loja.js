// ===================== ENCONTRE A LOJA MAIS PERTO DE VOCÊ =====================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, query, where, getDocs, orderBy } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAi3ieTVYxgSMw9IZUA40lfWUAiU9VYV7A",
    authDomain: "parceiro-veloz.firebaseapp.com",
    projectId: "parceiro-veloz",
    storageBucket: "parceiro-veloz.firebasestorage.app",
    messagingSenderId: "764705519045",
    appId: "1:764705519045:web:a49258558068734d8887ac"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const secao = document.getElementById('lojaProxima');
const stage = document.getElementById('lpStage');
const resultsList = document.getElementById('lp-results');
const cepInput = document.getElementById('lp-cep');
const cidadeInput = document.getElementById('lp-cidade');

const ICONE_ZAP = `
<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <circle cx="12" cy="12" r="12" fill="#00a651"/>
  <path transform="translate(4.2 4.2) scale(.65)" fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
</svg>`;

function esc(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
}

function normalizar(texto) {
    return String(texto ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().trim();
}

const ehCelular = () => window.matchMedia('(max-width: 900px)').matches;

function subirSecao() {
    if (!secao) return;
    requestAnimationFrame(() => secao.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}

function setExpandido(aberto) {
    if (!stage) return;
    stage.classList.toggle('is-expanded', aberto);
    toggleBuscaBtn.setAttribute('aria-expanded', aberto);
    acaoEl.textContent = aberto ? 'Fechar' : 'Alterar';
}

function modoCompacto(termo) {
    termoEl.textContent = termo;
    if (stage) stage.classList.add('is-buscou');
    setExpandido(false);
    if (ehCelular()) {
        document.activeElement?.blur();
        subirSecao();
    }
}

function mensagem(titulo, texto) {
    resultsList.innerHTML = `
        <div class="lp-msg lp-msg-in">
            <h3>${esc(titulo)}</h3>
            ${texto ? `<p>${esc(texto)}</p>` : ""}
        </div>`;
}

function renderizarLista(snap) {
    resultsList.innerHTML = "";
    let k = 0;
    snap.forEach(docSnap => {
        const emp = docSnap.data();
        if (emp && emp.aparecerboolemn !== false) {
            renderizarCard(emp, k++);
        }
    });

    if (k === 0) {
        mensagem("📍 Nenhum parceiro Veloz encontrado", "Tente buscar por uma cidade vizinha ou verifique o CEP.");
    }

    resultsList.scrollTop = 0;
}

async function buscar(campo, valor, termo) {
    modoCompacto(termo);
    mensagem("Buscando parceiros...", "Localizando lojas na região selecionada.");

    try {
        const q = query(
            collection(db, "usuarios"),
            where(campo, "==", valor),
            orderBy("data_cadastro", "asc")
        );

        const snap = await getDocs(q);

        if (snap.empty) {
            mensagem("📍 Nenhum parceiro Veloz encontrado", "Tente buscar por uma cidade vizinha ou verifique o CEP.");
            return;
        }

        renderizarLista(snap);
    } catch (e) {
        console.error("Erro ao buscar:", e);
        mensagem("Erro ao buscar dados", "Tente novamente em instantes.");
    }
}

function renderizarCard(emp, k = 0) {
    const fone = (emp.telefone || "").replace(/\D/g, '');
    const end = emp.endereco || {};

    const numero = (end.numero && String(end.numero).trim() !== "") ? String(end.numero).trim() : "S/N";
    const nomeLojista = emp.nome_fantasia || "";
    const cidadeLojista = end.cidade || "";
    const textoZap = `Olá ${nomeLojista}, vi que você é da região ${cidadeLojista}, gostaria de fazer um orçamento com os produtos da Veloz!`;
    const urlZap = `https://wa.me/55${fone}?text=${encodeURIComponent(textoZap)}`;

    const wrap = document.createElement('div');
    wrap.className = 'lp-card-wrap';
    wrap.style.setProperty('--k', k);
    wrap.innerHTML = `
        <article class="lp-card">
            <h3>${esc(emp.nome_fantasia)}</h3>
            <p class="lp-cidade">${esc(end.cidade)}</p>
            <p class="lp-end">${esc(end.rua)}, nº ${esc(numero)}<br>${esc(end.bairro)}</p>
            <a class="lp-zap" href="${esc(urlZap)}" target="_blank" rel="noopener noreferrer">
                <span>Fale no ZAP</span>${ICONE_ZAP}
            </a>
        </article>
    `;
    resultsList.appendChild(wrap);
}

const toggleBuscaBtn = document.createElement('button');
toggleBuscaBtn.type = 'button';
toggleBuscaBtn.className = 'lp-toggle-busca';
toggleBuscaBtn.innerHTML = '<span class="lp-busca-termo"></span><span class="lp-busca-acao"></span>';
const termoEl = toggleBuscaBtn.firstElementChild;
const acaoEl = toggleBuscaBtn.lastElementChild;

toggleBuscaBtn.addEventListener('click', () => {
    const abrir = !stage?.classList.contains('is-expanded');
    setExpandido(abrir);
    if (abrir) subirSecao();
});

const lpPanel = document.querySelector('.lp-panel');
if (lpPanel) lpPanel.prepend(toggleBuscaBtn);

function avisar(input) {
    if (!input) return;
    input.classList.remove('is-erro');
    void input.offsetWidth;
    input.classList.add('is-erro');
    input.focus();
    setTimeout(() => input.classList.remove('is-erro'), 1600);
}

if (cepInput) {
    cepInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 8) value = value.slice(0, 8);
        if (value.length > 5) {
            value = value.replace(/^(\d{5})(\d)/, '$1-$2');
        }
        e.target.value = value;
    });
}

function buscarPorCep() {
    if (!cepInput) return;
    const val = cepInput.value.trim();
    if (val.length < 9) return avisar(cepInput);
    buscar("endereco.cep", val, `CEP ${val}`);
}

function buscarPorCidade() {
    if (!cidadeInput) return;
    const val = cidadeInput.value.trim();
    if (val.length < 2) return avisar(cidadeInput);
    buscar("endereco.cidade_normalizada", normalizar(val), val);
}

document.getElementById('lp-btn-cep')?.addEventListener('click', buscarPorCep);
document.getElementById('lp-btn-cidade')?.addEventListener('click', buscarPorCidade);
cepInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') buscarPorCep(); });
cidadeInput?.addEventListener('keydown', (e) => { if (e.key === 'Enter') buscarPorCidade(); });

if (secao) {
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            if (entries.some(en => en.isIntersecting)) {
                secao.classList.add('is-in');
                io.disconnect();
            }
        }, { threshold: 0.15 });
        io.observe(secao);
    } else {
        secao.classList.add('is-in');
    }
}