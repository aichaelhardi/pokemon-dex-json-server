// import function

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


// html elem

const form = document.querySelector("#creature-form");

const searchInput = document.querySelector("#search");

const filterButtons = document.querySelectorAll(
    "#filterButtons [data-type]"
);

const sortSelect = document.querySelector("#sort");

const closeButton = document.querySelector("#closeDetail");




let creatures = [];

let recherche = "";

let typeActuel = "all";

let triActuel = "id";

let ordreActuel = "asc";


// afficher pokemon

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




function afficherCreatures() {

    let resultat = [...creatures];

   
    if (recherche !== "") {

        resultat = resultat.filter((pokemon) =>
            pokemon.name.toLowerCase().includes(recherche.toLowerCase())
        );
    }

  
    if (typeActuel !== "all") {

        resultat = resultat.filter((pokemon) =>
            pokemon.type.toLowerCase() === typeActuel.toLowerCase()
        );
    }

   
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




function ouvrirDetail(creature) {

    showDetail(creature, {

        onEdit: modifierFormulaire,

        onDelete: supprimerPokemon

    });
}





function modifierFormulaire(creature) {

    const confirmation = confirm(
        `Voulez-vous vraiment modifier ${creature.name} ?`
    );

    if (!confirmation) return;

    fillForm(creature);

    setEditMode(creature.id);

    closeDetail();

    showMessage(
        "Modifiez les informations puis cliquez sur Enregistrer.",
        "info"
    );

    form.scrollIntoView({
        behavior: "smooth"
    });
}




// supprime pokemon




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

        console.error(error);

        showMessage(
            "Erreur lors de la suppression.",
            "error"
        );
    }
}


//search pokemon

searchInput.addEventListener("input", () => {

    recherche = searchInput.value.trim();

    afficherCreatures();
});

// filter pokemon
filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        typeActuel = button.dataset.type;

        afficherCreatures();
    });
});


//tri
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


// ajout pokemon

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

      
        resetForm();

        setEditMode();

      
        await chargerCreatures();

    } catch (error) {

        console.log(error);

        showMessage(
            "Une erreur est survenue.",
            "error"
        );
    }
});


// close detail

closeButton.addEventListener("click", () => {

    closeDetail();
});




form.addEventListener("reset", () => {

    setEditMode();
});



chargerCreatures();
