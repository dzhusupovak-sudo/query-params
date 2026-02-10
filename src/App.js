import './App.css';
import { useState, useEffect } from 'react'
import { useDebounce } from './hooks';

function App() {
  
  const [query, setQuery] = useState('')
  const [products, setProducts] = useState([])
  const debouncedValue = useDebounce(query, 500)

  useEffect(() => {
     fetch(`https://dummyjson.com/products/search?q=${debouncedValue}`)
      .then(res => res.json())
      .then(data => setProducts(data.products))
      .catch(err => console.log(err))
  }, [debouncedValue])

  return (
    <div className="App">
      <input
        placeholder="Search products..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      {products.map(p => (
        <div key={p.id}>{p.title}</div>
      ))}
    </div>
  );
}

export default App;
