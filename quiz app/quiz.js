
const questions = [
    {
        question:"which is largest animal in the world?",
        answers:[
            {text: "Shark",correct:false},
            {text: "Lion",correct:false},
            {text: "Elephant",correct:true},
            {text: "cat",correct:false}

        ]
    },
    {
        question:"who is amazon sde?",
        answers:[
            {text: "Sundar pichai",correct:false},
            {text: "Lion",correct:false},
            {text: "Andy Jessy",correct:true},
            {text: "Elon musk",correct:false}

        ]
    },
    {
        question:"who is the inventor of Python",
        answers:[
            {text:"Guido van Rossum",correct:true},
            {text:"James",correct:false},
            {text:"Kamlesh",correct:false},
            {text:"sundar pichai",correct:false}
        ]
    }

];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-btn");
const nextbtn = document.getElementById("next-btn");

let currentquestionIndex = 0;
let score =0;

function startQuiz(){
    currentquestionIndex = 0;
    score = 0;
    nextbtn.innerHTML = "Next";
    showQuestions();
}

function showQuestions(){
    resetState();
    let currentQuestion = questions[currentquestionIndex];
    let questionNo= currentquestionIndex+1;
    questionElement.innerHTML = questionNo +". "+currentQuestion.question;

    //next answers
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;    
        button.classList.add("btn");
        answerButton.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click",selectAnswer);

    });

}

function resetState(){
    nextbtn.style.display="none";
    while(answerButton.firstChild){
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(e){
    const selectBtn = e.target;
    const isCorrect = selectBtn.dataset.correct === "true";
    if(isCorrect){
        selectBtn.classList.add("correct");
        score++;
    }
    else{
        selectBtn.classList.add("incorrect");
    }
    Array.from(answerButton.children).forEach(button=>{
        if(button.dataset.correct === 'true'){
            button.classList.add("correct");
        }
        button.disabled=true;
    });
    nextbtn.style.display = "block";
}

function handleNextButton(){
    currentquestionIndex++;
    if(currentquestionIndex < questions.length){
        showQuestions();
    }
    else{
        showScore();
    }
}

function showScore(){
    resetState();
    questionElement.innerHTML = `your scored ${score} out of ${questions.length}`
    nextbtn.innerHTML = "Play Again";
    nextbtn.style.display = "block";
}

nextbtn.addEventListener("click",()=>{
    if(currentquestionIndex < questions.length){
        handleNextButton();
    }
    else{
        startQuiz();
    }
})

startQuiz();