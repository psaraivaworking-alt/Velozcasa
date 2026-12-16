// --- MENU MOBILE ---
const btnAbrir = document.getElementById("openMenu");
const btnFechar = document.getElementById("closeMenu");
const menu = document.getElementById("menuMobile");
const fundoEscuro = document.getElementById("overlay");

const abrirMenu = () => {
  if (menu) menu.classList.add("active");
  if (fundoEscuro) fundoEscuro.classList.add("active");
};

const fecharMenu = () => {
  if (menu) menu.classList.remove("active");
  if (fundoEscuro) fundoEscuro.classList.remove("active");
};

if (btnAbrir) btnAbrir.addEventListener("click", abrirMenu);
if (btnFechar) btnFechar.addEventListener("click", fecharMenu);
if (fundoEscuro) fundoEscuro.addEventListener("click", fecharMenu);

// --- TROCA DE CONTEÚDO (C2 / C3 / C4) ---
const botoes = document.querySelectorAll(".opcoes button");
const conteudos = document.querySelectorAll(".conteudo");

botoes.forEach(btn => {
  btn.addEventListener("click", () => {
    const alvo = btn.dataset.target;
    if (!alvo) return;

    botoes.forEach(b => b.classList.remove("ativo"));
    conteudos.forEach(c => c.classList.remove("ativo"));

    btn.classList.add("ativo");
    const conteudoAtivo = document.getElementById(alvo);
    if (conteudoAtivo) conteudoAtivo.classList.add("ativo");
  });
});


(function () {
  const raiz = document.getElementById('c6');
  if (!raiz) return;

  const nav = raiz.querySelector('.gp-nav');
  const indicador = raiz.querySelector('.gp-indicador');
  const itens = Array.from(raiz.querySelectorAll('.gp-item'));
  const paineis = Array.from(raiz.querySelectorAll('.gp-painel'));
  const areaPaineis = raiz.querySelector('.gp-paineis');
  const celular = window.matchMedia('(max-width: 768px)');

  // Move o bloco roxo (com a seta) até o tópico ativo
  function posicionar(semAnimacao) {
    const ativo = nav.querySelector('.gp-item.ativo');
    if (!ativo || !nav.offsetHeight) return; // aba ainda escondida
    if (getComputedStyle(indicador).display === 'none') return; // celular

    const topoNav = nav.getBoundingClientRect().top;
    const caixa = ativo.getBoundingClientRect();

    if (semAnimacao) indicador.style.transition = 'none';
    indicador.style.height = caixa.height + 'px';
    indicador.style.transform = 'translateY(' + (caixa.top - topoNav) + 'px)';

    if (semAnimacao) {
      void indicador.offsetHeight; // força aplicar antes de religar a animação
      indicador.style.transition = '';
    }
    indicador.classList.add('visivel');
  }

  function selecionar(item, veioDoUsuario) {
    itens.forEach(function (b) {
      const ligado = b === item;
      b.classList.toggle('ativo', ligado);
      b.setAttribute('aria-selected', ligado ? 'true' : 'false');
      b.tabIndex = ligado ? 0 : -1;
    });

    paineis.forEach(function (p) {
      p.classList.toggle('ativo', p.id === item.dataset.gp);
    });

    posicionar(false);

    // No celular o texto fica abaixo da lista: leva a tela até ele
    if (veioDoUsuario && celular.matches) {
      areaPaineis.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  itens.forEach(function (item) {
    item.addEventListener('click', function () {
      selecionar(item, true);
    });
  });

  // Setas do teclado: cima/baixo trocam de tópico
  nav.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    e.preventDefault();
    const atual = itens.findIndex(function (b) { return b.classList.contains('ativo');     });
    const proximo = e.key === 'ArrowDown'
      ? Math.min(atual + 1, itens.length - 1)
      : Math.max(atual - 1, 0);
    selecionar(itens[proximo], false);
    itens[proximo].focus();
  });

  // Botões que levam para outra aba (ex.: "Abrir a FDS")
  raiz.querySelectorAll('[data-ir]').forEach(function (el) {
    el.addEventListener('click', function () {
      const botaoAba = document.querySelector('.opcoes button[data-target="' + el.dataset.ir + '"]');
      if (botaoAba) botaoAba.click();
    });
  });

  // Reposiciona sem animar quando a aba abre, a tela muda de tamanho ou a fonte carrega
  if ('ResizeObserver' in window) {
    new ResizeObserver(function () { posicionar(true); }).observe(nav);
  } else {  
    window.addEventListener('resize', function () { posicionar(true); });
    document.querySelectorAll('.opcoes button').forEach(function (b) {
      b.addEventListener('click', function () { setTimeout(function () { posicionar(true); }, 50); });
    });
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { posicionar(true); });
  }

  posicionar(true);
})();

(function () {
  'use strict';

  // Opcional: caminho do CSS do layout novo, ex.: '/assets/css/layout.css'
  const CSS_NOVO = '';

  const REDES = [
    ['Instagram', 'https://www.instagram.com/tintasveloz', '/assets/svg/instagram-icon-svgrepo-com.svg'],
    ['Facebook', 'https://www.facebook.com/veloztintas', 'https://www.svgrepo.com/show/521654/facebook.svg'],
    ['YouTube', 'https://www.youtube.com/@Tintas_Veloz', 'https://www.svgrepo.com/show/513089/youtube-168.svg']
  ];

  const redes = (classe) => REDES.map(([nome, url, icone]) => `
    <a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${nome}">
      <img src="${icone}"${classe ? ` class="${classe}"` : ''} alt="${nome}">
    </a>`).join('');

  const LINKS = `
    <a href="/index.html">Home</a>
    <a href="/index.html">História</a>
    <a class="here" href="/produtos/index.html">Produtos</a>
    <a href="/certificacoes/index.html">Certificações</a>
    <a href="/donwloads/index.html">Downloads</a>
    <a href="/contato/index.html">Contato</a>
    <a href="/index.html#lojaProxima">Loja parceira</a>`;

  const HEADER = `
    <div class="header-top-bar">
      <div class="container">
        <div class="header-card">
          <a href="/index.html" class="logo-link">
            <img src="/assets/img/width_550.png" class="logo" alt="Tintas Veloz">
          </a>
          <div class="search-social">
            <div class="search-bar">
              <span class="search-icon" aria-hidden="true">🔍</span>
              <input type="text" id="inputBusca" placeholder="Pesquisar produtos...">
            </div>
            <div class="social-links">
              <span>Siga-nos</span>${redes('social-icon')}
            </div>
          </div>
          <button class="hamburger" id="openMenu" aria-label="Abrir menu">☰</button>
        </div>
      </div>
    </div>
    <div class="branco">
      <nav class="nav-desktop">${LINKS}</nav>
    </div>
    <div class="page-indicator">
      <div class="container"></div>
    </div>`;

  const FOOTER = `
    <div class="ft-strip" aria-hidden="true"></div>
    <div class="ft-inner">
      <div class="ft-col ft-col--brand">
        <a href="/index.html" class="ft-logo-link">
          <img class="ft-logo" src="/assets/img/width_550.png" alt="Tintas Veloz">
        </a>
        <p class="ft-address">
          Veloz Química, Derivados de Petróleo e Solventes Ltda.<br>
          Av. Getúlio Vargas s/n - Begolândia - Benevides - Pará - CEP: 68795-000<br>
          CNPJ:04051523/0001-18 - I.E.:15.213765-3
        </p>
      </div>

      <div class="ft-col ft-col--sac">
        <img class="ft-sac" src="https://i.postimg.cc/3RVnZ8Vx/SAC-Veloz.png" alt="SAC Veloz - 91-3724-7100 - sac@tintasveloz.com.br">
        <img class="ft-para" src="https://i.postimg.cc/XJwjmcX9/nopara.png" alt="Produzido no Pará">
      </div>

      <nav class="ft-col ft-col--menu" aria-label="Rodapé">
        <div class="ft-menu">
          <h4>Empresa</h4>
          <ul>
            <li><a href="/historia/index.html">História</a></li>
            <li><a href="/produtos/index.html">Produtos</a></li>
            <li><a href="/certificacoes/index.html">Certificações</a></li>
            <li><a href="#">Downloads</a></li>
          </ul>
        </div>
        <div class="ft-menu">
          <h4>Contato</h4>
          <ul>
            <li><a href="/contato/index.html">Fale conosco</a></li>
            <li><a href="#">Marketing</a></li>
            <li><a href="#">Comercial</a></li>
            <li><a href="#">Trabalhe conosco</a></li>
          </ul>
        </div>
        <div class="ft-menu">
          <h4>Serviços</h4>
          <ul>
            <li><a href="#">Área do Pintor</a></li>
            <li><a href="/lojaparceira/index.html">Loja parceira</a></li>
            <li><a href="#">Cálculo de tinta</a></li>
            <li><a href="#">Escolha a cor</a></li>
          </ul>
        </div>
      </nav>

      <div class="ft-col ft-col--selo">
        <img class="ft-selo" src="https://i.postimg.cc/Zn5DwsKX/SELO-ABRAFATI.png" alt="Programa Setorial da Qualidade - Tintas Imobiliárias - Abrafati">
      </div>

      <div class="ft-col ft-col--social">${redes()}
      </div>
    </div>`;

  function aplicarLayout() {
    if (CSS_NOVO) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = CSS_NOVO;
      document.head.appendChild(link);
    }

    const header = document.querySelector('header');
    if (header) {
      // Guarda o nome do produto antes de sobrescrever
      const indicador = header.querySelector('.page-indicator .container');
      const nome = indicador ? indicador.textContent.trim() : document.title;

      // Reaproveita a busca e o botão antigos para não perder os eventos já ligados
      const busca = header.querySelector('#inputBusca');
      const botao = header.querySelector('#openMenu');

      header.className = 'site-header';
      header.innerHTML = HEADER;
      header.querySelector('.page-indicator .container').textContent = nome;

      if (busca) header.querySelector('#inputBusca').replaceWith(busca);
      if (botao) header.querySelector('#openMenu').replaceWith(botao);
    }

    // Troca só o conteúdo do <aside>, mantendo o elemento e seus eventos
    const menuMobile = document.querySelector('#menuMobile .nav-mobile');
    if (menuMobile) {
      menuMobile.innerHTML = LINKS.replace(' class="here"', '');
    }

    const footer = document.querySelector('footer');
    if (footer) {
      footer.className = 'ft';
      footer.innerHTML = FOOTER;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', aplicarLayout);
  } else {
    aplicarLayout();
  }
})();