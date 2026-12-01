// ===== Tes projets =====
const projets = [
  {
    titre: "Nom du projet 1",
    categorie: "Web",
    contexte: "Stage / BTS / Perso",
    description: "En 2 phrases : à quoi sert le projet, ce que tu as fait.",
    technos: ["HTML", "CSS", "JavaScript"],
    lien: "",
    code: ""
  },
  {
    titre: "Nom du projet 2",
    categorie: "Base de données",
    contexte: "Stage / BTS / Perso",
    description: "En 2 phrases : à quoi sert le projet, ce que tu as fait.",
    technos: ["SQL"],
    lien: "",
    code: ""
  }
];

const liste = document.getElementById("projets-liste");
const filtres = document.getElementById("filtres");
let categorieActive = "Tous";

function creerLien(url, texte) {
  const lien = document.createElement("a");
  lien.href = url;
  lien.textContent = texte;
  lien.target = "_blank";
  lien.rel = "noopener";
  return lien;
}

function afficherProjets() {
  if (!liste) return;

  liste.innerHTML = "";
  const visibles = projets.filter(
    (projet) => categorieActive === "Tous" || projet.categorie === categorieActive
  );

  visibles.forEach((projet) => {
    const carte = document.createElement("article");
    carte.className = "projet";

    const titre = document.createElement("h3");
    titre.textContent = projet.titre;

    const meta = document.createElement("p");
    meta.className = "meta";
    meta.textContent = `${projet.contexte} · ${projet.technos.join(", ")}`;

    const description = document.createElement("p");
    description.textContent = projet.description;

    const liens = document.createElement("div");
    liens.className = "liens";
    if (projet.lien) liens.appendChild(creerLien(projet.lien, "Voir le projet"));
    if (projet.code) liens.appendChild(creerLien(projet.code, "Code source"));

    carte.append(titre, meta, description, liens);
    liste.appendChild(carte);
  });
}

function creerFiltres() {
  if (!filtres) return;

  const categories = ["Tous", ...new Set(projets.map((projet) => projet.categorie))];
  categories.forEach((categorie) => {
    const bouton = document.createElement("button");
    bouton.textContent = categorie;
    bouton.setAttribute("aria-pressed", categorie === categorieActive);
    bouton.addEventListener("click", () => {
      categorieActive = categorie;
      filtres.querySelectorAll("button").forEach((element) =>
        element.setAttribute("aria-pressed", element === bouton)
      );
      afficherProjets();
    });
    filtres.appendChild(bouton);
  });
}

const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

if (burger && menu) {
  burger.addEventListener("click", () => {
    const ouvert = menu.classList.toggle("ouvert");
    burger.setAttribute("aria-expanded", ouvert);
  });

  menu.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", () => {
      menu.classList.remove("ouvert");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}

const annee = document.getElementById("annee");
if (annee) annee.textContent = new Date().getFullYear();

creerFiltres();
afficherProjets();
