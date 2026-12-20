export function DecksView() {
  return (
    <section className="view-panel" aria-label="Decks">
      <div className="compact-toolbar">
        <span className="pill">0 deck</span>
        <span className="pill pill-muted">60 · Modern · EDH</span>
      </div>
      <div className="empty-state">
        <p className="empty-title">Gestionnaire de decks</p>
        <p className="empty-sub">
          CRUD, disponibilité vs bibliothèque et decks de champions à l’étape 4.
        </p>
      </div>
    </section>
  );
}
