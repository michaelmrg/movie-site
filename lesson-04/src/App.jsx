import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import MovieList from "./components/MovieList.jsx";
import { movies } from "./components/data/movies.js";
import { useState } from "react";

function App() {
   const [onlyAvailable, setOnlyAvailable] = useState(false);

  const topRated = movies.filter(movie => movie.rating >= 8.7);
  const genreAnimation = movies.filter(movie => movie.genre === "Animation");
  const length100 = movies.filter(movie => movie.duration <= 100)
  const shownMovies = onlyAvailable
    ? movies.filter(movie => movie.available)
    : movies;

  function toggleAvailable() {
    setOnlyAvailable(!onlyAvailable);
  }
    return (
    <>
      <Header />
      <main className="page container">
        <section className="page__intro">
          <h1>הקטלוג</h1>
          <p>סרטים שכדאי לראות — הישנים הטובים והחדשים.</p>
        </section>
        <MovieList title={`הכי מדורגים (${topRated.length})`} movies={topRated} />
        <div className="toolbar">
          <button
            className={onlyAvailable ? "btn btn--active" : "btn"}
            onClick={toggleAvailable}
          >
            רק זמינים לצפייה
          </button>
        </div>
        <MovieList title={`כל הסרטים (${movies.length})`} movies={shownMovies} />
        <MovieList title={`אנימציה (${genreAnimation.length})`} movies={genreAnimation} />
      <MovieList title={`קצרים — עד 100 דקות (${length100.length})`} movies={length100} />
      </main>
      <Footer />
    </>
  );
}

export default App;
