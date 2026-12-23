
document.addEventListener("DOMContentLoaded", function () {

    const nameForm = document.getElementById("nameForm");
    const visitorName = document.getElementById("visitorName");

    const welcomeCard = document.getElementById("welcomeCard");
    const messageCard = document.getElementById("messageCard");

    const greeting = document.getElementById("greeting");
    const backButton = document.getElementById("backButton");

    // Check that all required elements exist
    if (
        !nameForm || !visitorName ||
        !welcomeCard || !messageCard ||
        !greeting || !backButton
    ) {
        console.error("Some HTML elements are missing. Check your IDs.");
        return;
    }

    // Handle form submission
    nameForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = visitorName.value.trim();

        if (name === "") {
            alert("Please enter your name ❤️");
            return;
        }

        // Display personalized greeting
        greeting.textContent = `Dear ${name},`;

        // Hide welcome screen
        welcomeCard.classList.add("hidden");

        // Show surprise message
        messageCard.classList.remove("hidden");

        console.log("Christmas surprise displayed successfully!");

    });

    // Return to welcome screen
    backButton.addEventListener("click", function () {

        messageCard.classList.add("hidden");

        welcomeCard.classList.remove("hidden");

        visitorName.value = "";

    });

    // Generate falling snowflakes
    const snowContainer = document.getElementById("snow");

    if (snowContainer) {

        for (let i = 0; i < 45; i++) {

            const snowflake = document.createElement("span");

            snowflake.classList.add("snowflake");
            snowflake.textContent = "❄";

            snowflake.style.left = Math.random() * 100 + "%";

            snowflake.style.fontSize =
                (Math.random() * 12 + 8) + "px";

            snowflake.style.animationDuration =
                (Math.random() * 5 + 5) + "s";

            snowflake.style.animationDelay =
                Math.random() * 5 + "s";

            snowContainer.appendChild(snowflake);

        }
    }

});
