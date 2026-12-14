// TP3 · Partie B : la liste de tâches
// Votre code ici

// ----- Étape 6 : Accueillir l'utilisateur -----

const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

const bienvenue = document.getElementById("bienvenue");

if (!username) {
  window.location.href = "login.html";
} else {
  bienvenue.textContent = `Bienvenue, ${username} !`;
}


// ----- Sélection des éléments HTML -----

const formulaire = document.getElementById("form-tache");
const nouvelleTache = document.getElementById("nouvelle-tache");
const message = document.getElementById("message");
const chargement = document.getElementById("chargement");
const liste = document.getElementById("liste");
const compteur = document.getElementById("compteur");


// Tableau des tâches
let taches = [];


// Filtre actuel
let filtreActuel = "toutes";


// ----- Étape 7 : Charger les tâches avec fetch -----

async function chargerTaches() {

  try {

    const reponse = await fetch("data/taches.json");

    if (!reponse.ok) {
      throw new Error("Erreur de chargement");
    }

    taches = await reponse.json();

    afficherTaches();

  } catch (erreur) {

    message.textContent = "Impossible de charger les tâches.";
    message.classList.add("erreur");

  } finally {

    chargement.hidden = true;

  }
}


// ----- Étape 8 : Afficher les tâches -----

function afficherTaches() {

  liste.innerHTML = "";

  const tachesFiltrees = taches.filter((tache) => {

    if (filtreActuel === "afaire") {
      return !tache.terminee;
    }

    if (filtreActuel === "terminees") {
      return tache.terminee;
    }

    return true;

  });

  tachesFiltrees.forEach((tache) => {

    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tache.terminee;
    checkbox.dataset.index = taches.indexOf(tache);

    const span = document.createElement("span");
    span.textContent = tache.texte;

    if (tache.terminee) {
      li.classList.add("terminee");
    }

    li.appendChild(checkbox);
    li.appendChild(span);

    liste.appendChild(li);

  });

  compterTaches();
}


// ----- Étape 9 : Ajouter une tâche -----

formulaire.addEventListener("submit", (e) => {

  e.preventDefault();

  const texte = nouvelleTache.value.trim();

  if (texte === "") {
    return;
  }

  const existe = taches.find(
    tache => tache.texte.toUpperCase() === texte.toUpperCase()
  );

  if (existe) {

    message.textContent = "Cette tâche existe déjà.";
    message.classList.add("erreur");

    return;

  }

  taches.push({
    texte: texte,
    terminee: false
  });

  nouvelleTache.value = "";

  message.classList.remove("erreur");
  message.textContent = "Tâche ajoutée ✔";

  afficherTaches();

  setTimeout(() => {
    message.textContent = "";
  }, 2000);

});


// ----- Étape 10 : Cocher une tâche -----

liste.addEventListener("change", (e) => {

  if (e.target.type === "checkbox") {

    const index = e.target.dataset.index;

    taches[index].terminee = e.target.checked;

    afficherTaches();

  }

});


// ----- Étape 11 : Compter les tâches terminées -----

function compterTaches() {

  const nbTerminees = taches.reduce(
    (total, t) => total + (t.terminee ? 1 : 0),
    0
  );

  compteur.textContent =
    `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;

}


// ----- Étape 12 : Filtrer les tâches -----

const boutonsFiltres = document.querySelectorAll(".filtre");

boutonsFiltres.forEach((bouton) => {

  bouton.addEventListener("click", () => {

    filtreActuel = bouton.dataset.filtre;

    boutonsFiltres.forEach((b) => {
      b.classList.remove("actif");
    });

    bouton.classList.add("actif");

    afficherTaches();

  });

});


// Lancer le chargement des tâches

chargerTaches();