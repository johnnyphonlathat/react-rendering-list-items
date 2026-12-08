import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        
        {movies.map((movie) => (
          <div key={movie.title} className="movie-card">

            <img
              src={movie.image}
              alt={movie.title}
              className="movie-poster"
            />

            <h2>{movie.title}</h2>

            <p>Year: {movie.year}</p>
            <p>Runtime: {movie.runtime}</p>
            <p>Director: {movie.director}</p>

            <div className="movie-genres">
              {movie.genres.map((genre) => (
                <span key={genre}>
                  {genre}
                </span>
              ))}
            </div>

            <p>IMDb Rating: {movie.imdbRating}</p>
            <p>IMDb Votes: {movie.imdbVotes}</p>

          </div>
        ))}

      </section>
    </div>
  );
}

export default App;
