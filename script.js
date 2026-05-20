const questions = [

{
    question:"HTML stands for?",
    answers:["Hyper Text Markup Language","Home Tool Markup","Hyperlinks"],
    correct:0
},

{
    question:"CSS is used for?",
    answers:["Styling","Database","Backend"],
    correct:0
},

{
    question:"JavaScript is?",
    answers:["Programming Language","Browser","Server"],
    correct:0
}

];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

function loadQuestion(){

    let q = questions[currentQuestion];

    questionEl.innerText = q.question;

    answersEl.innerHTML = "";

    q.answers.forEach((answer,index)=>{

        const btn = document.createElement("button");

        btn.innerText = answer;

        btn.onclick = () => selectAnswer(index);

        answersEl.appendChild(btn);

    });

}

function selectAnswer(index){

    if(index === questions[currentQuestion].correct){
        score++;
    }

}

nextBtn.addEventListener("click", ()=>{

    currentQuestion++;

    if(currentQuestion < questions.length){
        loadQuestion();
    }
    else{
        showScore();
    }

});

function showScore(){

    questionEl.innerText = "Quiz Finished";

    answersEl.innerHTML = "";

    nextBtn.style.display = "none";

    scoreEl.innerText = "Your Score: " + score;

}

loadQuestion();