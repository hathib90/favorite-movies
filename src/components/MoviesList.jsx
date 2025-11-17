import MovieCard from "./MovieCard";

export default function MoviesList({ movies }) {
  return (
    <section className="section">
      <h2>My Top Picks</h2>
      <div className="grid">
        {movies.map((m) => (
          <MovieCard key={m.title} {...m} />
        ))}
      </div>
    </section>
  );
}
