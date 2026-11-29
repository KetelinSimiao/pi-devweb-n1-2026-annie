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

const formPersonalizado = document.getElementById('formPersonalizado');

if (formPersonalizado) {
    formPersonalizado.addEventListener('submit', function (event) {
        event.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const whatsapp = document.getElementById('whatsapp').value.trim();
        const tipoPeca = document.getElementById('tipoPeca').value;
        const descricao = document.getElementById('descricao').value.trim();

        const numeroAtelie = '5511932343408';

        const mensagem =
            `Olá, Medelin Ateliê! Gostaria de solicitar um orçamento:\n\n` +
            `*Nome:* ${nome}\n` +
            `*WhatsApp:* ${whatsapp}\n` +
            `*Peça desejada:* ${tipoPeca}\n` +
            `*Detalhes:* ${descricao}`;

        const urlWhatsApp = `https://wa.me/${5511932343408}?text=${encodeURIComponent(mensagem)}`;
        window.open(urlWhatsApp, '_blank');
    });
}

function irParaSecao(seletorPrincipal, seletorReserva, ehMenu) {
    const alvo = document.querySelector(seletorPrincipal) || document.querySelector(seletorReserva);
    if (!alvo) return;

    if (ehMenu) {
        const botaoMenu = document.querySelector('.navbar-toggler');
        if (botaoMenu && window.getComputedStyle(botaoMenu).display !== 'none' && !alvo.classList.contains('show')) {
            botaoMenu.click();
        }
        const primeiroLink = alvo.querySelector('a.nav-link');
        if (primeiroLink) {
            alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
            primeiroLink.focus();
            return;
        }
    }

    alvo.setAttribute('tabindex', '-1');
    alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    alvo.focus({ preventScroll: true });
}

const linkConteudo = document.querySelector('.atalhos-acessibilidade a[accesskey="1"]');
const linkMenu = document.querySelector('.atalhos-acessibilidade a[accesskey="2"]');
const linkRodape = document.querySelector('.atalhos-acessibilidade a[accesskey="3"]');

if (linkConteudo) {
    linkConteudo.addEventListener('click', function (e) {
        e.preventDefault();
        irParaSecao('#conteudo-principal', 'main', false);
    });
}

if (linkMenu) {
    linkMenu.addEventListener('click', function (e) {
        e.preventDefault();
        irParaSecao('#menuMedelin', 'nav.navbar', true);
    });
}

if (linkRodape) {
    linkRodape.addEventListener('click', function (e) {
        e.preventDefault();
        irParaSecao('#rodape', 'footer', false);
    });
}

document.addEventListener('keydown', function (e) {
    const campoAtual = document.activeElement ? document.activeElement.tagName : '';
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(campoAtual) || e.ctrlKey || e.metaKey) {
        return;
    }

    if (e.key === '1') {
        e.preventDefault();
        irParaSecao('#conteudo-principal', 'main', false);
    } else if (e.key === '2') {
        e.preventDefault();
        irParaSecao('#menuMedelin', 'nav.navbar', true);
    } else if (e.key === '3') {
        e.preventDefault();
        irParaSecao('#rodape', 'footer', false);
    }
});