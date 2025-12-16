let leeftijd = prompt("Wat is je leeftijd?");
leeftijd = Number(leeftijd);

let resultaat = document.getElementById("resultaat");

if (leeftijd < 18) {
    resultaat.innerText = "Je mag hier nog niet naar binnen.";
    resultaat.style.color = "red";
} else if (leeftijd >= 18 && leeftijd <= 65) {
    resultaat.innerText = "Welkom, volwassen bezoeker!";
    resultaat.style.color = "green";
} else {
    resultaat.innerText = "Welkom, senior bezoeker!";
    resultaat.style.color = "green";
}
