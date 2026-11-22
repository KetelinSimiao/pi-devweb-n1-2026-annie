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
