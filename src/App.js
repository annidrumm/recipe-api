import React, { useEffect, useState } from 'react';
import Recipe from './Recipe';
import './App.css';

const App = () => {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState('salad');
  const [query, setQuery] = useState({ term: 'salad' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const getRecipes = async () => {
      setLoading(true);
      setError('');
      setRecipes([]);
      try {
        const url = query.term
          ? `https://dummyjson.com/recipes/search?q=${encodeURIComponent(query.term)}`
          : 'https://dummyjson.com/recipes?limit=0';
        const response = await fetch(url);
        if (!response.ok) throw new Error(`API error: ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data.recipes)) throw new Error('Invalid API response');
        if (active) setRecipes(data.recipes);
      } catch (error) {
        if (active) setError('Could not load recipes. Please try searching again.');
      } finally {
        if (active) setLoading(false);
      }
    };
    getRecipes();
    return () => { active = false; };
  }, [query]);

  const getSearch = event => {
    event.preventDefault();
    setQuery({ term: search.trim() });
  };

  const resultTitle = query.term
    ? `${query.term.charAt(0).toUpperCase()}${query.term.slice(1)} recipes`
    : 'All recipes';

  return (
    <div className="App">
      <header className="site-header page-width">
        <a className="wordmark" href="./">
          <span className="leaf-mark" aria-hidden="true" />
          Recipe Search
        </a>
        <a className="github-link" href="https://github.com/annidrumm/recipe-api" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
      </header>

      <main className="page-width">
        <section className="hero" aria-labelledby="page-title">
          <h1 id="page-title">Find your next<br className="hero-break" /> favorite recipe.</h1>
          <p>Fresh ideas for every day.</p>
          <form onSubmit={getSearch} className="search-form" role="search">
            <div className="search-field">
              <span className="search-icon" aria-hidden="true" />
              <input aria-label="Search recipes" placeholder="Salad, pasta, chicken…" className="search-bar" type="search" value={search} onChange={event => setSearch(event.target.value)} />
            </div>
            <button className="search-button" type="submit">Search</button>
          </form>
        </section>

        <section className="results" aria-labelledby="results-title" aria-busy={loading}>
          <div className="results-heading">
            <h2 id="results-title">{resultTitle}</h2>
            {!loading && !error && <span className="recipe-count" aria-live="polite">{recipes.length} {recipes.length === 1 ? 'recipe' : 'recipes'}</span>}
          </div>
          {loading && <p className="result-message" role="status">Loading recipes…</p>}
          {error && <p className="result-message" role="alert">{error}</p>}
          {!loading && !error && recipes.length === 0 && <p className="result-message" role="status">No recipes found. Try a different search.</p>}
          <div className="recipes">
            {recipes.map(recipe => (
              <Recipe key={recipe.id} id={recipe.id} title={recipe.name} ingredients={recipe.ingredients} calories={recipe.caloriesPerServing} image={recipe.image}
                minutes={recipe.prepTimeMinutes + recipe.cookTimeMinutes} difficulty={recipe.difficulty} servings={recipe.servings} tags={recipe.tags} />
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        Recipe data by <a href="https://dummyjson.com/docs/recipes" target="_blank" rel="noopener noreferrer">DummyJSON</a>
      </footer>
    </div>
  );
};

export default App;
