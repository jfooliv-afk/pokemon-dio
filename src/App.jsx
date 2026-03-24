
import { useEffect, useState } from "react";
import { getPokemons } from "./services/api";
import PokemonCard from "./components/PokemonCard";
import "./App.scss";

function App() {
  const PAGE_SIZE = 10;
  const MAX_GEN1 = 151;

  const [allList, setAllList] = useState([]);
  const [pokemons, setPokemons] = useState([]);
  const [pageIndex, setPageIndex] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadList() {
      try {
        const list = await getPokemons(MAX_GEN1, 0);
        setAllList(Array.isArray(list) ? list.slice(0, MAX_GEN1) : []);
      } catch (err) {
        console.error("Erro ao buscar lista:", err);
      }
    }
    loadList();
  }, []);

  useEffect(() => {
    async function loadPage(page) {
      if (!allList.length) return;
      setLoading(true);

      const start = page * PAGE_SIZE;
      const end = Math.min(start + PAGE_SIZE, MAX_GEN1);
      const pageSlice = allList.slice(start, end);

      try {
        const detailed = await Promise.all(
          pageSlice.map(async (p) => {
            try {
              const res = await fetch(p.url);
              const info = await res.json();
              return {
                id: info.id,
                name: info.name,
                image: info.sprites?.front_default ?? null,
                type: info.types?.[0]?.type?.name ?? "unknown",
                stats: {
                  hp: info.stats?.[0]?.base_stat ?? 0,
                  attack: info.stats?.[1]?.base_stat ?? 0,
                  defense: info.stats?.[2]?.base_stat ?? 0
                }
              };
            } catch {
              return null;
            }
          })
        );
        setPokemons(detailed.filter(Boolean));
      } finally {
        setLoading(false);
      }
    }

    loadPage(pageIndex);
  }, [pageIndex, allList]);

  const maxPage = Math.ceil(MAX_GEN1 / PAGE_SIZE) - 1;

  return (
    <div className="app-container">
      <h1 className="app-title">Pokédex DIO</h1>

      <div className="pokemon-grid">
        {loading && allList.length === 0 ? (
          <div className="loading">Carregando lista...</div>
        ) : pokemons.length === 0 ? (
          <div className="loading">Nenhum Pokémon encontrado.</div>
        ) : (
          pokemons.map((p) => (
            <PokemonCard
              key={p.id}
              name={p.name}
              image={p.image}
              type={p.type}
              stats={p.stats}
            />
          ))
        )}
      </div>

      <div className="pagination">
        <button
          onClick={() => setPageIndex((prev) => Math.max(prev - 1, 0))}
          disabled={pageIndex === 0}
        >
          Anterior
        </button>

        <button
          onClick={() => setPageIndex((prev) => Math.min(prev + 1, maxPage))}
          disabled={pageIndex >= maxPage}
        >
          Próxima
        </button>

        <span className="page-info">
          Página <strong>{pageIndex + 1}</strong> de <strong>{maxPage + 1}</strong>
        </span>
      </div>
    </div>
  );
}

export default App;
