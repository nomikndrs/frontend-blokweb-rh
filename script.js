/**********/
/* MENU */
/*********/
var openButton = document.querySelector("header > button");

openButton.onclick = openMenu;

// stap 3: voeg in de functie een class toe aan de nav
function openMenu() {  
  // zoek de nav op
  var deNav = document.querySelector("nav");
  // voeg class toe aan nav
  deNav.classList.add("toonMenu");
}

// menu sluiten met de sluit button
var sluitButton = document.querySelector("nav button");

sluitButton.onclick = sluitMenu;

// in de functie verwijder de class van de nav
function sluitMenu() {
  var deNav = document.querySelector("nav");
  deNav.classList.remove("toonMenu");
}


// menu sluiten met escape
window.onkeydown = handleKeydown;

function handleKeydown(event) {
  if (event.key == "Escape") {
    var deNav = document.querySelector("nav");
    deNav.classList.remove("toonMenu");
  }
}



/*******************/
/* VIDEO HOME (1) */
/*******************/
const promoSection = document.querySelector(".home main section:nth-of-type(1)");
const promoVideo = promoSection.querySelector("video");
const playButton = promoSection.querySelector("button");

playButton.onclick = toggleVideo;

function toggleVideo() {
  if (promoVideo.paused) {
    promoVideo.play();
    playButton.textContent = "Stop";
  } else {
    promoVideo.pause();
    promoVideo.currentTime = 0; // hierdoor terug naar t begin
    playButton.textContent = "Play";
  }
}

// als de video klaar is > knop weer op play
promoVideo.addEventListener("ended", () => {
  playButton.textContent = "Play";
  promoVideo.currentTime = 0;
});