/* =====================================================================
   FALE CONOSCO — TINTAS VELOZ
   Tudo o que você precisa mudar está neste primeiro bloco.
   ===================================================================== */

// 1) URL do seu Apps Script (termina em /exec)
const SCRIPT_URL = 'COLE_AQUI_A_URL_DO_APPS_SCRIPT';

// 2) Número do WhatsApp com DDI e DDD, só números. Vazio = cartão escondido.
const WHATSAPP = '';

// 3) Perfis, motivos e o e-mail que recebe cada motivo
const PERFIS = {
  'Consumidor': {
    motivos: {
      'Dúvida sobre produto':            'direcionar@gmlai.com',
      'Dúvida sobre cores':              'direcionar@gmlai.com',
      'Problema com a pintura':          'direcionar@gmlai.com',
      'Reclamação sobre produto':        'direcionar@gmlai.com',
      'Onde comprar':                    'direcionar@gmlai.com',
      'Elogio ou sugestão':              'direcionar@gmlai.com',
      'Outros assuntos':                 'direcionar@gmlai.com'
    }
  },
  'Pintor': {
    motivos: {
      'Dúvida técnica de aplicação':     'direcionar@gmlai.com',
      'Boletim técnico':                 'direcionar@gmlai.com',
      'Treinamentos e cursos':           'direcionar@gmlai.com',
      'Parceria com pintores':           'direcionar@gmlai.com',
      'Reclamação sobre produto':        'direcionar@gmlai.com',
      'Outros assuntos':                 'direcionar@gmlai.com'
    }
  },
  'Empresa de pintura': {
    extra: 'Nome da empresa',
    motivos: {
      'Orçamento para obra':             'direcionar@gmlai.com',
      'Especificação de produtos':       'direcionar@gmlai.com',
      'Visita técnica':                  'direcionar@gmlai.com',
      'Reclamação sobre produto':        'direcionar@gmlai.com',
      'Outros assuntos':                 'direcionar@gmlai.com'
    }
  },
  'Arquiteto / Designer de interiores / Engenheiro': {
    extra: 'Escritório ou empresa',
    motivos: {
      'Especificação técnica':           'direcionar@gmlai.com',
      'Cartela e amostras de cores':     'direcionar@gmlai.com',
      'Parceria em projetos':            'direcionar@gmlai.com',
      'Orçamento para obra':             'direcionar@gmlai.com',
      'Outros assuntos':                 'direcionar@gmlai.com'
    }
  },
  'Lojista': {
    extra: 'Nome da loja / CNPJ',
    motivos: {
      'Quero revender':                  'direcionar@gmlai.com',
      'Pedidos e entregas':              'direcionar@gmlai.com',
      'Financeiro':                      'direcionar@gmlai.com',
      'Material de divulgação':          'direcionar@gmlai.com',
      'Reclamação sobre produto':        'direcionar@gmlai.com',
      'Outros assuntos':                 'direcionar@gmlai.com'
    }
  }
};

// 4) Perguntas frequentes (revise os textos)
const FAQ_GERAL = [
  ['Como falo com o SAC?', 'Pelo telefone (91) 3724-7100, pelo e-mail sac@tintasveloz.com.br ou pelo botão "Envie sua mensagem".']
];
const FAQ = {
  'Consumidor': [['Como encontro uma loja?', 'Na página inicial, use "Encontre a loja mais perto de você" e busque por CEP ou cidade.']],
  'Pintor': [['Onde vejo como preparar a superfície?', 'Na página de cada produto, em "Recomendações antes da pintura".']],
  'Empresa de pintura': [['Como peço um orçamento para obra?', 'Envie uma mensagem com o motivo "Orçamento para obra" e informe a área e o tipo de superfície.']],
  'Arquiteto / Designer de interiores / Engenheiro': [['Onde vejo as cores disponíveis?', 'Na página inicial, na seção VelozColor IA.']],
  'Lojista': [['Como me torno revendedor?', 'Envie uma mensagem com o motivo "Quero revender".']]
};

/* ===================== daqui para baixo é a lógica ===================== */

const $ = id => document.getElementById(id);
const modal = $('fc-modal'), form = $('fc-form'), status = $('fc-status'), btnEnviar = $('fc-enviar');

// Cria o campo "Motivo" logo abaixo dos perfis
const campoMotivo = document.createElement('label');
campoMotivo.className = 'fc-campo';
campoMotivo.innerHTML = 'Motivo do contato<select name="motivo" required></select>';
document.querySelector('.fc-perfis').after(campoMotivo);
const selMotivo = campoMotivo.querySelector('select');

function avisar(texto, tipo = '') {
  status.textContent = texto;
  status.className = 'fc-status ' + tipo;
}

function escolherPerfil(nome) {
  const perfil = PERFIS[nome];
  selMotivo.replaceChildren(new Option('Selecione...', ''), ...Object.keys(perfil.motivos).map(m => new Option(m)));
  const extra = $('fc-extra');
  extra.hidden = !perfil.extra;
  extra.querySelector('span').textContent = perfil.extra || '';
  extra.querySelector('input').required = !!perfil.extra;
  if (!perfil.extra) extra.querySelector('input').value = '';
}

function mostrarFaq(nome) {
  document.querySelectorAll('.fc-aba').forEach(b => b.setAttribute('aria-pressed', b.textContent === nome));
  $('fc-perguntas').replaceChildren(...[...(FAQ[nome] || []), ...FAQ_GERAL].map(([p, r]) => {
    const d = document.createElement('details');
    d.append(Object.assign(document.createElement('summary'), { textContent: p }),
             Object.assign(document.createElement('p'), { textContent: r }));
    return d;
  }));
}

Object.keys(PERFIS).forEach((nome, i) => {
  const label = document.createElement('label');
  const radio = Object.assign(document.createElement('input'), { type: 'radio', name: 'perfil', value: nome, required: true, defaultChecked: i === 0 });
  radio.addEventListener('change', () => escolherPerfil(nome));
  label.append(radio, Object.assign(document.createElement('span'), { textContent: nome }));
  $('fc-perfis').append(label);

  const aba = Object.assign(document.createElement('button'), { type: 'button', className: 'fc-aba', textContent: nome });
  aba.addEventListener('click', () => mostrarFaq(nome));
  $('fc-abas').append(aba);
});

const primeiro = Object.keys(PERFIS)[0];
escolherPerfil(primeiro);
mostrarFaq(primeiro);

// WhatsApp
if (WHATSAPP) $('fc-whats').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Olá, Tintas Veloz! Preciso de ajuda.')}`;
else $('fc-whats').closest('.fc-card').hidden = true;

// Pop-up
$('fc-abrir').addEventListener('click', () => { avisar(''); modal.showModal(); });
$('fc-fechar').addEventListener('click', () => modal.close());
let apertouFora = false;
modal.addEventListener('mousedown', e => apertouFora = e.target === modal);
modal.addEventListener('click', e => { if (apertouFora && e.target === modal) modal.close(); });

// Máscara do telefone
$('fc-telefone').addEventListener('input', e => {
  const n = e.target.value.replace(/\D/g, '').slice(0, 11);
  e.target.value = n
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(n.length > 10 ? /(\d{5})(\d)/ : /(\d{4})(\d)/, '$1-$2');
});

// Envio
form.addEventListener('submit', async e => {
  e.preventDefault();
  const dados = new FormData(form);
  dados.append('destino', PERFIS[dados.get('perfil')].motivos[dados.get('motivo')]);

  btnEnviar.disabled = true;
  btnEnviar.textContent = 'Enviando...';
  avisar('');

  try {
    const resposta = await fetch(SCRIPT_URL, { method: 'POST', body: dados });
    const json = await resposta.json();
    if (!json.ok) throw new Error(json.erro);
    form.reset();
    escolherPerfil(primeiro);
    avisar('Enviado com sucesso! Entraremos em contato.', 'ok');
  } catch (erro) {
    console.error(erro);
    avisar('Não foi possível enviar. Tente novamente.', 'erro');
  } finally {
    btnEnviar.disabled = false;
    btnEnviar.textContent = 'Enviar mensagem';
  }
});