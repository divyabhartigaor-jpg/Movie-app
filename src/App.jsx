import { useState, useEffect } from "react";
import "./App.css";
import MovieCard from "./MovieCard.jsx";

const API_URL='http://www.omdbapi.com/?apikey=b169cf0'

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const searchMovie = async (title)=>{
    setIsLoading(true);
    const response = await fetch(`${API_URL}&s=${title}`);
    const data = await response.json();

    setMovies(data.Search);
    setIsLoading(false);
  
  };

  useEffect(() => {
    searchMovie("Batman");
  }, []);
  
  return (
    <>
      <div className="app">
        <h1>MovieWorld</h1>

        <div className="search">
          <input placeholder="Search for movies"
          value={searchTerm}
          onChange={(e)=>setSearchTerm(e.target.value)}/>

        <div
          className="search-btn"
          onClick={() => searchMovie(searchTerm)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        </div>

        {isLoading ? (
          <div className="loading">
            <h2>Loading...</h2>
          </div>
        ) : movies?.length > 0 ? (
          <div className="container">
            {movies.map((movie) => (
              <MovieCard movie={movie} key={movie.imdbID} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h2>No movies found</h2>
          </div>
        )}
      </div>
    </>
  )
}

export default App