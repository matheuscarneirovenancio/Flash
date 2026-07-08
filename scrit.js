const flashcards = [
    {
        pergunta: "HTML significa?",
        resposta: "HyperText Markup Language"
    },
    {
        pergunta: "Para que serve o CSS?",
        resposta: "Estilizar páginas da web."
    },
    {
        pergunta: "O que o JavaScript faz?",
        resposta: "Adiciona interatividade às páginas."
    },
    {
        pergunta: "Qual tag cria um link?",
        resposta: "<a>"
    },
    {
        pergunta: "Qual propriedade muda a cor do texto?",
        resposta: "color"
    },
    {
        pergunta: "Qual função exibe uma mensagem na tela?",
        resposta: "alert()"
    }
];

let indice = 0;

const card = document.getElementById("card");
const pergunta = document.getElementById("question");
const resposta = document.getElementById("answer");
const contador = document.getElementById("contador");

// Carrega o flashcard atual
function carregarCard() {
    pergunta.textContent = flashcards[indice].pergunta;
    resposta.textContent = flashcards[indice].resposta;
    contador.textContent = `${indice + 1} / ${flashcards.length}`;
    card.classList.remove("flip");
}

// Próximo flashcard
function nextCard() {
    indice++;

    if (indice >= flashcards.length) {
        indice = 0;
    }

    carregarCard();
}

// Flashcard anterior
function prevCard() {
    indice--;

    if (indice < 0) {
        indice = flashcards.length - 1;
    }

    carregarCard();
}

// Virar o cartão ao clicar
card.addEventListener("click", function () {
    card.classList.toggle("flip");
});

// Inicia o primeiro flashcard
carregarCard();