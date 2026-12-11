
const botoesProximo = document.querySelectorAll(".btn-proximo");
const botoesVoltar = document.querySelectorAll(".btn-voltar");
const passos = document.querySelectorAll(".passo");

function mostrarPasso(numero) {
    passos.forEach((passo) => {
        passo.classList.remove("ativo");
    });

    const proximoPasso = document.querySelector(`#passo-${numero}`);

    if (proximoPasso) {
        proximoPasso.classList.add("ativo");
    }
}

botoesProximo.forEach((botao) => {
    botao.addEventListener("click", () => {
        const destino = botao.getAttribute("data-proximo");
        mostrarPasso(destino);
    });
});

botoesVoltar.forEach((botao) => {
    botao.addEventListener("click", () => {
        const destino = botao.getAttribute("data-voltar");
        mostrarPasso(destino);
    });
});
