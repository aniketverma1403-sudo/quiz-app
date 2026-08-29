// 1. DOM Elements
const loader = document.getElementById("loader");
const quizBox = document.getElementById("quiz-box");
const resultBox = document.getElementById("result-box");

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const questionNumber = document.getElementById("question-number");
const scoreCount = document.getElementById("score-count");
const nextBtn = document.getElementById("next-btn");
const finalScore = document.getElementById("final-score");

// 2. Global State Variables
let questions = [];
let currentQuestionIndex = 0;
let score = 0;

// Helper function to decode HTML entities
function decodeHTML(html) {
    let txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
}

// 3. Fetch Questions from API
async function getQuestions() {
    const url = "https://opentdb.com/api.php?amount=10&category=18&type=multiple";

    try {
        const response = await fetch(url);
        const data = await response.json();
        
        questions = data.results; 
        
        // Hide loader & show quiz box
        loader.classList.add("hide");
        quizBox.classList.remove("hide");

        loadQuestion();           
    } catch (e) {
        console.log("Error loading questions:", e);
    }
}

// 4. Load Question into UI
function loadQuestion() {
    nextBtn.classList.add("hide");
    optionsContainer.innerHTML = "";

    let currentQ = questions[currentQuestionIndex];

    questionNumber.innerText = `Question ${currentQuestionIndex + 1}/${questions.length}`;
    questionText.innerText = decodeHTML(currentQ.question);

    let options = [...currentQ.incorrect_answers];
    let randomIndex = Math.floor(Math.random() * 4);
    options.splice(randomIndex, 0, currentQ.correct_answer);

    options.forEach(optionText => {
        const button = document.createElement("button");
        button.innerText = decodeHTML(optionText);
        button.classList.add("btn-option");

        if (optionText === currentQ.correct_answer) {
            button.dataset.correct = "true";
        }

        button.addEventListener("click", selectAnswer);
        optionsContainer.appendChild(button);
    });
}

// 5. Handle Option Click
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
        scoreCount.innerText = `Score: ${score}`;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(optionsContainer.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextBtn.classList.remove("hide");
}

// 6. Handle Next Button Click
nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

// 7. Show Results Screen
function showResults() {
    quizBox.classList.add("hide");
    resultBox.classList.remove("hide");
    finalScore.innerText = `Your score: ${score} out of ${questions.length}`;
}

// Start app
getQuestions();