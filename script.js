function toggle(element) {
  const content = element.nextElementSibling;

  if (content.style.display === "block") {
    content.style.display = "none";
  } else {
    content.style.display = "block";
  }
}

function copyCode(id) {
  const text = document.getElementById(id).innerText;

  navigator.clipboard.writeText(text).then(() => {
    alert("Copied!");
  });
}

function checkAnswer() {
  const userAnswer = document.getElementById("answer1").value.trim().toLowerCase();
  const result = document.getElementById("quiz-result");

  const correctAnswer = "git add .";

  if(userAnswer === correctAnswer) {
    result.style.color = "#4ade80"; // green
    result.innerText = "✅ Correct!";
  } else {
    result.style.color = "#f87171"; // red
    result.innerText = "❌ Wrong! Solution: git add .";
  }
}

const quizData = [
  {
    question: "1️⃣ কোন কমান্ড দিয়ে আমরা সব file stage করি?",
    answer: "git add ."
  },
  {
    question: "2️⃣ কোন কমান্ড দিয়ে আমরা staged changes commit করি?",
    answer: "git commit -m \"message\""
  },
  {
    question: "3️⃣ কোন কমান্ড দিয়ে আমরা main branch এ push করি?",
    answer: "git push origin main"
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("quiz-question");
const answerEl = document.getElementById("quiz-answer");
const resultEl = document.getElementById("quiz-result");
const scoreEl = document.getElementById("quiz-score");
const submitBtn = document.getElementById("submit-btn");

function loadQuestion() {
  answerEl.value = "";
  resultEl.innerText = "";
  if(currentQuestion < quizData.length) {
    questionEl.innerText = quizData[currentQuestion].question;
    answerEl.focus();
  } else {
    questionEl.innerText = "🎉 Quiz Completed!";
    answerEl.style.display = "none";
    submitBtn.style.display = "none";
    resultEl.innerText = `Your final score: ${score} / ${quizData.length}`;
  }
}

function checkAnswer() {
  const userAnswer = answerEl.value.trim();
  const correctAnswer = quizData[currentQuestion].answer.trim();

  if(userAnswer === correctAnswer) {
    resultEl.style.color = "#4ade80";
    resultEl.innerText = "✅ Correct!";
    score++;
  } else {
    resultEl.style.color = "#f87171";
    resultEl.innerText = `❌ Wrong! Solution: ${correctAnswer}`;
  }

  scoreEl.innerText = `Score: ${score} / ${quizData.length}`;

  currentQuestion++;
  setTimeout(loadQuestion, 1500); // next question after 1.5 sec
}

// Submit button click
submitBtn.addEventListener("click", checkAnswer);

// Enter key submit
answerEl.addEventListener("keypress", function(e){
  if(e.key === "Enter") {
    checkAnswer();
  }
});

// Load first question
loadQuestion();