// ============================================================================
// ENCONTRE A LOJA MAIS PERTO DE VOCÊ
// Busca de parceiros, renderização dos resultados e carrossel
// ============================================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, query, where, getDocs, orderBy } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ---------------------------------------------------------------------------
// 1. FIREBASE — configuração original
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// 2. ELEMENTOS PRINCIPAIS
// ---------------------------------------------------------------------------

const secao = document.getElementById('lojaProxima');
const stage = document.getElementById('lpStage');
const resultsList = document.getElementById('lp-results');
const cepInput = document.getElementById('lp-cep');
const cidadeInput = document.getElementById('lp-cidade');

// ---------------------------------------------------------------------------
// 3. ÍCONE DO WHATSAPP
// ---------------------------------------------------------------------------

const ICONE_ZAP = `
<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
  <circle cx="12" cy="12" r="12" fill="#00a651"/>
  <path transform="translate(4.2 4.2) scale(.65)" fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
</svg>`;

// ---------------------------------------------------------------------------
// 4. TRATAMENTO E FUNÇÕES AUXILIARES
// ---------------------------------------------------------------------------

function esc(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
}

function normalizar(texto) {
    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toUpperCase()
        .trim();
}

function limparCep(cep) {
    return String(cep ?? "").replace(/\D/g, "");
}

function formatarCep(cepLimpo) {
    return cepLimpo.replace(/^(\d{5})(\d{3})$/, "$1-$2");
}

function obterDataMs(valor) {
    if (!valor) return 0;
    if (typeof valor.toMillis === "function") return valor.toMillis();
    if (typeof valor.seconds === "number") return valor.seconds * 1000;
    const ms = new Date(valor).getTime();
    return Number.isNaN(ms) ? 0 : ms;
}

const ehCelular = () => window.matchMedia('(max-width: 900px)').matches;

function subirSecao() {
    if (!secao) return;

    requestAnimationFrame(() => {
        secao.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}

// ---------------------------------------------------------------------------
// 5. PAINEL DE BUSCA
// ---------------------------------------------------------------------------

const toggleBuscaBtn = document.createElement('button');

toggleBuscaBtn.type = 'button';
toggleBuscaBtn.className = 'lp-toggle-busca';

toggleBuscaBtn.innerHTML = `
    <span class="lp-busca-termo"></span>
    <span class="lp-busca-acao"></span>
`;

const termoEl = toggleBuscaBtn.firstElementChild;
const acaoEl = toggleBuscaBtn.lastElementChild;

function setExpandido(aberto) {
    if (!stage) return;

    stage.classList.toggle('is-expanded', aberto);
    toggleBuscaBtn.setAttribute('aria-expanded', aberto);
    acaoEl.textContent = aberto ? 'Fechar' : 'Alterar';
}

function modoCompacto(termo) {
    termoEl.textContent = termo;

    if (stage) {
        stage.classList.add('is-buscou');
    }

    setExpandido(false);

    if (ehCelular()) {
        document.activeElement?.blur();
        subirSecao();
    }
}

toggleBuscaBtn.addEventListener('click', () => {
    const abrir = !stage?.classList.contains('is-expanded');

    setExpandido(abrir);

    if (abrir) subirSecao();
});

const lpPanel = document.querySelector('.lp-panel');

if (lpPanel) {
    lpPanel.prepend(toggleBuscaBtn);
}

// ---------------------------------------------------------------------------
// 6. BUSCA E EXIBIÇÃO DOS PARCEIROS
// ---------------------------------------------------------------------------

function mensagem(titulo, texto) {
    resultsList.innerHTML = `
        <div class="lp-msg lp-msg-in">
            <h3>${esc(titulo)}</h3>
            ${texto ? `<p>${esc(texto)}</p>` : ""}
        </div>
    `;
}

function renderizarLista(lista) {
    resultsList.innerHTML = "";

    let k = 0;

    lista.forEach(docSnap => {
        const emp = docSnap.data();

        if (emp && emp.aparecerboolemn !== false) {
            renderizarCard(emp, k++);
        }
    });

    if (k === 0) {
        mensagem(
            "📍 Nenhum parceiro Veloz encontrado",
            "Tente buscar por uma cidade vizinha ou verifique o CEP."
        );
    }

    resultsList.scrollTop = 0;
}

async function buscar(campo, valor, termo) {
    modoCompacto(termo);

    mensagem(
        "Buscando parceiros...",
        "Localizando lojas na região selecionada."
    );

    try {
        const q = query(
            collection(db, "usuarios"),
            where(campo, "==", valor),
            orderBy("data_cadastro", "asc")
        );

        const snap = await getDocs(q);

        if (snap.empty) {
            mensagem(
                "📍 Nenhum parceiro Veloz encontrado",
                "Tente buscar por uma cidade vizinha ou verifique o CEP."
            );
            return;
        }

        renderizarLista(snap.docs);
    } catch (e) {
        console.error("Erro ao buscar:", e);
        mensagem(
            "Erro ao buscar dados",
            "Tente novamente em instantes."
        );
    }
}

// ---------------------------------------------------------------------------
// 7. CARTÕES DOS PARCEIROS
// ---------------------------------------------------------------------------

function renderizarCard(emp, k = 0) {
    const fone = (emp.telefone || "").replace(/\D/g, '');
    const end = emp.endereco || {};

    const numero = (
        end.numero && String(end.numero).trim() !== ""
    )
        ? String(end.numero).trim()
        : "S/N";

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

            <p class="lp-end">
                ${esc(end.rua)}, nº ${esc(numero)}<br>
                ${esc(end.bairro)}
            </p>

            <a class="lp-zap"
               href="${esc(urlZap)}"
               target="_blank"
               rel="noopener noreferrer">

                <span>Fale no ZAP</span>
                ${ICONE_ZAP}

            </a>
        </article>
    `;

    resultsList.appendChild(wrap);
}

// ---------------------------------------------------------------------------
// 8. CAMPOS, VALIDAÇÃO E EVENTOS DE BUSCA
// ---------------------------------------------------------------------------

function avisar(input) {
    if (!input) return;

    input.classList.remove('is-erro');

    void input.offsetWidth;

    input.classList.add('is-erro');
    input.focus();

    setTimeout(() => {
        input.classList.remove('is-erro');
    }, 1600);
}

// Formatação automática do CEP
if (cepInput) {
    cepInput.addEventListener('input', (e) => {
        let value = limparCep(e.target.value);

        if (value.length > 8) {
            value = value.slice(0, 8);
        }

        if (value.length > 5) {
            value = value.replace(/^(\d{5})(\d)/, '$1-$2');
        }

        e.target.value = value;
    });
}

// Busca por CEP (aceita formatado "00000-000" ou limpo "00000000" e ordena sem exigir índice composto)
async function buscarPorCep() {
    if (!cepInput) return;

    const cepLimpo = limparCep(cepInput.value);

    if (cepLimpo.length !== 8) {
        return avisar(cepInput);
    }

    const cepFormatado = formatarCep(cepLimpo);
    modoCompacto(`CEP ${cepFormatado}`);

    mensagem(
        "Buscando parceiros...",
        "Localizando lojas na região selecionada."
    );

    try {
        const q = query(
            collection(db, "usuarios"),
            where("endereco.cep", "in", [cepFormatado, cepLimpo])
        );

        const snap = await getDocs(q);

        if (snap.empty) {
            mensagem(
                "📍 Nenhum parceiro Veloz encontrado",
                "Tente buscar por uma cidade vizinha ou verifique o CEP."
            );
            return;
        }

        const docsOrdenados = [...snap.docs].sort(
            (a, b) => obterDataMs(a.data()?.data_cadastro) - obterDataMs(b.data()?.data_cadastro)
        );

        renderizarLista(docsOrdenados);
    } catch (e) {
        console.error("Erro ao buscar por CEP:", e);
        mensagem(
            "Erro ao buscar dados",
            "Tente novamente em instantes."
        );
    }
}

// Busca por cidade
function buscarPorCidade() {
    if (!cidadeInput) return;

    const val = cidadeInput.value.trim();

    if (val.length < 2) {
        return avisar(cidadeInput);
    }

    buscar(
        "endereco.cidade_normalizada",
        normalizar(val),
        val
    );
}

// Eventos dos botões
document.getElementById('lp-btn-cep')
    ?.addEventListener('click', buscarPorCep);

document.getElementById('lp-btn-cidade')
    ?.addEventListener('click', buscarPorCidade);

// Eventos do teclado
cepInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') buscarPorCep();
});

cidadeInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') buscarPorCidade();
});

// ---------------------------------------------------------------------------
// 9. ANIMAÇÃO DE ENTRADA DA SEÇÃO
// ---------------------------------------------------------------------------

if (secao) {
    if ('IntersectionObserver' in window) {

        const io = new IntersectionObserver((entries) => {

            if (entries.some(en => en.isIntersecting)) {
                secao.classList.add('is-in');
                io.disconnect();
            }

        }, {
            threshold: 0.15
        });

        io.observe(secao);

    } else {
        secao.classList.add('is-in');
    }
}

// ---------------------------------------------------------------------------
// 10. CARROSSEL — PAGINAÇÃO, SETAS, BOLINHAS E ANIMAÇÕES
// ---------------------------------------------------------------------------

(() => {
    'use strict';

    const root = document.getElementById('lojaProxima');
    const res = document.getElementById('lp-results');
    const prev = document.getElementById('lp-prev');
    const next = document.getElementById('lp-next');
    const dotsBox = document.getElementById('lp-dots');

    if (!root || !res || !prev || !next || !dotsBox) return;

    const reduce = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    root.classList.add('has-car');

    // -----------------------------------------------------------------------
    // Paginação
    // -----------------------------------------------------------------------

    const cols = () =>
        parseInt(
            getComputedStyle(res).getPropertyValue('--cols'),
            10
        ) || 4;

    const porPagina = () => cols() * 2;

    const reais = () =>
        res.querySelectorAll('.lp-card-wrap:not(.lp-ghost)');

    const passo = () =>
        res.clientWidth +
        (parseFloat(getComputedStyle(res).columnGap) || 0);

    let paginas = 1;
    let atual = 0;
    let dots = [];

    // -----------------------------------------------------------------------
    // Bolinhas de navegação
    // -----------------------------------------------------------------------

    function montarBolinhas() {
        if (dots.length === paginas) return;

        dotsBox.innerHTML = '';

        dots = Array.from({ length: paginas }, (_, i) => {

            const b = document.createElement('button');

            b.type = 'button';
            b.className = 'lp-dot';

            b.setAttribute(
                'aria-label',
                `Ir para a página ${i + 1} de ${paginas}`
            );

            b.addEventListener('click', () => ir(i));

            dotsBox.appendChild(b);

            return b;
        });
    }

    // -----------------------------------------------------------------------
    // Atualização dos controles
    // -----------------------------------------------------------------------

    function atualizar() {
        atual = Math.min(
            paginas - 1,
            Math.max(
                0,
                Math.round(res.scrollLeft / (passo() || 1))
            )
        );

        root.classList.toggle('has-pages', paginas > 1);

        prev.disabled = atual <= 0;
        next.disabled = atual >= paginas - 1;

        dots.forEach((b, i) => {

            b.classList.toggle('is-on', i === atual);

            if (i === atual) {
                b.setAttribute('aria-current', 'true');
            } else {
                b.removeAttribute('aria-current');
            }

        });
    }

    // -----------------------------------------------------------------------
    // Cálculo das páginas
    // -----------------------------------------------------------------------

    function medir() {
        const total = reais().length;

        paginas = Math.max(
            1,
            Math.ceil(total / porPagina())
        );

        // Reserva colunas até completar a última página.

        res.style.setProperty('--tc', paginas * cols());

        montarBolinhas();
        atualizar();
    }

    // -----------------------------------------------------------------------
    // Navegação
    // -----------------------------------------------------------------------

    function ir(n) {
        const alvo = Math.min(
            paginas - 1,
            Math.max(0, n)
        );

        res.scrollTo({
            left: alvo * passo(),
            behavior: reduce ? 'auto' : 'smooth'
        });
    }

    prev.addEventListener('click', () => ir(atual - 1));
    next.addEventListener('click', () => ir(atual + 1));

    // -----------------------------------------------------------------------
    // Acompanhamento da rolagem
    // -----------------------------------------------------------------------

    let quadro = 0;

    res.addEventListener('scroll', () => {

        cancelAnimationFrame(quadro);

        quadro = requestAnimationFrame(atualizar);

    }, {
        passive: true
    });

    // -----------------------------------------------------------------------
    // Navegação pelo teclado
    // -----------------------------------------------------------------------

    root.addEventListener('keydown', (e) => {

        if (e.target.closest('input, textarea')) return;

        if (e.key === 'ArrowLeft') {
            ir(atual - 1);
        }

        if (e.key === 'ArrowRight') {
            ir(atual + 1);
        }

    });

    // -----------------------------------------------------------------------
    // Animação dos cartões
    // -----------------------------------------------------------------------

    let io = null;

    if ('IntersectionObserver' in window && !reduce) {

        io = new IntersectionObserver((entradas) => {

            const novos = entradas
                .filter((e) => e.isIntersecting)
                .map((e) => e.target)
                .sort((a, b) => (
                    a.compareDocumentPosition(b) &
                    Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
                ));

            novos.forEach((el, i) => {

                el.style.setProperty('--v', i);

                el.classList.add('is-vis');

                io.unobserve(el);

            });

        }, {
            threshold: 0.5
        });
    }

    function observar() {

        res.querySelectorAll('.lp-card-wrap').forEach((el) => {

            if (
                el.classList.contains('is-vis') ||
                el.dataset.obs
            ) return;

            el.dataset.obs = '1';

            if (io) {
                io.observe(el);
            } else {
                el.classList.add('is-vis');
            }

        });
    }

    // -----------------------------------------------------------------------
    // Observa alterações na lista de parceiros
    // -----------------------------------------------------------------------

    let pendente = 0;

    new MutationObserver(() => {

        cancelAnimationFrame(pendente);

        pendente = requestAnimationFrame(() => {

            // Nova busca: volta à primeira página.

            res.scrollTo({
                left: 0,
                behavior: 'auto'
            });

            medir();
            observar();

        });

    }).observe(res, {
        childList: true
    });

    // -----------------------------------------------------------------------
    // Redimensionamento da tela
    // -----------------------------------------------------------------------

    if ('ResizeObserver' in window) {

        new ResizeObserver(() => medir()).observe(res);

    } else {

        window.addEventListener('resize', medir);

    }

    // -----------------------------------------------------------------------
    // Inicialização
    // -----------------------------------------------------------------------

    medir();
    observar();

})();