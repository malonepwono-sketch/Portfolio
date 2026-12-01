const canvas = document.getElementById("particles");

if (canvas) {
  const contexte = canvas.getContext("2d");
  const particules = [];
  let largeur = 0;
  let hauteur = 0;

  function redimensionner() {
    largeur = window.innerWidth;
    hauteur = window.innerHeight;
    canvas.width = largeur;
    canvas.height = hauteur;

    particules.length = 0;
    const nombre = Math.min(90, Math.floor((largeur * hauteur) / 18000));
    for (let index = 0; index < nombre; index += 1) {
      particules.push({
        x: Math.random() * largeur,
        y: Math.random() * hauteur,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        rayon: Math.random() * 1.4 + 0.4
      });
    }
  }

  function dessiner() {
    contexte.clearRect(0, 0, largeur, hauteur);

    for (const particule of particules) {
      particule.x += particule.vx;
      particule.y += particule.vy;

      if (particule.x < 0 || particule.x > largeur) particule.vx *= -1;
      if (particule.y < 0 || particule.y > hauteur) particule.vy *= -1;

      contexte.beginPath();
      contexte.arc(particule.x, particule.y, particule.rayon, 0, Math.PI * 2);
      contexte.fillStyle = "rgba(150, 205, 255, 0.42)";
      contexte.fill();
    }

    window.requestAnimationFrame(dessiner);
  }

  window.addEventListener("resize", redimensionner);
  redimensionner();
  dessiner();
}
