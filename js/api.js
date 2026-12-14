
const API_URL = "http://localhost:3000/creatures";

// 1. Récupérer tous les Pokémon
export async function getCreatures() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Erreur de chargement");
    }

    return await response.json();
}

// 2. Ajouter un Pokémon
export async function createCreature(creature) {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(creature)
    });

    if (!response.ok) {
        throw new Error("Erreur lors de l'ajout");
    }

    return await response.json();
}

// 3. Modifier un Pokémon
export async function updateCreature(id, creature) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(creature)
    });

    if (!response.ok) {
        throw new Error("Erreur lors de la modification");
    }

    return await response.json();
}

// 4. Supprimer un Pokémon
export async function deleteCreature(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Erreur lors de la suppression");
    }

    return true;
}
