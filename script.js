const $startGameButton = document.querySelector(".iniciar-quiz");
const $questaoQuiz = document.querySelector(".perguntas-container");
const $respostasContainer = document.querySelector(".respostas-button");
const $perguntasContainer = document.querySelector(".pergunta");
const $proximaPerguntaButton = document.querySelector(".proxima-pergunta")

$startGameButton.addEventListener("click", startGame);
$proximaPerguntaButton.addEventListener("click", displayNextQuestao)

let qualPergunta = 0
let totalCorreta = 0

function startGame() {
    $startGameButton.classList.add("hide");
    $questaoQuiz.classList.remove("hide");
    displayNextQuestao()
}

function displayNextQuestao() {
    resetState()

    if (perguntas.length === qualPergunta){
      return finishGame()
    }

    $perguntasContainer.textContent = perguntas[qualPergunta].pergunta;
    perguntas[qualPergunta].opcoes.forEach(resposta => {
        const novaResposta = document.createElement("button")
        novaResposta.classList.add("button", "resposta")
        novaResposta.textContent = resposta.text;
        if(resposta.correct) {
          novaResposta.dataset.correct = resposta.correct
        }
        $respostasContainer.appendChild(novaResposta)

        novaResposta.addEventListener("click", selectResposta)
    })
}
function resetState() {
  while($respostasContainer.firstChild) {
        $respostasContainer.removeChild($respostasContainer.firstChild);
    }

    document.body.removeAttribute("class")
    $proximaPerguntaButton.classList.add("hide")
}

function selectResposta(event) {
  const respostaClicada = event.target;

  if(respostaClicada.dataset.correct) {
    document.body.classList.add("correta")
    totalCorreta++
  } else {
    document.body.classList.add("errada")
  }

  document.querySelectorAll(".resposta").forEach(button => {
    if (button.dataset.correct) {
      button.classList.add("correta")
    } else {
      button.classList.add("errada")
    }
    button.disabled = true
  })

  $proximaPerguntaButton.classList.remove("hide")
  qualPergunta++
}

function finishGame() {
  const totalquestao = perguntas.length
  const perfomance = Math.floor(totalCorreta *100 /totalquestao)

  let message = ""
  switch (true) {
    case (perfomance >= 90):
      message = "Excelente :)"
      break
    case (perfomance >= 70):
      message = "Muito Bom :)"
      break
    case (perfomance >= 50):
      message = "Bom :)"
      break
    case (perfomance >= 90):
      message = "Pode Melhorar :("
      break     
  }
  $perguntasContainer.innerHTML = 
  `<p class="menssagem"> 
    Você Acertou ${totalCorreta} de ${totalquestao} questões!
    <span>Resultado: ${message}</span>
  </p>
  <button onclick=window.location.reload() class="button">Refazer Teste</button>
  `

}

const perguntas = [
  {
    pergunta: "Quanto é 2447 ÷ 10?",
    opcoes: [
      { text: "250,7", correct: false },
      { text: "244,4", correct: false },
      { text: "244,7", correct: true },
      { text: "240,7", correct: false }
    ]
  },
  {
    pergunta: "Quanto é 5525 ÷ 10?",
    opcoes: [
      { text: "552,2", correct: false },
      { text: "551,5", correct: false },
      { text: "552,5", correct: true },
      { text: "550,5", correct: false }
    ]
  },
  {
    pergunta: "Quanto é 156 x 3?",
    opcoes: [
      { text: "468", correct: true },
      { text: "478", correct: false },
      { text: "458", correct: false },
      { text: "472", correct: false }
    ]
  },
  {
    pergunta: "Quanto é 244 ÷ 5?",
    opcoes: [
      { text: "48,9", correct: false },
      { text: "48,4", correct: false },
      { text: "48,8", correct: true },
      { text: "48,2", correct: false }
    ]
  },
];