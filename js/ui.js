// Ce fichier s'occupe uniquement de l'affichage HTML.

const grid = document.querySelector("#grid");
const detail = document.querySelector("#detail");
const form = document.querySelector("#creature-form");
const message = document.querySelector("#dex-message");

function creerElement(tag, texte = "", classe = "") {
    const element = document.createElement(tag);
    element.textContent = texte;
    if (classe) element.className = classe;
    return element;
}

export function showMessage(texte, type = "info") {
    if (!message) return;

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

export function clearMessage() {
    if (message) message.textContent = "";
}

export function showLoading() {
    if (!grid) return;
    grid.replaceChildren(creerElement("p", "Chargement…", "col-span-full text-center p-6"));
}

export function showCreatures(creatures, onOpenDetail) {
    if (!grid) return;

    grid.replaceChildren();

    if (!Array.isArray(creatures) || creatures.length === 0) {
        grid.append(creerElement("p", "Aucune créature ne correspond à votre recherche.", "col-span-full p-6 text-center"));
        return;
    }

    creatures.forEach((creature) => {
        const card = creerElement("article", "", "rounded-2xl bg-white p-4 shadow-md flex flex-col gap-3");
        card.dataset.id = creature.id;

        const number = creerElement("p", `#${creature.id}`, "text-sm text-gray-500");
        const image = document.createElement("img");
        image.src = creature.image || "./images/pikachu2.png";
        image.alt = creature.name || "Créature";
        image.className = "h-36 w-full object-contain";
        image.onerror = () => {
            image.src = "./images/pikachu2.png";
        };

        const name = creerElement("h2", creature.name || "Sans nom", "text-xl font-bold");
        const type = creerElement("span", creature.type || "Type inconnu", "rounded-full bg-gray-100 px-3 py-1 text-sm self-start");
        const button = creerElement("button", "Voir le détail", "btn-primary mt-auto");
        button.type = "button";
        button.addEventListener("click", () => onOpenDetail(creature.id));

        card.append(number, image, name, type, button);
        grid.append(card);
    });
}

export function showDetail(creature, actions) {
    if (!detail) return;

    detail.classList.remove("hidden");

    document.querySelector("#detail-id").textContent = `#${creature.id}`;
    document.querySelector("#detail-name").textContent = creature.name || "";
    document.querySelector("#detail-type").textContent = creature.type || "";
    document.querySelector("#detail-description").textContent = creature.description || "Aucune description.";
    document.querySelector("#detail-level").textContent = `Niveau : ${creature.level || "Non précisé"}`;

    const image = document.querySelector("#detail-image");
    image.src = creature.image || "./images/pikachu2.png";
    image.alt = creature.name || "Créature";

    // Les trois statistiques sont affichées dans les lignes déjà présentes.
    const lignes = detail.querySelectorAll(".grid.grid-cols-\\[80px_1fr_40px\\]");
    const valeurs = [
        ["PV", creature.stat1],
        ["Attaque", creature.stat2],
        ["Défense", creature.stat3]
    ];

    lignes.forEach((ligne, index) => {
        if (!valeurs[index]) return;
        const cellules = ligne.children;
        cellules[0].textContent = valeurs[index][0];
        cellules[2].textContent = valeurs[index][1] ?? "—";
        const barre = cellules[1].querySelector("span");
        if (barre) barre.style.width = `${Math.min(Number(valeurs[index][1]) || 0, 255) / 255 * 100}%`;
    });

    let actionsBox = document.querySelector("#detail-actions");
    if (!actionsBox) {
        actionsBox = document.createElement("div");
        actionsBox.id = "detail-actions";
        actionsBox.className = "flex gap-3";
        detail.append(actionsBox);
    }

    actionsBox.replaceChildren();

    const editButton = creerElement("button", "Modifier", "btn-primary");
    editButton.type = "button";
    editButton.addEventListener("click", () => actions.onEdit(creature));

    const deleteButton = creerElement("button", "Supprimer", "btn-outline");
    deleteButton.type = "button";
    deleteButton.addEventListener("click", () => actions.onDelete(creature.id));

    actionsBox.append(editButton, deleteButton);
}

export function closeDetail() {
    if (detail) detail.classList.add("hidden");
}

export function getFormData() {
    const data = Object.fromEntries(new FormData(form).entries());

    return {
        ...data,
        id: data.id.trim(),
        name: data.name.trim(),
        type: data.type,
        level: data.level.trim(),
        stat1: Number(data.stat1),
        stat2: Number(data.stat2),
        stat3: Number(data.stat3),
        image: data.image.trim(),
        description: data.description.trim()
    };
}

export function fillForm(creature) {
    Object.keys(creature).forEach((key) => {
        const input = form.elements.namedItem(key);
        if (input) input.value = creature[key] ?? "";
    });
    form.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function resetForm() {
    form.reset();
    clearFormErrors();
    const submitButton = form.querySelector('[type="submit"]');
    submitButton.textContent = "Ajouter la créature";
}

export function showFormErrors(errors) {
    clearFormErrors();

    Object.entries(errors).forEach(([champ, texte]) => {
        const input = form.elements.namedItem(champ);
        if (!input) return;

        const label = input.closest("label");
        const errorElement = label?.querySelector(".error-message");
        if (errorElement) errorElement.textContent = texte;
    });
}

export function clearFormErrors() {
    form.querySelectorAll(".error-message").forEach((element) => {
        element.textContent = "";
    });
}

export function setFormSubmitting(isSubmitting) {
    const button = form.querySelector('[type="submit"]');
    button.disabled = isSubmitting;
    button.textContent = isSubmitting ? "Envoi…" : (form.dataset.editId ? "Enregistrer les modifications" : "Ajouter la créature");
}

export function setEditMode(id = "") {
    if (id) {
        form.dataset.editId = id;
        form.querySelector('[type="submit"]').textContent = "Enregistrer les modifications";
    } else {
        delete form.dataset.editId;
        form.querySelector('[type="submit"]').textContent = "Ajouter la créature";
    }
}
