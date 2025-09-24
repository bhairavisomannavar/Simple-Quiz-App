document.addEventListener('DOMContentLoaded',()=>{
    const startBtn=document.getElementById("start-btn");
    const nextBtn=document.getElementById("next-btn");
    const restartBtn=document.getElementById("restart-btn");
    const questionContainer=document.getElementById("question-container");
    const questionText=document.getElementById("question-text");
    const choicesList=document.getElementById("choices-list");
    const resultContainer=document.getElementById("result-container");
    
    const scoreDisplay=document.getElementById("score");

    const questions=[
        {
            question:"What is the capital of France?",
            choices:["Paris","London","Berlin","Madrid"],
            answer:"Paris",
        },
        {
            question:"Which is the top most famous college of Medical in India?",
            choices:["AIIMS Delhi","PGIMER Chandigarh","CMC Vellore","NIMHANS Banglore"],
            answer:"AIIMS Delhi",
        },
        {
            question:"When Java Programming Language started with its development",
            choices:["1996","1989","1972","1991"],
            answer:"1991",
        },
        {
            question:"Which is the top most Engineering college in Karnataka?",
            choices:["RVCE","MSRIT","NIT Surathkal","PES"],
            answer:"NIT Surathkal",
        },
        {
            question:"Who started Python Programming Language?",
            choices:["Guido van Rossum","James Gosling","Dennis Ritchie","Brendan Eich"],
            answer:"Guido van Rossum",
        },
        {
            question:"Which planet is known as the Red Planet?" ,
            choices:["Venus","Mars","Jupiter","Mercury"],
            answer:"Mars",
        },
        {
            question:"Who is known as the Father of Computers?",
            choices:["Alan Turing", "Charles Babbage","Bill Gates", "Thomas Edison"],
            answer:"Charles Babbage",
        },
        {
            question:"What is the capital of Japan?",
            choices:["Seoul", "Beijing","Tokyo","Bangkok"],
            answer:"Tokyo",
        },
        {
            question:"Which is the largest ocean in the world?",
            choices:[" Atlantic Ocean","Pacific Ocean","Indian Ocean","Arctic Ocean"],
            answer:"Pacific Ocean",
        },
        {
            question:"Who wrote the Indian epic Mahabharata?",
            choices:["Kalidasa","Valmiki","Ved Vyasa","Tulsidas"],
            answer:"Ved Vyasa",
        },
    ];
    let currentQuestionIndex=0;
    let score=0;
    startBtn.addEventListener('click',startQuiz);
    nextBtn.addEventListener('click',()=>{
        currentQuestionIndex++;
        if(currentQuestionIndex<questions.length){
            showQuestion();
        }else{
            showResult();
        }
    });
    restartBtn.addEventListener('click',()=>{
            currentQuestionIndex=0;
            score=0;
            resultContainer.classList.add('hidden');
            startQuiz();
        });
    
        
    
  
    function startQuiz(){
        startBtn.classList.add('hidden');
        resultContainer.classList.add('hidden');
        questionContainer.classList.remove("hidden");
        showQuestion();
    }
    function showQuestion(){
        nextBtn.classList.add('hidden');
        questionText.textContent=questions[currentQuestionIndex].question;
        choicesList.innerHTML="";
        questions[currentQuestionIndex].choices.forEach(choice=>{
            const li=document.createElement('li');
            li.textContent=choice;
            li.addEventListener('click',()=>selectAnswer(choice));
            choicesList.appendChild(li);
        });
    }
    function selectAnswer(choice){
        const correctAnswer=questions[currentQuestionIndex].answer;
        if(choice===correctAnswer){
            score++;
        }
    
        nextBtn.classList.remove('hidden');
        
    }
function showResult(){
    questionContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    scoreDisplay.textContent=`${score} out of ${questions.length}`;
    }
});