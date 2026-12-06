 /* =================================
   NOORIA
   Gestion des commandes
================================= */


/* ---------------------------------
   NUMÉRO WHATSAPP
--------------------------------- */

 

const numeroWhatsApp = "22385326205";


/* ---------------------------------
   COMMANDER UN HIJAB
--------------------------------- */

function commander(nomHijab) {

    const message =
        "Bonjour NOORIA,%0A%0A" +
        "Je souhaite commander le : " +
        nomHijab +
        ".%0A%0APouvez-vous me donner plus d'informations ?";

    const url =
        "https://wa.me/" +
        numeroWhatsApp +
        "?text=" +
        message;

    window.open(url, "_blank");
}


/* ---------------------------------
   BOUTON CONTACT WHATSAPP
--------------------------------- */

function ouvrirWhatsApp() {

    const message =
        "Bonjour Maison Sitr,%0A%0A" +
        "Je souhaite avoir des informations sur vos hijabs.";

    const url =
        "https://wa.me/" +
        numeroWhatsApp +
        "?text=" +
        message;

    window.open(url, "_blank");
}


/* ---------------------------------
   ANIMATION AU CHARGEMENT
--------------------------------- */

document.addEventListener("DOMContentLoaded", function () {

    const produits =
        document.querySelectorAll(".product");

    produits.forEach(function (produit, index) {

        produit.style.opacity = "0";
        produit.style.transform = "translateY(20px)";

        setTimeout(function () {

            produit.style.transition =
                "opacity 0.6s ease, transform 0.6s ease";

            produit.style.opacity = "1";
            produit.style.transform = "translateY(0)";

        }, index * 150);

    });

});
   