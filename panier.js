let prix="250";
let quantite="3";
const tauxTVA=0.20;
console.log(typeof(prix));
console.log(typeof(quantite));
console.log(typeof(tauxTVA));
console.log(prix+quantite);
console.log(prix*quantite);
Number(prix,quantite);

let MontantHT=prix*quantite;
let MontantTVA=MontantHT*tauxTVA;
let MontantTTC=MontantHT+MontantTVA;
console.log(MontantHT);
console.log(MontantTVA);
console.log(MontantTTC);


produit={
    id:1,
    nom:"Clavier",
    prix:250,
    quantite:2,
    categorie:"Informatique"

}

console.log(produit);
produit.prix=280;
produit.disponible=true;
produit.description=null;
delete produit.categorie;
console.log(produit);
console.log(produit.marque);
console.log(produit);

let p1 = {
     nom: "Souris",
     prix: 150 
    
    }; 
let p2 = p1; 
p2.prix = 200; 

console.log(p1.prix,p2.prix);

p3={...p1};
p3.prix=300;
console.log(p1);
console.log(p2);
console.log(p3);
console.log(p1==p2);
console.log(p1==p3);

let panier = [ 
    {id: 1, nom: "Clavier", prix: 250}, 
    {id: 2, nom: "Souris", prix: 150},
    {id: 3, nom: "Ecran", prix: 1800} 
    ]; 

    console.log(panier.length);
    console.log(panier[0]);
    console.log(panier[panier.length-1]);
    panier[panier.length]={id: 4,nom: "Casque",prix:350};
    panier[panier.length+1]={id: 5,nom: "Webcam",prix:400};
    panier.splice(0,1);
    panier.splice(1,1);
    panier.splice(panier.length-1,1);
    panier.reverse();

    let P = panier.slice();

    P[0].prix= 600;

    console.log(panier);












