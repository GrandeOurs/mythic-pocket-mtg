export function ExportView() {
  return (
    <section className="view-panel" aria-label="Export">
      <div className="compact-toolbar">
        <span className="pill">Planche tuilée</span>
        <span className="pill pill-muted">PNG / JPEG</span>
      </div>
      <div className="empty-state">
        <p className="empty-title">Export & Analyse</p>
        <p className="empty-sub">
          Diagnostic combo à l’étape 6, planche d’images téléchargeable à l’étape 7.
        </p>
      </div>
    </section>
  );
}
