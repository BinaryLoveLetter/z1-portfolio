import { describe, it, expect } from 'vitest';
import { experiences } from './experiences';

describe('experiences', () => {
  it('至少有 1 条经历', () => {
    expect(experiences.length).toBeGreaterThanOrEqual(1);
  });

  it('每条经历包含必要字段', () => {
    experiences.forEach((e) => {
      expect(e.year).toBeTruthy();
      expect(e.title).toBeTruthy();
      expect(e.company).toBeTruthy();
      expect(e.description).toBeTruthy();
      expect(Array.isArray(e.achievements)).toBe(true);
      expect(Array.isArray(e.skills)).toBe(true);
    });
  });
});
