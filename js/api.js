
const API_URL = "http://localhost:3000";

// Fonction générale pour communiquer avec JSON Server
export async function request(method, route, body = null) {
    const options = {
        method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_URL}${route}`, options);

    if (!response.ok) {
        throw new Error(`Erreur API : ${response.status}`);
    }

    if (method === "DELETE") {
        return true;
    }

    return await response.json();
}

// Récupérer les Pokémon avec recherche, filtre et tri
export async function getCreatures(params = {}) {
    const query = new URLSearchParams();

    if (params.type && params.type !== "all") {
        query.append("type", params.type);
    }

    if (params.q) {
        query.append("q", params.q);
    }

    if (params.sort) {
        query.append("_sort", params.sort);
    }

    if (params.order) {
        query.append("_order", params.order);
    }

    const suffix = query.toString() ? `?${query.toString()}` : "";

    return await request("GET", `/creatures${suffix}`);
}

// Récupérer un seul Pokémon
export async function getCreature(id) {
    return await request("GET", `/creatures/${id}`);
}

// Ajouter un Pokémon
export async function createCreature(creature) {
    return await request("POST", "/creatures", creature);
}

// Modifier un Pokémon
export async function updateCreature(id, creature) {
    return await request("PUT", `/creatures/${id}`, creature);
}

// Supprimer un Pokémon
export async function deleteCreature(id) {
    return await request("DELETE", `/creatures/${id}`);
}
