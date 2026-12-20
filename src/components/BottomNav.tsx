import type { NavTab } from '../types/mtg';

interface BottomNavProps {
  activeTab: NavTab;
  onChange: (tab: NavTab) => void;
}

const NAV_ITEMS: ReadonlyArray<{ id: NavTab; label: string; glyph: string }> = [
  { id: 'collection', label: 'Collection', glyph: '◈' },
  { id: 'decks', label: 'Decks', glyph: '❖' },
  { id: 'generator', label: 'Générateur', glyph: '✦' },
  { id: 'export', label: 'Export', glyph: '⤓' },
];

export function BottomNav({ activeTab, onChange }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Navigation principale">
      {NAV_ITEMS.map((item) => {
        const active = item.id === activeTab;
        return (
          <button
            key={item.id}
            type="button"
            className={`nav-btn ${active ? 'is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
            onClick={() => onChange(item.id)}
          >
            <span className="nav-glyph" aria-hidden="true">
              {item.glyph}
            </span>
            <span className="nav-label">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
