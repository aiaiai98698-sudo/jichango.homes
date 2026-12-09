import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type HeadConfig } from 'vitepress';

const siteConfigPath = path.resolve(process.cwd(), 'data/site-config.json');
const affiliatePath = path.resolve(process.cwd(), 'data/affiliate-links.json');

const siteConfig = JSON.parse(fs.readFileSync(siteConfigPath, 'utf-8'));
const affiliateData = JSON.parse(fs.readFileSync(affiliatePath, 'utf-8'));

const affiliateHosts = new Set<string>();
for (const item of affiliateData.items || []) {
  for (const rawUrl of [item.url, ...(item.alternateUrls || [])]) {
    if (!rawUrl) continue;
    try {
      affiliateHosts.add(new URL(rawUrl).hostname.toLowerCase());
    } catch {
      // ignore invalid URL
    }
  }
}

const DOMAIN = siteConfig.domain || 'https://jichango.homes';
const INDEXABLE = Boolean(siteConfig.indexable);

function toCanonicalPath(relativePath: string): string {
  if (relativePath === 'index.md') return '/';
  if (relativePath === '404.md') return '/404.html';
  if (relativePath.endsWith('/index.md')) {
    return '/' + relativePath.slice(0, -'index.md'.length);
  }
  return '/' + relativePath.replace(/\.md$/, '/');
}

const SECTION_LABEL: Record<string, string> = {
  recommend: '机场推荐',
  regions: '全球节点',
  reviews: '品牌评测',
  routes: '线路研究',
  pricing: '套餐价格',
  scenarios: '网络场景',
  clients: '客户端与教程',
  observatory: '网络观察',
  brands: '品牌大全',
  compare: '横向比较',
  knowledge: '网络知识库',
  tools: '消费决策工具',
  offers: '机场转达',
  help: '故障帮助',
  facts: '事实知识库',
  evidence: '实测证据中心',
  intel: '风险情报',
  methodology: '评测方法',
  'editorial-policy': '编辑原则',
  about: '关于机场O',
  disclosure: '商业披露',
  privacy: '隐私政策',
  terms: '使用条款',
  contact: '联系方式',
  changelog: '更新记录',
  sitemap: '网站地图'
};

export default defineConfig({
  lang: 'zh-CN',
  title: '机场O',
  titleTemplate: ':title',
  description: '机场O（JichangO）全球网络连接研究、O-Atlas 全球节点图谱、O-Route 网络线路研究与 34 家机场品牌深度评测门户。',
  cleanUrls: true,
  appearance: false,
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/brand/favicon.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: '机场O JichangO RSS', href: `${DOMAIN}/rss.xml` }],
    ['meta', { name: 'theme-color', content: '#164C4A' }],
    ...(process.env.SITE_VERIFY_GOOGLE ? [['meta', { name: 'google-site-verification', content: process.env.SITE_VERIFY_GOOGLE }] as HeadConfig] : []),
    ...(process.env.SITE_VERIFY_BING ? [['meta', { name: 'msvalidate.01', content: process.env.SITE_VERIFY_BING }] as HeadConfig] : []),
    ...(process.env.SITE_VERIFY_BAIDU ? [['meta', { name: 'baidu-site-verification', content: process.env.SITE_VERIFY_BAIDU }] as HeadConfig] : []),
    ...(process.env.SITE_VERIFY_SHENMA ? [['meta', { name: 'shenma-site-verification', content: process.env.SITE_VERIFY_SHENMA }] as HeadConfig] : [])
  ],
  markdown: {
    config(md) {
      const defaultLinkOpen =
        md.renderer.rules.link_open ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));

      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const hrefIndex = tokens[idx].attrIndex('href');
        if (hrefIndex >= 0) {
          const href = tokens[idx].attrs![hrefIndex][1];
          if (/^https?:\/\//i.test(href)) {
            let isOwn = false;
            let isAff = false;
            try {
              const host = new URL(href).hostname.toLowerCase();
              isOwn = host === 'jichango.homes' || host.endsWith('.jichango.homes');
              isAff = affiliateHosts.has(host);
            } catch {
              // ignore
            }
            if (!isOwn) {
              tokens[idx].attrSet('target', '_blank');
              tokens[idx].attrSet('rel', isAff ? 'nofollow sponsored noopener' : 'noopener noreferrer');
            }
          }
        }
        return defaultLinkOpen(tokens, idx, options, env, self);
      };
    }
  },
  transformHead({ pageData }) {
    const head: HeadConfig[] = [];
    const fm = pageData.frontmatter || {};
    const is404 = pageData.relativePath === '404.md' || pageData.isNotFound;
    const relPath = toCanonicalPath(pageData.relativePath);
    const canonical = `${DOMAIN}${relPath}`;
    const title = (fm.title as string) || pageData.title || '机场O｜全球节点与网络线路研究指南';
    const description =
      (fm.description as string) ||
      pageData.description ||
      '机场O（JichangO）提供全球节点图谱、IEPL/IPLC/BGP线路研究、34家品牌档案与24张实测截图证据。';

    const robotsContent = is404 ? 'noindex,nofollow' : INDEXABLE ? 'index,follow' : 'noindex,nofollow';
    head.push(['meta', { name: 'robots', content: robotsContent }]);

    if (!is404) {
      head.push(['link', { rel: 'canonical', href: canonical }]);
      head.push(['meta', { property: 'og:type', content: fm.schemaType === 'Article' || fm.schemaType === 'TechArticle' ? 'article' : 'website' }]);
      head.push(['meta', { property: 'og:locale', content: 'zh_CN' }]);
      head.push(['meta', { property: 'og:site_name', content: '机场O JichangO' }]);
      head.push(['meta', { property: 'og:title', content: title }]);
      head.push(['meta', { property: 'og:description', content: description }]);
      head.push(['meta', { property: 'og:url', content: canonical }]);
      head.push(['meta', { property: 'og:image', content: `${DOMAIN}/og/default-og.png` }]);
      head.push(['meta', { name: 'twitter:card', content: 'summary_large_image' }]);
      head.push(['meta', { name: 'twitter:title', content: title }]);
      head.push(['meta', { name: 'twitter:description', content: description }]);
      head.push(['meta', { name: 'twitter:image', content: `${DOMAIN}/og/default-og.png` }]);

      const datePub = String(fm.datePublished || siteConfig.lastUpdated || '2026-12-09').slice(0, 10);
      const dateMod = String(fm.dateModified || siteConfig.lastUpdated || '2026-12-09').slice(0, 10);
      const schemaType = (fm.schemaType as string) || (relPath === '/' ? 'CollectionPage' : 'WebPage');

      const parts = relPath.split('/').filter(Boolean);
      const breadcrumbItems: Array<Record<string, unknown>> = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${DOMAIN}/` }
      ];
      if (parts.length >= 1) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 2,
          name: SECTION_LABEL[parts[0]] || parts[0],
          item: `${DOMAIN}/${parts[0]}/`
        });
      }
      if (parts.length >= 2) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: 3,
          name: (fm.shortTitle as string) || title.split('｜')[0],
          item: canonical
        });
      }

      const graph: Array<Record<string, unknown>> = [
        {
          '@type': 'Organization',
          '@id': `${DOMAIN}/#organization`,
          name: '机场O JichangO',
          url: `${DOMAIN}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${DOMAIN}/brand/logo.svg`,
            width: 48,
            height: 48
          },
          sameAs: [siteConfig.telegramUrl]
        },
        {
          '@type': 'WebSite',
          '@id': `${DOMAIN}/#website`,
          url: `${DOMAIN}/`,
          name: '机场O JichangO',
          inLanguage: 'zh-CN',
          publisher: { '@id': `${DOMAIN}/#organization` }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonical}#breadcrumb`,
          itemListElement: breadcrumbItems
        },
        {
          '@type': schemaType,
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: title,
          headline: title,
          description,
          inLanguage: 'zh-CN',
          datePublished: datePub,
          dateModified: dateMod,
          isPartOf: { '@id': `${DOMAIN}/#website` },
          publisher: { '@id': `${DOMAIN}/#organization` },
          breadcrumb: { '@id': `${canonical}#breadcrumb` }
        }
      ];

      if (Array.isArray(fm.faq) && fm.faq.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${canonical}#faq`,
          mainEntity: fm.faq.map((q: { q: string; a: string }) => ({
            '@type': 'Question',
            name: q.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: q.a
            }
          }))
        });
      }

      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
      ]);
    }

    return head;
  }
});
