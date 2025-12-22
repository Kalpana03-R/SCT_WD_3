const questions = [
    {
        question: "UPI is primarily used for:",
        options: ["Digital payments", "Photo editing", "Online gaming"],
        correct: 0
    },
    {
        question: "Which action improves online transaction security?",
        options: ["Sharing OTP", "Strong passwords", "Public Wi-Fi"],
        correct: 1
    },
    {
        question: "Phishing attacks mainly aim to steal:",
        options: ["Personal data", "Internet speed", "Battery life"],
        correct: 0
    },
    {
        question: "Two-factor authentication provides:",
        options: ["Extra security", "Faster network", "More storage"],
        correct: 0
    },
    {
        question: "Which is a trusted digital payment app?",
        options: ["Google Pay", "MS Word", "Paint"],
        correct: 0
    }
];

let current = 0;
let score = 0;
let selected = null;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");
const scoreText = document.getElementById("scoreText");

function loadQuestion(){
    selected = null;
    questionEl.textContent = questions[current].question;
    optionsEl.innerHTML = "";

    questions[current].options.forEach((opt,index)=>{
        const div = document.createElement("div");
        div.className = "option";
        div.textContent = opt;

        div.onclick = ()=>{
            document.querySelectorAll(".option")
                .forEach(o=>o.style.background="");
            div.style.background="#ccfbf1";
            selected = index;
        };

        optionsEl.appendChild(div);
    });
}

nextBtn.onclick = ()=>{
    if(selected === null) return;

    if(selected === questions[current].correct){
        score++;
    }

    current++;

    if(current < questions.length){
        loadQuestion();
    }else{
        quiz.style.display = "none";
        result.style.display = "block";

        let message, emoji;

        if(score === questions.length){
            message = "Outstanding performance";
            emoji = "🏆";
        }else if(score >= 3){
            message = "Strong understanding demonstrated";
            emoji = "✅";
        }else{
            message = "Assessment completed – review recommended";
            emoji = "📘";
        }

        scoreText.innerHTML = `
            <strong>${message}</strong><br><br>
            Score: ${score} / ${questions.length}<br><br>
            <span style="font-size:26px">${emoji}</span>
        `;
    }
};

/* Theme toggle */
document.getElementById("themeBtn").onclick = ()=>{
    document.body.classList.toggle("alt-theme");
};

loadQuestion();
