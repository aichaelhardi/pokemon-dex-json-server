
// ======================================
// 1. IMPORTER LES FONCTIONS
// ======================================

import {
    getCreatures,
    createCreature,
    updateCreature,
    deleteCreature
} from "./api.js";

import {
    showCreatures,
    showDetail,
    closeDetail,
    showMessage,
    getFormData,
    fillForm,
    resetForm,
    setEditMode
} from "./ui.js";


// ======================================
// 2. ELEMENTS HTML
// ======================================

const form = document.querySelector("#creature-form");

const searchInput = document.querySelector("#search");

const filterButtons = document.querySelectorAll(
    "#filterButtons [data-type]"
);

const sortSelect = document.querySelector("#sort");

const closeButton = document.querySelector("#closeDetail");


// ======================================
// 3. VARIABLES
// ======================================

let creatures = [];

let recherche = "";

let typeActuel = "all";

let triActuel = "id";

let ordreActuel = "asc";


// ======================================
// 4. CHARGER LES POKEMONS
// ======================================

async function chargerCreatures() {

    try {

        creatures = await getCreatures();

        afficherCreatures();

    } catch (error) {

        console.log(error);

        showMessage(
            "Impossible de charger les Pokémon. Vérifie JSON Server.",
            "error"
        );
    }
}


// ======================================
// 5. AFFICHER AVEC RECHERCHE ET FILTRE
// ======================================

function afficherCreatures() {

    let resultat = [...creatures];

    // Recherche par nom
    if (recherche !== "") {

        resultat = resultat.filter((pokemon) =>
            pokemon.name.toLowerCase().includes(recherche.toLowerCase())
        );
    }

    // Filtrer par type
    if (typeActuel !== "all") {

        resultat = resultat.filter((pokemon) =>
            pokemon.type.toLowerCase() === typeActuel.toLowerCase()
        );
    }

    // Trier les Pokémon
    resultat.sort((a, b) => {

        if (triActuel === "name") {

            return ordreActuel === "asc"
                ? a.name.localeCompare(b.name)
                : b.name.localeCompare(a.name);
        }

        return ordreActuel === "asc"
            ? Number(a.id) - Number(b.id)
            : Number(b.id) - Number(a.id);
    });

    showCreatures(resultat, ouvrirDetail);
}


// ======================================
// 6. OUVRIR LES DETAILS
// ======================================

function ouvrirDetail(creature) {

    showDetail(creature, {

        onEdit: modifierFormulaire,

        onDelete: supprimerPokemon

    });
}


// ======================================
// 7. AJOUTER / MODIFIER DANS LE FORMULAIRE
// ======================================

function modifierFormulaire(creature) {

    fillForm(creature);

    setEditMode(creature.id);

    showMessage(
        "Modifie les informations puis clique sur Enregistrer.",
        "info"
    );
}


// ======================================
// 8. SUPPRIMER UN POKEMON
// ======================================

async function supprimerPokemon(id) {

    const confirmation = confirm(
        "Voulez-vous vraiment supprimer ce Pokémon ?"
    );

    if (!confirmation) return;

    try {

        await deleteCreature(id);

        closeDetail();

        showMessage(
            "Pokémon supprimé avec succès.",
            "success"
        );

        await chargerCreatures();

    } catch (error) {

        console.log(error);

        showMessage(
            "Erreur lors de la suppression.",
            "error"
        );
    }
}


// ======================================
// 9. RECHERCHE
// ======================================

searchInput.addEventListener("input", () => {

    recherche = searchInput.value.trim();

    afficherCreatures();
});


// ======================================
// 10. FILTRE PAR TYPE
// ======================================

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        typeActuel = button.dataset.type;

        afficherCreatures();
    });
});


// ======================================
// 11. TRI
// ======================================

sortSelect.addEventListener("change", () => {

    const valeur = sortSelect.value;

    if (valeur === "name-asc") {

        triActuel = "name";
        ordreActuel = "asc";

    } else if (valeur === "name-desc") {

        triActuel = "name";
        ordreActuel = "desc";

    } else {

        triActuel = "id";
        ordreActuel = "asc";
    }

    afficherCreatures();
});


// ======================================
// 12. AJOUTER OU MODIFIER UN POKEMON
// ======================================

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const creature = getFormData();

    // Vérification simple
    if (
        !creature.name ||
        !creature.type ||
        !creature.level ||
        !creature.description
    ) {

        showMessage(
            "Veuillez remplir les champs obligatoires.",
            "error"
        );

        return;
    }

    try {

        const idModification = form.dataset.editId;

        if (idModification) {

            // MODIFICATION
            await updateCreature(idModification, creature);

            showMessage(
                "Pokémon modifié avec succès.",
                "success"
            );

        } else {

            // AJOUT
            if (!creature.id) {
                delete creature.id;
            }

            await createCreature(creature);

            showMessage(
                "Pokémon ajouté avec succès.",
                "success"
            );
        }

        // Vider le formulaire
        resetForm();

        setEditMode();

        // Actualiser les cartes
        await chargerCreatures();

    } catch (error) {

        console.log(error);

        showMessage(
            "Une erreur est survenue.",
            "error"
        );
    }
});


// ======================================
// 13. FERMER LES DETAILS
// ======================================

closeButton.addEventListener("click", () => {

    closeDetail();
});


// ======================================
// 14. BOUTON RESET DU FORMULAIRE
// ======================================

form.addEventListener("reset", () => {

    setEditMode();
});


// ======================================
// 15. DEMARRER LE PROJET
// ======================================

chargerCreatures();
