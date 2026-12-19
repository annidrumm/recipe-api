import React, { useEffect, useState } from 'react';
import Recipe from './Recipe'
import './App.css';

const App = () => {
  const [recipes, setRecipes] = useState([])
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState({ term: 'salad' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    const getRecipes = async () => {
      setLoading(true)
      setError('')
      setRecipes([])
      try {
        const url = query.term
          ? `https://dummyjson.com/recipes/search?q=${encodeURIComponent(query.term)}`
          : 'https://dummyjson.com/recipes'
        const response = await fetch(url)
        if (!response.ok) throw new Error(`API error: ${response.status}`)
        const data = await response.json()
        if (!Array.isArray(data.recipes)) throw new Error('Invalid API response')
        if (active) setRecipes(data.recipes)
      } catch (error) {
        if (active) {
          setError('Could not load recipes. Please try searching again.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }
    getRecipes()
    return () => { active = false }
  }, [query])

  const getSearch = e => {
    e.preventDefault()
    setQuery({ term: search.trim() })
    setSearch('')
  }

  return (
    <div className="App">
      <div className="subheadline" style={{margin:"15px"}}>
        <h1 style={{display:"inline"}}>Healthy and nutritious</h1>
        <h3 style={{fontSize:"2em", fontWeight:"bolder"}}>food recipes</h3>
      </div>
      <form onSubmit={getSearch} className="search-form">
        <input aria-label="Search recipes" placeholder="salad, pasta, chicken" className="search-bar" type="text" value={search} onChange={e => setSearch(e.target.value)} />
        <button className="search-button" type="submit">Search</button>
      </form>
      {loading && <p role="status" style={{textAlign:"center"}}>Loading recipes…</p>}
      {error && <p role="alert" style={{textAlign:"center"}}>{error}</p>}
      {!loading && !error && recipes.length === 0 && <p role="status" style={{textAlign:"center"}}>No recipes found. Try a different search.</p>}
      <div className="recipes">
        {recipes.map(recipe => (
          <Recipe key={recipe.id} title={recipe.name} ingredients={recipe.ingredients} calories={recipe.caloriesPerServing} image={recipe.image} tags={recipe.tags} />
        ))}
      </div>
    </div>
  );
}

export default App;
