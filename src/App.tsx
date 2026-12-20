import { useState } from 'react';
import demoCollection from './data/demoCollection.json';
import type { DemoCard, NavTab } from './types/mtg';
import { BottomNav } from './components/BottomNav';
import { MobileDrawer } from './components/MobileDrawer';
import { CollectionView } from './views/CollectionView';
import { DecksView } from './views/DecksView';
import { GeneratorView } from './views/GeneratorView';
import { ExportView } from './views/ExportView';

const DEMO_CARDS = demoCollection as ReadonlyArray<DemoCard>;

const TAB_TITLES: Record<NavTab, string> = {
  collection: 'Collection',
  decks: 'Decks',
  generator: 'Générateur',
  export: 'Export',
};

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('collection');
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            ◆
          </span>
          <h1 className="brand-title">{TAB_TITLES[activeTab]}</h1>
        </div>
        <span className="env-badge">IndexedDB · Static</span>
      </header>

      <main className="app-main">
        {activeTab === 'collection' && (
          <CollectionView
            cards={DEMO_CARDS}
            onOpenInspect={() => setDrawerOpen(true)}
          />
        )}
        {activeTab === 'decks' && <DecksView />}
        {activeTab === 'generator' && <GeneratorView />}
        {activeTab === 'export' && <ExportView />}
      </main>

      <BottomNav activeTab={activeTab} onChange={setActiveTab} />

      <MobileDrawer
        open={drawerOpen}
        title="Jeu de démo local"
        onClose={() => setDrawerOpen(false)}
      >
        <ul className="demo-list">
          {DEMO_CARDS.map((card) => (
            <li key={card.id} className="demo-row">
              <div>
                <strong>{card.name}</strong>
                <div className="demo-meta">
                  {card.setCode.toUpperCase()} · {card.lang.toUpperCase()} ·{' '}
                  {card.typeLine}
                </div>
              </div>
              <span className="qty-badge">×{card.quantity}</span>
            </li>
          ))}
        </ul>
      </MobileDrawer>
    </div>
  );
}
