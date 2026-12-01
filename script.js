// Fonction pour changer le fond d'écran en fonction de l'heure
function changeBackgroundByTime() {
   const currentHour = new Date().getHours(); // Récupère l'heure actuelle (0 - 23)
   const body = document.body;

   // Retirer toutes les classes existantes de body
   body.classList.remove('morning', 'afternoon', 'evening', 'night');

   
    if (currentHour<6) {
        body.classList.add('night');
    } else if (currentHour<12) {
        body.classList.add('morning');
    } else if (currentHour<17) {
        body.classList.add('afternoon');
    } else {
        body.classList.add('evening');
    }
}


// Fonction pour afficher l'heure actuelle
function updateClock() {
   const clockElement = document.getElementById('clock');
   const currentTime = new Date();
   let hours   = currentTime.getHours().toString().padStart(2, '0');
   let minutes = currentTime.getMinutes().toString().padStart(2, '0');
   let seconds = currentTime.getSeconds().toString().padStart(2, '0');
   

   // Format de l'heure (HH:MM:SS)
   clockElement.textContent = ` ${hours}:${minutes}:${seconds}` ;
}

// Appel de la fonction pour initialiser dès le chargement de la page
changeBackgroundByTime();
updateClock();

// Mettre à jour l'heure chaque seconde
setInterval(() => {
   updateClock();
}, 1000);


