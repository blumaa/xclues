import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render } from '@testing-library/react';

const pathname = { current: '/' };

vi.mock('next/navigation', () => ({
  usePathname: () => pathname.current,
}));

vi.mock('next/script', () => ({
  default: ({ id, children }: { id: string; children?: string }) => (
    <script data-testid={id}>{children}</script>
  ),
}));

vi.mock('@next/third-parties/google', () => ({
  GoogleAnalytics: ({ gaId }: { gaId: string }) => <script data-testid="ga4" data-ga-id={gaId} />,
}));

import { ThirdPartyTracking } from '../ThirdPartyTracking';

describe('ThirdPartyTracking', () => {
  it('renders nothing when no ids are configured', () => {
    const { container } = render(<ThirdPartyTracking ids={{}} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders the Meta Pixel init script for a pixel id', () => {
    const { getByTestId, queryByTestId } = render(<ThirdPartyTracking ids={{ metaPixelId: '42' }} />);
    expect(getByTestId('meta-pixel').textContent).toContain("fbq('init','42')");
    expect(queryByTestId('ga4')).toBeNull();
  });

  it('renders GA4 for a measurement id', () => {
    const { getByTestId, queryByTestId } = render(
      <ThirdPartyTracking ids={{ gaMeasurementId: 'G-TEST' }} />,
    );
    expect(getByTestId('ga4').getAttribute('data-ga-id')).toBe('G-TEST');
    expect(queryByTestId('meta-pixel')).toBeNull();
  });
});

describe('ThirdPartyTracking Meta PageView on client navigation', () => {
  const fbq = vi.fn();

  beforeEach(() => {
    pathname.current = '/';
    fbq.mockReset();
    (window as unknown as { fbq?: typeof fbq }).fbq = fbq;
  });

  afterEach(() => {
    delete (window as unknown as { fbq?: typeof fbq }).fbq;
  });

  it('does not double-count the first page (the init script already tracked it)', () => {
    render(<ThirdPartyTracking ids={{ metaPixelId: '42' }} />);
    expect(fbq).not.toHaveBeenCalled();
  });

  it('tracks a PageView when the route changes', () => {
    const { rerender } = render(<ThirdPartyTracking ids={{ metaPixelId: '42' }} />);
    pathname.current = '/archive';
    rerender(<ThirdPartyTracking ids={{ metaPixelId: '42' }} />);
    expect(fbq).toHaveBeenCalledWith('track', 'PageView');
  });

  it('does nothing on navigation when fbq has not loaded', () => {
    delete (window as unknown as { fbq?: typeof fbq }).fbq;
    const { rerender } = render(<ThirdPartyTracking ids={{ metaPixelId: '42' }} />);
    pathname.current = '/archive';
    expect(() => rerender(<ThirdPartyTracking ids={{ metaPixelId: '42' }} />)).not.toThrow();
  });
});
