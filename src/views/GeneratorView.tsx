export function GeneratorView() {
  return (
    <section className="view-panel" aria-label="Générateur">
      <div className="compact-toolbar">
        <span className="pill">Scoring local</span>
        <span className="pill pill-muted">Hors ligne</span>
      </div>
      <div className="empty-state">
        <p className="empty-title">Générateur de decks</p>
        <p className="empty-sub">
          Courbe, couleurs et périmètre (total / hors decks) à l’étape 5.
        </p>
      </div>
    </section>
  );
}
