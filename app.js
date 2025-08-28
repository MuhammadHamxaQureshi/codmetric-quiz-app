// ===== Quiz Data =====
const questions = [
  {
    q: "HTML ka full form kya hai?",
    options: ["Hyperlinks and Text Markup Language", "Hyper Text Markup Language", "Home Tool Markup Language", "Hyper Tool Multi Language"],
    answer: 1,
    why: "HTML = Hyper Text Markup Language."
  },
  {
    q: "CSS ka use kis liye hota hai?",
    options: ["Webpage structure", "Data storage", "Page styling/layout", "Server security"],
    answer: 2,
    why: "CSS webpages ko style aur layout dene ke liye hota hai."
  },
  {
    q: "JavaScript browser me kis cheez ko add karta hai?",
    options: ["Interactivity/behavior", "Only colors", "Only images", "Only database"],
    answer: 0,
    why: "JS se buttons, quizzes, dynamic content waghera interactive banta hai."
  },
  {
    q: "Which HTML tag is used to link JavaScript file?",
    options: ["<javascript>", "<js>", "<link>", "<script>"],
    answer: 3,
    why: "External or inline JS dono <script> tag se attach hotay hain."
  },
  {
    q: "Flexbox me items ko horizontally space-between karna ho to?",
    options: ["align-items: center;", "justify-content: space-between;", "display: block;", "gap: 0;"],
    answer: 1,
    why: "Main axis par spacing ke liye justify-content use hota hai."
  },
  {
    q: "GitHub pe project dikhane ke liye sab se pehle kya banana parta hai?",
    options: ["Issue", "Fork", "Repository", "Pull Request"],
    answer: 2,
    why: "Apna code rakhne ke liye repository banti hai."
  }
];

let index = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById("questionText");
const optionsWrap  = document.getElementById("options");
const feedback     = document.getElementById("feedback");
const nextBtn      = document.getElementById("nextBtn");
const restartBtn   = document.getElementById("restartBtn");
const resultCard   = document.getElementById("resultCard");
const quizCard     = document.getElementById("quizCard");
const progressBar  = document.getElementById("progressBar");
const counter      = document.getElementById("counter");

const scoreGot     = document.getElementById("scoreGot");
const scoreTotal   = document.getElementById("scoreTotal");
const remark       = document.getElementById("remark");
const reviewList   = document.getElementById("reviewList");
const playAgainBtn = document.getElementById("playAgainBtn");

function renderQuestion(){
  const data = questions[index];
  questionText.textContent = data.q;
  optionsWrap.innerHTML = "";
  feedback.textContent = "";
  nextBtn.disabled = true;
  answered = false;

  // counter & progress
  counter.textContent = `Q${index+1} / ${questions.length}`;
  progressBar.style.width = `${((index)/questions.length)*100}%`;

  data.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleAnswer(i));
    optionsWrap.appendChild(btn);
  });

  // last question: change button text
  nextBtn.textContent = index === questions.length - 1 ? "Show Results" : "Next";
}

function handleAnswer(selectedIndex){
  if (answered) return;
  answered = true;

  const data = questions[index];
  const optionButtons = [...document.querySelectorAll(".option")];

  optionButtons.forEach(b => b.disabled = true);
  optionButtons[data.answer].classList.add("correct");

  if (selectedIndex === data.answer){
    score++;
    feedback.innerHTML = `<span class="ok">Correct!</span> - ${data.why}`;
  } else {
    optionButtons[selectedIndex].classList.add("wrong");
    feedback.innerHTML = `<span class="bad">Incorrect.</span> Correct: "${data.options[data.answer]}". ${data.why}`;
  }

  nextBtn.disabled = false;
}

function showResults(){
  quizCard.style.display = "none";
  resultCard.style.display = "block";
  progressBar.style.width = "100%";

  scoreGot.textContent = score;
  scoreTotal.textContent = questions.length;

  const pct = Math.round((score / questions.length) * 100);
  let msg = "Good attempt! Keep practicing.";
  if (pct === 100) msg = "Perfect! Outstanding 👏";
  else if (pct >= 80) msg = "Great job! 💯";
  else if (pct >= 60) msg = "Nice! You’re getting there.";
  else msg = "Keep learning — you can do better next try.";

  remark.textContent = `${pct}% — ${msg}`;

  // Review list
  reviewList.innerHTML = "";
  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <div class="title">${i+1}. ${q.q}</div>
      <div>Correct Answer: <span class="tag ok">${q.options[q.answer]}</span></div>
      <div class="why">${q.why}</div>
    `;
    reviewList.appendChild(div);
  });
}

nextBtn.addEventListener("click", () => {
  if (index < questions.length - 1){
    index++;
    renderQuestion();
  } else {
    showResults();
  }
});

restartBtn.addEventListener("click", resetQuiz);
playAgainBtn.addEventListener("click", resetQuiz);

function resetQuiz(){
  index = 0;
  score = 0;
  answered = false;
  resultCard.style.display = "none";
  quizCard.style.display = "block";
  nextBtn.disabled = true;
  nextBtn.textContent = "Next";
  renderQuestion();
}

// initial render
renderQuestion();