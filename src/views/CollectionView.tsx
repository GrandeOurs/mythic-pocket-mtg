import type { DemoCard } from '../types/mtg';

interface CollectionViewProps {
  cards: ReadonlyArray<DemoCard>;
  onOpenInspect: () => void;
}

export function CollectionView({ cards, onOpenInspect }: CollectionViewProps) {
  const totalCopies = cards.reduce((acc, c) => acc + c.quantity, 0);

  return (
    <section className="view-panel" aria-label="Collection">
      <div className="compact-toolbar">
        <span className="pill">
          {cards.length} entrées · {totalCopies} cartes
        </span>
        <button type="button" className="btn-ghost" onClick={onOpenInspect}>
          Aperçu démo
        </button>
      </div>
      <div className="empty-state">
        <p className="empty-title">Sas Collection prêt</p>
        <p className="empty-sub">
          L’import CSV/TXT et le sas de validation arrivent aux étapes 2 et 3.
        </p>
      </div>
    </section>
  );
}
