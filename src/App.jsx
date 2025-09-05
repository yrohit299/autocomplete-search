import './App.css'
import Search from './components/Search/Search'

function App() {
  const fetchSuggestions = async (query) => {
    try {
      const response = await fetch('https://dummyjson.com/recipes/search?q=' + query)
      const data = await response.json()
      return data
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <h1>Autocomplete Search</h1>
      <Search 
        placeholder="Search..."
        fetchSuggestions={fetchSuggestions}
        dataKey="name"
        onChange={(e) => console.log(e.target.value)}
      />
    </>
  )
}

export default App
