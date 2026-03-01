const mythData = {
  celtic: {
    bodyAttr: "celtic",
    composition: "../assents/img/celtic-composition.png",
    desc: "Uma visão imersiva das origens, símbolos e figuras centrais desta mitologia.",
  },
  greek: {
    bodyAttr: "greek",
    composition: "../assents/img/greek-composition.png",
    desc: "Deuses, heróis e narrativas que moldaram o Ocidente.",
  },
  nordic: {
    bodyAttr: "nordic",
    composition: "../assents/img/nordic-composition.png",
    desc: "Runas, frio e lendas onde o destino é inevitável.",
  },
  japanese: {
    bodyAttr: "japanese",
    composition: "../assents/img/japanese-composition.png",
    desc: "Tradição, espiritualidade e histórias que atravessam séculos.",
  },
};

const mythContent = {
  celtic: {
    historia:
      "Entre florestas antigas, colinas cobertas de névoa e rios tratados como sagrados, a mitologia celta se formou na Europa pré-romana como uma tradição viva — narrada, cantada e lembrada.<br><br>" +
      "Diferente de civilizações que deixaram grandes monumentos escritos, os celtas preservaram suas crenças principalmente pela oralidade. Bardos, anciãos e, sobretudo, druidas eram os guardiões do conhecimento: histórias de origem, códigos de conduta, ritos e memórias de batalha.<br><br>" +
      "O que chegou até nós veio por caminhos indiretos: registros de autores greco-romanos, relatos medievais irlandeses e galeses, e ecos preservados em símbolos, arte e festivais sazonais. Por isso, a mitologia celta não é uma narrativa única e fechada — é um mosaico, fragmentado e poderoso, onde o mundo natural nunca é apenas cenário.",

    cosmovisao:
      "Para os celtas, o mundo visível e o invisível coexistiam. Havia o Outro Mundo (às vezes descrito como um reino de abundância, beleza e perigo), mas ele não ficava “longe”: estava sobreposto à realidade, acessível por portas sutis — uma colina, um lago, uma mata, um cruzamento, um sonho.<br><br>" +
      "O tempo era cíclico, e a vida seguia o ritmo das estações. A passagem entre luz e escuridão não era apenas climática: era espiritual. Festivais marcavam esses limiares, reforçando a ideia de transição constante.<br><br>" +
      "Pilares dessa visão de mundo:<br>" +
      "• Natureza como presença sagrada (árvores, fontes, pedras, animais).<br>" +
      "• Limiares como pontos de contato (amanhecer, crepúsculo, equinócios, solstícios).<br>" +
      "• Transformação como lei do mundo (morte e renascimento, mudança de forma, mudança de destino).",

    figuras:
      "A mitologia celta é povoada por deuses, forças da natureza, heróis e entidades do Outro Mundo. Em vez de um panteão rígido e universal, as figuras variam por região e tradição, mas alguns nomes e arquétipos se destacam.<br><br>" +
      "Entre as figuras mais recorrentes:<br>" +
      "• Dagda: associado à abundância, proteção e fertilidade; um poder “paterno” e terreno.<br>" +
      "• Morrígan: ligada ao destino, à guerra e à transformação; presença que anuncia mudança e ruptura.<br>" +
      "• Lugh: símbolo de habilidade, luz e excelência; o deus do “mestre em muitas artes”.<br>" +
      "• Brigid: inspiração, cura e fogo criativo; ponte entre arte e proteção.<br><br>" +
      "Heróis como Cú Chulainn representam coragem e sacrifício — mas também o peso do destino: quanto mais grandiosa a força, maior a exigência cobrada pelo mundo.",

    simbolos:
      "Os símbolos celtas carregam uma estética de continuidade: linhas que não terminam, espirais que se repetem, formas que voltam a si mesmas. Eles não são apenas ornamento — são uma forma visual de dizer que tudo está conectado.<br><br>" +
      "Símbolos essenciais e seus sentidos mais comuns:<br>" +
      "• Triskelion (três espirais): movimento, ciclo e transformação.<br>" +
      "• Nó celta: continuidade, eternidade, interdependência.<br>" +
      "• Espiral: vida em expansão, crescimento, retorno e mudança interna.<br>" +
      "• Árvore da Vida: ligação entre mundos (raízes, tronco e copa como planos do existir).<br><br>" +
      "No coração dessa linguagem está uma ideia simples e intensa: nada termina de verdade — tudo muda de forma.",
  },
  greek: {
    historia:
      "A mitologia grega nasceu como uma tentativa de compreender o mundo — seus fenômenos naturais, seus conflitos humanos e seus limites invisíveis. Muito antes da filosofia sistematizar o pensamento, os mitos já narravam a origem do cosmos, a ascensão dos deuses e o destino dos homens.<br><br>" +
      "Das forças primordiais do Caos emergiram Gaia (a Terra), Urano (o Céu) e, posteriormente, os Titãs. Após guerras cósmicas e sucessões violentas de poder, o domínio passou aos deuses do Olimpo, liderados por Zeus.<br><br>" +
      "Essas narrativas não eram apenas religiosas: moldaram arte, teatro, política e ética. A mitologia grega tornou-se uma arquitetura simbólica que estruturou o imaginário do Ocidente.",

    cosmovisao:
      "Para os gregos, o universo era regido por uma ordem invisível, mas rigorosa. Mesmo os deuses estavam sujeitos ao destino — a Moira — tecido por forças que ultrapassavam qualquer vontade individual.<br><br>" +
      "A existência humana era marcada por tensão constante entre grandeza e queda. O excesso (hybris) levava inevitavelmente à punição. A virtude estava no equilíbrio, na medida justa, na consciência dos próprios limites.<br><br>" +
      "Elementos centrais dessa visão de mundo:<br>" +
      "• Cosmos como ordem que emerge do caos.<br>" +
      "• Destino como força inevitável, acima de homens e deuses.<br>" +
      "• Tragédia como parte inevitável da condição humana.<br>" +
      "• Busca pela excelência (areté) como ideal de vida.",

    figuras:
      "O panteão grego é vasto e profundamente humano em suas paixões, conflitos e ambições. Os deuses não eram abstrações distantes — possuíam desejos, ciúmes, alianças e falhas.<br><br>" +
      "Entre as figuras centrais destacam-se:<br>" +
      "• Zeus: soberano dos céus e guardião da ordem.<br>" +
      "• Atena: sabedoria estratégica e inteligência racional.<br>" +
      "• Apolo: luz, música e harmonia.<br>" +
      "• Ártemis: natureza selvagem e independência.<br>" +
      "• Hades: senhor do mundo subterrâneo.<br><br>" +
      "Os heróis, como Hércules, Aquiles e Ulisses, revelam a dualidade humana: força e vulnerabilidade coexistem. Suas jornadas são provas de caráter, resistência e confronto com o próprio destino.",

    simbolos:
      "Os símbolos da mitologia grega refletem estrutura, poder e racionalidade. Eles traduzem visualmente o equilíbrio entre força e forma.<br><br>" +
      "Símbolos marcantes incluem:<br>" +
      "• O raio: autoridade e poder soberano.<br>" +
      "• A coruja: sabedoria e vigilância.<br>" +
      "• O labirinto: complexidade da mente e da existência.<br>" +
      "• As colunas dóricas: ordem, proporção e estabilidade.<br><br>" +
      "Na essência, a mitologia grega ensina que compreender o mundo exige reconhecer tanto sua beleza quanto sua inevitável tragédia.",
  },
  nordic: {
    historia:
      "Nas terras frias da Escandinávia, entre fiordes, florestas densas e invernos implacáveis, nasceu a mitologia nórdica. Diferente de religiões estruturadas em templos monumentais e escrituras centrais, sua força estava na oralidade — transmitida por escaldos, guerreiros e anciãos.<br><br>" +
      "Os mitos eram cantados ao redor do fogo, preservando memórias de criação, batalhas cósmicas e presságios do fim. Muito do que conhecemos hoje foi registrado nas Eddas islandesas do século XIII, que conservaram ecos da Era Viking.<br><br>" +
      "É uma mitologia moldada por sobrevivência. O ambiente severo influenciou histórias onde resistência, honra e aceitação do destino são valores fundamentais.",

    cosmovisao:
      "O universo nórdico não é estático — ele é sustentado por Yggdrasil, a árvore cósmica que conecta nove reinos. Cada reino representa uma dimensão da existência: de Asgard, morada dos deuses, até Niflheim, reino do gelo primordial.<br><br>" +
      "O sagrado não está separado do mundo natural. O trovão é o martelo de Thor; o vento é a passagem de Odin; a guerra e o inverno são manifestações inevitáveis do ciclo cósmico.<br><br>" +
      "Conceitos centrais dessa visão:<br>" +
      "• Wyrd (Destino): força inevitável, tecida pelas Nornas, que governa deuses e homens.<br>" +
      "• Honra diante do inevitável: a grandeza está em enfrentar o fim com coragem.<br>" +
      "• Ragnarök: não apenas destruição, mas transição necessária para um novo ciclo.<br>" +
      "• Ciclo eterno: morte e renascimento como estrutura do cosmos.",

    figuras:
      "Os deuses nórdicos não são perfeitos — são poderosos, mas falíveis, conscientes de seu próprio fim. Essa humanidade ampliada é parte central da sua força simbólica.<br><br>" +
      "Entre as figuras mais marcantes estão:<br>" +
      "• Odin: sabedoria, sacrifício e busca incessante por conhecimento.<br>" +
      "• Thor: força protetora e defesa contra o caos.<br>" +
      "• Loki: ambiguidade, transformação e ruptura da ordem.<br>" +
      "• Freyja: amor, fertilidade e também guerra.<br><br>" +
      "Os guerreiros que morrem com honra são conduzidos a Valhalla, onde continuam sua preparação para o Ragnarök — reforçando a ideia de que o fim é parte do caminho.",

    simbolos:
      "A simbologia nórdica carrega força visual direta e geométrica. São marcas que representam poder, destino e conexão entre mundos.<br><br>" +
      "Símbolos fundamentais incluem:<br>" +
      "• Mjölnir (martelo de Thor): proteção e força divina.<br>" +
      "• Valknut: transição entre vida e morte.<br>" +
      "• Runas: conhecimento oculto e energia primordial.<br>" +
      "• Yggdrasil: estrutura do cosmos e interconexão universal.<br><br>" +
      "No centro dessa mitologia está uma ideia clara: o fim não é fracasso — é parte inevitável do ciclo da existência.",
  },
  japanese: {
    historia:
      "A mitologia japonesa tem suas raízes nos textos antigos Kojiki e Nihon Shoki, registros que entrelaçam a criação do mundo, a origem das ilhas do arquipélago e a linhagem divina do imperador. Diferente de mitologias estruturadas apenas em batalhas cósmicas, aqui o sagrado nasce da delicadeza e da harmonia com a natureza.<br><br>" +
      "O mundo foi moldado por divindades primordiais como Izanagi e Izanami, que deram forma às ilhas e aos primeiros deuses. A partir deles, surge uma cosmologia onde o divino não está distante — ele permeia o cotidiano.<br><br>" +
      "Essa tradição se desenvolveu profundamente ligada ao xintoísmo, uma espiritualidade que não impõe dogmas rígidos, mas valoriza pureza, respeito e equilíbrio.",

    cosmovisao:
      "Na visão japonesa tradicional, o mundo é habitado por kami — espíritos ou presenças sagradas que residem em montanhas, rios, árvores, ancestrais e até objetos. O sagrado não está separado do mundo físico: ele está dentro dele.<br><br>" +
      "A existência é entendida como um fluxo contínuo entre ordem e desordem, pureza e impureza. Rituais não servem para controlar o destino, mas para restaurar equilíbrio.<br><br>" +
      "Elementos centrais dessa visão incluem:<br>" +
      "• Harmonia entre humano e natureza.<br>" +
      "• Pureza espiritual como estado a ser preservado.<br>" +
      "• Respeito aos ancestrais e à tradição.<br>" +
      "• Aceitação da impermanência (a beleza do transitório).",

    figuras:
      "Entre as divindades mais importantes estão figuras que representam forças naturais e princípios cósmicos.<br><br>" +
      "Destacam-se:<br>" +
      "• Amaterasu: deusa do sol e símbolo de luz e ordem.<br>" +
      "• Susanoo: tempestade, caos e impulsividade.<br>" +
      "• Tsukuyomi: lua e silêncio noturno.<br>" +
      "• Izanagi e Izanami: criadores do mundo e origem da linhagem divina.<br><br>" +
      "Além dos deuses maiores, inúmeros espíritos, dragões e entidades habitam o imaginário japonês, reforçando a ideia de que o invisível caminha lado a lado com o visível.",

    simbolos:
      "A simbologia japonesa é marcada por simplicidade formal e profundidade espiritual. Cada elemento visual carrega significado e intenção.<br><br>" +
      "Símbolos recorrentes incluem:<br>" +
      "• Torii: portal que marca a passagem do profano ao sagrado.<br>" +
      "• Dragão: força, sabedoria e poder da água.<br>" +
      "• Sol nascente: origem divina e identidade cultural.<br>" +
      "• Máscaras tradicionais: expressão das emoções e do espírito nos rituais.<br><br>" +
      "No centro dessa mitologia está a ideia de equilíbrio — entre luz e sombra, silêncio e movimento, permanência e mudança.",
  },
};

let ctx = {
  lenis: null,
  tlOpen: null,
  tlClose: null,
};

function setHeroContent(mythKey) {
  const data = mythData[mythKey];
  const content = mythContent[mythKey];

  if (!data) return;

  document.body.setAttribute("data-myth", data.bodyAttr);

  const composition = document.querySelector("[data-hero-composition]");
  const desc = document.querySelector("[data-hero-desc]");

  if (composition) composition.src = data.composition;
  if (desc) desc.textContent = data.desc;

  // Seções
  if (content) {
    const historia = document.querySelector('[data-content="historia"]');
    const cosmovisao = document.querySelector('[data-content="cosmovisao"]');
    const figuras = document.querySelector('[data-content="figuras"]');
    const simbolos = document.querySelector('[data-content="simbolos"]');

    // innerHTML
    if (historia) historia.innerHTML = content.historia || "";
    if (cosmovisao) cosmovisao.innerHTML = content.cosmovisao || "";
    if (figuras) figuras.innerHTML = content.figuras || "";
    if (simbolos) simbolos.innerHTML = content.simbolos || "";
  }
}

function killTimelines() {
  if (ctx.tlOpen) ctx.tlOpen.kill();
  if (ctx.tlClose) ctx.tlClose.kill();
  ctx.tlOpen = null;
  ctx.tlClose = null;
}

export function initHomeTransitions({ lenis }) {
  ctx.lenis = lenis;
}

export function openMyth(mythKey, clickedStripEl) {
  killTimelines();
  setHeroContent(mythKey);

  const strips = Array.from(document.querySelectorAll(".strip"));
  const others = strips.filter((s) => s !== clickedStripEl);

  document.body.setAttribute("data-state", "open");
  window.scrollTo({ top: 0, behavior: "auto" });

  ctx.tlOpen = gsap.timeline({ defaults: { ease: "power3.inOut" } });
  gsap.set(strips, { pointerEvents: "none" });

  ctx.tlOpen
    .set(clickedStripEl, {
      position: "fixed",
      top: 0,
      bottom: 0,
      left: clickedStripEl.offsetLeft,
      width: clickedStripEl.offsetWidth,
      zIndex: 60,
    })
    .set(others, { position: "fixed", top: 0, bottom: 0, zIndex: 10 })
    .to(others, { duration: 0.55, width: 0, opacity: 0, stagger: 0.02 }, 0)
    .to(
      clickedStripEl,
      { duration: 0.75, left: 0, width: window.innerWidth },
      0.05,
    )
    .add(() => {
      strips.forEach((s) => gsap.set(s, { clearProps: "all" }));
    })

    /* HERO (agora é o PNG) */
    .fromTo(
      ".hero__composition",
      { opacity: 0, y: 18, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: "power3.out" },
      0.55,
    )
    .fromTo(
      ".hero__desc",
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.45 },
      0.85,
    )
    .add(() => {
      gsap.set(strips, { pointerEvents: "auto" });
    });
}

export function closeMyth() {
  killTimelines();

  const strips = Array.from(document.querySelectorAll(".strip"));
  const home = document.querySelector(".home");

  window.scrollTo({ top: 0, behavior: "auto" });

  ctx.tlClose = gsap.timeline({ defaults: { ease: "power3.inOut" } });

  ctx.tlClose
    .to(
      ".hero__composition, .hero__desc",
      { opacity: 0, y: 10, duration: 0.3, stagger: 0.02 },
      0,
    )
    .add(() => {
      document.body.setAttribute("data-state", "home");
      document.body.setAttribute("data-myth", "");
    }, 0.2)
    .fromTo(home, { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.25)
    .fromTo(
      strips,
      { opacity: 0, x: 18 },
      { opacity: 1, x: 0, duration: 0.45, stagger: 0.06 },
      0.3,
    );
}
