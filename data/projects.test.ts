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

  it('项目 slug 不重复', () => {
    const slugs = allProjects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('每个项目的详情链接和 slug 一致', () => {
    allProjects.forEach((project) => {
      expect(project.links.detail).toBe(`/apps/${project.slug}`);
    });
  });

  it('项目轮播图路径有效，并包含封面图', () => {
    allProjects
      .filter((project) => project.gallery?.length)
      .forEach((project) => {
        expect(project.gallery).toContain(project.image);
        project.gallery?.forEach((image) => {
          expect(image).toMatch(/^(\/|https:\/\/)/);
        });
      });
  });

  it('未上线项目有候补联系入口', () => {
    allProjects
      .filter((project) => !project.links.live)
      .forEach((project) => {
        expect(project.links.waitlist).toBeDefined();
        expect(project.links.waitlist).toMatch(/^#[a-z0-9-]+$/);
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
