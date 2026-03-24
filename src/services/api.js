export async function getPokemons(limit = 151, offset = 0) {
  try {
    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
    );
    const data = await res.json();
    return data.results;
  } catch (err) {
    console.error("Erro ao buscar pokémons:", err);
    return [];
  }
}
