export type NavTab = 'collection' | 'decks' | 'generator' | 'export';

export type ManaColor = 'W' | 'U' | 'B' | 'R' | 'G';

export type CardReviewStatus = 'ready' | 'needs_review' | 'not_found';

export interface DemoCard {
  id: string;
  name: string;
  quantity: number;
  setCode: string;
  lang: string;
  colors: ManaColor[];
  manaCost: string;
  cmc: number;
  typeLine: string;
  status: CardReviewStatus;
}
