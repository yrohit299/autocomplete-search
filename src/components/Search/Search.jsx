import React, { useState, useEffect } from "react";

const Search = ({
  placeholder,
  fetchSuggestions,
  dataKey,
  onChange,
  onBlur,
  onFocus,
}) => {
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setInputValue(e.target.value);
    onChange && onChange(e);
  };

  const getSuggestions = async (query) => {
    setLoading(true)
    try {
      const result = await fetchSuggestions(query);
      setSuggestions(result.recipes);
    } catch (error) {
      setError(error);
    } finally{
        setLoading(false)
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
        getSuggestions(inputValue)
    }, 300);
  
    return () => {
      clearTimeout(timer)
    }
  }, [inputValue])
  


  
  console.log(suggestions);
  
  return (
    <div className="container">
      <input
        type="text"
        placeholder={placeholder}
        value={inputValue}
        onChange={handleChange}
        onBlur={onBlur}
        onFocus={onFocus}
      />

      {error && <p className="error">{error}</p>}
      {loading && <p className="loading">loading...</p>}
      {suggestions?.length > 0 && (
        <ul className="suggestion-list">
          {suggestions.map((item) => (
            <li className="suggestion-item" key={item[dataKey]} onClick={() => setInputValue(item[dataKey])}>
              {item.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Search;
