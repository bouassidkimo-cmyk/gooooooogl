console.log("Faux site Google - Vérifiez votre compte");

// Ajoute un effet de survol au bouton
document.querySelector('a').addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.02)';
});

document.querySelector('a').addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
});
