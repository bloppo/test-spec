import { getCachedContent, getContentByType } from '../../src/features/legal/utils/contentLoader';

describe('Unit: legal content loader', () => {
  it('extracts title and raw content for ToS markdown', () => {
    const content = getContentByType('tos');

    expect(content.title).toBe('Terms of Service');
    expect(content.raw).toContain('Acceptance of Terms');
    expect(content.html).toContain('# Terms of Service');
  });

  it('returns cached content for repeated requests', async () => {
    const first = await getCachedContent('privacy');
    const second = await getCachedContent('privacy');

    expect(first).toBe(second);
    expect(second.title).toBe('Privacy Policy');
  });
});

