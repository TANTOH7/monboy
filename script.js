document.addEventListener('DOMContentLoaded', () => {
    let clickCount = 0;
    const garden = document.getElementById('garden');
    const secretMessage = document.getElementById('secret-message');
    const audio = document.getElementById('musique-fleurs');

    garden.addEventListener('click', (e) => {
        // Créer la fleur
        const flower = document.createElement('div');
        flower.classList.add('flower');
        
        // Position au clic
        flower.style.left = (e.clientX - 12) + 'px';
        flower.style.top = (e.clientY - 12) + 'px';
        
        // Couleur aléatoire
        const colors = ['#ff4d6d', '#D4AF37', '#ffffff', '#ffb6c1', '#c71585'];
        flower.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        garden.appendChild(flower);

        // Compteur
        clickCount++;

        // Au 10ème clic (tu peux changer le chiffre ici)
        if (clickCount === 10) {
            // Afficher le message
            secretMessage.classList.add('fade-in');
            
            // Jouer la musique
            if (audio) {
                audio.play().catch(err => {
                    console.log("Le navigateur attend un clic de plus pour le son");
                    // Petit secours : si ça bloque, on rejoue au prochain clic
                    garden.addEventListener('click', () => { audio.play() }, {once: true});
                });
            }
        }
    });
});