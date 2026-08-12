// Get all View Details buttons
const buttons = document.querySelectorAll(".card button");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the game name from the card
        const gameName = this.closest(".card")
            .querySelector("h2")
            .textContent
            .trim();

        // Open the appropriate HTML page
        if (gameName === "Free Fire") {
            window.location.href = "freefire.html";
        }

        else if (gameName === "Mobile Legends") {
            window.location.href = "ml.html";
        }

        else if (gameName === "PUBG") {
            window.location.href = "pubg.html";
        }

        else if (gameName === "FIFA 25") {
            window.location.href = "fifa25.html";
        }

        else if (gameName === "Football") {
            window.location.href = "football.html";
        }

        else if (gameName === "Basketball") {
            window.location.href = "basketball.html";
        }

        else if (gameName === "Cricket") {
            window.location.href = "cricket.html";
        }

        else if (gameName === "Badminton") {
            window.location.href = "badminton.html";
        }

    });

});
