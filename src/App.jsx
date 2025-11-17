import { useEffect } from "react";
import Header from "./components/header";
import Intro from "./components/intro";
import MoviesList from "./components/MoviesList";
import Preferences from "./components/Preferences";
import { movies, preferences } from "./data/movies";
import "./styles.css";

export default function App() {
  useEffect(() => {
    document.title = "Favorite Movies Showcase";
  }, []);

  return (
    <main className="container">
      <Header />
      <Intro />
      <MoviesList movies={movies} />
      <Preferences prefs={preferences} />
      <footer className="footer">
        <small>
          Built with React + Vite • Customize <code>src/data/movies.js</code> to make it yours.
        </small>
      </footer>
    </main>
  );
}
