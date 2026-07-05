import { describe, expect, it } from 'vitest';
import { chirenguanShengBook } from '@/data/chirenguanSheng';
import { allCreations } from '@/data/creations';
import { allProjects } from '@/data/projects';
import { siteConfig } from '@/data/site';
import sitemap from './sitemap';

describe('sitemap', () => {
  it('包含首页、简历页、项目详情页和创作详情页', () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toContain(siteConfig.url);
    expect(urls).toContain(`${siteConfig.url}/resume`);

    allProjects.forEach((project) => {
      expect(urls).toContain(`${siteConfig.url}/apps/${project.slug}`);
    });

    allCreations
      .filter((creation) => creation.kind !== 'resume')
      .forEach((creation) => {
        expect(urls).toContain(`${siteConfig.url}${creation.links.detail}`);
      });

    expect(urls).not.toContain(`${siteConfig.url}/creations/resume`);
    expect(urls).toContain(
      `${siteConfig.url}${chirenguanShengBook.readPath}/kai-pian-dao-bu-zai-shou-shang`
    );
    expect(urls).toContain(
      `${siteConfig.url}${chirenguanShengBook.readPath}/quan-shu-wei-zhang-wan-wu-jie-shi-shuang-ren`
    );
  });
});
