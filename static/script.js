let score = 0;

let attempted = 0;

let wrong = 0;

function checkAnswer(button){

    if(button.disabled){

        return;

    }

    let card =
    button.parentElement;

    let correctAnswer =
    card.dataset.answer;

    let studentAnswer =
    card.querySelector(".answer-box")
        .value
        .trim();

    let result =
    card.querySelector(".result");

    attempted++;

    if(
        studentAnswer.toLowerCase()
        ==
        correctAnswer.toLowerCase()
    ){

        result.innerHTML =
        "✅ Correct Answer";

        score++;

    }

    else{

        result.innerHTML =
        "❌ Incorrect Answer";

        wrong++;

    }

    document.getElementById("score")
            .innerHTML = score;

    button.disabled = true;

}

function generateReport(){

    let percentage = 0;

    if(attempted > 0){

        percentage =
        (score / attempted) * 100;

    }

    let strength = "";
    let weakness = "";

    if(percentage >= 70){

        strength =
        "Roots and Factorisation";

        weakness =
        "Need more practice on Discriminant";

    }

    else{

        strength =
        "Basic Concepts";

        weakness =
        "Quadratic Formula and Discriminant";

    }

    document.getElementById("report")
    .innerHTML =

    `
    <h2>Teacher & Parent Report</h2>

    <p>
    Questions Attempted:
    ${attempted}
    </p>

    <p>
    Correct Answers:
    ${score}
    </p>

    <p>
    Wrong Answers:
    ${wrong}
    </p>

    <p>
    Percentage:
    ${percentage.toFixed(2)}%
    </p>

    <p>
    <strong>Strong Area:</strong>
    ${strength}
    </p>

    <p>
    <strong>Weak Area:</strong>
    ${weakness}
    </p>

    `;
}

function startVoice(button){

    let card =
    button.parentElement;

    let textarea =
    card.querySelector(".answer-box");

    const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

    if(!SpeechRecognition){

        alert(
        "Speech Recognition is not supported in this browser."
        );

        return;

    }

    let recognition =
    new SpeechRecognition();

    recognition.lang = "en-IN";

    recognition.start();

    recognition.onresult = function(event){

        textarea.value =
        event.results[0][0].transcript;

    };

    recognition.onerror = function(){

        alert(
        "Voice recognition failed. Please try again."
        );

    };

}
function previewImage(input){

    let card =
    input.parentElement;

    let image =
    card.querySelector(".preview-image");

    let file =
    input.files[0];

    if(file){

        image.src =
        URL.createObjectURL(file);

        image.style.display =
        "block";

    }

}