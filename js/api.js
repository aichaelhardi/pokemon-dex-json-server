
const API_URL = "http://localhost:3000";

// communiquer avec api
export async function request(method, route, body = null) {

    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }
    };

   
    if (body !== null) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(`${API_URL}${route}`, options);

    
    if (!response.ok) {
        throw new Error("Une erreur est survenue avec l'API");
    }

    
    if (method === "DELETE") {
        return true;
    }

    return await response.json();
}


// recherche, filtre et tri des pokemons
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


//  Récupérer  Pokemon par son ID
export async function getCreature(id) {
    return await request("GET", `/creatures/${id}`);
}


//  Ajouter Pokémon
export async function createCreature(creature) {
    return await request("POST", "/creatures", creature);
}


// Modifier Pokémon
export async function updateCreature(id, creature) {

    const idEncode = encodeURIComponent(id);

    return await request("PUT", `/creatures/${idEncode}`, creature);
}


// Supprimer Pokémon
export async function deleteCreature(id) {

    const idEncode = encodeURIComponent(id);

    return await request("DELETE", `/creatures/${idEncode}`);
}

