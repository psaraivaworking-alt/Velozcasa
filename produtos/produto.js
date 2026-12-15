// Seletores
const inputBusca = document.getElementById('inputBusca');
const filtrosApp = document.querySelectorAll('.filtro-btn');
const filtrosAcab = document.querySelectorAll('.acab-btn');
const limparBtn = document.querySelector('.limpar');
const areaAcabamento = document.getElementById('area-acabamento');
const produtos = document.querySelectorAll('.produto-card');
const linhas = document.querySelectorAll('.linha');

// Função Unificada de Filtro (Botões + Busca)
function aplicarFiltros() {
    const termo = inputBusca ? inputBusca.value.toLowerCase().trim() : '';
    const appAtiva = document.querySelector('.filtro-btn.active')?.dataset.filter || 'todos';
    const acabAtivo = document.querySelector('.acab-btn.active')?.dataset.filter || 'todos';

    produtos.forEach(card => {
        const nomeProd = card.querySelector('h3')?.innerText.toLowerCase() || '';
        const topicos = card.querySelector('ul')?.innerText.toLowerCase() || '';

        const matchBusca = termo === '' || nomeProd.includes(termo) || topicos.includes(termo);
        const matchApp = appAtiva === 'todos' || card.classList.contains(appAtiva);
        const matchAcab = acabAtivo === 'todos' || card.classList.contains(acabAtivo);

        card.style.display = (matchBusca && matchApp && matchAcab) ? 'flex' : 'none';
    });

    // Ocultar Linhas (Premium, Standard etc) se vazias
    linhas.forEach(linha => {
        const cardsVisiveis = Array.from(linha.querySelectorAll('.produto-card'))
            .filter(c => c.style.display === 'flex');
        linha.style.display = cardsVisiveis.length > 0 ? 'block' : 'none';
    });

    // Controle dinâmico dos botões de Acabamento conforme a Aplicação
    filtrosAcab.forEach(btn => {
        const f = btn.dataset.filter;

        if (appAtiva === 'metal') {
            btn.style.display = (f === 'fosco' || f === 'acetinado' || f === 'brilho') ? 'block' : 'none';
        } else if (appAtiva === 'piso') {
            btn.style.display = (f === 'fosco' || f === 'acetinado' || f === 'brilho') ? 'block' : 'none';
        } else if (appAtiva === 'gesso') {
            btn.style.display = (f === 'fosco') ? 'block' : 'none';
        } else if (appAtiva === 'epoxi') {
            btn.style.display = (f === 'acetinado' || f === 'brilho') ? 'block' : 'none';
        } else {
            btn.style.display = 'block';
        }
    });
}

// Evento de Digitação (Busca)
if (inputBusca) {
    inputBusca.addEventListener('input', aplicarFiltros);
}

// Eventos de Clique nos Filtros de Aplicação
filtrosApp.forEach(btn => {
    btn.addEventListener('click', () => {
        filtrosApp.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filtrosAcab.forEach(b => b.classList.remove('active'));
        if (areaAcabamento) areaAcabamento.style.display = 'block';
        aplicarFiltros();
    });
});

// Eventos de Clique nos Filtros de Acabamento
filtrosAcab.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.classList.contains('active')) {
            btn.classList.remove('active');
        } else {
            filtrosAcab.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
        aplicarFiltros();
    });
});

// Botão Limpar Filtro
if (limparBtn) {
    limparBtn.addEventListener('click', () => {
        if (inputBusca) inputBusca.value = '';
        filtrosApp.forEach(b => b.classList.remove('active'));
        filtrosAcab.forEach(b => b.classList.remove('active'));
        if (areaAcabamento) areaAcabamento.style.display = 'none';
        aplicarFiltros();
    });
}

// --- LÓGICA DO MENU MOBILE ---
const btnAbrir = document.getElementById("openMenu");
const btnFechar = document.getElementById("closeMenu");
const menu = document.getElementById("menuMobile");
const fundoEscuro = document.getElementById("overlay");

if (btnAbrir && menu) {
    btnAbrir.addEventListener("click", () => {
        menu.classList.add("active");
        if (fundoEscuro) fundoEscuro.classList.add("active");
    });
}

const fecharTudo = () => {
    if (menu) menu.classList.remove("active");
    if (fundoEscuro) fundoEscuro.classList.remove("active");
};

if (btnFechar) btnFechar.addEventListener("click", fecharTudo);
if (fundoEscuro) fundoEscuro.addEventListener("click", fecharTudo);

// --- LÓGICA DO MOSAICO ---
document.addEventListener("DOMContentLoaded", function () {
    const mosaicItems = document.querySelectorAll(".mosaic-custom-grid .mosaic-item");
    const productLists = document.querySelectorAll(".mosaic-products-area .products-list");

    function activateMosaic(targetItem) {
        if (!targetItem) return;

        mosaicItems.forEach((item) => {
            const isSelected = item === targetItem;
            item.classList.toggle("active", isSelected);
            item.setAttribute("aria-selected", String(isSelected));
        });

        const targetId = targetItem.getAttribute("data-target");
        productLists.forEach((list) => {
            list.classList.toggle("active", list.id === `prod-${targetId}`);
        });
    }

    mosaicItems.forEach((item) => {
        item.setAttribute("role", "button");
        item.setAttribute("tabindex", "0");

        item.addEventListener("click", () => activateMosaic(item));

        item.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                activateMosaic(item);
            }
        });
    });

    const initialActive =
        document.querySelector(".mosaic-custom-grid .mosaic-item.active") || mosaicItems[0];
    activateMosaic(initialActive);
});