
const API_URL = "http://localhost:3000";

// 1. Fonction principale pour communiquer avec l'API
export async function request(method, route, body = null) {

    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    // Ajouter le body seulement si nécessaire
    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_URL}${route}`, options);

    // Vérifier si la réponse est correcte
    if (!response.ok) {
        throw new Error("Une erreur est survenue avec l'API");
    }

    // DELETE ne retourne pas de données
    if (method === "DELETE") {
        return true;
    }

    return await response.json();
}


// 2. Récupérer les Pokémon avec recherche, filtre et tri
export async function getCreatures(params = {}) {

    const searchParams = new URLSearchParams();

    if (params.type && params.type !== "all") {
        searchParams.append("type", params.type);
    }

    if (params.q) {
        searchParams.append("q", params.q);
    }

    if (params.sort) {
        searchParams.append("sort", params.sort);
    }

    if (params.order) {
        searchParams.append("order", params.order);
    }

    const query = searchParams.toString();

    const route = query
        ? `/creatures?${query}`
        : "/creatures";

    return await request("GET", route);
}


// 3. Récupérer un seul Pokémon par son ID
export async function getCreature(id) {
    return await request("GET", `/creatures/${id}`);
}


// 4. Ajouter un Pokémon
export async function createCreature(creature) {
    return await request("POST", "/creatures", creature);
}


// 5. Modifier un Pokémon
export async function updateCreature(id, creature) {
    return await request("PUT", `/creatures/${id}`, creature);
}


// 6. Supprimer un Pokémon
export async function deleteCreature(id) {
    return await request("DELETE", `/creatures/${id}`);
}
