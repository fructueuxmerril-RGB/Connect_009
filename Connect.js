function bienvenue() {
    alert("Bienvenue chez vous");
}

function Catalogue() {
    alert("Parcourez notre catalogue");
}

function rendezVous() {
    alert("Prenez un rendez vous");
}

function Avis() {
    alert("Vos avis");
}

function styleDeVie() {
    alert("Style de vie");
}

document.getElementById("b1").addEventListener("click", bienvenue);
document.getElementById("b2").addEventListener("click", Catalogue);
document.getElementById("b3").addEventListener("click", rendezVous);
document.getElementById("b4").addEventListener("click", Avis);
document.getElementById("b5").addEventListener("click", styleDeVie);


