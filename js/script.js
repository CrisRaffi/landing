/* ==========================================================================
   Portfólio — Cristian Raffi Cunha
   JavaScript puro (Vanilla JS)
   ========================================================================== */

(() => {
  'use strict';

  // -------------------------------------------------------------------------
  // Dados centralizados (preencher manualmente quando necessário)
  // -------------------------------------------------------------------------

  const EXPERIENCIAS = [
    {
      empresa: 'Jornal A Hora do Sul',
      cargo: 'Coordenador Técnico',
      periodo: 'Atual',
      descricao:
        'Coordenação de atividades técnicas e tecnológicas, gestão de infraestrutura de TI, redes, transmissão e operações digitais.',
      icone: '📰',
      logo: 'https://media.licdn.com/dms/image/v2/D4E0BAQFs3jOcxPph0w/company-logo_100_100/company-logo_100_100/0/1697744439796/grupo_ahora_logo?e=1799280000&v=beta&t=J6LCDkh9vjMg2Xswp0OZvnagYh7ImP4qLXINsG6yr3I',
    },
    {
      empresa: 'Lighthouse Innovation & Technology',
      cargo: 'Desenvolvedor Web | Mobile',
      periodo: 'abr. de 2021 — jun. de 2022',
      descricao:
        'Criação e manutenção de aplicações Mobile (React Native) e aplicações web front-back (React / Node JS). Integrações contínuas com Azure DevOps e AWS, automações e deploy. Atendimento ao cliente, metodologias ágeis (SCRUM), GitFlow e versionamento.',
      icone: '🖧',
      logo: 'https://media.licdn.com/dms/image/v2/D4D0BAQFlx9lirBA1Pw/company-logo_200_200/company-logo_200_200/0/1701703222204/lighthouse_ti_logo?e=1799280000&v=beta&t=A5M3fYiHKDXoDjGn9EMDo-OZys7r_a993qP-kv0OYx8',
    },
    {
      empresa: 'Elixir AI',
      cargo: 'Desenvolvedor Web Front-end',
      periodo: 'nov. de 2019 — fev. de 2021',
      descricao:
        'Criação e manutenção de aplicação web com React, estudo e implantação de DataViz, criação de telas voltada a UX, workflow com metodologias ágeis (SCRUM).',
      icone: '💻',
      logo: 'https://media.licdn.com/dms/image/v2/C4D0BAQH01qjl0RRpxg/company-logo_100_100/company-logo_100_100/0/1630511437807/elixirai_logo?e=1799280000&v=beta&t=JN6ppstnSm---J-Vd7UEvZ_rOkvJZX4kKlzhxS88qoo',
    },
    {
      empresa: 'Rádio Pelotense',
      cargo: 'Suporte Técnico de Radiodifusão',
      periodo: 'Atual',
      descricao:
        'Operações de áudio e vídeo, sistemas de transmissão e streaming, protocolos RTSP e SRT, OBS Studio e suporte a estúdios ao vivo.',
      icone: '📻',
      logo: 'https://tudoradio.com/img/uploads/radios/6869e91289242.png',
    },
  ];

  const FORMACAO = [
    // {
    //   instituicao: 'Nome da Instituição',
    //   curso: 'Nome do Curso',
    //   periodo: 'MM/AAAA — MM/AAAA',
    //   descricao: 'Observações sobre o curso ou certificação.'
    // }
  ];

  const PROJETOS = [
    {
      nome: 'Pelotense IT',
      categoria: 'Infraestrutura e TI',
      descricao:
        'Plataforma interna de gerenciamento de TI, suporte técnico, chamados, acompanhamento de demandas e indicadores operacionais.',
      tecnologias: ['Infraestrutura', 'Suporte', 'TI'],
      imagem: null,
      link: 'https://github.com/CristianAHDS/Pelotense-IT',
      icone: '💻',
    },
    {
      nome: 'Pelotense Áudio Transcription',
      categoria: 'Áudio e Transcrição',
      descricao:
        'Ferramenta de transcrição de áudio para textos, voltada a acessibilidade e registros de reuniões e transmissões.',
      tecnologias: ['Áudio', 'Transcrição', 'IA'],
      imagem: null,
      link: 'https://github.com/CristianAHDS/Pelotense-Audio-Transcription',
      icone: '🎙️',
    },
    {
      nome: 'StreamDeck Obs',
      categoria: 'StreamDeck e OBS',
      descricao:
        'Integração e automação entre StreamDeck e OBS Studio para controle de cenas, áudio e transmissões ao vivo.',
      tecnologias: ['StreamDeck', 'OBS', 'Automação'],
      imagem: null,
      link: 'https://github.com/CristianAHDS/StreamDeck-Obs',
      icone: '🎮',
    },
    {
      nome: 'Radio Assets',
      categoria: 'Rádio e Transmissão',
      descricao:
        'Conjunto de recursos e automações para suporte técnico de radiodifusão, operações de áudio e transmissão.',
      tecnologias: ['Rádio', 'Streaming', 'Áudio'],
      imagem: null,
      link: 'https://github.com/CristianAHDS/radio-assets',
      icone: '📻',
    },
    {
      nome: 'Pelotense Esportes',
      categoria: 'Esportes',
      descricao:
        'Plataforma de acompanhamento esportivo, gestão de times, partidas e estatísticas para eventos locais.',
      tecnologias: ['Esportes', 'Gestão', 'Eventos'],
      imagem: null,
      link: 'https://github.com/CristianAHDS/Pelotense-Esportes',
      icone: '🏟️',
    },
    {
      nome: 'NetLab',
      categoria: 'Rede e Laboratório',
      descricao:
        'Laboratório de rede para testes de conectividade, monitoramento de ambientes e validação de infraestrutura de TI.',
      tecnologias: ['Rede', 'Laboratório', 'Monitoramento'],
      imagem: null,
      link: 'https://github.com/CristianAHDS/NetLab',
      icone: '🔌',
    },
    {
      nome: 'Pelotense Previsão Hidrodinâmica',
      categoria: 'Previsão Hidrodinâmica',
      descricao:
        'Sistema de previsão hidrodinâmica para monitoramento de níveis de água, enchentes e gestão de recursos hídricos.',
      tecnologias: ['Hidrodinâmica', 'Previsão', 'Meio Ambiente'],
      imagem: null,
      link: 'https://github.com/CristianAHDS/Pelotense-Previs-o-Hidrodinmica',
      icone: '🌊',
    },
    {
      nome: 'Pelotense Tempo',
      categoria: 'Tempo e Clima',
      descricao:
        'Aplicativo de previsão do tempo com dados meteorológicos em tempo real para a região e planejamento operacional.',
      tecnologias: ['Clima', 'Meteorologia', 'Tempo'],
      imagem: null,
      link: 'https://github.com/CristianAHDS/Pelotense-tempo',
      icone: '🌤️',
    },
    {
      nome: 'Pelotense VoIP',
      categoria: 'VoIP e Telefonia',
      descricao:
        'Solução de telefonia sobre IP para comunicação interna, ramais e integração com sistemas de comunicação.',
      tecnologias: ['VoIP', 'Telefonia', 'Comunicação'],
      imagem: null,
      link: 'https://github.com/CristianAHDS/Pelotense-voip',
      icone: '☎️',
    },
  ];

  const COMPETENCIAS = [
    {
      categoria: 'Infraestrutura e Redes',
      itens: [
        'Administração de Redes',
        'TCP/IP',
        'DNS e DHCP',
        'Roteamento e Switching',
        'VLANs',
        'Windows Server',
        'Linux',
        'Administração de Servidores',
        'Virtualização',
        'Redes Wi-Fi Corporativas',
        'Ubiquiti e TP-Link',
        'Segurança de Redes',
        'Monitoramento de Infraestrutura',
        'Troubleshooting',
        'Administração de Hardware',
      ],
    },
    {
      categoria: 'Desenvolvimento e Automação',
      itens: [
        'C#',
        '.NET',
        'JavaScript',
        'HTML5 e CSS3',
        'React Native',
        'Expo',
        'SQL e SQLite',
        'Windows Forms',
        'Desenvolvimento de APIs',
        'Git e GitHub',
        'Integração de Sistemas',
        'Automação de Processos',
        'Desenvolvimento de Aplicações Desktop',
        'Manipulação de Dados (CSV/XLSX)',
        'Inteligência Artificial aplicada ao Desenvolvimento',
      ],
    },
    {
      categoria: 'Tecnologias, Operações e Gestão',
      itens: [
        'Coordenação Técnica',
        'Gestão de TI',
        'Gestão de Infraestrutura',
        'Gestão de Ativos de TI',
        'Gestão de Incidentes',
        'Segurança da Informação',
        'Análise de Vulnerabilidades',
        'OBS Studio',
        'Streaming e Transmissão IP',
        'Protocolos RTSP e SRT',
        'Sistemas Audiovisuais',
        'Câmeras IP',
        'Monitoramento de Sistemas',
        'Documentação Técnica',
        'Planejamento Tecnológico',
      ],
    },
  ];

  const CONTATO = {
    email: 'contato@cristianraffi.com.br',
    github: '', // preencher com usuário do GitHub
    linkedin: 'https://www.linkedin.com/in/cristian-raffi-cunha/',
  };

  // -------------------------------------------------------------------------
  // Configuração Formspree (preencha com seu endpoint em https://formspree.io/)
  // -------------------------------------------------------------------------
  const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjyroeal';

  // -------------------------------------------------------------------------
  // Seletores de DOM
  // -------------------------------------------------------------------------

  const btnTema = document.getElementById('theme-toggle');
  const btnMenu = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const linksMenu = document.querySelectorAll('.nav-link');
  const btnTopo = document.getElementById('btn-top');
  const scrollProgress = document.getElementById('scroll-progress');
  const carouselTrack = document.getElementById('carousel-track');
  const btnCarouselPrev = document.getElementById('carousel-prev');
  const btnCarouselNext = document.getElementById('carousel-next');
  const carouselDots = document.getElementById('carousel-dots');
  const competenciasGrid = document.getElementById('competencias-grid');
  const competenciasTrackInfra = document.getElementById(
    'competencias-track-infra',
  );
  const competenciasTrackDev = document.getElementById(
    'competencias-track-dev',
  );
  const competenciasTrackOps = document.getElementById(
    'competencias-track-ops',
  );
  const statNumbers = document.querySelectorAll('.stat-number');
  const marqueeExperiencias = document.getElementById('marquee-experiencias');
  const formContato = document.getElementById('contato-form');
  const msgForm = document.getElementById('form-msg');
  const btnEmail = document.getElementById('contato-btn-email');
  const linkEmail = document.getElementById('contato-email');
  const linkGitHub = document.getElementById('contato-github');
  const anoEl = document.getElementById('ano-atual');

  // -------------------------------------------------------------------------
  // Inicialização
  // -------------------------------------------------------------------------

  function init() {
    aplicarTemaSalvo();
    renderProjetos();
    renderCompetencias();
    renderExperiencias();
    configurarContato();
    configurarAno();
    animarContadores();

    btnTema.addEventListener('click', alternarTema);
    btnMenu.addEventListener('click', alternarMenu);
    linksMenu.forEach((link) => {
      link.addEventListener('click', fecharMenu);
    });
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('scroll', handleReveal);
    btnTopo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    formContato.addEventListener('submit', handleFormSubmit);

    // Primeira verificação de reveal
    handleReveal();
  }

  // -------------------------------------------------------------------------
  // Tema claro/escuro
  // -------------------------------------------------------------------------

  function aplicarTemaSalvo() {
    const salvo = localStorage.getItem('tema');
    const escuro = salvo === null ? true : salvo === 'escuro';
    document.documentElement.setAttribute(
      'data-tema',
      escuro ? 'escuro' : 'claro',
    );
  }

  function alternarTema() {
    const atual = document.documentElement.getAttribute('data-tema');
    const novo = atual === 'claro' ? 'escuro' : 'claro';
    document.documentElement.setAttribute('data-tema', novo);
    localStorage.setItem('tema', novo);
  }

  // -------------------------------------------------------------------------
  // Menu mobile
  // -------------------------------------------------------------------------

  function alternarMenu() {
    const aberto = menu.classList.toggle('aberto');
    btnMenu.setAttribute('aria-expanded', String(aberto));
    document.body.classList.toggle('menu-aberto', aberto);
  }

  function fecharMenu() {
    menu.classList.remove('aberto');
    btnMenu.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-aberto');
  }

  // -------------------------------------------------------------------------
  // Renderização de dados
  // -------------------------------------------------------------------------

  function renderProjetos() {
    if (!carouselTrack) return;

    const temNota = document.getElementById('projetos-note');
    if (PROJETOS.length === 0) {
      if (temNota) temNota.style.display = 'block';
      return;
    }

    carouselTrack.innerHTML = PROJETOS.map(
      (p, i) => `
      <article class="carousel-card reveal" style="animation-delay: ${i * 0.08}s">
        <div class="projeto-imagem">
          ${p.imagem ? `<img src="${escapeHtml(p.imagem)}" alt="Snapshot do projeto ${escapeHtml(p.nome)}" loading="lazy" />` : `<span class="icone-placeholder" aria-hidden="true">${p.icone || '📦'}</span>`}
          <div class="gradiente-brilho" aria-hidden="true"></div>
        </div>
        <span class="projeto-categoria">${escapeHtml(p.categoria)}</span>
        <h3 class="projeto-titulo">${escapeHtml(p.nome)}</h3>
        <p class="projeto-descricao">${escapeHtml(p.descricao)}</p>
        <div class="projeto-tecnologias">
          ${(p.tecnologias || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="projeto-links">
          ${p.link ? `<a href="${escapeHtml(p.link)}" target="_blank" rel="noopener noreferrer" class="projeto-link">Ver no GitHub</a>` : ''}
        </div>
      </article>
    `,
    ).join('');

    if (temNota) temNota.style.display = 'none';

    inicializarCarousel();
  }

  function inicializarCarousel() {
    if (!carouselTrack || !btnCarouselPrev || !btnCarouselNext || !carouselDots)
      return;

    const cards = carouselTrack.querySelectorAll('.carousel-card');
    const total = cards.length;
    let indiceAtual = 0;
    let timer = null;
    let estaInteragindo = false;

    function criarDots() {
      carouselDots.innerHTML = '';
      cards.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = `carousel-dot${i === 0 ? ' ativo' : ''}`;
        dot.setAttribute('aria-label', `Projeto ${i + 1}`);
        dot.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
          irPara(i);
          resetarAutoplay();
        });
        carouselDots.appendChild(dot);
      });
    }

    function atualizarDots() {
      const dots = carouselDots.querySelectorAll('.carousel-dot');
      dots.forEach((dot, i) => {
        const ativo = i === indiceAtual;
        dot.classList.toggle('ativo', ativo);
        dot.setAttribute('aria-pressed', String(ativo));
      });
    }

    function atualizarBotoes() {
      btnCarouselPrev.disabled = indiceAtual === 0;
      btnCarouselNext.disabled = indiceAtual === total - 1;
    }

    function irPara(index) {
      if (index < 0) index = 0;
      if (index >= total) index = total - 1;
      indiceAtual = index;
      const card = cards[index];
      if (card && carouselTrack) {
        const alvo =
          card.offsetLeft - (carouselTrack.offsetWidth - card.offsetWidth) / 2;
        carouselTrack.scrollTo({ left: Math.max(0, alvo), behavior: 'smooth' });
      }
      atualizarDots();
      atualizarBotoes();
    }

    function proximo() {
      irPara(indiceAtual + 1);
    }

    function anterior() {
      irPara(indiceAtual - 1);
    }

    function resetarAutoplay() {
      if (timer) clearInterval(timer);
      if (!estaInteragindo) {
        timer = setInterval(proximo, 4000);
      }
    }

    function iniciarAutoplay() {
      if (!estaInteragindo) {
        timer = setInterval(proximo, 4000);
      }
    }

    function pararAutoplay() {
      if (timer) clearInterval(timer);
    }

    btnCarouselPrev.addEventListener('click', () => {
      anterior();
      estaInteragindo = true;
      pararAutoplay();
    });

    btnCarouselNext.addEventListener('click', () => {
      proximo();
      estaInteragindo = true;
      pararAutoplay();
    });

    carouselTrack.addEventListener('mouseenter', pararAutoplay);
    carouselTrack.addEventListener('mouseleave', iniciarAutoplay);

    carouselTrack.addEventListener('scroll', () => {
      const scrollLeft = carouselTrack.scrollLeft;
      const cardWidth = cards[0]
        ? cards[0].offsetWidth +
          parseInt(getComputedStyle(carouselTrack).gap || '16')
        : 0;
      if (cardWidth > 0) {
        const novo = Math.round(scrollLeft / cardWidth);
        if (novo !== indiceAtual && novo >= 0 && novo < total) {
          indiceAtual = novo;
          atualizarDots();
          atualizarBotoes();
        }
      }
    });

    let toqueX = 0;
    let toqueIniciado = false;

    carouselTrack.addEventListener(
      'touchstart',
      (e) => {
        toqueX = e.touches[0].clientX;
        toqueIniciado = true;
        pararAutoplay();
      },
      { passive: true },
    );

    carouselTrack.addEventListener(
      'touchend',
      (e) => {
        if (!toqueIniciado) return;
        const diff = e.changedTouches[0].clientX - toqueX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) anterior();
          else proximo();
          estaInteragindo = true;
        }
        toqueIniciado = false;
        iniciarAutoplay();
      },
      { passive: true },
    );

    criarDots();
    atualizarBotoes();
    iniciarAutoplay();
  }

  function renderCompetencias() {
    if (
      !competenciasTrackInfra ||
      !competenciasTrackDev ||
      !competenciasTrackOps
    )
      return;

    const renderCategoria = (track, categoria) => {
      const cardHTML = `
        <article class="categoria-card">
          <h4 class="categoria-titulo">${escapeHtml(categoria.categoria)}</h4>
          <div class="lista-competencias">
            ${categoria.itens.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join('')}
          </div>
        </article>
      `;
      // Duplica o card para o loop infinito vertical
      track.innerHTML = cardHTML + cardHTML;
    };

    renderCategoria(competenciasTrackInfra, COMPETENCIAS[0]);
    renderCategoria(competenciasTrackDev, COMPETENCIAS[1]);
    renderCategoria(competenciasTrackOps, COMPETENCIAS[2]);
  }

  function renderExperiencias() {
    if (!marqueeExperiencias) return;

    const itensHTML = EXPERIENCIAS.map(
      (exp) => `
      <article class="marquee-item experiencia-item">
        <div class="experiencia-logo">
          ${exp.logo ? `<img src="${escapeHtml(exp.logo)}" alt="${escapeHtml(exp.empresa)}" loading="lazy" />` : `<span class="experiencia-icone-fallback" aria-hidden="true">${exp.icone || '📦'}</span>`}
        </div>
        <div class="experiencia-conteudo">
          <div class="experiencia-empresa">${escapeHtml(exp.empresa)}</div>
          <div class="experiencia-cargo">${escapeHtml(exp.cargo)}</div>
          <div class="experiencia-periodo">${escapeHtml(exp.periodo)}</div>
          <div class="experiencia-descricao">${escapeHtml(exp.descricao)}</div>
        </div>
      </article>
    `,
    ).join('');

    // Duplica os itens para o loop infinito do marquee
    marqueeExperiencias.innerHTML = itensHTML + itensHTML;
  }

  // -------------------------------------------------------------------------
  // Contato
  // -------------------------------------------------------------------------

  function configurarContato() {
    if (linkEmail && CONTATO.email) {
      linkEmail.href = `mailto:${CONTATO.email}`;
      linkEmail.textContent = CONTATO.email;
    }
    if (btnEmail && CONTATO.email) {
      btnEmail.href = `mailto:${CONTATO.email}`;
    }
    if (linkGitHub && CONTATO.github) {
      linkGitHub.href = `https://github.com/${CONTATO.github}`;
      linkGitHub.textContent = CONTATO.github;
    }
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    if (!msgForm) return;

    const form = e.target;
    const dados = new FormData(form);
    const nome = dados.get('nome');
    const emailRemetente = dados.get('email');
    const mensagem = dados.get('mensagem');

    const formData = new FormData(form);

    if (FORMSPREE_ENDPOINT.includes('SEU_ID_AQUI')) {
      // Simulação (Formspree não configurado)
      msgForm.textContent = `Obrigado, ${nome}! Sua mensagem foi registrada. (Configure o endpoint do Formspree em js/script.js)`;
      msgForm.className = 'form-msg sucesso';
      form.reset();
    } else {
      fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
        .then((resposta) => {
          if (resposta.ok) {
            msgForm.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
            msgForm.className = 'form-msg sucesso';
            form.reset();
          } else {
            throw new Error('Erro ao enviar');
          }
        })
        .catch((erro) => {
          console.error('Erro ao enviar formulário:', erro);
          msgForm.textContent = `Ocorreu um erro ao enviar sua mensagem. Tente novamente.`;
          msgForm.className = 'form-msg erro';
        });
    }

    setTimeout(() => {
      msgForm.textContent = '';
      msgForm.className = 'form-msg';
    }, 5000);
  }

  // -------------------------------------------------------------------------
  // Utilitários
  // -------------------------------------------------------------------------

  function configurarAno() {
    if (anoEl) anoEl.textContent = new Date().getFullYear();
  }

  function animarContadores() {
    if (!statNumbers.length) return;

    const observar = (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const alvo = parseInt(el.getAttribute('data-target') || '0', 10);
        const duracao = 1200;
        const inicio = performance.now();
        let animado = false;

        function passo(tempoAtual) {
          if (!animado) {
            animado = true;
            inicioRef = tempoAtual;
          }
          const decorrido = tempoAtual - inicioRef;
          const progresso = Math.min(decorrido / duracao, 1);
          const valor = Math.floor(progresso * alvo);
          el.textContent = valor;
          if (progresso < 1) {
            requestAnimationFrame(passo);
          } else {
            el.textContent = alvo;
            observador.unobserve(el);
          }
        }

        let inicioRef = 0;
        requestAnimationFrame(passo);
      });
    };

    const observador = new IntersectionObserver(observar, {
      threshold: 0.5,
      rootMargin: '0px 0px -100px 0px',
    });

    statNumbers.forEach((el) => {
      el.textContent = '0';
      observador.observe(el);
    });
  }

  function escapeHtml(texto) {
    if (!texto) return '';
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
  }

  // -------------------------------------------------------------------------
  // Scroll: botão topo e destaque de seção ativa
  // -------------------------------------------------------------------------

  function handleScroll() {
    const y = window.scrollY;

    if (btnTopo) {
      btnTopo.classList.toggle('visivel', y > 400);
    }

    if (scrollProgress) {
      const alturaTotal =
        document.documentElement.scrollHeight - window.innerHeight;
      const progresso = alturaTotal > 0 ? (y / alturaTotal) * 100 : 0;
      scrollProgress.style.width = `${Math.min(progresso, 100)}%`;
    }

    atualizarLinkAtivo();
  }

  function atualizarLinkAtivo() {
    const secoes = [
      'hero',
      'sobre',
      'atuacao',
      'projetos',
      'competencias',
      'contato',
    ];
    let atual = null;

    secoes.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const topo = el.offsetTop - 120;
        const altura = el.offsetHeight;
        if (window.scrollY >= topo && window.scrollY < topo + altura) {
          atual = id;
        }
      }
    });

    linksMenu.forEach((link) => {
      const href = link.getAttribute('href');
      const alvo = href ? href.replace('#', '') : '';
      link.classList.toggle('ativo', alvo === atual);
    });
  }

  // -------------------------------------------------------------------------
  // Reveal ao rolar
  // -------------------------------------------------------------------------

  function handleReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const janelaAltura = window.innerHeight;
    const ponto = janelaAltura * 0.85;

    reveals.forEach((el) => {
      const topo = el.getBoundingClientRect().top;
      if (topo < ponto) {
        el.classList.add('visivel');
      }
    });
  }

  // -------------------------------------------------------------------------
  // Iniciar
  // -------------------------------------------------------------------------

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
