
// ========================================
// LEARNTECH - JAVASCRIPT FUNCTIONALITY
// ========================================

// 1. Learning topics stored as an array of objects
const topics = [
    {
        name: "HTML",
        description: "Learn how to structure web pages."
    },
    {
        name: "CSS",
        description: "Learn how to design beautiful websites."
    },
    {
        name: "JavaScript",
        description: "Learn how to make websites interactive."
    },
    {
        name: "Python",
        description: "Learn programming fundamentals."
    }
];

// 2. Display a welcome message
function showWelcome() {
    const welcomeMessage = document.querySelector(".welcome");

    if (welcomeMessage) {
        const heading = welcomeMessage.querySelector("h2");

        if (heading) {
            heading.textContent =
                "Welcome to LearnTech - Start Learning Today!";
        }
    }
}

// 3. Save the user's learning interest
function saveInterest() {
    const message = document.querySelector("#interest-message");
    const button = document.querySelector("#save-interest");

    if (!message || !button) {
        return;
    }

    const savedInterest = localStorage.getItem("learnTechInterest");

    if (savedInterest === "Programming") {
        message.textContent =
            "Your interest in programming is already saved!";
    } else {
        localStorage.setItem("learnTechInterest", "Programming");

        message.textContent =
            "Success! Your programming interest has been saved.";
    }

    button.textContent = "Interest Saved";
}

// 4. Display learning topics using an array method
function displayTopics() {
    topics.forEach((topic) => {
        console.log(`${topic.name}: ${topic.description}`);
    });
}

// 5. Check the answer submitted in the programming quiz
function checkQuizAnswer(event) {
    event.preventDefault();

    const answerInput = document.querySelector("#quiz-topic");
    const result = document.querySelector("#quiz-result");

    if (!answerInput || !result) {
        return;
    }

    const selectedAnswer = answerInput.value;

    if (selectedAnswer === "HTML") {
        result.textContent =
            `Correct! ${selectedAnswer} structures web pages.`;

        localStorage.setItem("learnTechQuizResult", "Correct");

    } else if (selectedAnswer === "") {
        result.textContent = "Please choose an answer first.";

    } else {
        result.textContent =
            "Not quite! Try again. Think about the structure of a web page.";

        localStorage.setItem("learnTechQuizResult", "Try again");
    }
}

// 6. Initialize the website when the page loads
document.addEventListener("DOMContentLoaded", () => {

    showWelcome();

    displayTopics();

    const saveButton = document.querySelector("#save-interest");

    if (saveButton) {
        saveButton.addEventListener("click", saveInterest);
    }

    const quizForm = document.querySelector("#quiz-form");

    if (quizForm) {
        quizForm.addEventListener("submit", checkQuizAnswer);
    }
});
