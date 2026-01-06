const formElement = document.querySelector("form");

const distanzaImputElement = document.getElementById("distanza-field");
const etàImputElement = document.getElementById("età-field");

const distanzaElement = document.getElementById("distanza");
const costoElement = document.getElementById("costo");

formElement.addEventListener("submit", function( event ){

    event.preventDefault();

    console.log("evento partito");
    
    distanzaElement.textContent = distanzaImputElement.value + " " + "km";
    const prezzoBigliettoStandard = 0.21 * distanzaImputElement.value;
    let scontoMin = 20 / 100 * prezzoBigliettoStandard;
    let scontoOv = 40 / 100 * prezzoBigliettoStandard;
    let prezzoBiglietto;
    if(etàImputElement.value < 18){
        let prezzoBiglietto = prezzoBigliettoStandard - scontoMin;
        console.log(`prezzo del biglietto ${prezzoBiglietto.toFixed(2)}`);
        costoElement.textContent = prezzoBiglietto.toFixed(2) + " " + "€";
    } else if(etàImputElement.value > 65){
        let prezzoBiglietto = prezzoBigliettoStandard - scontoOv;
        console.log(`prezzo del biglietto ${prezzoBiglietto.toFixed(2)}`);
        costoElement.textContent = prezzoBiglietto.toFixed(2) + " " + "€";
    } else {
        let prezzoBiglietto = prezzoBigliettoStandard;
        console.log(`prezzo del biglietto ${prezzoBiglietto.toFixed(2)}`);
        costoElement.textContent = prezzoBiglietto.toFixed(2) + " " + "€";
    }
})

