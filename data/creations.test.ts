import { describe, it, expect } from 'vitest';
import { allCreations, creationCategories, getCreationBySlug } from './creations';

describe('creationCategories', () => {
  it('包含四类创作入口', () => {
    expect(creationCategories.map((category) => category.key)).toEqual([
      'images',
      'books',
      'videos',
      'resume',
    ]);
  });

  it('每个分类包含必要字段和至少一个创作项', () => {
    creationCategories.forEach((category) => {
      expect(category.key).toMatch(/^[a-z0-9-]+$/);
      expect(category.label).toBeTruthy();
      expect(category.badge).toBeTruthy();
      expect(category.description).toBeTruthy();
      expect(category.creations.length).toBeGreaterThan(0);
    });
  });
});

describe('allCreations', () => {
  it('包含所有分类的创作项', () => {
    const totalFromCategories = creationCategories.reduce(
      (sum, category) => sum + category.creations.length,
      0
    );

    expect(allCreations.length).toBe(totalFromCategories);
  });

  it('每个创作项有有效的 slug 和详情链接', () => {
    allCreations.forEach((creation) => {
      expect(creation.slug).toMatch(/^[a-z0-9-]+$/);
      expect(creation.links.detail).toMatch(/^\/[a-z0-9/-]+$/);
      expect(creation.links.detail).toContain(creation.slug);
    });
  });

  it('创作项 slug 不重复', () => {
    const slugs = allCreations.map((creation) => creation.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('每个创作项包含必要展示字段', () => {
    allCreations.forEach((creation) => {
      expect(creation.title).toBeTruthy();
      expect(creation.subtitle).toBeTruthy();
      expect(creation.description).toBeTruthy();
      expect(creation.tags.length).toBeGreaterThan(0);
      expect(['image', 'book', 'video', 'resume']).toContain(creation.kind);
      expect(['published', 'draft', 'featured']).toContain(creation.status);
    });
  });

  it('图片类型至少包含封面或图集', () => {
    allCreations
      .filter((creation) => creation.kind === 'image')
      .forEach((creation) => {
        expect(Boolean(creation.coverImage || creation.gallery?.length)).toBe(true);
      });
  });

  it('书、视频和简历类型有封面图，便于首页展示', () => {
    allCreations
      .filter((creation) => creation.kind !== 'image')
      .forEach((creation) => {
        expect(creation.coverImage).toBeTruthy();
      });
  });
});

describe('getCreationBySlug', () => {
  it('返回存在的创作项', () => {
    const creation = getCreationBySlug('resume');

    expect(creation).toBeDefined();
    expect(creation?.title).toBe('个人简历');
  });

  it('返回 undefined 对于不存在的 slug', () => {
    const creation = getCreationBySlug('nonexistent');

    expect(creation).toBeUndefined();
  });
});
