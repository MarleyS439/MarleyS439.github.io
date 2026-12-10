(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");
  const sunIcon = document.getElementById("themeIconSun");
  const moonIcon = document.getElementById("themeIconMoon");
  const langBtn = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");

  const previewImg = document.getElementById("previewImage");
  const windowTitle = document.getElementById("windowTitle");
  const windowIcon = document.getElementById("windowIcon");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  const screens = {
    ktune: { title: "KTune", icon: "assets/ktune.svg", shot: "assets/ktune-overview", dark: true },
    ktasks: { title: "KTasks", icon: "assets/ktasks.svg", shot: "assets/ktasks-summary", dark: false },
    kepler: { title: "Kepler", icon: "assets/kepler.svg", shot: "assets/kepler-chat", dark: true }
  };

  const labels = {
    en: { themeLight: "Light", themeDark: "Dark" },
    pt: { themeLight: "Claro", themeDark: "Escuro" }
  };

  const pt = {
    panelBadge: "KDE Plasma 6",
    navApps: "Apps",
    navAbout: "Sobre",
    heroKicker: "Apps independentes para KDE Plasma 6",
    heroTitle: "Apps nativos que se sentem em casa no KDE Plasma",
    heroLead: "Feitos com Qt 6 e Kirigami. Seguem o seu tema Breeze, falam português e, na maioria, inglês também, e guardam os seus dados no seu computador.",
    ctaApps: "Ver os apps",
    ctaGithub: "Perfil no GitHub",
    chipLang: "English & Português",
    chipLocal: "Seus dados ficam no PC",
    zoomHint: "Clique para ampliar",
    appsEyebrow: "Apps publicados",
    appsTitle: "Escolha um app",
    appsSub: "Cada um tem o próprio site, instruções de instalação e código no GitHub.",
    octanoSub: "Gerenciador de git & GitHub · v1.0.0",
    octanoDesc: "Gerencie git e o GitHub CLI numa janela nativa do Plasma: visão geral, preparação com diffs por trecho e por palavra, grafo de histórico, ramos, tags e stashes, terminal embutido, resolução de conflitos em três vias e integração com o gh. Toda ação é um comando git ou gh real, com registro completo.",
    octanoChip1: "Código aberto · MIT",
    octanoChip2: "Python · PySide6 (Qt 6)",
    ktuneSub: "Armazenamento & desempenho · v1.2.0",
    ktuneDesc: "Libere espaço, ajuste o desempenho e corrija o que deixa o Plasma lento. Limpeza segura que pode ser simulada antes, duplicatas conferidas, processos ao vivo, ajustes reversíveis e diagnóstico.",
    ktuneChip1: "Uso gratuito",
    ktasksSub: "Tarefas & produtividade · v1.1.6",
    ktasksDesc: "Tarefas, matriz de Eisenhower, Pomodoro, rotina e diário criptografado. Offline-first, com sincronização opcional com Nextcloud via CalDAV.",
    ktasksChip1: "Código aberto · GPL-3.0",
    keplerSub: "Assistente de voz & texto · Linux",
    keplerDesc: "Fale ou digite em português e receba respostas em texto e em voz. Abre programas, lê documentos, pesquisa na web, desenha gráficos e cenas 3D interativas e controla o sistema, com uma IA que roda no seu computador. Sem placa de vídeo e sem conta.",
    keplerChip1: "Livre para uso pessoal",
    keplerChip2: "Terminal · Plasma · KRunner",
    kllmSub: "Chat com IA local · v1.0.0",
    kllmDesc: "Converse com modelos de IA que rodam no seu próprio computador, pelo Ollama ou por um llamafile. Respostas em streaming, código destacado que se copia com um clique, fórmulas e gráficos 2D e 3D interativos (funções, superfícies, esferas, cubos, cones) e perfis de prompt prontos. Sem conta e sem nuvem.",
    kllmChip2: "Ollama · llamafile",
    krestSub: "Cliente de API HTTP/REST · v1.0.0",
    krestDesc: "Crie, envie e organize requisições HTTP em coleções, com ambientes e {{variáveis}}, numa interface que segue o tema do seu Plasma. Importa e exporta Bruno, Postman e OpenAPI.",
    krestChip2: "Bruno · Postman · OpenAPI",
    ksharepreviewSub: "Prévia de links compartilhados · v0.2.0",
    ksharepreviewDesc: "Veja como qualquer link vai aparecer ao ser compartilhado. Lê metadados OpenGraph, Twitter/X Card e HTML, mostra a prévia dos cards usados por X, Discord e WhatsApp e lista todos os banners e ícones com o tamanho.",
    ksharepreviewChip2: "OpenGraph · Twitter Cards",
    koinSub: "Finanças pessoais · v0.3.0",
    koinDesc: "Carteiras, lançamentos, orçamentos, agendamentos e cofres num arquivo local, com gráficos, calendário mensal e previsão de fluxo de caixa. Relatórios em CSV, XLSX e PDF, backups no formato do Oinkoin e conselhos de IA local.",
    koinChip2: "Orçamentos · Previsões · Relatórios",
    kchatSub: "Chat por Bluetooth · v1.3.0",
    kchatDesc: "Converse com quem está por perto via Bluetooth, sem internet nem conta: canal público #mesh e conversas privadas criptografadas de ponta a ponta, compatível com os apps BitChat. Também tem canais regionais do Nostr escolhidos num globo 3D.",
    kchatChip2: "Bluetooth · Nostr · Terminal",
    kdockSub: "Gerenciador do Docker · v1.1.0",
    kdockDesc: "Gerencie o Docker do seu computador: inicie, pare e remova contêineres, acompanhe os logs ao vivo e veja o uso de CPU e memória. Gerencie stacks do Docker Compose (up, down, pull e logs agregados), baixe e execute imagens, limpe volumes, redes e dados sem uso, com ícone na bandeja.",
    kdockChip2: "Pacote Arch · Qt 6 / Kirigami",
    konstelaSub: "Navegador web · v1.0.31",
    konstelaDesc: "Um navegador web privado para o Plasma, que roda isolado, bloqueia anúncios e rastreadores e guarda suas senhas cifradas. Abas paradas entram em repouso para economizar memória, e downloads, KRunner e KDE Connect já vêm integrados.",
    konstelaChip2: "Pacote Arch · Qt WebEngine / Kirigami",
    btnInstall: "Instalar",
    chipFree: "Uso gratuito",
    btnCopy: "Copiar",
    btnCopied: "Copiado",
    btnDetails: "Saiba mais",
    btnReleases: "Versões",
    navRepos: "Repositórios",
    footAll: "Todos os apps",
    btnWebsite: "Site",
    btnDownload: "Baixar",
    aboutEyebrow: "Sobre",
    aboutTitle: "Feitos para o Plasma, por quem usa o Plasma",
    p1Title: "Nativos do Plasma",
    p1Desc: "Interfaces Qt 6 e Kirigami que seguem o seu esquema de cores Breeze, fontes e ícones, em Wayland e X11.",
    p2Title: "Seus Dados São Seus",
    p2Desc: "Sem contas e sem telemetria. Tudo roda e fica guardado no seu computador; a sincronização é sempre opcional.",
    p3Title: "Bugs e Ideias São Bem-vindos",
    p3Desc: "São projetos comunitários independentes. Achou um problema ou tem uma ideia? Abra uma issue na página do app no GitHub.",
    footNote: "Projetos independentes, não feitos pelo KDE. KDE® e Plasma® são marcas registradas da KDE e.V."
  };

  const en = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    en[el.getAttribute("data-i18n")] = el.textContent.trim();
  });
  const strings = { en: en, pt: pt };
  let currentLang = "en";

  function resolvedDark() {
    const mode = root.getAttribute("data-theme");
    if (mode === "dark") return true;
    if (mode === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function syncShots() {
    const dark = resolvedDark();
    document.querySelectorAll("img[data-shot]").forEach((img) => {
      const hasDark = img.getAttribute("data-dark") === "1";
      const src = img.getAttribute("data-shot") + (dark && hasDark ? "-dark" : "") + ".png";
      if (img.getAttribute("src") !== src) img.setAttribute("src", src);
    });
  }

  function syncThemeUI() {
    const isDark = resolvedDark();
    sunIcon.style.display = isDark ? "block" : "none";
    moonIcon.style.display = isDark ? "none" : "block";
    themeLabel.textContent = isDark ? labels[currentLang].themeLight : labels[currentLang].themeDark;
    syncShots();
  }

  function applyLang(lang) {
    currentLang = lang;
    root.setAttribute("data-lang", lang);
    root.lang = lang === "pt" ? "pt-BR" : "en";
    langLabel.textContent = lang === "pt" ? "EN" : "PT";
    const dict = strings[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    syncThemeUI();
  }

  themeBtn.addEventListener("click", () => {
    root.setAttribute("data-theme", resolvedDark() ? "light" : "dark");
    syncThemeUI();
  });

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", syncThemeUI);
  }

  langBtn.addEventListener("click", () => {
    applyLang(currentLang === "pt" ? "en" : "pt");
  });

  document.querySelectorAll(".win-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const screen = screens[btn.getAttribute("data-screen")];
      document.querySelectorAll(".win-tab").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      previewImg.setAttribute("data-shot", screen.shot);
      previewImg.setAttribute("data-dark", screen.dark ? "1" : "0");
      previewImg.alt = screen.title;
      windowTitle.textContent = screen.title;
      windowIcon.src = screen.icon;
      syncShots();
    });
  });

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = document.getElementById(btn.getAttribute("data-copy"));
      if (!code || !navigator.clipboard) return;
      navigator.clipboard.writeText(code.textContent.trim()).then(() => {
        btn.textContent = currentLang === "pt" ? pt.btnCopied : "Copied";
        setTimeout(() => {
          btn.textContent = strings[currentLang].btnCopy || "Copy";
        }, 1600);
      });
    });
  });

  document.querySelectorAll(".viewport-zoom").forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.hidden = false;
    });
  });

  lightboxClose.addEventListener("click", () => {
    lightbox.hidden = true;
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.hidden = true;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) lightbox.hidden = true;
  });

  const preferred = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
  applyLang(preferred.toLowerCase().startsWith("pt") ? "pt" : "en");
})();
