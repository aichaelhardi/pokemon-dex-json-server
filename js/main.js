import {
    getCreatures,
    getCreature,
    createCreature,
    updateCreature,
    deleteCreature
} from "./api.js";

import {
    showCreatures,
    showLoading,
    showMessage,
    clearMessage,
    showDetail,
    closeDetail,
    getFormData,
    fillForm,
    resetForm,
    showFormErrors,
    setFormSubmitting,
    setEditMode
} from "./ui.js";




const form = document.querySelector("#creature-form");
const searchInput = document.querySelector("#search");
const filterButtons = document.querySelectorAll("#filterButtons [data-type]");
const closeButton = document.querySelector("#closeDetail");
const sortSelect = document.querySelector("#sort");

let typeActuel = getSavedFilter();
let rechercheActuelle = "";
let triActuel = "id";
let ordreActuel = "asc";

// Recharge la grille en gardant le filtre, la recherche et le tri.
async function chargerCreatures() {
    showLoading();
    clearMessage();

    try {
        const params = {
            type: typeActuel,
            q: rechercheActuelle,
            sort: triActuel,
            order: ordreActuel
        };

        const creatures = await getCreatures(params);
        showCreatures(creatures, ouvrirDetail);
    } catch (error) {
        console.error(error);
        showMessage("Impossible de charger les créatures. Vérifie que JSON Server fonctionne.", "error");
    }
}

async function ouvrirDetail(id) {
    closeDetail();
    showMessage("Chargement de la fiche…");

    try {
        const creature = await getCreature(id);

        showDetail(creature, {
            onEdit: commencerModification,
            onDelete: supprimerCreature
        });

        clearMessage();
    } catch (error) {
        console.error(error);
        showMessage(
            error.message.includes("404")
                ? "Créature introuvable."
                : "Impossible de charger cette créature.",
            "error"
        );
    }
}

function commencerModification(creature) {
    fillForm(creature);
    setEditMode(creature.id);
    showMessage("Tu peux modifier les champs puis enregistrer.", "info");
}

async function supprimerCreature(id) {
    const confirmation = confirm("Veux-tu vraiment supprimer cette créature ?");
    if (!confirmation) return;

    try {
        await deleteCreature(id);
        closeDetail();
        showMessage("Créature supprimée avec succès.", "success");
        await chargerCreatures();
    } catch (error) {
        console.error(error);
        showMessage("La suppression a échoué.", "error");
    }
}

// Filtrer par type : la demande est envoyée à l'API.
filterButtons.forEach((button) => {
    button.addEventListener("click", async () => {
        typeActuel = button.dataset.type;
        saveFilter(typeActuel);
        await chargerCreatures();
    });
});

// Recherche côté serveur avec ?q=
searchInput.addEventListener("input", async () => {
    rechercheActuelle = searchInput.value.trim();
    await chargerCreatures();
});

// Le tri est ajouté dans le HTML avec un select id="sort".
if (sortSelect) {
    sortSelect.addEventListener("change", async () => {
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

        await chargerCreatures();
    });
}

// Fermer la fiche détaillée.
closeButton.addEventListener("click", closeDetail);

// Garder le brouillon du formulaire dans SessionStorage.
const brouillon = getDraft();
if (brouillon) fillForm(brouillon);

form.addEventListener("input", () => {
    saveDraft(Object.fromEntries(new FormData(form).entries()));
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const creature = getFormData();
    const erreurs = validateCreature(creature);

    if (Object.keys(erreurs).length > 0) {
        showFormErrors(erreurs);
        showMessage("Vérifie les champs indiqués dans le formulaire.", "error");
        return;
    }

    setFormSubmitting(true);

    try {
        const idModification = form.dataset.editId;

        if (idModification) {
            await updateCreature(idModification, creature);
            showMessage("Créature modifiée avec succès.", "success");
        } else {
            // Si le numéro est vide, JSON Server crée automatiquement un id.
            if (!creature.id) {
                delete creature.id;
            }
            await createCreature(creature);
            showMessage("Créature ajoutée avec succès.", "success");
        }

        resetForm();
        setEditMode();
        clearDraft();
        await chargerCreatures();
    } catch (error) {
        console.error(error);
        showMessage("L'enregistrement a échoué. Vérifie JSON Server et les données.", "error");
    } finally {
        setFormSubmitting(false);
    }
});

// Au démarrage, charger les créatures depuis l'API.
chargerCreatures();
