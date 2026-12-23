import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { GameFooter } from '../GameFooter';
import { trackConversion } from '../../../services/analytics/conversions';

const submitGuess = vi.fn();
const storeState: Record<string, unknown> = {
  gameStatus: 'playing',
  mistakes: 0,
  selectedItemIds: ['a', 'b', 'c', 'd'],
  notification: null,
  submitGuess,
  shuffleItems: vi.fn(),
  deselectAll: vi.fn(),
};

vi.mock('../../../store/gameStore', () => ({
  boardKey: (genre: string, date: string) => `${genre}:${date}`,
  useGameStore: (_key: string, selector: (s: Record<string, unknown>) => unknown) =>
    selector(storeState),
}));
vi.mock('../../../providers/useToast', () => ({ useToast: () => ({ showInfo: vi.fn() }) }));
vi.mock('../../../services/analytics/conversions', () => ({ trackConversion: vi.fn() }));

describe('GameFooter submit', () => {
  beforeEach(() => vi.clearAllMocks());

  it('submits the guess and records a guess_submitted conversion for the genre', async () => {
    render(<GameFooter genre="music" puzzleDate="2026-12-23" />);
    await userEvent.setup().click(screen.getByRole('button', { name: 'Submit guess' }));
    expect(submitGuess).toHaveBeenCalledTimes(1);
    expect(trackConversion).toHaveBeenCalledWith('guess_submitted', { genre: 'music' });
  });
});
