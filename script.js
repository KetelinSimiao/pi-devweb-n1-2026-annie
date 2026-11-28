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
