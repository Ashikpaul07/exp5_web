/* =====================================
   GAMING COMMUNITY HUB
   JAVASCRIPT - DOM & EVENTS
===================================== */


/* =====================================
   CHANGE WELCOME MESSAGE
   DOM getElementById()
===================================== */

function changeWelcome() {

    var message =
        document.getElementById("welcomeText");

    message.innerHTML =
        "🔥 Ready Player? Your gaming adventure starts now!";

}


/* =====================================
   TOGGLE LIGHT / DARK THEME
   DOM classList
===================================== */

function toggleTheme() {

    document.body.classList.toggle("light-mode");

}


/* =====================================
   SELECT GAME
   onclick event
===================================== */

function selectGame(gameName) {

    var game =
        document.getElementById("selectedGame");

    game.innerHTML =
        "🎮 You selected: <strong>"
        + gameName +
        "</strong>";

}


/* =====================================
   MOUSEOVER EVENT
===================================== */

function mouseOverGame(card) {

    card.style.transform =
        "scale(1.05)";

}


/* =====================================
   MOUSEOUT EVENT
===================================== */

function mouseOutGame(card) {

    card.style.transform =
        "scale(1)";

}


/* =====================================
   TOURNAMENT REGISTRATION
===================================== */

function registerEvent() {

    var eventMessage =
        document.getElementById("eventText");

    eventMessage.innerHTML =
        "✅ You are successfully registered for the tournament!";

}


/* =====================================
   FORM SUBMIT EVENT
===================================== */

document.getElementById("gamingForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        var name =
            document.getElementById("playerName").value;

        var game =
            document.getElementById("favoriteGame").value;

        var message =
            document.getElementById("message");

        message.innerHTML =
            "🎉 Welcome " + name +
            "! You joined the community as a "
            + game + " player.";

        document.getElementById("players")
            .innerHTML = "1251";

    });


/* =====================================
   CHANGE EVENT
===================================== */

document.getElementById("favoriteGame")
    .addEventListener("change", function() {

        var selected =
            this.value;

        document.getElementById("message")
            .innerHTML =
            "🎮 Favorite game changed to "
            + selected;

    });


/* =====================================
   KEYDOWN EVENT
===================================== */

document.addEventListener("keydown", function(event) {

    document.getElementById("keyOutput")
        .innerHTML =
        "⌨️ You pressed: <strong>"
        + event.key +
        "</strong>";

});


/* =====================================
   DOUBLE CLICK EVENT
===================================== */

document.getElementById("welcomeText")
    .addEventListener("dblclick", function() {

        this.innerHTML =
            "⚡ DOUBLE CLICK DETECTED! GAMERS UNITE! ⚡";

    });


/* =====================================
   PAGE LOAD EVENT
===================================== */

window.addEventListener("load", function() {

    console.log(
        "Gaming Community Hub loaded successfully!"
    );

});