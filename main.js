// Sélectionne toutes les cartes (éléments avec la classe .card)
let cards = document.querySelectorAll(".card");

// Tableau contenant toutes les images (chaque image est en double pour former des paires)
let images = [
    "IMAGE/souris.jpg", "IMAGE/souris.jpg",
    "IMAGE/chat.jpg", "IMAGE/chat.jpg",
    "IMAGE/singe.jpg", "IMAGE/singe.jpg",
    "IMAGE/chien.jpg", "IMAGE/chien.jpg",
    "IMAGE/amst.jpg", "IMAGE/amst.jpg",
    "IMAGE/poussin.jpg", "IMAGE/poussin.jpg",
    "IMAGE/cheval.jpg", "IMAGE/cheval.jpg",
    "IMAGE/lion.jpg", "IMAGE/lion.jpg"
];

// Mélange aléatoire des images pour que les positions changent à chaque partie
images.sort(() => Math.random() - 0.25);

// Variables de jeu
let first = null;   // index de la première carte sélectionnée
let second = null;  // index de la deuxième carte
let score = 0;      // nombre de paires trouvées
let time = 60;      // temps total en secondes
let lock = false;   // bloque les clics pendant certaines actions (animation, vérification)

// Récupération de l'élément qui affiche le compte à rebours du début
let start = document.getElementById("start");
start.textContent = 8; // valeur initiale (8 secondes de mémorisation)

// Récupération des éléments d'affichage
let timetxt = document.getElementById("time");   // affiche le temps restant
let scoreText = document.getElementById("score"); // affiche le score

let timerInterval; // variable qui va contenir le timer

// Affecte les images aux cartes (phase de mémorisation au début)
for (let i = 0; i < cards.length; i++) {
    cards[i].src = images[i];
}

// ===== COMPTE À REBOURS AVANT LE JEU =====
let preview = 8;

// Diminue la valeur toutes les secondes
let previewInterval = setInterval(() => {
    preview--;
    start.textContent = preview;

    // Quand on arrive à 0, on arrête le compte à rebours
    if (preview === 0) {
        clearInterval(previewInterval);
    }
}, 1000);

// Après 8 secondes, on cache les cartes et on démarre le jeu
setTimeout(() => {

    // Remet toutes les cartes face cachée
    for (let i = 0; i < cards.length; i++) {
        cards[i].src = "IMAGE/back.png";
    }

    // Lance le timer du jeu
    startTimer();

}, 8000);


// ===== FONCTION TIMER =====
function startTimer() {
    timerInterval = setInterval(() => {

        time--; // diminue le temps
        timetxt.textContent = time; // met à jour l'affichage

        // Alerte quand il reste 10 secondes
        if (time === 10) {
            alert("Attention ! Il ne reste que 10 secondes !");
            timetxt.style.color = "red"; // change la couleur en rouge
        }

        // Si le temps est écoulé
        if (time === 0) {
            clearInterval(timerInterval); // stop le timer
            lock = true; // bloque le jeu

            alert(" Temps écoulé !\nScore : " + score);
        }

    }, 1000);
}


// ===== GESTION DES CLICS =====
for (let i = 0; i < cards.length; i++) {

    // Ajoute un événement click sur chaque carte
    cards[i].addEventListener("click", function () {

        // Si le jeu est bloqué, on ne fait rien
        if (lock) return;

        // Affiche l'image de la carte cliquée
        cards[i].src = images[i];

        // Si aucune carte n'est encore sélectionnée
        if (first === null) {
            first = i; // on stocke l'index
        } else {
            second = i; // deuxième carte sélectionnée
            lock = true; // bloque les clics pendant la vérification

            // ===== VERIFICATION DES CARTES =====
            if (images[first] === images[second]) {

                score++; // augmente le score
                scoreText.textContent = score; // met à jour l'affichage

                // Réinitialise après 1 seconde
                setTimeout(() => {

                    first = null;
                    second = null;
                    lock = false;
                    
                },1000);
                

                // ===== CONDITION DE VICTOIRE =====
                if (score === images.length / 2) {
                    clearInterval(timerInterval); // stop le timer

                    setTimeout(() => {
                        alert(" Bravo !\nScore : " + score + "\nTemps restant : " + time + " secondes");
                    }, 500);
                }

            } else {
                // ===== SI LES CARTES NE SONT PAS IDENTIQUES =====
                setTimeout(() => {

                    // Cache à nouveau les cartes
                    cards[first].src = "IMAGE/back.png";
                    cards[second].src = "IMAGE/back.png";

                    // Réinitialisation
                    first = null;
                    second = null;
                    lock = false;

                }, 1000);
            }
        }
    });
}