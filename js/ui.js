
//html elem

const grid = document.querySelector("#grid");
const detail = document.querySelector("#detail");
const form = document.querySelector("#creature-form");
const message = document.querySelector("#dex-message");

// affiche msg si type n exxiste pas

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


// afficher pokemon

export function showCreatures(creatures, onDetail) {

    grid.replaceChildren();

    if (creatures.length === 0) {

        grid.textContent = "Aucun Pokémon trouvé.";

        return;
    }

    creatures.forEach((creature) => {


        const card = document.createElement("article");

        card.className =
            "bg-white rounded-2xl p-4 shadow-md flex flex-col gap-3";


        const number = document.createElement("p");

        number.textContent = `#${creature.id}`;


        const image = document.createElement("img");

        image.src = creature.image || "./images/pikachu2.png";
        image.alt = creature.name;
        image.className = "h-36 w-full object-contain";


        const name = document.createElement("h2");

        name.textContent = creature.name;
        name.className = "text-xl font-bold";

        const type = document.createElement("p");

        type.textContent = creature.type;
        type.className = "bg-gray-100 rounded-full p-2";


        const button = document.createElement("button");

        button.textContent = "Voir le détail";
        button.className = "btn-primary";

        button.addEventListener("click", () => {

            onDetail(creature);

        });


        card.append(number, image, name, type, button);

        grid.append(card);
    });
}


// affiche details

export function showDetail(creature, actions) {

    detail.classList.remove("hidden");


    document.querySelector("#detail-id").textContent =
        `#${creature.id}`;


    document.querySelector("#detail-name").textContent =
        creature.name;


    document.querySelector("#detail-type").textContent =
        creature.type;


    document.querySelector("#detail-description").textContent =
        creature.description || "Aucune description.";


    document.querySelector("#detail-level").textContent =
        `Niveau : ${creature.level || "Non précisé"}`;


    const image = document.querySelector("#detail-image");

    image.src = creature.image || "./images/pikachu2.png";
    image.alt = creature.name;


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



    // Boutons modifier et supprimer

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




export function closeDetail() {

    detail.classList.add("hidden");
}


// afficher erreur formulaire
export function showFormErrors(erreurs) {

    // Supprimer les anciennes erreurs
    form.querySelectorAll("[data-error-for]").forEach((element) => {

        element.remove();

    });


    Object.keys(erreurs).forEach((champ) => {

        const input = form.elements.namedItem(champ);

        if (!input) return;


        const erreur = document.createElement("p");

        erreur.textContent = erreurs[champ];

        erreur.className = "text-red-600 text-sm mt-1";

        erreur.dataset.errorFor = champ;

        input.insertAdjacentElement("afterend", erreur);
    });
}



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


// modification pokemon

export function fillForm(creature) {

    Object.keys(creature).forEach((key) => {

        const input = form.elements.namedItem(key);

        if (input) {

            input.value = creature[key] ?? "";
        }
    });


}


// vide formulaire

export function resetForm() {

    form.reset();

    // Supprimer les anciennes erreurs
    form.querySelectorAll("[data-error-for]").forEach((element) => {

        element.remove();

    });

    form.querySelector('[type="submit"]').textContent =
        "Ajouter la créature";
}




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
