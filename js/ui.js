
// ======================================
// 1. ELEMENTS HTML
// ======================================

const grid = document.querySelector("#grid");
const detail = document.querySelector("#detail");
const form = document.querySelector("#creature-form");
const message = document.querySelector("#dex-message");


// ======================================
// 2. AFFICHER UN MESSAGE
// ======================================

export function showMessage(texte, type = "info") {

    message.textContent = texte;

    message.className = "rounded-lg p-3 text-sm";

    if (type === "error") {

        message.classList.add("bg-red-100", "text-red-800");

    } else if (type === "success") {

        message.classList.add("bg-green-100", "text-green-800");

    } else {

        message.classList.add("bg-blue-100", "text-blue-800");
    }
}


// ======================================
// 3. AFFICHER LES POKEMONS
// ======================================

export function showCreatures(creatures, onDetail) {

    grid.replaceChildren();

    if (creatures.length === 0) {

        grid.textContent = "Aucun Pokémon trouvé.";

        return;
    }

    creatures.forEach((creature) => {

        // Créer la carte
        const card = document.createElement("article");

        card.className =
            "bg-white rounded-2xl p-4 shadow-md flex flex-col gap-3";

        // Numéro
        const number = document.createElement("p");

        number.textContent = `#${creature.id}`;

        // Image
        const image = document.createElement("img");

        image.src = creature.image || "./images/pikachu2.png";
        image.alt = creature.name;
        image.className = "h-36 w-full object-contain";

        // Nom
        const name = document.createElement("h2");

        name.textContent = creature.name;
        name.className = "text-xl font-bold";

        // Type
        const type = document.createElement("p");

        type.textContent = creature.type;
        type.className = "bg-gray-100 rounded-full p-2";

        // Bouton détail
        const button = document.createElement("button");

        button.textContent = "Voir le détail";
        button.className = "btn-primary";

        button.addEventListener("click", () => {

            onDetail(creature);

        });

        // Ajouter les éléments dans la carte
        card.append(number, image, name, type, button);

        // Ajouter la carte dans la grille
        grid.append(card);
    });
}


// ======================================
// 4. AFFICHER LES DETAILS
// ======================================

export function showDetail(creature, actions) {

    detail.classList.remove("hidden");

    // Numéro
    document.querySelector("#detail-id").textContent =
        `#${creature.id}`;

    // Nom
    document.querySelector("#detail-name").textContent =
        creature.name;

    // Type
    document.querySelector("#detail-type").textContent =
        creature.type;

    // Description
    document.querySelector("#detail-description").textContent =
        creature.description || "Aucune description.";

    // Niveau
    document.querySelector("#detail-level").textContent =
        `Niveau : ${creature.level || "Non précisé"}`;

    // Image
    const image = document.querySelector("#detail-image");

    image.src = creature.image || "./images/pikachu2.png";
    image.alt = creature.name;

    // Statistiques
    const statistiques = [
        { id: "detail-hp", value: creature.stat1 },
        { id: "detail-attack", value: creature.stat2 },
        { id: "detail-defence", value: creature.stat3 }
    ];

    statistiques.forEach((stat) => {

        const element = document.querySelector(`#${stat.id}`);

        if (!element) return;

        const valeur = Number(stat.value) || 0;

        element.parentElement.children[2].textContent = valeur;

        const barre =
            element.parentElement.children[1].querySelector("span");

        if (barre) {

            barre.style.width =
                `${Math.min(valeur, 255) / 255 * 100}%`;
        }
    });

    // Conteneur des boutons
    let actionsBox = document.querySelector("#detail-actions");

    if (!actionsBox) {

        actionsBox = document.createElement("div");

        actionsBox.id = "detail-actions";
        actionsBox.className = "flex gap-3";

        detail.append(actionsBox);
    }

    actionsBox.replaceChildren();

    // Bouton modifier
    const editButton = document.createElement("button");

    editButton.textContent = "Modifier";
    editButton.className = "btn-primary";

    editButton.addEventListener("click", () => {

        actions.onEdit(creature);

    });

    // Bouton supprimer
    const deleteButton = document.createElement("button");

    deleteButton.textContent = "Supprimer";
    deleteButton.className = "btn-outline";

    deleteButton.addEventListener("click", () => {

        actions.onDelete(creature.id);

    });

    actionsBox.append(editButton, deleteButton);
}


// ======================================
// 5. FERMER LES DETAILS
// ======================================

export function closeDetail() {

    detail.classList.add("hidden");
}


// ======================================
// 6. AFFICHER LES ERREURS DU FORMULAIRE
// ======================================

export function showFormErrors(erreurs) {

    // Supprimer les anciennes erreurs
    form.querySelectorAll("[data-error-for]").forEach((element) => {

        element.remove();

    });

    // Parcourir les erreurs
    Object.keys(erreurs).forEach((champ) => {

        const input = form.elements.namedItem(champ);

        if (!input) return;

        // Créer le message d'erreur
        const erreur = document.createElement("p");

        erreur.textContent = erreurs[champ];

        erreur.className = "text-red-600 text-sm mt-1";

        erreur.dataset.errorFor = champ;

        // Afficher l'erreur sous le champ
        input.insertAdjacentElement("afterend", erreur);
    });
}


// ======================================
// 7. RECUPERER LES DONNEES DU FORMULAIRE
// ======================================

export function getFormData() {

    const data = new FormData(form);

    return {

        id: String(data.get("id") || "").trim(),

        name: String(data.get("name") || "").trim(),

        type: data.get("type"),

        level: String(data.get("level") || "").trim(),

        stat1: Number(data.get("stat1")),

        stat2: Number(data.get("stat2")),

        stat3: Number(data.get("stat3")),

        image: String(data.get("image") || "").trim(),

        description: String(data.get("description") || "").trim()
    };
}


// ======================================
// 8. REMPLIR LE FORMULAIRE POUR MODIFIER
// ======================================

export function fillForm(creature) {

    Object.keys(creature).forEach((key) => {

        const input = form.elements.namedItem(key);

        if (input) {

            input.value = creature[key] ?? "";
        }
    });

    form.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });
}


// ======================================
// 9. VIDER LE FORMULAIRE
// ======================================

export function resetForm() {

    form.reset();

    // Supprimer les anciennes erreurs
    form.querySelectorAll("[data-error-for]").forEach((element) => {

        element.remove();

    });

    form.querySelector('[type="submit"]').textContent =
        "Ajouter la créature";
}


// ======================================
// 10. MODE MODIFICATION
// ======================================

export function setEditMode(id = "") {

    if (id) {

        form.dataset.editId = id;

        form.querySelector('[type="submit"]').textContent =
            "Enregistrer les modifications";

    } else {

        delete form.dataset.editId;

        form.querySelector('[type="submit"]').textContent =
            "Ajouter la créature";
    }
}
