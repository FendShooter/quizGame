'use strict';
import quizQuestions from './questions.js';

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreSpan = document.getElementById('score');
const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');
const restartButton = document.getElementById('restart-btn');
const progressBar = document.getElementById('progress');

// Quiz questions

// Quiz state VARS
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;
totalQuestionsSpan.textContent = quizQuestions.length;

//  event Listeners
startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);

function startQuiz() {
  // reset vars
  score = 0;
  currentQuestionIndex = 0;
  scoreSpan.textContent = 0;
  startScreen.classList.remove('active');
  quizScreen.classList.add('active');
  showQuestion(currentQuestionIndex);
}
function restartQuiz() {
  startQuiz();
  startScreen.classList.remove('active');
  quizScreen.classList.add('active');
  resultScreen.classList.remove('active');
}

function selectAnswer(event) {
  const target = event.target;
  // ! optimization check
  if (answerDisabled) return;
  answerDisabled = true;
  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === 'true';
  //REVIEW: understand why
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === 'true') {
      button.classList.add('correct-answer');
    } else if (button === selectedButton) {
      button.classList.add('wrong-answer');
    }
  });
  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showQuestion() {
  answerDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.background = `hsl(18, 69%, 49%)`;
  progressBar.style.width = `${progressPercent}%`;
  questionText.textContent = currentQuestion.question;
  //todo: explain why init container
  answersContainer.innerHTML = '';
  currentQuestion.answers.forEach((answer) => {
    let button = document.createElement('button');
    button.classList.add('btn-answer');
    button.textContent = answer.text;
    button.dataset.correct = answer.correct;
    answersContainer.appendChild(button);
    button.addEventListener('click', selectAnswer);
  });
}

function showResults() {
  quizScreen.classList.remove('active');
  resultScreen.classList.add('active');
  finalScoreSpan.textContent = score;
  const percentage = (score / quizQuestions.length) * 100;
  if (percentage == 100) {
    resultMessage.textContent = `Perfect! you are a genius!`;
  } else if (percentage >= 80) {
    resultMessage.textContent = `Great Job!`;
  } else if (percentage >= 60) {
    resultMessage.textContent = `Good effort!`;
  } else if (percentage >= 40) {
    resultMessage.textContent = `not bad, try again to improve!`;
  } else {
    resultMessage.textContent = ` Keep studying! you'll get better`;
  }
}
