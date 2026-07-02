import { describe, expect, it } from 'vitest';
import {
  resumeExperienceItems,
  resumeFeaturedProjects,
  resumeHighlights,
  resumePdf,
  resumeProfile,
  resumeSkillGroups,
} from './resume';

describe('resumeProfile', () => {
  it('包含公开简历必要信息', () => {
    expect(resumeProfile.name).toBeTruthy();
    expect(resumeProfile.role).toBeTruthy();
    expect(resumeProfile.summary).toBeTruthy();
    expect(resumeProfile.email).toContain('@');
    expect(resumeProfile.github).toContain('github.com');
  });
});

describe('resumePdf', () => {
  it('PDF 未准备好时不标记为可下载', () => {
    expect(resumePdf.href).toMatch(/^\/media\/resume\/.+\.pdf$/);
    expect(resumePdf.available).toBe(false);
  });
});

describe('resume content sections', () => {
  it('包含亮点、项目、经历和技能', () => {
    expect(resumeHighlights.length).toBeGreaterThan(0);
    expect(resumeFeaturedProjects.length).toBeGreaterThan(0);
    expect(resumeExperienceItems.length).toBeGreaterThan(0);
    expect(resumeSkillGroups.length).toBeGreaterThan(0);
  });

  it('精选项目链接指向项目详情页', () => {
    resumeFeaturedProjects.forEach((project) => {
      expect(project.href).toBe(`/apps/${project.slug}`);
      expect(project.tech.length).toBeGreaterThan(0);
    });
  });
});
