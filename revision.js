// la déclaration de variable 

// 1.je déclare une variable pour enregistrer le nom du village

let nomVillage = "Combani" ;

// 2.je déclare une variable pour enregistrer le nom de mon chanteur préféré

let chanteurPrefere = "Sozé";

// 3.j'affiche dans la console le nom de mon chanteur préféré

console.log(chanteurPrefere);

// 4.je crée une variable pour enregistrer l'âge de mon chanteur 

let ageChanteurPrefere = 37;

// 5. je crée un tableau qui liste 5 album de mon chanteur

let album = ["Sio","Chouchou","Angela","Roubouanti","Djemela"];

// 6. j'affiche dans la console les albums N°1, N°4 et N°5

console.log(album[0],album[3],album[4]);

// 7. je veux crée un disque sous forme d'objet . Le disque contient 1 morceau .Les information du morceau sont : titre, nom du chanteur, date de sortie, durée, style de musique, compositeur, auteur, prix, lien vers youtube.


let disqueCd = {
    titre: "Chouchou",
    nomChanteur: "DJ Sozé",
    dateSortie: "2016/10/29" ,
    Duree: "1 minute et 50 secondes",
    styleMusique: "jazz",
    compositeur:"Tchamé",
    auteur:"patsaou",
    prix:"30 euros",
    lienYoutube:"https//:youtube.com"

};

//8. j'affiche dans la console tout l'objet

console.log(disqueCd);

//9.j'affiche le lien vers youtube dans la console 
console.log(disqueCd.lienYoutube);

// 10.jaffiche tout en majuscule le titre du morceau dans la console

console.log(disqueCd.titre.toUpperCase());

// 11. j'affiche le titre en minuscule dans la console
console.log(disqueCd.titre.toLowerCase());

// 12. je déclare une liste de note : 34, 26,86,33,17,68

let note = [34,26,86,33,17,68];

// 13. je récupère le plus grand nombre et je l'affiche dans la console
console.log(Math.max(...note));

// 14.j'affiche dans la console le plus petit nombre 
console.log(Math.min(...note));

let tableauFruits = ["Manga","Papaya","Fenisi","trundra","Sindza"];
let tableauLegumes = ["Demba","Tamati","Dodoki","Bengani","Mafana"];


// je fusionne les tableaux de fruits et lègumes
// j'utilise le recopié à l'aide des trois points successifs sans espace
let fusionTableauFruitsLegumes = [...tableauFruits,...tableauLegumes];
console.log("Fusion des fruits et légumes : ", ...tableauFruits, ...tableauLegumes);

// la notion de map
// une map permet de structurer(coder) les informations sous forme de couple.
// Le couple est formé d'une clé et d'une valeur clée valeur ou key-value (anglais)
// MAP () est un objet
// je vais créer une ou plusieurs instances issues de l'objet MAP()
let mapVetements = new Map([
    ["t-shirt" , 100],
    ["chemise", 200],
    ["robes", 300],
    ["salouva", 250]
]);


// J'utilise des Getters et Setters pour manipuler la map
// Getteur (anglais) signifie accesseurs. Il nous permet d'acceder à la map.
// Pour accéder à la map j'utilise la méthode get ().
console.log("Il y a ",mapVetements.get("t-shirt"), "t-shirt");

console.log(mapVetements.get("salouva"));


// Setter (anglais) signifie modifieur.
//Il permet de modifier le couple dans la map ou d'ajouter un nouveau couple
// Pour modifier j'utilise la méthode set().
mapVetements.set("pantalon",150);

console.log("### mapVetements modifié : ", mapVetements);

console.log("### mapVetement Taille (size)", mapVetements.size );


let text = "";
mapVetements.forEach (function(value, key) {
  text += key + ' = ' + value + "\n"
});

console.log(text);

let has = mapVetements.has("salouva");

console.log(has);

let has2 = mapVetements.has("mataba");

console.log(has2);


let coupleMap = mapVetements.entries();
console.log(coupleMap);

for(let couple of coupleMap) {
    console.log(couple);
}

for(let c of mapVetements.entries()){
    console.log(c);
}

// La méthode value () récupère uniquement les valeurs de la map.
let valeurs = mapVetements.values();
console.log("valeurs Maps: ", valeurs);

// 1. la boucle for () récupère chaque valeur individuellement
console.log("deuxieme façon de récupérer  les valeur de la map");
for(let valeur of mapVetements.values()){
    console.log(valeur);
}
