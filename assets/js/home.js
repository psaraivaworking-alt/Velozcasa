/* =========================================================================
   home.js — Tintas Veloz
   1) Carrossel do banner
   2) Seleção de superfícies
   3) Seleção de ambientes
   4) Exibição dos produtos
   5) Transições FLIP e animações
   6) Otimização do carregamento de imagens
   ========================================================================= */

(() => {
  'use strict';

  /* ======================================================================
     CONFIGURAÇÕES GERAIS
     ====================================================================== */

  const reduce = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const wait = (ms) => new Promise((resolve) => {
    setTimeout(resolve, reduce ? 0 : ms);
  });

  const $ = (selector, root = document) =>
    root.querySelector(selector);

  /* ======================================================================
     1. CARROSSEL DO BANNER
     ====================================================================== */

  (function hero() {
    const root = $('.vm-hero');

    if (!root) return;

    const INTERVAL = 5000;

    const slides = [
      ...root.querySelectorAll('.vm-hero__slide')
    ];

    const dotsBox = $('.vm-hero__dots', root);

    if (!slides.length || !dotsBox) return;

    let idx = 0;
    let timer = null;

    // Prioridade máxima para a primeira imagem do banner.
    slides.forEach((slide, i) => {
      const img = $('img', slide);

      if (!img) return;

      if (i === 0) {
        img.loading = 'eager';
        img.fetchPriority = 'high';
        img.decoding = 'async';
      } else {
        img.loading = 'lazy';
        img.fetchPriority = 'low';
      }
    });

    // Criação automática dos indicadores.
    const dots = slides.map((_, i) => {
      const button = document.createElement('button');

      button.type = 'button';
      button.className = 'vm-hero__dot';

      button.setAttribute(
        'aria-label',
        `Ir para o banner ${i + 1}`
      );

      button.addEventListener('click', () => {
        show(i);
        play();
      });

      dotsBox.appendChild(button);

      return button;
    });

    function show(n) {
      idx = (n + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        const active = i === idx;

        slide.classList.toggle('is-active', active);

        slide.setAttribute(
          'aria-hidden',
          String(!active)
        );

        slide.tabIndex = active ? 0 : -1;

        dots[i].classList.toggle(
          'is-active',
          active
        );

        if (active) {
          dots[i].setAttribute('aria-current', 'true');
        } else {
          dots[i].removeAttribute('aria-current');
        }
      });
    }

    function stop() {
      clearInterval(timer);
      timer = null;
    }

    function play() {
      stop();

      if (reduce || slides.length < 2) return;

      timer = setInterval(() => {
        show(idx + 1);
      }, INTERVAL);
    }

    const prev = $('.vm-hero__nav--prev', root);
    const next = $('.vm-hero__nav--next', root);

    prev?.addEventListener('click', () => {
      show(idx - 1);
      play();
    });

    next?.addEventListener('click', () => {
      show(idx + 1);
      play();
    });

    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', play);

    root.addEventListener('focusin', stop);
    root.addEventListener('focusout', play);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stop();
      } else {
        play();
      }
    });

    // Swipe para dispositivos móveis.
    let x0 = null;

    root.addEventListener('touchstart', (event) => {
      x0 = event.touches[0].clientX;
      stop();
    }, { passive: true });

    root.addEventListener('touchend', (event) => {
      if (x0 !== null) {
        const dx = event.changedTouches[0].clientX - x0;

        if (Math.abs(dx) > 40) {
          show(idx + (dx < 0 ? 1 : -1));
        }
      }

      x0 = null;
      play();
    }, { passive: true });

    show(0);
    play();
  })();


 /* ======================================================================
     2. DADOS DAS SUPERFÍCIES E PRODUTOS

     Altere imagens, nomes, atributos, linhas e produtos nesta área.
     ====================================================================== */

  const TEXTO =
    '';

  const IMG = {
    paredes:
      'https://i.postimg.cc/yBt5GN0J/5a5bd2f7df9f69ec5b60de5e371cca7d.jpg',

    madeiras:
      'https://i.postimg.cc/BZRMw1v9/Pintores-a-frente-de-casa-branca.png',

    metais:
      'https://i.postimg.cc/Px8000tS/bc2dae337abd2b9a297e1fc88d73a822.jpg',

    outras:
      'https://i.postimg.cc/DyYdb0rN/4d0281263dd657e6d830ebfd4b98c89c.jpg',

    exterior:
      'https://i.postimg.cc/Px8000tS/bc2dae337abd2b9a297e1fc88d73a822.jpg',

    interior:
      'https://i.postimg.cc/yBt5GN0J/5a5bd2f7df9f69ec5b60de5e371cca7d.jpg'
  };


  /* ----------------------------------------------------------------------
     CATÁLOGO DE PRODUTOS (cadastro individual)

     P('Nome', 'Atributos', 'link da página', 'URL da imagem da lata')

     - Para trocar a imagem de um produto, cole a URL no 4º parâmetro.
     - Se não passar imagem (ou deixar LATA), usa a lata padrão.
     ---------------------------------------------------------------------- */

  const LATA =
    'https://i.postimg.cc/QCWXVbpy/1708646476-%284%29.png';

  const P = (nome, atributos = '', href = '#', img = LATA) => ({
    nome,
    href,
    img,
    desc: atributos || TEXTO
  });



const PRODUTOS = {
  // --- PAREDES E TETOS ---
  emborrachada: P(
    'Emborrachada',
    'Super Flexível / Função Hidrorepelente / Resistente ao sol e chuva',
    '/produto/70/tinta-emborrachada/',
    'https://i.postimg.cc/sD30gpx9/Emborrachada-3-6L-26.png'
  ),
  ceramica: P(
    'Cerâmica',
    'Impermeabiliza / Super resistente / Lavável',
    '/produto/38/ceramica/',
    'https://i.postimg.cc/svTqV2Cr/Ceramica-3-6-L-26-(1).png'
  ),
  colore: P(
    'Colore',
    'Máxima cobertura / Super resistente / Lavável',
    '/produto/1/colore-color-system/',
    'https://i.postimg.cc/nr1k8Ptg/Colore-3-6-26-(2).png'
  ),
  renoveFosco: P(
    'Renove Fosco',
    'Bom rendimento / Antimofo / Fácil aplicação',
    '/produto/53/renove-fosco/',
    'https://i.postimg.cc/Ssgsw-6v7/Renove-Fosco-(2).png'
  ),
  renoveSemibrilho: P(
    'Renove Semibrilho',
    'Bom rendimento / Antimofo / Fácil aplicação',
    '/produto/9/renove-semibrilho/',
    'https://i.postimg.cc/ZRXRbbJZ/Renove-Semibrilho-(1).png'
  ),
  turbo: P(
    'Turbo',
    'Bom rendimento / Ótima cobertura / Fácil aplicação',
    '/produto/10/turbo/',
    'https://i.postimg.cc/QM9ZXpCQ/Turbo-26-(1).png'
  ),

  // --- MADEIRAS ---
  vernizDuploFiltro: P(
    'Verniz Duplo Filtro Solar e Marítimo',
    'Secagem rápida / Ótimo alastramento / Fácil lixabilidade',
    '/produto/21/verniz-duplo-filtro-solar-e-maritimo/',
    'https://i.postimg.cc/GpKBPndh/Verniz-MAritimo-3-6L-(1).png'
  ),
  seladorMadeira: P(
    'Selador Madeira Concentrado e Acabamento',
    'Secagem rápida / Ótimo alastramento / Fácil lixabilidade',
    '/produto/22/selador-madeira-concentrado-e-acabamento/',
    'https://i.postimg.cc/t4HzR65B/Selamais-3-6l-26.png'
  ),

  // --- METAIS ---
  esmalteB52: P(
    'Esmalte B-52',
    'Secagem rápida / Anticorrosivo / Brilho duradouro',
    '/produto/8/esmalte-b-52/',
    'https://i.postimg.cc/QxZ7c3TK/Esmalte-B52-3L.png'
  ),
  zarcao: P(
    'Zarcão',
    'Secagem rápida / Anticorrosivo / Fundo e acabamento',
    '/produto/5/zarcao',
    'https://i.postimg.cc/Fs05P2HY/Zarcao-3-L-26-(1)-(1).png'
  ),
  esmalteMetalico: P(
    'Esmalte Metálico Premium',
    'Secagem rápida / Anticorrosivo / Fundo e acabamento',
    '/produto/55/esmalte-metalico/',
    'https://i.postimg.cc/2SVz00MP/Esmalte-Metalicos-3-6l-26.png'
  ),
  esmalteAgricola: P(
    'Esmalte Sintético Agrícola',
    'Secagem rápida / Resistente ao sol e chuva / Pronto para uso',
    '/produto/73/esmalte-agricola/',
    'https://i.postimg.cc/8chW313D/Esmalte-Agricola-3-6l-(1).png'
  ),
  esmalteAltoBrilho: P(
    'Esmalte Alto Brilho',
    'Bom rendimento / Ótima cobertura / Fácil aplicação',
    '/produto/11/esmalte-alto-brilho/',
    'https://i.postimg.cc/Dynb03DN/Esmalte-Alto-Brilho-3-0L-26.png'
  ),
  galvetto: P(
    'Galvetto',
    'Secagem rápida / Resistente ao sol e chuva / Ótima aderência',
    '/produto/58/galvetto-fundo-e-acabamento-p-galvanizado/',
    'https://i.postimg.cc/NfKv15WD/Galvetto-3-6l-26.png'
  ),

  // --- OUTRAS SUPERFÍCIES ---
  outras1: P(
    'Produto Outras 1',
    'Atributo Outras 1A / Atributo Outras 1B / Atributo Outras 1C',
    '#',
    LATA
  ),
  outras2: P(
    'Produto Outras 2',
    'Atributo Outras 2A / Atributo Outras 2B / Atributo Outras 2C',
    '#',
    LATA
  ),
  outras3: P(
    'Produto Outras 3',
    'Atributo Outras 3A / Atributo Outras 3B / Atributo Outras 3C',
    '#',
    LATA
  ),
  outras4: P(
    'Produto Outras 4',
    'Atributo Outras 4A / Atributo Outras 4B / Atributo Outras 4C',
    '#',
    LATA
  ),
  outras5: P(
    'Produto Outras 5',
    'Atributo Outras 5A / Atributo Outras 5B / Atributo Outras 5C',
    '#',
    LATA
  ),
  outras6: P(
    'Produto Outras 6',
    'Atributo Outras 6A / Atributo Outras 6B / Atributo Outras 6C',
    '#',
    LATA
  )
};


  /* ----------------------------------------------------------------------
     GRUPOS DE PRODUTOS (linhas Premium / Standard de cada superfície)
     ---------------------------------------------------------------------- */

  // 1. PAREDES E TETOS
  const GRUPO_1 = [
    {
      nome: 'Premium',
      produtos: [
        'emborrachada',
        'ceramica',
        'colore'
      ]
    },
    {
      nome: 'Standard',
      produtos: [
        'renoveFosco',
        'renoveSemibrilho',
        'turbo'
      ]
    }
  ];

  // 2. MADEIRAS
  const GRUPO_2 = [
    {
      nome: 'Premium',
      produtos: [
        { id: 'vernizDuploFiltro', em: ['exterior', 'interior'] },
        { id: 'seladorMadeira',    em: ['interior'] },
        { id: 'colore',            em: ['exterior', 'interior'] }
      ]
    },
    {
      nome: 'Standard',
      produtos: [
        { id: 'renoveSemibrilho', em: ['exterior', 'interior'] },
        { id: 'renoveFosco',      em: ['exterior', 'interior'] }
      ]
    }
  ];

  // 3. METAIS
  const GRUPO_3 = [
    {
      nome: 'Premium',
      produtos: [
        { id: 'esmalteB52',       em: ['ferrosos'] },
        { id: 'zarcao',           em: ['ferrosos'] },
        { id: 'esmalteMetalico',  em: ['ferrosos'] },
        { id: 'galvetto',         em: ['galvanizados', 'aluminio'] },
        { id: 'esmalteAgricola',  em: ['ferrosos', 'galvanizados', 'aluminio'] }
      ]
    },
    {
      nome: 'Standard',
      produtos: [
        { id: 'esmalteAltoBrilho', em: ['ferrosos', 'aluminio'] }
      ]
    }
  ];

  // 4. OUTRAS SUPERFÍCIES
  const GRUPO_4 = [
    {
      nome: 'Premium',
      produtos: [
        'outras1',
        'outras2',
        'outras3'
      ]
    },
    {
      nome: 'Standard',
      produtos: [
        'outras4',
        'outras5',
        'outras6'
      ]
    }
  ];


  /* ----------------------------------------------------------------------
     SUPERFÍCIES (cena 1) E OPÇÕES (cena 2)
     ---------------------------------------------------------------------- */

  const opcao = (id, nome, img) => ({ id, nome, img });

  const PERGUNTA_AMBIENTE = 'Escolha o ambiente a ser aplicada a tinta';

  const DATA = [
    {
      id: 'paredes',
      nome: 'Paredes\ne Tetos',
      img: IMG.paredes,
      pergunta: PERGUNTA_AMBIENTE,
      opcoes: [
        opcao('exterior', 'Exterior', IMG.exterior),
        opcao('interior', 'Interior', IMG.interior)
      ],
      linhas: GRUPO_1
    },

    {
      id: 'madeiras',
      nome: 'Madeiras',
      img: IMG.madeiras,
      pergunta: PERGUNTA_AMBIENTE,
      opcoes: [
        opcao('exterior', 'Exterior', IMG.exterior),
        opcao('interior', 'Interior', IMG.interior)
      ],
      linhas: GRUPO_2
    },

    {
      id: 'metais',
      nome: 'Metais',
      img: IMG.metais,
      pergunta: 'Escolha o tipo de metal a ser pintado',
      opcoes: [
        opcao('ferrosos', 'Metais ferrosos', IMG.metais),
        opcao('galvanizados', 'Galvanizados', IMG.metais),
        opcao('aluminio', 'Alumínio', IMG.metais)
      ],
      linhas: GRUPO_3
    },

    {
      id: 'outras',
      nome: 'Outras\nSuperfícies',
      img: IMG.outras,
      linhas: GRUPO_4
    }
  ];


  // Monta as linhas de produtos de uma superfície para a opção escolhida
  function linhasDe(superficie, opt) {
    const rotulo = opt
      ? opt.nome
      : superficie.nome.replace(/\n/g, ' ');

    return (superficie.linhas || [])
      .map((linha) => ({
        nome: `${linha.nome} - ${rotulo}`,

        produtos: linha.produtos
          .map((item) => (typeof item === 'string' ? { id: item } : item))
          .filter((item) =>
            !opt || !item.em || [].concat(item.em).includes(opt.id)
          )
          .map((item) => {
            const base = PRODUTOS[item.id];

            if (!base) {
              console.warn(`[home.js] produto não cadastrado: "${item.id}"`);
              return null;
            }

            return item.img ? { ...base, img: item.img } : base;
          })
          .filter(Boolean)
      }))
      .filter((linha) => linha.produtos.length);
  }



  /* ======================================================================
     3. CARREGAMENTO LEVE DAS IMAGENS

     Nada é baixado "de uma vez". Cada imagem é pedida só quando faz sentido:

       - perto da seção (≈ 1 tela antes): conecta no servidor das imagens e
         carrega apenas as 4 bandeiras;
       - mouse / foco / toque numa bandeira: carrega só o próximo passo dela
         (os painéis, ou os produtos se não houver cena 2);
       - mouse / foco / toque numa opção: carrega só os produtos dela;
       - ao clicar: pedido imediato, com prioridade alta.

     Quem não interage não baixa nada além das bandeiras.
     Com "Economia de dados" ligada no aparelho, não antecipa nada.
     ====================================================================== */

  const economizaDados = Boolean(
    navigator.connection && navigator.connection.saveData
  );

  // Guarda a referência para o navegador não cancelar o pedido.
  const pedidos = new Map();

  function prefetch(url, prioridade = 'low') {
    if (!url || economizaDados || pedidos.has(url)) return;

    const img = new Image();

    img.decoding = 'async';
    img.fetchPriority = prioridade;
    img.src = url;

    pedidos.set(url, img);
  }

  const urlsDosProdutos = (superficie, opt) =>
    linhasDe(superficie, opt).flatMap(
      (linha) => linha.produtos.map((p) => p.img)
    );

  function prefetchSuperficie(id, prioridade) {
    const superficie = DATA.find((item) => item.id === id);

    if (!superficie) return;

    if (superficie.opcoes && superficie.opcoes.length) {
      superficie.opcoes.forEach((opt) => prefetch(opt.img, prioridade));
    } else {
      urlsDosProdutos(superficie, null).forEach(
        (url) => prefetch(url, prioridade)
      );
    }
  }

  function prefetchOpcao(superficie, optId, prioridade) {
    if (!superficie) return;

    const opt = (superficie.opcoes || []).find(
      (item) => item.id === optId
    );

    if (opt) {
      urlsDosProdutos(superficie, opt).forEach(
        (url) => prefetch(url, prioridade)
      );
    }
  }

  // Abre a conexão (DNS + TLS) com o servidor das imagens antes do 1º pedido.
  function preconectar() {
    if (economizaDados) return;

    const urls = [];

    DATA.forEach((superficie) => {
      urls.push(superficie.img);

      (superficie.opcoes || []).forEach((opt) => {
        urls.push(opt.img);
        urlsDosProdutos(superficie, opt).forEach((u) => urls.push(u));
      });

      if (!superficie.opcoes) {
        urlsDosProdutos(superficie, null).forEach((u) => urls.push(u));
      }
    });

    const origens = new Set();

    urls.forEach((url) => {
      try {
        const origem = new URL(url, location.href).origin;

        if (origem !== location.origin) origens.add(origem);
      } catch (erro) { /* URL inválida: ignora */ }
    });

    origens.forEach((origem) => {
      if (document.head.querySelector(`link[rel="preconnect"][href="${origem}"]`)) return;

      const link = document.createElement('link');

      link.rel = 'preconnect';
      link.href = origem;

      document.head.appendChild(link);
    });
  }


  /* ======================================================================
     4. ELEMENTOS DO HTML
     ====================================================================== */

  const stage = $('#vmStage');

  if (!stage) return;

  const scenes = {
    1: $('.vm-scene[data-scene="1"]', stage),
    2: $('.vm-scene[data-scene="2"]', stage),
    3: $('.vm-scene[data-scene="3"]', stage)
  };

  const flagsBox = $('#vmFlags');
  const panelsBox = $('#vmPanels');
  const productsBox = $('#vmProducts');
  const soloBox = $('#vmSolo');

  const crumb = $('#vmCrumb');
  const backBtn = $('#vmBack');
  const askEl = $('#vmAsk');
  const choicesEl = $('#vmChoices');

  if (
    !scenes[1] ||
    !scenes[2] ||
    !scenes[3] ||
    !flagsBox ||
    !panelsBox ||
    !productsBox ||
    !soloBox ||
    !backBtn
  ) {
    return;
  }


  /* ======================================================================
     5. UTILITÁRIOS
     ====================================================================== */

  const esc = (value) =>
    String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);

  const label = (value) =>
    esc(value).replace(/\n/g, '<br>');


  // Índices para as animações escalonadas.
  function indexRise(scene) {
    scene.querySelectorAll('.vm-rise').forEach((el, i) => {
      el.style.setProperty('--r', i);
    });
  }


  /* ======================================================================
     6. MONTAGEM DA CENA 1 — BANDEIRAS
     ====================================================================== */

  flagsBox.style.setProperty('--n', DATA.length);

  flagsBox.innerHTML = DATA.map((superficie, i) => `
    <button
      type="button"
      class="vm-shape vm-fan"
      style="--i:${i}"
      data-sol="${esc(superficie.id)}"
      aria-label="${esc(superficie.nome.replace(/\n/g, ' '))}"
    >
      <img
        src="${esc(superficie.img)}"
        alt=""
        loading="lazy"
        decoding="async"
        fetchpriority="low"
      >

      <span class="vm-shape__label">
        ${label(superficie.nome)}
      </span>
    </button>
  `).join('');


  /* ======================================================================
     7. MONTAGEM DA CENA 2 — AMBIENTES / TIPOS DE METAL

     Os painéis e os botões de texto saem de `superficie.opcoes`.
     ====================================================================== */

  function buildPanels(superficie) {
    const opcoes = superficie.opcoes;

    panelsBox.style.setProperty('--n', opcoes.length);
    panelsBox.dataset.count = opcoes.length;

    panelsBox.innerHTML = opcoes.map((opt, i) => `
      <button
        type="button"
        class="vm-shape vm-shape--panel vm-fan"
        style="--i:${i}"
        data-opt="${esc(opt.id)}"
        aria-label="${esc(opt.nome)}"
      >
        <img
          src="${esc(opt.img)}"
          alt=""
          loading="eager"
          decoding="async"
          fetchpriority="low"
        >

        <span class="vm-shape__label">
          ${esc(opt.nome)}
        </span>
      </button>
    `).join('');

    if (crumb) {
      crumb.textContent = superficie.nome.replace(/\n/g, ' ');
    }

    if (askEl) {
      askEl.textContent = superficie.pergunta || 'Escolha uma opção';
    }

    if (choicesEl) {
      choicesEl.innerHTML = opcoes.map((opt) => `
        <button
          type="button"
          class="vm-choice"
          data-opt="${esc(opt.id)}"
        >
          ${esc(opt.nome)}
        </button>
      `).join('');
    }
  }


  /* ======================================================================
     8. MONTAGEM DA CENA 3 — PRODUTOS

     `opt` é a opção escolhida na cena 2. Em superfícies sem cena 2
     (Outras Superfícies) vem null e usamos a própria superfície.
     Os produtos mostrados já passam pelo filtro `em` (ver linhasDe).
     ====================================================================== */

  function buildProducts(superficie, opt) {
    const alvo = opt || superficie;
    const grupos = linhasDe(superficie, opt);

    let k = 0;

    productsBox.innerHTML =
      `<p class="vm-lead vm-rise">${esc(TEXTO)}</p>` +

      (grupos.length ? grupos.map((linha) => `
        <section class="vm-group">

          <h3 class="vm-group__title vm-rise">
            ${esc(linha.nome)}
          </h3>

          <div class="vm-group__items">

            ${linha.produtos.map((produto) => {
              const index = k++;

              return `
                <a
                  class="vm-prod"
                  style="--k:${index}"
                  href="${esc(produto.href || '#')}"
                >

                  <span class="vm-prod__img is-loading">
                    <img
                      src="${esc(produto.img)}"
                      alt="${esc(produto.nome)}"
                      decoding="async"
                    >
                  </span>

                  <span class="vm-prod__txt">

                    <strong>
                      ${esc(produto.nome)}
                    </strong>

                    <small>
                      ${esc(produto.desc || TEXTO)}
                    </small>

                  </span>

                </a>
              `;
            }).join('')}

          </div>

        </section>
      `).join('') : `
        <p class="vm-lead vm-rise">
          Em breve, novos produtos para esta opção.
        </p>
      `);


    // Imagem principal (opção escolhida ou a própria superfície).
    soloBox.innerHTML = `
      <div class="vm-shape vm-shape--panel">

        <img
          src="${esc(alvo.img)}"
          alt=""
          loading="eager"
          decoding="async"
        >

        <span class="vm-shape__label">
          ${label(alvo.nome)}
        </span>

      </div>
    `;

    indexRise(scenes[3]);
  }


  /* ======================================================================
     9. PREPARAÇÃO DAS ANIMAÇÕES
     ====================================================================== */

  indexRise(scenes[1]);
  indexRise(scenes[2]);

  const CLOSE = 650;

  const state = {
    sol: null,
    opt: null
  };

  let current = 1;
  let busy = false;


  // Ajusta a altura do painel conforme a cena ativa.

  const fitHeight = () => {
    const scene = scenes[current];

    if (!scene) return;

    stage.style.height = `${scene.offsetHeight}px`;
  };


  /* ======================================================================
     10. ATIVAÇÃO DAS CENAS
     ====================================================================== */

  function activate(n) {
    scenes[current].classList.remove(
      'is-active',
      'is-in'
    );

    current = n;

    scenes[n].classList.add('is-active');

    backBtn.hidden = n === 1;

    // Registra o estado inicial antes de iniciar as animações.
    void scenes[n].offsetWidth;

    fitHeight();

    requestAnimationFrame(fitHeight);
  }


  /* ======================================================================
     11. ANIMAÇÃO FLIP

     A imagem selecionada se desloca da posição original até a nova posição.
     ====================================================================== */

  function flip(element, first) {
    if (
      reduce ||
      !element ||
      !element.animate ||
      !first
    ) {
      return Promise.resolve();
    }

    const last = element.getBoundingClientRect();

    if (
      !last.width ||
      !last.height ||
      !first.width ||
      !first.height
    ) {
      return Promise.resolve();
    }

    const dx = first.left - last.left;
    const dy = first.top - last.top;

    const sx = first.width / last.width;
    const sy = first.height / last.height;

    const animation = element.animate(
      [
        {
          transformOrigin: 'top left',

          transform: `
            translate(${dx}px, ${dy}px)
            scale(${sx}, ${sy})
          `
        },

        {
          transformOrigin: 'top left',
          transform: 'none'
        }
      ],

      {
        duration: 800,
        easing: 'cubic-bezier(.22, 1, .36, 1)'
      }
    );

    return animation.finished.catch(() => {});
  }


  /* ======================================================================
     12. CENA 1 → CENA 2 (ou direto para a CENA 3)

     Superfícies com `opcoes` abrem a cena 2.
     Superfícies com `linhas` (Outras Superfícies) vão direto aos produtos:
     a própria bandeira clicada voa até a área de produtos.
     ====================================================================== */

  async function toScene2(solId, trigger) {
    if (busy || current !== 1) return;

    const superficie = DATA.find(
      (item) => item.id === solId
    );

    if (!superficie) return;

    busy = true;

    state.sol = superficie;
    state.opt = null;

    // Sem etapa intermediária.
    if (!superficie.opcoes || !superficie.opcoes.length) {
      const first = trigger
        ? trigger.getBoundingClientRect()
        : null;

      trigger?.classList.add('keep');

      scenes[1].classList.remove('is-in');

      await wait(CLOSE - 100);

      buildProducts(superficie, null);

      activate(3);

      const moved = flip(
        $('.vm-shape', soloBox),
        first
      );

      scenes[3].classList.add('is-in');

      await moved;

      busy = false;

      return;
    }

    buildPanels(superficie);

    scenes[1].classList.remove('is-in');

    await wait(CLOSE);

    activate(2);

    scenes[2].classList.add('is-in');

    busy = false;
  }


  /* ======================================================================
     13. CENA 2 → CENA 3

     O painel escolhido acompanha o movimento até a área de produtos.
     ====================================================================== */

  async function toScene3(optId) {
    if (busy || current !== 2 || !state.sol) return;

    const opt = (state.sol.opcoes || []).find(
      (item) => item.id === optId
    );

    if (!opt) return;

    busy = true;

    state.opt = opt;

    // Painel (e não o botão de texto) é quem voa.
    const chosen = $(
      `[data-opt="${opt.id}"]`,
      panelsBox
    );

    const first = chosen
      ? chosen.getBoundingClientRect()
      : null;

    chosen?.classList.add('keep');

    scenes[2].classList.remove('is-in');

    await wait(CLOSE - 100);

    buildProducts(state.sol, opt);

    activate(3);

    const moved = flip(
      $('.vm-shape', soloBox),
      first
    );

    // Os produtos nascem um por um.
    scenes[3].classList.add('is-in');

    await moved;

    busy = false;
  }


  /* ======================================================================
     14. VOLTAR ENTRE AS CENAS
     ====================================================================== */

  async function back() {
    if (busy || current === 1) return;

    busy = true;

    if (current === 3) {
      const solo = $('.vm-shape', soloBox);

      const first = solo
        ? solo.getBoundingClientRect()
        : null;

      scenes[3].classList.remove('is-in');

      await wait(600);

      if (state.opt) {
        // Volta para Exterior / Interior / tipos de metal.
        const chosen = $(
          `[data-opt="${state.opt.id}"]`,
          panelsBox
        );

        activate(2);

        const moved = flip(chosen, first);

        scenes[2].classList.add('is-in');

        await moved;

        chosen?.classList.remove('keep');

        state.opt = null;

      } else {
        // Veio direto da bandeira (Outras Superfícies).
        const flag = $(
          `[data-sol="${state.sol.id}"]`,
          flagsBox
        );

        activate(1);

        const moved = flip(flag, first);

        scenes[1].classList.add('is-in');

        await moved;

        flag?.classList.remove('keep');

        state.sol = null;
      }

    } else {
      panelsBox
        .querySelectorAll('.keep')
        .forEach((element) => {
          element.classList.remove('keep');
        });

      scenes[2].classList.remove('is-in');

      await wait(CLOSE);

      activate(1);

      scenes[1].classList.add('is-in');

      state.sol = null;
    }

    busy = false;
  }


  /* ======================================================================
     15. EVENTOS DE INTERAÇÃO
     ====================================================================== */

  // Antecipa o próximo passo quando a pessoa demonstra intenção
  // (mouse em cima, foco do teclado ou toque).
  function intencao(box, seletor, acao) {
    const handler = (event) => {
      const alvo = event.target.closest(seletor);

      if (alvo && box.contains(alvo)) acao(alvo);
    };

    box.addEventListener('pointerover', handler);
    box.addEventListener('focusin', handler);
    box.addEventListener('touchstart', handler, { passive: true });
  }

  intencao(flagsBox, '[data-sol]', (el) => {
    prefetchSuperficie(el.dataset.sol);
  });

  intencao(scenes[2], '[data-opt]', (el) => {
    prefetchOpcao(state.sol, el.dataset.opt);
  });


  // Seleção de superfícies.
  flagsBox.addEventListener('click', (event) => {
    const button = event.target.closest('[data-sol]');

    if (!button || !flagsBox.contains(button)) return;

    prefetchSuperficie(button.dataset.sol, 'high');

    toScene2(button.dataset.sol, button);
  });


  // Seleção de ambiente / tipo de metal.
  // Funciona nos painéis com imagem e nos botões de texto.
  scenes[2].addEventListener('click', (event) => {
    const button = event.target.closest('[data-opt]');

    if (!button || !scenes[2].contains(button)) return;

    prefetchOpcao(state.sol, button.dataset.opt, 'high');

    toScene3(button.dataset.opt);
  });


  // Estado visual das latas: carregando / com erro.
  // (load e error não "sobem" na árvore; por isso usamos a fase de captura.)
  productsBox.addEventListener('load', (event) => {
    if (event.target.tagName !== 'IMG') return;

    event.target.parentElement.classList.remove('is-loading');
  }, true);

  productsBox.addEventListener('error', (event) => {
    if (event.target.tagName !== 'IMG') return;

    const caixa = event.target.parentElement;

    caixa.classList.remove('is-loading');
    caixa.classList.add('is-broken');
  }, true);


  // Botão voltar.
  backBtn.addEventListener('click', back);


  // Tecla ESC.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      back();
    }
  });


  /* ======================================================================
     16. INICIALIZAÇÃO
     ====================================================================== */

  scenes[1].classList.add('is-active');

  fitHeight();


  // Observa mudanças de altura das cenas.
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(() => {
      fitHeight();
    });

    Object.values(scenes).forEach((scene) => {
      observer.observe(scene);
    });

  } else {
    window.addEventListener('resize', fitHeight);
  }


  /* ======================================================================
     17. ENTRADA INICIAL DAS BANDEIRAS
     ====================================================================== */

  const reveal = () => {
    scenes[1].classList.add('is-in');
  };

  if (
    reduce ||
    !('IntersectionObserver' in window)
  ) {
    reveal();

  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries.some((entry) => entry.isIntersecting)
        ) {
          reveal();
          observer.disconnect();
        }
      },
      {
        threshold: 0.35
      }
    );

    observer.observe(stage);
  }


  /* ======================================================================
     18. AQUECIMENTO

     Quando a seção está a cerca de uma tela de distância: conecta no
     servidor das imagens e carrega só as bandeiras.
     ====================================================================== */

  (function aquecer() {
    const iniciar = () => {
      preconectar();

      DATA.forEach((superficie) => prefetch(superficie.img));
    };

    if (!('IntersectionObserver' in window)) {
      iniciar();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        iniciar();
        observer.disconnect();
      }
    }, { rootMargin: '900px 0px' });

    observer.observe(stage);
  })();

})();

