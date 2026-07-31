// Restaurer le thème sauvegardé au chargement
let themeSauvegarde = localStorage.getItem("monTheme");
if (themeSauvegarde === "sombre") {
    document.body.classList.add("sombre");
    document.getElementById("theme-toggle").textContent = "☀️ Mode Clair";
}
function validerFormulaire(evenement) {
    evenement.preventDefault();
    let nomEcrit = document.getElementById("nom").value;
    
    let zoneMessage = document.getElementById("message-statut");

    zoneMessage.style.color = "green";
    zoneMessage.textContent = "✅ Merci " + nomEcrit + ", votre message est bien envoyé !";

    document.getElementById("formulaire-contact").reset();
}

function changerDeTheme() {

    let bouton = document.getElementById("theme-toggle");
    let corps = document.body;

    corps.classList.toggle("sombre");

    if (corps.classList.contains("sombre")) {
        bouton.textContent = "☀️ Mode Clair";
        localStorage.setItem("monTheme", "sombre");
    } else {
        bouton.textContent = "🌙 Mode Sombre";
        localStorage.setItem("monTheme", "clair");
    }
}
document.getElementById("formulaire-contact").addEventListener("submit", validerFormulaire);

document.getElementById("theme-toggle").addEventListener("click", changerDeTheme);
// Bouton retour en haut
let boutonRetour = document.getElementById("bouton-retour");

// Affiche le bouton quand on défile vers le bas
window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        boutonRetour.style.display = "block";
    } else {
        boutonRetour.style.display = "none";
    }
});

// Remonte en haut quand on clique
boutonRetour.addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
// Animation des barres au scroll
let barres = document.querySelectorAll(".niveau-progression");

let observateur = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            let barre = entry.target;
            if (barre.classList.contains("niveau-50")) barre.style.width = "50%";
            if (barre.classList.contains("niveau-70")) barre.style.width = "70%";
            if (barre.classList.contains("niveau-40")) barre.style.width = "40%";
        }
    });
});
 { threshold: 0.5 };
barres.forEach(function(barre) {
 observateur.observe(barre);
});
// Ouvrir et fermer le menu burger au clic
let boutonBurger = document.getElementById("burger-menu");
let listeLiens = document.querySelector(".liens-navigation");

boutonBurger.addEventListener("click", function() {
    // Alterne la classe "actif" pour afficher ou cacher les liens
    listeLiens.classList.toggle("actif");
});
