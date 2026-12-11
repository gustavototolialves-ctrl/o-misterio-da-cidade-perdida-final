
const botoesProximo = document.querySelectorAll(".btn-proximo");
const passos = document.querySelectorAll(".passo");

const capa = document.querySelector("#capa");
const botaoIniciar = document.querySelector("#btn-iniciar");

const mensagensFinais = [
    "Parabéns! Você descobriu um dos maiores segredos da história!",
    "Uma aventura termina, mas uma nova jornada está prestes a começar!",
    "O verdadeiro tesouro foi a aventura que você viveu!"
];

function mostrarPasso(numero) {
    passos.forEach((passo) => {
        passo.classList.remove("ativo");
    });

    const proximoPasso = document.querySelector(`#passo-${numero}`);

    if (proximoPasso) {
        proximoPasso.classList.add("ativo");
    }

    if (numero === 11) {
        const mensagem = mensagensFinais[
            Math.floor(Math.random() * mensagensFinais.length)
        ];

        document.querySelector("#mensagem-final").textContent = mensagem;
    }
}

botaoIniciar.addEventListener("click", () => {
    capa.classList.remove("ativo");
    mostrarPasso(0);
});

botoesProximo.forEach((botao) => {
    botao.addEventListener("click", () => {
        const destino = botao.getAttribute("data-proximo");
        mostrarPasso(destino);
    });
});
