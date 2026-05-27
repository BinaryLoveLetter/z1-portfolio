import { describe, it, expect } from 'vitest';
import { testimonials } from './testimonials';

describe('testimonials', () => {
  it('至少有 1 条评价', () => {
    expect(testimonials.length).toBeGreaterThanOrEqual(1);
  });

  it('每条评价包含必要字段', () => {
    testimonials.forEach((t) => {
      expect(t.name).toBeTruthy();
      expect(t.role).toBeTruthy();
      expect(t.company).toBeTruthy();
      expect(t.content).toBeTruthy();
      expect(t.rating).toBeGreaterThanOrEqual(1);
      expect(t.rating).toBeLessThanOrEqual(5);
    });
  });

  it('avatar 是可选的', () => {
    testimonials.forEach((t) => {
      if (t.avatar !== undefined) {
        expect(typeof t.avatar).toBe('string');
      }
    });
  });
});
