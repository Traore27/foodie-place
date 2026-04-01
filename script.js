let compteur = 0;
let panier = [];

function ajouterAuPanier(nomPlat, prix) {
    compteur = compteur + 1;
    panier.push({ nom: nomPlat, prix: prix });
    document.getElementById("compteur").innerText = compteur;
}

function ouvrirPanier() {
    let listePanier = document.getElementById("liste-panier");
    let total = 0;
    
    listePanier.innerHTML = "";
    
    for (let i = 0; i < panier.length; i++) {
        listePanier.innerHTML += "<li>" + panier[i].nom + " - " + panier[i].prix + " FCFA</li>";
        total = total + panier[i].prix;
    }
    
    document.getElementById("total").innerText = total;
    document.getElementById("panier-detail").style.display = "block";
}

function fermerPanier() {
    document.getElementById("panier-detail").style.display = "none";
}