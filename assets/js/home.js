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
    'https://ik.imagekit.io/r5go3drjx/Emborrachada-3-6L-26.png';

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
    'https://ik.imagekit.io/r5go3drjx/Emborrachada-3-6L-26.png'
  ),
  ceramica: P(
    'Cerâmica',
    'Impermeabiliza / Super resistente / Lavável',
    '/produto/38/ceramica/',
    'https://ik.imagekit.io/r5go3drjx/Ceramica-3-6-L-26-(1).png'
  ),
  colore: P(
    'Colore',
    'Máxima cobertura / Super resistente / Lavável',
    '/produto/1/colore-color-system/',
    'https://ik.imagekit.io/r5go3drjx/Colore-3-6-26-(2)%20(1).png'
  ),
  renoveFosco: P(
    'Renove Fosco',
    'Bom rendimento / Antimofo / Fácil aplicação',
    '/produto/53/renove-fosco/',
    'https://ik.imagekit.io/r5go3drjx/Renove-Fosco-(2).png'
  ),
  renoveSemibrilho: P(
    'Renove Semibrilho',
    'Bom rendimento / Antimofo / Fácil aplicação',
    '/produto/9/renove-semibrilho/',
    'https://ik.imagekit.io/r5go3drjx/Renove-Semibrilho-(1).png'
  ),
  turbo: P(
    'Turbo',
    'Bom rendimento / Ótima cobertura / Fácil aplicação',
    '/produto/10/turbo/',
    'https://ik.imagekit.io/r5go3drjx/Turbo-26-(1).png'
  ),

  // --- MADEIRAS ---
  vernizDuploFiltro: P(
    'Verniz Duplo Filtro Solar e Marítimo',
    'Secagem rápida / Ótimo alastramento / Fácil lixabilidade',
    '/produto/21/verniz-duplo-filtro-solar-e-maritimo/',
    'https://ik.imagekit.io/r5go3drjx/Verniz-MAritimo-3-6L-(1)%20(2).png'
  ),
  seladorMadeira: P(
    'Selador Madeira Concentrado e Acabamento',
    'Secagem rápida / Ótimo alastramento / Fácil lixabilidade',
    '/produto/22/selador-madeira-concentrado-e-acabamento/',
    'https://ik.imagekit.io/r5go3drjx/Selamais-3-6l-26.png'
  ),

  // --- METAIS ---
  esmalteB52: P(
    'Esmalte B-52',
    'Secagem rápida / Anticorrosivo / Brilho duradouro',
    '/produto/8/esmalte-b-52/',
    'https://ik.imagekit.io/r5go3drjx/Esmalte-B52-3L.png'
  ),
  zarcao: P(
    'Zarcão',
    'Secagem rápida / Anticorrosivo / Fundo e acabamento',
    '/produto/5/zarcao',
    'https://ik.imagekit.io/r5go3drjx/Zarcao-3-L-26-(1)-(1).png'
  ),
  esmalteMetalico: P(
    'Esmalte Metálico Premium',
    'Secagem rápida / Anticorrosivo / Fundo e acabamento',
    '/produto/55/esmalte-metalico/',
    'https://ik.imagekit.io/r5go3drjx/Esmalte-Alto-Brilho-3-0L-26.png'
  ),
  esmalteAgricola: P(
    'Esmalte Sintético Agrícola',
    'Secagem rápida / Resistente ao sol e chuva / Pronto para uso',
    '/produto/73/esmalte-agricola/',
    'https://ik.imagekit.io/r5go3drjx/Esmalte-Agricola-3-6l-(1).png'
  ),
  esmalteAltoBrilho: P(
    'Esmalte Alto Brilho',
    'Bom rendimento / Ótima cobertura / Fácil aplicação',
    '/produto/11/esmalte-alto-brilho/',
    'https://ik.imagekit.io/r5go3drjx/Esmalte-Alto-Brilho-3-0L-26.png'
  ),
  galvetto: P(
    'Galvetto',
    'Secagem rápida / Resistente ao sol e chuva / Ótima aderência',
    '/produto/58/galvetto-fundo-e-acabamento-p-galvanizado/',
    'https://ik.imagekit.io/r5go3drjx/Galvetto-3-6l-26.png'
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

/* =========================================================================
   velozcoloria.js — Seção "VelozColor IA · Catálogo Cores Prontas"
   1) Dados: famílias, cores (com HEX), produtos e cartelas
   2) Cena 1: bandeiras das famílias
   3) Cena 2: tons da família + busca por nome
   4) Cena 3: cor escolhida + produtos onde ela existe + ChatGPT
   5) Transições (FLIP), fundo que muda com o tom, carregamento leve
   ========================================================================= */

(() => {
  'use strict';

  /* ======================================================================
     1. DADOS — ALTERE AQUI
     ====================================================================== */

  // Lata padrão (provisória) para produtos sem foto própria.
  const LATA = 'https://i.postimg.cc/QCWXVbpy/1708646476-%284%29.png';

  // Texto que aparece embaixo de cada lata (igual ao PDF).
  const TEXTO_PRODUTO = 'Aqui você consegue escolher o melhor produto para seu ambiente.';

  /* ----------------------------------------------------------------------
     PRODUTOS
     linha: título do grupo na cena 3 (ex.: 'Standard - Exterior').
     Produtos com a mesma linha ficam juntos, embaixo do mesmo título.
     ---------------------------------------------------------------------- */
  const PRODUTOS = {
    emborrachada: {
      nome: 'Emborrachada',
      linha: 'Premium - Exterior',
      href: '/produto/70/tinta-emborrachada/',
      img: 'https://ik.imagekit.io/r5go3drjx/Emborrachada-3-6L-26.png'
    },
    colore: {
      nome: 'Colore',
      linha: 'Premium - Exterior e Interior',
      href: '/produto/1/colore-color-system/',
      img: 'https://ik.imagekit.io/r5go3drjx/Emborrachada-3-6L-26.png'
    },
    renoveFosco: {
      nome: 'Renove Fosco',
      linha: 'Standard - Exterior',
      href: '/produto/53/renove-fosco/',
      img: 'https://ik.imagekit.io/r5go3drjx/Renove-Fosco-(2).png'
    },
    renoveSemibrilho: {
      nome: 'Renove Semibrilho',
      linha: 'Standard - Exterior',
      href: '/produto/9/renove-semibrilho/',
      img: 'https://ik.imagekit.io/r5go3drjx/Renove-Semibrilho-(1).png'
    },
    turbo: {
      nome: 'Turbo',
      linha: 'Standard - Exterior',
      href: '/produto/10/turbo/',
      img: 'https://ik.imagekit.io/r5go3drjx/Turbo-26-(1).png?updatedAt=1797250269935'
    },
    destack: {
      nome: 'Destack',
      linha: 'Ecônomico - Interior',
      href: '/produto/12/destack/',            // TODO: link da página do Destack
      img: 'https://ik.imagekit.io/r5go3drjx/Destack%2026.png?updatedAt=1797009241027'             // TODO: foto da lata do Destack
    },
    novoLar: {
      nome: 'Novo Lar',
      linha: 'Ecônomico - Interior',
      href: '/produto/13/novo-lar/',            // TODO: link da página do Novo Lar
      img: 'https://ik.imagekit.io/r5go3drjx/Novo%20Lar%2026%20(2).png?updatedAt=1797009241390'             // TODO: foto da lata do Novo Lar
    }
  };

  // Ordem dos grupos na cena 3.
  const ORDEM_LINHAS = [
    'Premium - Exterior',
    'Premium - Exterior e Interior',
    'Standard - Exterior e Interior',
    'Ecônomico - Interior'
  ];

  /* ----------------------------------------------------------------------
     CARTELAS -> PRODUTOS
     Cada cor diz em quais cartelas está; a cartela diz quais produtos mostrar.
     ---------------------------------------------------------------------- */
  const CARTELAS = {
    destack:      ['destack', 'novoLar'],                        // Destack e Novo Lar
    renove:       ['renoveSemibrilho', 'renoveFosco', 'turbo'],  // Renove SB, Renove F e Turbo
    colore:       ['colore'],                                    // Colore
    emborrachada: ['emborrachada']                               // Tinta Emborrachada
  };

  /* ----------------------------------------------------------------------
     FAMÍLIAS E CORES
     ['Nome', '#HEX', 'cartelas onde a cor existe']
     Separadas só pela tonalidade do HEX (do mais claro ao mais escuro).
     Cores com o mesmo nome e mesmo HEX em várias cartelas viram uma só.
     ---------------------------------------------------------------------- */
  const FAMILIAS = [
    { id: 'offwhites', nome: 'Off-Whites', cor: '#bbbdc0' },
    { id: 'vermelhos', nome: 'Vermelhos',  cor: '#a25642' },
    { id: 'laranjas',  nome: 'Laranjas',   cor: '#f5821f' },
    { id: 'amarelos',  nome: 'Amarelos',   cor: '#ffc707' },
    { id: 'verdes',    nome: 'Verdes',     cor: '#4fb848' },
    { id: 'azuis',     nome: 'Azuis',      cor: '#3b64a8' },
    { id: 'violetas',  nome: 'Violetas',   cor: '#9e76b4' },
    { id: 'neutros',   nome: 'Neutros',    cor: '#ac8b78' }
  ];

  const CORES = {
    offwhites: [
   
      ['Branco Polar', '#efeff0', 'emborrachada'],
      ['Algodão Egípcio', '#efeff0', 'emborrachada'],
      ['Branco Neve', '#ebebeb', 'colore, renove, destack'],
      ['Marfim', '#f0ebc3', 'destack,renove'],
      ['Pérola', '#eee7d4', 'destack,renove'],
      ['Rosa Eterno', '#f2e1e3', 'renove'],
      ['Pérola', '#ede8c8', 'emborrachada'],
      ['Rosa Pálido', '#eed1df', 'destack,renove'],
      ['Gelo Seco', '#dcdad7', 'destack'],
      ['Palha', '#e0dbbc', 'emborrachada'],
      ['Palha', '#d9d4c6', 'destack,renove'],
      ['Marfim', '#d4d0b6', 'emborrachada'],
      ['Branco Gelo', '#ccccc7', 'emborrachada'],
      ['Branco Gelo', '#c0c0c0', 'renove'],
      ['Branco Gelo', '#bebebe', 'destack,colore'],
    ],
    vermelhos: [
      ['Rosa Bebê', '#e89ba4', 'destack,renove'],
      ['Amora', '#dfa097', 'destack'],
      ['Peroba', '#cc9e9d', 'emborrachada'],
      ['Leveza', '#df8dae', 'destack'],
      ['Rosa Plissê', '#bd93b2', 'emborrachada'],
      ['Blush', '#c98ea0', 'renove'],
      ['Rosa Sintonia', '#d78583', 'renove'],
      ['Rosa Pink', '#c87bac', 'renove'],
      ['Vermelho Veneza', '#d2786f', 'destack'],
      ['Pitáia', '#d16a8b', 'renove'],
      ['Vermelho Rubi', '#b4535e', 'destack'],
      ['Rosa', '#905b90', 'renove'],
      ['Licor Framboesa', '#a54a4f', 'emborrachada'],
      ['Vermelho Amor', '#c13e3d', 'renove'],
      ['Melancia', '#8d2a39', 'renove'],
    ],
    laranjas: [
      ['Flor da Serra', '#e8bda9', 'renove'],
      ['Pêssego', '#f3b994', 'renove'],
      ['Pêssego', '#e3b794', 'destack'],
      ['Salmão', '#dfb59a', 'destack'],
      ['Salmão', '#df9e7c', 'renove'],
      ['Cenoura', '#d67f34', 'renove'],
      ['Cerâmica Natural', '#e3682b', 'emborrachada'],
    ],
    amarelos: [
      ['Ipê Amarelo', '#fef19c', 'colore'],
      ['Amarelo Canário', '#f0e372', 'destack,renove'],
      ['El Royale', '#f2ce5c', 'emborrachada'],
      ['Margarida', '#eccf5a', 'destack'],

      ['Damasco', '#eabd81', 'destack'],
      ['Amarelo Ouro', '#eec439', 'destack,renove,colore'],
      ['Ocre', '#cf9b39', 'renove'],
    ],
    verdes: [
      ['Lago Pesqueiro', '#cde7dc', 'emborrachada'],
      ['Verde Norte', '#cde7dc', 'emborrachada'],
      ['Cristal', '#d1e0b4', 'renove'],
      ['Verde Primavera', '#dce07e', 'renove'],
      ['Verde Malva', '#c3dcca', 'colore'],
      ['Chuva de Granizo', '#c1d1ba', 'colore'],
      ['Hortelã Selvagem', '#b4d0a9', 'destack'],
      ['Verde Limão', '#b0d588', 'destack,renove'],
      ['Cidreira', '#bbc6a0', 'renove'],
      ['Cristal', '#b1c3b2', 'destack'],
      ['Verde Piscina', '#a8c4bf', 'destack'],
      ['Verde Angra', '#99ad6e', 'destack'],
      ['Verde Aruana', '#77aba8', 'destack'],
      ['Verde Alface', '#82b359', 'renove'],
      ['Verde Imperial', '#55b59d', 'renove'],
      ['Verde Paisagem', '#739ea8', 'destack'],
      ['Verde Astral', '#709ba6', 'destack'],
      ['Alga Marinha', '#659aa6', 'renove'],
      ['Verde Campo', '#629663', 'renove'],
      ['Verde Malva', '#5e8d98', 'colore'],
      ['Verde Atlântico', '#408260', 'renove'],
      ['Verde Floresta', '#3e7e60', 'destack'],
    ],
    azuis: [
      ['Safira', '#c4dfe2', 'colore'],
      ['Azul Céu', '#c0d6e6', 'destack'],
      ['Azul Fofura', '#94d9f8', 'emborrachada'],
      ['Azul Céu', '#a8c6db', 'renove'],
      ['Jeans Novo', '#b1bdc9', 'colore'],
      ['Azul Jeans', '#80b1db', 'destack'],
      ['Cinza Iluminado', '#8cadc2', 'emborrachada'],
      ['Verde Costeiro', '#45bedf', 'emborrachada'],
      ['Jeans Novo', '#8f9cbb', 'colore'],
      ['Azul Celeste', '#5092c2', 'destack'],
      ['Azul Oceano', '#548dca', 'renove'],
      ['Azul Tritom', '#6b8391', 'emborrachada'],
      ['Azul Oceano', '#0986b1', 'emborrachada'],
      ['Azul Oceano', '#466290', 'destack'],
      ['Azul Cobalto', '#414f8d', 'renove'],
      ['Azul Profundo', '#354778', 'renove'],
      ['Azul Leal', '#214182', 'emborrachada'],
    ],
    violetas: [
      ['Lilás', '#dcb7c7', 'destack'],
      ['Aroma de Orvalho', '#b8b5bb', 'destack'],
      ['Aroma de Orvalho', '#b2b4cc', 'renove'],
      ['Azaléia', '#cca1ba', 'destack'],
      ['Licor de Alfazema', '#8aaef2', 'emborrachada'],
      ['Lilás', '#b98fb3', 'renove'],
      ['Lilás Plenitude', '#7899d6', 'emborrachada'],
      ['Lavanda', '#967d93', 'destack'],
      ['Rosa Açai', '#806675', 'destack'],
      ['Orquídea', '#6767a4', 'renove'],
      ['Açai', '#3c283c', 'renove'],
    ],
    neutros: [
      ['Cinza Prata', '#e0ddd3', 'emborrachada'],
      ['Areia do Araguaia', '#ded6c0', 'destack'],
      ['Areia', '#d7cbbd', 'destack,renove'],
      ['Castanha', '#c9c0ae', 'destack'],
      ['Viúva Negra', '#bab9ba', 'colore'],
      ['Casca de Amendoim', '#cfbb70', 'colore'],
      ['Cinza Bronze', '#b8b6b1', 'emborrachada'],
      ['Areia', '#c7b097', 'emborrachada'],
      ['Cipó Seco', '#bab1a3', 'colore'],
      ['Chuvisco', '#a4aea7', 'destack,renove'],
      ['Cimento Queimado', '#9e9e9e', 'renove'],
      ['Cipó Seco', '#a39c94', 'colore'],
      ['Cinza Médio', '#9c9c9c', 'renove'],
      ['Tijolo Queimado', '#ba985c', 'colore'],
      ['Camurça', '#a69a85', 'destack,renove'],
      ['Ocre Escuro', '#b5965f', 'destack'],
      ['Níquel', '#9394a0', 'renove'],
      ['Renda Sicília', '#969192', 'colore'],
      ['Cinza Neutro', '#94918a', 'destack,renove'],
      ['Cinza Médio', '#8b8b96', 'destack'],
      ['Milenium', '#848ba0', 'renove'],
      ['Superfície Lunar', '#738c8c', 'emborrachada'],
      ['Amêndoa', '#9e7e49', 'destack'],
      ['Porcelana', '#937c67', 'renove'],
      ['Casca de Amendoim', '#92804b', 'colore'],
      ['Cinza Histórico', '#7e807f', 'emborrachada'],
      ['Concreto', '#80795c', 'destack'],
      ['Chuva de Granizo', '#6d769d', 'colore'],
      ['Cerrado', '#87755d', 'destack'],
      ['Tijolo Queimado', '#986846', 'colore'],
      ['Palhoça do Norte', '#856e43', 'colore'],
      ['Fortaleza de Pedra', '#a65d39', 'emborrachada'],
      ['Meio Amargo', '#86673c', 'renove'],
      ['Meio Amargo', '#7e5e50', 'destack'],
      ['Marrom Absoluto', '#434d32', 'emborrachada'],
      ['Café', '#593d32', 'renove'],
      ['Cerâmica', '#692b1d', 'emborrachada'],
      ['Preto', '#2e2e2d', 'destack,renove'],
    ],
  };

  /* ======================================================================
     2. CONFIGURAÇÕES E UTILITÁRIOS
     ====================================================================== */

  const root = document.getElementById('velozColorIA');
  if (!root) return;

  const $ = (sel, el = root) => el.querySelector(sel);

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);

  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  const ROXO = getComputedStyle(root).getPropertyValue('--vc-roxo').trim() || '#6b0c79';

  // --- Cor ---
  const rgbOf = (hex) => ({
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16)
  });

  // Luminância relativa (WCAG) — decide texto claro/escuro e o fundo.
  function lum(hex) {
    const { r, g, b } = rgbOf(hex);
    const f = (v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  }

  function toHsl(hex) {
    let { r, g, b } = rgbOf(hex);
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return { h, s, l };
  }

  function fromHsl(h, s, l) {
    const hue = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    let r = l;
    let g = l;
    let b = l;
    if (s) {
      const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const p = 2 * l - q;
      r = hue(p, q, h + 1 / 3);
      g = hue(p, q, h);
      b = hue(p, q, h - 1 / 3);
    }
    const x = (v) => Math.round(v * 255).toString(16).padStart(2, '0');
    return `#${x(r)}${x(g)}${x(b)}`;
  }

  // Fundo da seção a partir de um tom: mantém o matiz e escurece
  // até o texto branco ficar legível. ("O fundo muda conforme o tom")
  function fundo(hex) {
    const { h, s } = toHsl(hex);
    let { l } = toHsl(hex);
    let out = hex;
    while (lum(out) > 0.17 && l > 0.06) {
      l -= 0.015;
      out = fromHsl(h, s, l);
    }
    return out;
  }

  const claro = (hex) => lum(hex) > 0.42;

  function setBg(hex) {
    root.style.setProperty('--vc-bg', hex);
  }

  /* ======================================================================
     3. MONTAGEM DO CATÁLOGO
     ====================================================================== */

  const todas = [];

  FAMILIAS.forEach((fam) => {
    fam.tons = (CORES[fam.id] || []).map(([nome, hex, cartelas], i) => {
      const cor = {
        id: `${fam.id}-${i}`,
        nome,
        hex: hex.toLowerCase(),
        fam,
        cartelas: cartelas.split(',').map((c) => c.trim()).filter(Boolean)
      };
      todas.push(cor);
      return cor;
    });
  });

  const porId = new Map(todas.map((c) => [c.id, c]));

  // Produtos onde a cor existe, agrupados por linha.
  function linhasDaCor(cor) {
    const ids = [];
    cor.cartelas.forEach((cartela) => {
      (CARTELAS[cartela] || []).forEach((id) => {
        if (!ids.includes(id)) ids.push(id);
      });
    });

    const grupos = new Map();
    ids.forEach((id) => {
      const p = PRODUTOS[id];
      if (!p) {
        console.warn(`[velozcoloria.js] produto não cadastrado: "${id}"`);
        return;
      }
      const linha = p.linha || 'Linhas';
      if (!grupos.has(linha)) grupos.set(linha, []);
      grupos.get(linha).push(p);
    });

    const ordem = (n) => {
      const i = ORDEM_LINHAS.indexOf(n);
      return i < 0 ? 99 : i;
    };

    return [...grupos.entries()]
      .sort((a, b) => ordem(a[0]) - ordem(b[0]))
      .map(([nome, produtos]) => ({ nome, produtos }));
  }

  /* ======================================================================
     4. ELEMENTOS
     ====================================================================== */

  const stage = $('#vcStage');
  const scenes = {
    1: $('.vc-scene[data-scene="1"]'),
    2: $('.vc-scene[data-scene="2"]'),
    3: $('.vc-scene[data-scene="3"]')
  };
  const tabsBox = $('#vcTabs');
  const board = $('#vcBoard');
  const tonesBox = $('#vcTones');
  const emptyEl = $('#vcEmpty');
  const famEl = $('#vcFamily');
  const fam3El = $('#vcFamily3');
  const searchEl = $('#vcSearch');
  const linesBox = $('#vcLines');
  const chosenBox = $('#vcChosen');
  const ctaBtn = $('#vcCta');
  const backBtn = $('#vcBack');
  const toastEl = $('#vcToast');

  if (!stage || !scenes[1] || !scenes[2] || !scenes[3] || !tabsBox || !tonesBox) return;

  function indexRise(scene) {
    scene.querySelectorAll('.vc-rise').forEach((el, i) => el.style.setProperty('--r', i));
  }
  Object.values(scenes).forEach(indexRise);

  /* ======================================================================
     5. CENA 1 — BANDEIRAS DAS FAMÍLIAS
     ====================================================================== */

  tabsBox.innerHTML = FAMILIAS.map((fam, i) => `
    <button type="button" class="vc-tab vc-shadow" style="--i:${i};z-index:${i + 1}"
            data-fam="${esc(fam.id)}" aria-label="${esc(fam.nome)}: ver tons">
      <span class="vc-flag" style="--c:${esc(fam.cor)}"></span>
      <span class="vc-tab__label">${esc(fam.nome)}</span>
    </button>
  `).join('');

  /* ======================================================================
     6. CENA 2 — TONS
     ====================================================================== */

  function flagInner(cor) {
    return `
      <span class="vc-flag__txt">
        <span class="vc-flag__name">${esc(cor.nome)}</span>
        <span class="vc-flag__hex">${esc(cor.hex.toUpperCase())}</span>
      </span>`;
  }

  function renderTones(lista) {
    tonesBox.innerHTML = lista.map((cor, i) => `
      <button type="button" class="vc-tone" style="--k:${Math.min(i, 14)}"
              data-id="${esc(cor.id)}" aria-label="${esc(cor.nome)} ${esc(cor.hex.toUpperCase())}">
        <span class="vc-tone__wrap">
          <span class="vc-flag${claro(cor.hex) ? ' is-light' : ''}" style="--c:${esc(cor.hex)}">
            ${flagInner(cor)}
          </span>
        </span>
      </button>
    `).join('');

    const cols = parseInt(getComputedStyle(tonesBox).getPropertyValue('--cols'), 10) || 5;
    tonesBox.classList.toggle('is-few', lista.length <= cols * 2);

    emptyEl.hidden = lista.length > 0;
    tonesBox.hidden = lista.length === 0;
    tonesBox.scrollLeft = 0;
    requestAnimationFrame(updateArrows);
  }

  function updateArrows() {
    const max = tonesBox.scrollWidth - tonesBox.clientWidth;
    board.classList.toggle('no-scroll', max <= 2 || tonesBox.hidden);
    board.classList.toggle('at-start', tonesBox.scrollLeft <= 2);
    board.classList.toggle('at-end', tonesBox.scrollLeft >= max - 2);
  }

  tonesBox.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);

  const page = (dir) => {
    tonesBox.scrollBy({ left: dir * tonesBox.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  };
  $('#vcPrev')?.addEventListener('click', () => page(-1));
  $('#vcNext')?.addEventListener('click', () => page(1));

  // Roda do mouse vira rolagem horizontal dentro do quadro (só se houver mais tons).
  tonesBox.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const max = tonesBox.scrollWidth - tonesBox.clientWidth;
    if (max <= 2) return;
    const indo = e.deltaY > 0;
    if ((indo && tonesBox.scrollLeft >= max - 2) || (!indo && tonesBox.scrollLeft <= 2)) return;
    e.preventDefault();
    tonesBox.scrollBy({ left: e.deltaY * 1.4, behavior: 'auto' });
  }, { passive: false });

  /* ======================================================================
     7. CENA 3 — COR ESCOLHIDA + PRODUTOS
     ====================================================================== */

  function buildProducts(cor) {
    fam3El.textContent = cor.fam.nome;

    const grupos = linhasDaCor(cor);
    let k = 0;

    linesBox.innerHTML = grupos.map((g) => `
      <section class="vc-line vc-rise">
        <h4 class="vc-line__title">${esc(g.nome)}</h4>
        <div class="vc-line__items">
          ${g.produtos.map((p) => `
            <a class="vc-prod" style="--k:${k++}" href="${esc(p.href || '#')}"
               aria-label="${esc(p.nome)}: ver produto">
              <span class="vc-prod__img is-loading">
                <img src="${esc(p.img || LATA)}" alt="${esc(p.nome)}" decoding="async">
              </span>
              <span class="vc-prod__txt">${esc(p.texto || TEXTO_PRODUTO)}</span>
            </a>
          `).join('')}
        </div>
      </section>
    `).join('');

    chosenBox.innerHTML = `
      <div class="vc-shadow">
        <span class="vc-flag${claro(cor.hex) ? ' is-light' : ''}" style="--c:${esc(cor.hex)}">
          ${flagInner(cor)}
        </span>
      </div>`;

    indexRise(scenes[3]);
  }

  // Estado das latas: carregando / com erro.
  linesBox.addEventListener('load', (e) => {
    if (e.target.tagName === 'IMG') e.target.parentElement.classList.remove('is-loading');
  }, true);
  linesBox.addEventListener('error', (e) => {
    if (e.target.tagName !== 'IMG') return;
    const caixa = e.target.parentElement;
    caixa.classList.remove('is-loading');
    caixa.classList.add('is-broken');
  }, true);

  /* ======================================================================
     8. CARREGAMENTO LEVE DAS IMAGENS
     As latas só são pedidas quando a pessoa mostra intenção (mouse, foco
     ou toque num tom). Com "Economia de dados" ligada, nada é antecipado.
     ====================================================================== */

  const economiza = Boolean(navigator.connection && navigator.connection.saveData);
  const pedidos = new Map();

  function prefetch(url, prioridade = 'low') {
    if (!url || economiza || pedidos.has(url)) return;
    const img = new Image();
    img.decoding = 'async';
    img.fetchPriority = prioridade;
    img.src = url;
    pedidos.set(url, img);
  }

  const prefetchCor = (cor, prioridade) => {
    linhasDaCor(cor).forEach((g) => g.produtos.forEach((p) => prefetch(p.img || LATA, prioridade)));
  };

  /* ======================================================================
     9. CENAS E TRANSIÇÕES
     ====================================================================== */

  const state = { fam: null, cor: null, busca: '' };
  let current = 1;
  let busy = false;

  const fitHeight = () => {
    const scene = scenes[current];
    if (scene) stage.style.height = `${scene.offsetHeight}px`;
  };

  function activate(n) {
    scenes[current].classList.remove('is-active', 'is-in');
    current = n;
    scenes[n].classList.add('is-active');
    backBtn.hidden = n === 1;
    void scenes[n].offsetWidth;
    fitHeight();
    requestAnimationFrame(fitHeight);
  }

  // FLIP: o elemento "voa" da posição antiga até a nova.
  function flip(el, first) {
    if (reduce || !el || !el.animate || !first) return Promise.resolve();
    const last = el.getBoundingClientRect();
    if (!last.width || !last.height || !first.width || !first.height) return Promise.resolve();

    const anim = el.animate([
      {
        transformOrigin: 'top left',
        transform: `translate(${first.left - last.left}px, ${first.top - last.top}px)
                    scale(${first.width / last.width}, ${first.height / last.height})`
      },
      { transformOrigin: 'top left', transform: 'none' }
    ], { duration: 850, easing: 'cubic-bezier(.22, 1, .36, 1)' });

    return anim.finished.catch(() => {});
  }

  // Cena 1 -> Cena 2
  async function abrirFamilia(famId, trigger) {
    if (busy || current !== 1) return;
    const fam = FAMILIAS.find((f) => f.id === famId);
    if (!fam) return;

    busy = true;
    state.fam = fam;
    state.busca = '';
    if (searchEl) searchEl.value = '';

    trigger?.classList.add('keep');
    setBg(fundo(fam.cor));
    scenes[1].classList.remove('is-in');

    await wait(620);

    trigger?.classList.remove('keep');
    famEl.textContent = fam.nome;
    renderTones(fam.tons);
    activate(2);
    scenes[2].classList.add('is-in');

    busy = false;
  }

  // Cena 2 -> Cena 3
  async function escolherCor(id) {
    if (busy || current !== 2) return;
    const cor = porId.get(id);
    if (!cor) return;

    busy = true;
    state.cor = cor;

    const btn = tonesBox.querySelector(`[data-id="${id}"]`);
    const flagEl = btn?.querySelector('.vc-flag');
    const first = flagEl ? flagEl.getBoundingClientRect() : null;

    btn?.classList.add('keep');
    setBg(fundo(cor.hex));
    scenes[2].classList.remove('is-in');

    await wait(520);

    buildProducts(cor);
    activate(3);

    const moved = flip($('.vc-flag', chosenBox), first);
    scenes[3].classList.add('is-in');

    await moved;
    busy = false;
  }

  // Voltar
  async function back() {
    if (busy || current === 1) return;
    busy = true;

    if (current === 3) {
      const chosen = $('.vc-flag', chosenBox);
      const first = chosen ? chosen.getBoundingClientRect() : null;

      scenes[3].classList.remove('is-in');
      await wait(480);

      setBg(fundo(state.fam ? state.fam.cor : state.cor.fam.cor));
      activate(2);

      const btn = tonesBox.querySelector(`[data-id="${state.cor.id}"]`);
      const moved = flip(btn?.querySelector('.vc-flag'), first);
      scenes[2].classList.add('is-in');

      await moved;
      btn?.classList.remove('keep');
      state.cor = null;

    } else {
      tonesBox.querySelectorAll('.keep').forEach((el) => el.classList.remove('keep'));
      scenes[2].classList.remove('is-in');
      setBg(ROXO);

      await wait(560);

      activate(1);
      scenes[1].classList.add('is-in');
      state.fam = null;
    }

    busy = false;
  }

  /* ======================================================================
     10. BUSCA POR NOME
     Vazia: mostra a família escolhida. Com texto: procura no catálogo todo.
     ====================================================================== */

  let debounce;
  searchEl?.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      const q = norm(searchEl.value.trim());
      state.busca = q;

      if (!q) {
        famEl.textContent = state.fam ? state.fam.nome : '';
        renderTones(state.fam ? state.fam.tons : []);
      } else {
        const achadas = todas.filter((c) =>
          norm(c.nome).includes(q) || c.hex.includes(q.replace('#', ''))
        );
        famEl.textContent = achadas.length === 1 ? achadas[0].fam.nome : 'Busca';
        renderTones(achadas);
      }

      // Reinicia a entrada dos tons.
      scenes[2].classList.remove('is-in');
      void scenes[2].offsetWidth;
      scenes[2].classList.add('is-in');
      fitHeight();
    }, 160);
  });

  searchEl?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const primeiro = tonesBox.querySelector('[data-id]');
      if (primeiro) escolherCor(primeiro.dataset.id);
    }
  });

  /* ======================================================================
     11. CHATGPT (mesmo prompt do simulador de cores)
     ====================================================================== */

  function prompt(cor) {
    const { r, g, b } = rgbOf(cor.hex);
    const hex = cor.hex.toUpperCase();
    return `Aja como um especialista em visualização arquitetônica e edição fotorealista.
Na imagem que vou enviar a seguir, identifique exclusivamente as superfícies de parede principais e aplique a cor oficial da marca Tintas Veloz (Nome: ${cor.nome}, HEX: ${hex}, RGB: ${r}, ${g}, ${b}).

Utilize exatamente os valores informados, sem qualquer ajuste, interpretação ou variação de tonalidade.

Preserve integralmente:
- iluminação natural e artificial
- sombras e oclusão de luz
- textura da alvenaria ou acabamento existente

A aplicação deve respeitar limites físicos reais da parede (quinas, portas, janelas), sem invadir móveis ou objetos.
Mantenha a imagem original como base absoluta e altere apenas a cor da parede com acabamento realista.`;
  }

  let toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 4200);
  }

  function abrirChatGPT() {
    if (!state.cor) return;
    const texto = prompt(state.cor);

    // Abre no próprio clique, para o navegador não bloquear.
    const win = window.open(`https://chatgpt.com/?q=${encodeURIComponent(texto)}`, '_blank', 'noopener');

    // Cópia de segurança do prompt.
    try { navigator.clipboard?.writeText(texto).catch(() => {}); } catch (e) { /* sem área de transferência */ }

    toast(win === null
      ? 'O navegador bloqueou a nova aba. Permita pop-ups para este site.'
      : 'ChatGPT aberto com a cor pronta. Agora anexe a foto do seu ambiente e envie.');
  }

  /* ======================================================================
     12. EVENTOS
     ====================================================================== */

  tabsBox.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-fam]');
    if (btn && tabsBox.contains(btn)) abrirFamilia(btn.dataset.fam, btn);
  });

  tonesBox.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-id]');
    if (!btn || !tonesBox.contains(btn)) return;
    const cor = porId.get(btn.dataset.id);
    if (cor) prefetchCor(cor, 'high');
    escolherCor(btn.dataset.id);
  });

  // Passar o mouse / focar / tocar num tom: o fundo prevê a cor e as latas já começam a vir.
  const preview = (e) => {
    if (current !== 2 || busy) return;
    const btn = e.target.closest('[data-id]');
    if (!btn) return;
    const cor = porId.get(btn.dataset.id);
    if (!cor) return;
    setBg(fundo(cor.hex));
    prefetchCor(cor);
  };
  tonesBox.addEventListener('pointerover', preview);
  tonesBox.addEventListener('focusin', preview);
  tonesBox.addEventListener('touchstart', preview, { passive: true });

  board.addEventListener('pointerleave', () => {
    if (current === 2 && !busy && state.fam) setBg(fundo(state.fam.cor));
  });

  ctaBtn?.addEventListener('click', abrirChatGPT);
  backBtn.addEventListener('click', back);

  // ESC volta, só quando a seção está na tela.
  let naTela = false;
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (naTela || root.contains(document.activeElement))) back();
  });

  /* ======================================================================
     13. INICIALIZAÇÃO
     ====================================================================== */

  setBg(ROXO);
  scenes[1].classList.add('is-active');
  fitHeight();

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(fitHeight);
    Object.values(scenes).forEach((s) => ro.observe(s));
  } else {
    window.addEventListener('resize', fitHeight);
  }

  const reveal = () => {
    root.classList.add('is-seen');
    if (current === 1) scenes[1].classList.add('is-in');
  };

  if (reduce || !('IntersectionObserver' in window)) {
    reveal();
    naTela = true;
  } else {
    let revelado = false;
    new IntersectionObserver((entries) => {
      const e = entries[0];
      naTela = e.isIntersecting;
      if (e.isIntersecting && !revelado) {
        revelado = true;
        reveal();
      }
    }, { threshold: 0.3 }).observe(stage);
  }
})();