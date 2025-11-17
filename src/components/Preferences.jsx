export default function Preferences({ prefs }) {
  return (
    <section className="section">
      <h2>My Movie Preferences</h2>
      <ul className="prefs">
        <li>
          <strong>Favorite Genres:</strong> {prefs.favoriteGenres.join(", ")}
        </li>
        <li>
          <strong>Favorite Director/Actor:</strong> {prefs.favoriteCreator}
        </li>
        <li>
          <strong>How Often I Watch:</strong> {prefs.watchFrequency}
        </li>
      </ul>
    </section>
  );
}
