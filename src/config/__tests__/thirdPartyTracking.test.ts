import { describe, it, expect } from 'vitest';
import {
  parseTrackingIds,
  isTrackingEnabled,
  metaPixelInitScript,
} from '../thirdPartyTracking';

describe('parseTrackingIds', () => {
  it('accepts a numeric Meta Pixel id and a G- measurement id', () => {
    expect(parseTrackingIds({ metaPixelId: '1234567890', gaMeasurementId: 'G-AB12CD34' })).toEqual({
      metaPixelId: '1234567890',
      gaMeasurementId: 'G-AB12CD34',
    });
  });

  it('trims surrounding whitespace', () => {
    expect(parseTrackingIds({ metaPixelId: ' 123 ', gaMeasurementId: ' G-XYZ ' })).toEqual({
      metaPixelId: '123',
      gaMeasurementId: 'G-XYZ',
    });
  });

  it('drops missing or empty ids', () => {
    expect(parseTrackingIds({ metaPixelId: undefined, gaMeasurementId: '' })).toEqual({});
  });

  it('drops malformed ids instead of throwing', () => {
    expect(parseTrackingIds({ metaPixelId: 'abc123', gaMeasurementId: 'UA-123-1' })).toEqual({});
  });

  it('rejects ids that could break out of the inline script', () => {
    expect(parseTrackingIds({ metaPixelId: "1');alert(1);('" })).toEqual({});
  });
});

describe('isTrackingEnabled', () => {
  it('is false with no ids', () => {
    expect(isTrackingEnabled({})).toBe(false);
  });

  it('is true with either id', () => {
    expect(isTrackingEnabled({ metaPixelId: '1' })).toBe(true);
    expect(isTrackingEnabled({ gaMeasurementId: 'G-1' })).toBe(true);
  });
});

describe('metaPixelInitScript', () => {
  it('loads fbevents.js, inits the pixel id and tracks the first PageView', () => {
    const script = metaPixelInitScript('555');
    expect(script).toContain('https://connect.facebook.net/en_US/fbevents.js');
    expect(script).toContain("fbq('init','555')");
    expect(script).toContain("fbq('track','PageView')");
  });
});
