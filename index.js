let modeBtn = document.querySelector("#darkMode");

modeBtn.addEventListener("click", () => {
    let myBody = document.querySelector("body");
    if(myBody.style.backgroundColor === "black"){
        myBody.style.backgroundColor = "white";
        myBody.style.color = "black";
        modeBtn.style.backgroundColor ="black";
        modeBtn.style.color = "white";
        modeBtn.innerText = "Dark Mode";
    } else {
        myBody.style.backgroundColor = "black";
        myBody.style.color = "white";
        modeBtn.style.backgroundColor = "white";
        modeBtn.style.color = "black";
        modeBtn.innerText = "Light Mode";
    }
});

const questions = [
    {
        type: "radio",
        question: "Jorden har sju kontinenter",
        answers: ["Sant", "Falskt"],
        correct: "Sant"
    },
    {
        type: "radio",
        question: "Australien är både ett land och en kontinent",
        answers: ["Sant", "Falskt"],
        correct: "Sant"
    },
    {
        type: "radio",
        question: "Saharaöknen växer i storlek varje år",
        answers: ["Sant", "Falskt"],
        correct: "Sant"
    },
    {
        type: "radio",
        question: "Mount Everest ligger i Indien",
        answers: ["Sant", "Falskt"],
        correct: "Falskt"
    },
    {
        type: "radio",
        question: "Colombia är döpt efter Christopher Columbus",
        answers: ["Sant", "Falskt"],
        correct: "Sant"
    },
    {
        type: "radio",
        question: "Vilken är världens längsta flod?",
        answers: ["Amazonas", "Mississippi", "Yangtze", "Nilen"],
        correct: "Nilen"
    },
    {
        type: "radio",
        question: "Vilken stad har flest invånare?",
        answers: ["Tokyo", "New York", "London", "Paris"],
        correct: "Tokyo"
    },
    {
        type: "radio",
        question: "Vilket hav ligger öst om Afrika?",
        answers: ["Atlanten", "Stilla havet", "Indiska Oceanen", "Ishavet"],
        correct: "Indiska Oceanen"
    },
    {
        type: "radio",
        question: "Vilket av dessa länder har flest invånare?",
        answers: ["Brasilien", "Nigeria", "Bangladesh", "Pakistan"],
        correct: "Pakistan"
    },
    {
        type: "radio",
        question: "Vilken är Australiens huvudstad?",
        answers: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        correct: ["Canberra"]
    },
    {
        type: "radio",
        question: "Vilken världsdel har flest länder?",
        answers: ["Europa", "Afrika", "Asien", "Sydamerika"],
        correct: "Afrika"
    },
    {
        type: "checkbox",
        statement: "moreAnswers",
        question: "Vilka av följande öar tillhör Sverige?",
        answers: ["Gotland", "Åland", "Bornholm", "Öland"],
        correct: ["Gotland", "Öland"]
    },
    {
        type: "checkbox",
        question: "Vilka länder ligger i Afrika?",
        answers: ["Madagaskar", "Elfenbenskusten", "Mozambique", "Guyana"],
        correct: ["Madagaskar", "Elfenbenskusten", "Mozambique"]
    },
    {
        type: "checkbox",
        question: "Vilka av dessa länder saknar kust (är landlocked)?",
        answers: ["Schweiz", "Monaco", "Somalia", "Österrike"],
        correct: ["Schweiz", "Österrike"]
    },
    {
        type: "checkbox",
        question: "Vilka världsdelar ligger helt på det södra halvklotet?",
        answers: ["Afrika", "Australien", "Antarktis", "Sydamerika"],
        correct: ["Australien", "Antarktis"]
    },
];

const quizContainer = document.querySelector("#quizContainer");
const submitBtn = document.querySelector("#submitQuiz");

function createQuiz() {
    questions.forEach((q, index) => {
        if(q.statement === "moreAnswers"){
            let info = document.createElement("h2");
            info.innerText = "Följande frågor kan ha fler än ett rätt svar"
            quizContainer.appendChild(info);
        }

        let div = document.createElement("div");
        div.classList.add("question");
        div.innerHTML = `<p>${q.question}</p>`;


        if(q.type === "radio"){
            q.answers.forEach((a) => {
                div.innerHTML += `<label><input type="radio" name="q${index}" value="${a}"> ${a}</input></label>`;
            });
        }

        if(q.type === "checkbox"){
            q.answers.forEach((a) => {
                div.innerHTML += `<label><input type="checkbox" name="q${index}" value="${a}"> ${a}</input></label>`;
            });
        }

        quizContainer.appendChild(div);
    });
}

createQuiz();

let results = [];

submitBtn.addEventListener("click", () => {

    submitBtn.remove();
    results = [];

    questions.forEach((q, index) => {
        if(q.type === "radio"){
            let checked = document.querySelector(`[name=q${index}]:checked`);

            if(!checked){
                alert("Fyll i samtliga fält!");
                return;
            }

            let correctAnswer = checked.value === q.correct;
            results.push(correctAnswer ? 1 : 0);

            let wrongOrRight = document.createElement("p");
            let myDiv = document.querySelector(`.question:nth-of-type(${index+1}`);

            if(correctAnswer) {
                wrongOrRight.innerText = "Correct!";
                wrongOrRight.style.color = "green";
            } else {
                wrongOrRight.innerText = "Incorrect!";
                wrongOrRight.style.color = "red"
            }

            myDiv.append(wrongOrRight);
        }

        if(q.type === "checkbox"){
            let checkedBoxes = document.querySelectorAll(`[name=q${index}]:checked`);

            if(checkedBoxes.length === 0){
                alert("Fyll i samtliga fält!");
            }

            let answers = [];
            checkedBoxes.forEach(box => {
                answers.push(box.value);
            });

            let correctAnswers = true;

            q.correct.forEach(correct => {
                if (!answers.includes(correct)) {
                    correctAnswers = false;
                }
            });

            let wrongOrRight = document.createElement("p");
            let myDiv = document.querySelector(`.question:nth-of-type(${index+1}`);

            if(correctAnswers) {
                wrongOrRight.innerText = "Correct!";
                wrongOrRight.style.color = "green";
            } else {
                wrongOrRight.innerText = "Incorrect!";
                wrongOrRight.style.color = "red"
            }

            myDiv.append(wrongOrRight);

            results.push(correctAnswers ? 1 : 0);
        }
    });

    let total = results.length;
    let score = results.reduce((a,b) => a + b);
    let percentage = ((score / total) * 100);
    let feedback = "";
    let feedbackColor = "";
    
    if(percentage > 75){
        feedback = "Riktigt bra jobbat!";
        feedbackColor = "green";
    } else if(percentage > 50){
        feedback = "Bra jobbat!";
        feedbackColor = "orange";
    } else {
        feedback = "Underkänt!";
        feedbackColor = "red";
    }

    let resultsDiv = document.createElement("div");
    resultsDiv.innerHTML = `<h3>Resultat</h3><p>Du hade ${score} av ${total} rätt!</p>`;
    
    let pResults = document.createElement("p");
    pResults.innerText = `${percentage}% - ${feedback}`
    pResults.style.color = feedbackColor;
    
    resultsDiv.append(pResults);

    document.body.append(resultsDiv);

});

