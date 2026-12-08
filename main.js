/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle('jump')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)




// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Stap 1: querySelector
// let scaleLink = document.querySelector...
let scaleLink = document.querySelector('a[href="#frontend"]')

// Stap 2: addEventListener
// scaleLink.addEventListener...
scaleLink.addEventListener('click', maakScaleLinkGroter)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...
function maakScaleLinkGroter() {
 scaleLink.classList.toggle('scale')
 
}


// 3. & Link verplaatsen

// Stap 1: & link selecteren met querySelector
let moveLink = document.querySelector('a[href="#and"]')

// Stap 2: addEventListener toevoegen aan moveLink
moveLink.addEventListener('click', goTransform)


// Stap 3: callback functie moveLink.classList.toggle
function goTransform() {
 moveLink.classList.toggle('move')
}


// 4. Development linkt shaken

// Stap 1: Development link selecteren met querySelector
let shakeLink = document.querySelector('a[href="#development"]')

// Stap 2: addEventListener toevoegen aan shakeLink
shakeLink.addEventListener('dblclick', goShake)

// Stap 3: callback functie shakeLink..classList.toggle
function goShake() {
  shakeLink.classList.toggle('shake')
}


// 5. Sprint 5 color swap

// Stap 1: Sprint 5 link selecteren
let colorLink = document.querySelector('a[href="#sprint-5"]')

// Stap 2: addEventListener toevoegen aan colorLink
colorLink.addEventListener('click', flipColor)

// Stap 3: callback functie flipColor
function flipColor() {
 colorLink.classList.toggle('swap')
}


// 6. Fix tekst veranderen

let fixLink = document.querySelector('a[href="#fix"]')

fixLink.addEventListener('click', changeText)

function changeText() {
  fixLink.textContent = 'sike'
}

// 7. rotate animatie















































// // Stap 1: Sprint 5 link selecteren
// let fixLink = document.querySelector('a[href="#fix"]')

// // Stap 2: addEventListener toevoegen aan colorLink
// fixLink.addEventListener('click', changeFixText)

// // Stap 3: callback functie flipColor
// function changeFixText() {
//   fixLink.textContent = "hallo daar ben ik dan"
// }
