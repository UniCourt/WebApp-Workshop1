import './style.css';

const questions = [
  {
    question: "What would happen if humans never needed sleep?",
    answer: "We would gain roughly 8 hours every day—but society might simply invent new ways to fill those hours."
  },
  {
    question: "Why don't we feel Earth spinning?",
    answer: "Because everything around us—including the air and you—is moving with Earth at nearly the same speed."
  },
  {
    question: "Could you survive without seeing the Sun?",
    answer: "Not for long. Plants would stop photosynthesizing, temperatures would eventually plunge, and most ecosystems would collapse."
  },
  {
    question: "What if gravity suddenly disappeared for 5 seconds?",
    answer: "You wouldn't simply float gently. Everything not attached to Earth would continue moving with Earth's rotation and could become chaotic."
  },
  {
    question: "Can your brain surprise itself?",
    answer: "Yes! Your brain constantly predicts what will happen next, and sometimes the result genuinely surprises you."
  },
  {
    question: "What is the most powerful thing you carry every day?",
    answer: "Your attention. Whatever you repeatedly focus on can strongly influence what you learn, remember, and eventually become."
  }
];

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="app">
    <div class="badge">🧠 CURIOSITY MACHINE</div>

    <h1>Ask the Universe<br><span>Something Strange.</span></h1>

    <p class="subtitle">
      Click the button. Get a question. Think about it.
    </p>

    <div id="questionBox" class="question-box">
      <div class="emoji">🔮</div>
      <p id="question">Your question is waiting...</p>
    </div>

    <div class="buttons">
      <button id="askButton">✨ Give Me a Question</button>
      <button id="answerButton" disabled>💡 Reveal Answer</button>
    </div>

    <p id="status"></p>
  </div>
`;

const questionElement = document.querySelector('#question');
const askButton = document.querySelector('#askButton');
const answerButton = document.querySelector('#answerButton');
const status = document.querySelector('#status');

let currentQuestion = null;

function wait(milliseconds) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

async function generateQuestion() {
  status.textContent = "🤔 Thinking...";
  answerButton.disabled = true;

  await wait(1000);

  const randomIndex = Math.floor(Math.random() * questions.length);

  currentQuestion = questions[randomIndex];

  questionElement.textContent = currentQuestion.question;

  status.textContent = "Your brain has been challenged.";
  answerButton.disabled = false;
}

async function revealAnswer() {
  if (!currentQuestion) return;

  status.textContent = "🔍 Searching the universe...";

  await wait(1500);

  questionElement.textContent = currentQuestion.answer;

  status.textContent = "✨ Did that surprise you?";
  answerButton.disabled = true;
}

askButton.addEventListener('click', generateQuestion);
answerButton.addEventListener('click', revealAnswer);