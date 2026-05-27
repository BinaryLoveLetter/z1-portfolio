import { describe, it, expect } from 'vitest';
import { projectCategories, allProjects, getProjectBySlug } from './projects';

describe('projectCategories', () => {
  it('至少有 2 个分类', () => {
    expect(projectCategories.length).toBeGreaterThanOrEqual(2);
  });

  it('每个分类包含必要字段', () => {
    projectCategories.forEach((cat) => {
      expect(cat).toHaveProperty('key');
      expect(cat).toHaveProperty('label');
      expect(cat).toHaveProperty('projects');
      expect(cat.projects.length).toBeGreaterThan(0);
    });
  });
});

describe('allProjects', () => {
  it('包含所有分类的项目', () => {
    const totalFromCategories = projectCategories.reduce(
      (sum, cat) => sum + cat.projects.length,
      0
    );
    expect(allProjects.length).toBe(totalFromCategories);
  });

  it('每个项目有有效的 slug', () => {
    allProjects.forEach((project) => {
      expect(project.slug).toMatch(/^[a-z0-9-]+$/);
    });
  });

  it('每个项目有 links.detail', () => {
    allProjects.forEach((project) => {
      expect(project.links.detail).toBeDefined();
      expect(project.links.detail).toContain('/apps/');
    });
  });
});

describe('getProjectBySlug', () => {
  it('返回存在的项目', () => {
    const project = getProjectBySlug('writ');
    expect(project).toBeDefined();
    expect(project?.title).toBe('Writ 写作工具');
  });

  it('返回 undefined 对于不存在的 slug', () => {
    const project = getProjectBySlug('nonexistent');
    expect(project).toBeUndefined();
  });
});
