import { describe, it, expect, vi, afterEach } from 'vitest';
import { trackConversion } from '../conversions';

type Win = Window & { fbq?: unknown; gtag?: unknown };
const win = window as Win;

afterEach(() => {
  delete win.fbq;
  delete win.gtag;
});

describe('trackConversion', () => {
  it('sends a Meta custom event and a GA4 event for a guess submit', () => {
    win.fbq = vi.fn();
    win.gtag = vi.fn();
    trackConversion('guess_submitted', { genre: 'films' });
    expect(win.fbq).toHaveBeenCalledWith('trackCustom', 'GuessSubmitted', { genre: 'films' });
    expect(win.gtag).toHaveBeenCalledWith('event', 'guess_submitted', { genre: 'films' });
  });

  it('sends a genre select event to both trackers', () => {
    win.fbq = vi.fn();
    win.gtag = vi.fn();
    trackConversion('genre_selected', { genre: 'music' });
    expect(win.fbq).toHaveBeenCalledWith('trackCustom', 'GenreSelected', { genre: 'music' });
    expect(win.gtag).toHaveBeenCalledWith('event', 'genre_selected', { genre: 'music' });
  });

  it('is a no-op when neither tracker loaded', () => {
    expect(() => trackConversion('guess_submitted', { genre: 'books' })).not.toThrow();
  });

  it('still reaches GA4 when only GA4 loaded', () => {
    win.gtag = vi.fn();
    trackConversion('guess_submitted', { genre: 'books' });
    expect(win.gtag).toHaveBeenCalledTimes(1);
  });
});
