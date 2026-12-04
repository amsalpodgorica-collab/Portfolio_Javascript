if (document.cookie.indexOf("cookies=ja") === -1) {
    alert("Deze website gebruikt cookies. Klik op OK om cookies te accepteren.");
    document.cookie = "cookies=ja; max-age=86400; path=/";
    console.log("Gebruiker heeft de cookie popup geaccepteerd.");
}

var uur = new Date().getHours();
var begroeting = "Goedenacht";
if (uur >= 6 && uur < 12) begroeting = "Goedemorgen";
else if (uur >= 12 && uur < 18) begroeting = "Goedemiddag";
else if (uur >= 18) begroeting = "Goedeavond";
document.getElementById("welkomstbericht").innerHTML = begroeting + ", neem hier contact op!";

var eindDatum = new Date("December 18, 2026 17:00:00").getTime();
setInterval(function() {
    var verschil = eindDatum - new Date().getTime();
    var d = Math.floor(verschil / 86400000);
    var u = Math.floor((verschil % 86400000) / 3600000);
    var m = Math.floor((verschil % 3600000) / 60000);
    var s = Math.floor((verschil % 60000) / 1000);
    document.getElementById("countdown").innerHTML = "Inleveren over: " + d + "d " + u + "u " + m + "m " + s + "s";
}, 1000);

var themeKnop = document.getElementById("theme-toggle");
if (localStorage.getItem("modus") === "donker") {
    document.body.classList.add("dark-mode");
    themeKnop.innerHTML = "Light Mode";
}
themeKnop.onclick = function() {
    document.body.classList.toggle("dark-mode");
    var donker = document.body.classList.contains("dark-mode");
    themeKnop.innerHTML = donker ? "Light Mode" : "Dark Mode";
    localStorage.setItem("modus", donker ? "donker" : "licht");
    console.log("Thema veranderd naar " + (donker ? "dark mode" : "light mode"));
};

document.getElementById("hamburger-btn").onclick = function() {
    document.getElementById("nav-links").classList.toggle("open");
    console.log("Hamburger menu geklikt");
};

var plaatjes = document.getElementsByTagName("img");
for (var i = 0; i < plaatjes.length; i++) {
    plaatjes[i].onmouseover = function() {
        console.log("Gebruiker hovert over een plaatje");
    };
}

document.getElementById("contact-form").onsubmit = function(event) {
    event.preventDefault();
    alert("Bedankt voor je bericht!");
    console.log("Contactformulier verstuurd");
    this.reset();
};