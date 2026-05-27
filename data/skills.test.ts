import { describe, it, expect } from 'vitest';
import { skillGroups } from './skills';

describe('skillGroups', () => {
  it('至少有 2 个技能组', () => {
    expect(skillGroups.length).toBeGreaterThanOrEqual(2);
  });

  it('每个技能组包含有效项目', () => {
    skillGroups.forEach((group) => {
      expect(group.category).toBeTruthy();
      expect(group.items.length).toBeGreaterThan(0);
      group.items.forEach((skill) => {
        expect(skill.level).toBeGreaterThanOrEqual(0);
        expect(skill.level).toBeLessThanOrEqual(100);
        expect(skill.years).toBeGreaterThan(0);
      });
    });
  });
});
