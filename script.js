// Fonction pour changer le fond d'écran en fonction de l'heure
function changeBackgroundByTime() {
   const currentHour = new Date().getHours(); // Récupère l'heure actuelle (0 - 23)
   const body = document.body;

   // Retirer toutes les classes existantes de body
   body.classList.remove('morning', 'afternoon', 'evening', 'night');

   // CONDITIONS À ÉCRIRE ICI !!
   // Dans les conditions on ajoute la classe appropriée en fonction de l'heure avec body.classList.add()
   // De 6 à 12h -> c'est le matin
   // De 12 à 17h -> c'est l'après-midi
   // De 18 à 24h -> c'est la soir
   // De 0 à 6h -> c'est la nuit   
   // CONDITIONS À ÉCRIRE ICI !!
   
//    if () {
//        body.classList.add('morning');}
//    } else if () {
//        body.classList.add('afternoon');
//    } else if () {
//        body.classList.add('evening');
//    } else {
//        body.classList.add('night');
//    }

}


// Fonction pour afficher l'heure actuelle
function updateClock() {
   const clockElement = document.getElementById('clock');
   const currentTime = new Date();
   let hours = currentTime.getHours().toString().padStart(2, '0');
   let minutes = currentTime.getMinutes().toString().padStart(2, '0');

   // Format de l'heure (HH:MM:SS)
   clockElement.textContent = `${hours}:${minutes}`;
}

// Appel de la fonction pour initialiser dès le chargement de la page
changeBackgroundByTime();
updateClock();

// Mettre à jour l'heure chaque seconde
setInterval(() => {
   updateClock();
}, 1000);

