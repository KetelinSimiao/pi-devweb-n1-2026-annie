const btnTema = document.getElementById("btnTema");

if (btnTema) {
    const iconeTema = btnTema.querySelector("i");
    const temaSalvo = localStorage.getItem("tema");
    const prefereEscuro = window.matchMedia("(prefers-color-scheme: dark)");

    function aplicarTema(tema) {
        document.documentElement.setAttribute("data-theme", tema);
        const modoEscuro = tema === "dark";

        btnTema.setAttribute("aria-pressed", String(modoEscuro));
        btnTema.setAttribute(
            "aria-label",
            modoEscuro ? "Ativar modo claro" : "Ativar modo escuro"
        );

        if (iconeTema) {
            iconeTema.className = modoEscuro ? "bi bi-sun" : "bi bi-moon";
        }
    }

    const temaInicial = temaSalvo || (prefereEscuro.matches ? "dark" : "light");
    aplicarTema(temaInicial);

    btnTema.addEventListener("click", () => {
        const temaAtual = document.documentElement.getAttribute("data-theme");
        const novoTema = temaAtual === "dark" ? "light" : "dark";
        aplicarTema(novoTema);
        localStorage.setItem("tema", novoTema);
    });
}

const btnDiminuirFonte = document.getElementById("btnDiminuirFonte");
const btnResetFonte = document.getElementById("btnResetFonte");
const btnAumentarFonte = document.getElementById("btnAumentarFonte");

let tamanhoFonte = Number(localStorage.getItem("tamanhoFonte")) || 100;

function aplicarTamanhoFonte(novoTamanho) {
    tamanhoFonte = Math.min(130, Math.max(80, novoTamanho));
    document.documentElement.style.fontSize = `${tamanhoFonte}%`;
    localStorage.setItem("tamanhoFonte", String(tamanhoFonte));
}

aplicarTamanhoFonte(tamanhoFonte);

if (btnDiminuirFonte) {
    btnDiminuirFonte.addEventListener("click", () => {
        aplicarTamanhoFonte(tamanhoFonte - 10);
    });
}

if (btnResetFonte) {
    btnResetFonte.addEventListener("click", () => {
        aplicarTamanhoFonte(100);
    });
}

if (btnAumentarFonte) {
    btnAumentarFonte.addEventListener("click", () => {
        aplicarTamanhoFonte(tamanhoFonte + 10);
    });
}

const btnAltoContraste = document.getElementById("btnAltoContraste");

function aplicarAltoContraste(ativo) {
    document.documentElement.classList.toggle("alto-contraste", ativo);
    if (btnAltoContraste) {
        btnAltoContraste.setAttribute("aria-pressed", String(ativo));
    }
    localStorage.setItem("altoContraste", String(ativo));
}

const contrasteSalvo = localStorage.getItem("altoContraste") === "true";
aplicarAltoContraste(contrasteSalvo);

if (btnAltoContraste) {
    btnAltoContraste.addEventListener("click", () => {
        const estaAtivo = document.documentElement.classList.contains("alto-contraste");
        aplicarAltoContraste(!estaAtivo);
    });
}

const formPersonalizado = document.getElementById("formPersonalizado");

if (formPersonalizado) {
    formPersonalizado.addEventListener("submit", function (event) {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const whatsapp = document.getElementById("whatsapp").value.trim();
        const tipoPeca = document.getElementById("tipoPeca").value;
        const descricao = document.getElementById("descricao").value.trim();

        const numeroAtelie = "5511963029553";

        const mensagem =
            `Olá, Medelin Ateliê! Gostaria de solicitar um orçamento:\n\n` +
            `*Nome:* ${nome}\n` +
            `*WhatsApp:* ${whatsapp}\n` +
            `*Peça desejada:* ${tipoPeca}\n` +
            `*Detalhes:* ${descricao}`;

        const urlWhatsApp = `https://wa.me/${numeroAtelie}?text=${encodeURIComponent(mensagem)}`;
        window.open(urlWhatsApp, "_blank");
    });
}

function irParaSecao(seletorPrincipal, seletorReserva, ehMenu) {
    const alvo = document.querySelector(seletorPrincipal) || document.querySelector(seletorReserva);
    if (!alvo) return;

    if (ehMenu) {
        const botaoMenu = document.querySelector(".navbar-toggler");
        const menuMobileFechado =
            botaoMenu &&
            window.getComputedStyle(botaoMenu).display !== "none" &&
            !alvo.classList.contains("show");

        if (menuMobileFechado) {
            botaoMenu.click();
            setTimeout(() => {
                const primeiroLink = alvo.querySelector("a.nav-link");
                if (primeiroLink) {
                    alvo.scrollIntoView({ behavior: "smooth", block: "start" });
                    primeiroLink.focus();
                }
            }, 360);
            return;
        }

        const primeiroLink = alvo.querySelector("a.nav-link");
        if (primeiroLink) {
            alvo.scrollIntoView({ behavior: "smooth", block: "start" });
            primeiroLink.focus();
            return;
        }
    }

    alvo.setAttribute("tabindex", "-1");
    alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    alvo.focus({ preventScroll: true });
}

const linkConteudo = document.querySelector('.atalhos-acessibilidade a[accesskey="1"]');
const linkMenu = document.querySelector('.atalhos-acessibilidade a[accesskey="2"]');
const linkRodape = document.querySelector('.atalhos-acessibilidade a[accesskey="3"]');
const linkMapa = document.querySelector(".link-mapa");

if (linkConteudo) {
    linkConteudo.addEventListener("click", function (e) {
        e.preventDefault();
        irParaSecao("#conteudo-principal", "main", false);
    });
}

if (linkMenu) {
    linkMenu.addEventListener("click", function (e) {
        e.preventDefault();
        irParaSecao("#menuMedelin", "nav.navbar", true);
    });
}

if (linkRodape) {
    linkRodape.addEventListener("click", function (e) {
        e.preventDefault();
        irParaSecao("#rodape", "footer", false);
    });
}

if (linkMapa) {
    linkMapa.addEventListener("click", function (e) {
        e.preventDefault();
        irParaSecao("#rodape", "footer", false);
    });
}

document.addEventListener("keydown", function (e) {
    const ativo = document.activeElement;
    const campoAtual = ativo ? ativo.tagName : "";
    if (
        ["INPUT", "TEXTAREA", "SELECT"].includes(campoAtual) ||
        (ativo && ativo.isContentEditable) ||
        e.ctrlKey ||
        e.metaKey
    ) {
        return;
    }

    if (e.key === "1") {
        e.preventDefault();
        irParaSecao("#conteudo-principal", "main", false);
    } else if (e.key === "2") {
        e.preventDefault();
        irParaSecao("#menuMedelin", "nav.navbar", true);
    } else if (e.key === "3") {
        e.preventDefault();
        irParaSecao("#rodape", "footer", false);
    }
});