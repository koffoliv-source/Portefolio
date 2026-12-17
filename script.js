// --- 1. Menu mobile ---
const boutonMenu = document.getElementById("bouton-menu");
const liensMenu = document.getElementById("liens-menu");
const tousLesLiens = document.querySelectorAll(".liens-menu a");

boutonMenu.addEventListener("click", function () {
  liensMenu.classList.toggle("actif");
  const menuOuvert = liensMenu.classList.contains("actif");
  boutonMenu.setAttribute("aria-expanded", menuOuvert);
});

tousLesLiens.forEach(function (lien) {
  lien.addEventListener("click", function () {
    liensMenu.classList.remove("actif");
    boutonMenu.setAttribute("aria-expanded", "false");
  });
});

// --- 2. Mettre en évidence le lien actif pendant le défilement ---
const sections = document.querySelectorAll("main section[id]");

window.addEventListener("scroll", function () {
  const positionDefilement = window.scrollY + 140;

  sections.forEach(function (section) {
    const hautSection = section.offsetTop;
    const hauteurSection = section.offsetHeight;
    const idSection = section.getAttribute("id");

    if (positionDefilement >= hautSection && positionDefilement < hautSection + hauteurSection) {
      tousLesLiens.forEach(function (lien) {
        lien.classList.remove("lien-actif");
        if (lien.getAttribute("href") === "#" + idSection) {
          lien.classList.add("lien-actif");
        }
      });
    }
  });
});

// --- 3. Apparition douce des sections au défilement ---
const sectionsAnimees = document.querySelectorAll(".section-animee");

if ("IntersectionObserver" in window) {
  const observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
      if (entree.isIntersecting) {
        entree.target.classList.add("visible");
      }
    });
  }, { threshold: 0.05 });

  sectionsAnimees.forEach(function (section) {
    observateur.observe(section);
  });
} else {
  // Si le navigateur est très ancien, on affiche tout directement
  sectionsAnimees.forEach(function (section) {
    section.classList.add("visible");
  });
}

// --- 4. Gestion élégante des emplacements photos réservés ---
const imagesReservees = document.querySelectorAll(".image-reservee");

imagesReservees.forEach(function (image) {
  const placeholder = image.nextElementSibling;

  function afficherPhoto() {
    image.style.display = "block";
    if (placeholder) {
      placeholder.style.display = "none";
    }
  }

  function afficherEmplacementReserve() {
    image.style.display = "none";
    if (placeholder) {
      placeholder.style.display = "flex";
    }
  }

  if (image.complete) {
    if (image.naturalWidth > 0) {
      afficherPhoto();
    } else {
      afficherEmplacementReserve();
    }
  } else {
    image.addEventListener("load", afficherPhoto);
    image.addEventListener("error", afficherEmplacementReserve);
  }
});

// --- 5. Filtres interactifs de la section Projets ---
const boutonsFiltre = document.querySelectorAll(".bouton-filtre");
const cartesProjet = document.querySelectorAll(".carte-projet");

boutonsFiltre.forEach(function (bouton) {
  bouton.addEventListener("click", function () {
    boutonsFiltre.forEach(function (b) {
      b.classList.remove("actif");
    });
    bouton.classList.add("actif");

    const categorieChoisie = bouton.getAttribute("data-filtre");

    cartesProjet.forEach(function (carte) {
      const categorieCarte = carte.getAttribute("data-categorie");

      if (categorieChoisie === "tous" || categorieCarte === categorieChoisie) {
        carte.classList.remove("cache");
      } else {
        carte.classList.add("cache");
      }
    });
  });
});

// --- 6. Copier l'adresse e-mail en un clic ---
const boutonCopierEmail = document.getElementById("bouton-copier-email");
const messageCopie = document.getElementById("message-copie");

if (boutonCopierEmail) {
  boutonCopierEmail.addEventListener("click", function () {
    const adresseEmail = "alowakinnouhenriette90@gmail.com";

    navigator.clipboard.writeText(adresseEmail).then(function () {
      messageCopie.textContent = "Adresse e-mail copiée dans le presse-papiers !";
    }).catch(function () {
      messageCopie.textContent = "E-mail : " + adresseEmail;
    });
  });
}

// --- 7. Formulaire de contact sans serveur (ouverture de la messagerie) ---
const formulaireContact = document.getElementById("formulaire-contact");
const statutFormulaire = document.getElementById("statut-formulaire");

if (formulaireContact) {
  formulaireContact.addEventListener("submit", function (evenement) {
    evenement.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (nom === "" || email === "" || message === "") {
      statutFormulaire.textContent = "Merci de remplir tous les champs.";
      return;
    }

    const sujet = encodeURIComponent("Contact depuis le portfolio - " + nom);
    const corps = encodeURIComponent(
      "Nom : " + nom + "\nE-mail : " + email + "\n\nMessage :\n" + message
    );

    window.location.href = "mailto:alowakinnouhenriette90@gmail.com?subject=" + sujet + "&body=" + corps;
    statutFormulaire.textContent = "Votre application de messagerie va s'ouvrir pour finaliser l'envoi.";
    formulaireContact.reset();
  });
}