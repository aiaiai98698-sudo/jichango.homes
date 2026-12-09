<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted } from 'vue';
import { useData, useRoute } from 'vitepress';
import OrbitHeader from '../components/OrbitHeader.vue';
import OrbitFooter from '../components/OrbitFooter.vue';
import ReadingProgress from '../components/ReadingProgress.vue';
import GlobalSearchModal from '../components/GlobalSearchModal.vue';
import CompareDrawer from '../components/CompareDrawer.vue';
import StatusBadge from '../components/StatusBadge.vue';

const { page, frontmatter } = useData();
const route = useRoute();

const searchOpen = ref(false);
const tocItems = ref<Array<{ id: string; text: string; level: number }>>([]);
const docRoot = ref<HTMLElement | null>(null);

const sectionNames: Record<string, string> = {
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

const breadcrumbs = computed(() => {
  const parts = route.path.split('/').filter(Boolean);
  const items: Array<{ label: string; href: string }> = [{ label: '首页', href: '/' }];
  if (parts.length >= 1) {
    const sec = parts[0];
    items.push({
      label: sectionNames[sec] || sec,
      href: `/${sec}/`
    });
  }
  if (parts.length >= 2) {
    const title = (frontmatter.value?.h1 as string) || (frontmatter.value?.shortTitle as string) || page.value.title;
    items.push({ label: title, href: route.path });
  }
  return items;
});

function formatDateYmd(val: unknown): string {
  if (!val) return '2026-12-09';
  const s = String(val);
  const m = s.match(/^(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : '2026-12-09';
}

function collectToc() {
  if (!docRoot.value) return;
  const headings = docRoot.value.querySelectorAll('h2, h3');
  const next: Array<{ id: string; text: string; level: number }> = [];
  headings.forEach((el) => {
    const id = el.getAttribute('id');
    const text = el.textContent?.replace(/^#\s*/, '').trim() || '';
    if (id && text) {
      next.push({ id, text, level: el.tagName === 'H2' ? 2 : 3 });
    }
  });
  tocItems.value = next;
}

onMounted(async () => {
  await nextTick();
  collectToc();
});

watch(
  () => route.path,
  async () => {
    await nextTick();
    setTimeout(collectToc, 80);
  }
);
</script>

<template>
  <div class="orbit-app">
    <ReadingProgress />
    <OrbitHeader @open-search="searchOpen = true" />

    <div v-if="page.isNotFound" class="orbit-container" style="padding: 56px 20px">
      <div class="orbit-card" style="max-width: 720px; margin: 0 auto; text-align: center; padding: 40px 24px">
        <span class="orbit-badge orbit-badge-danger">HTTP 404 · 页面不存在</span>
        <h1 style="margin: 14px 0 10px; color: var(--orbit-ink)">未找到您访问的页面</h1>
        <p style="margin: 0 0 24px; color: var(--orbit-muted)">
          该路径可能已迁移或尚未收录。您可以返回首页、浏览 O-Atlas 全球节点图谱或直接使用中文全文搜索。
        </p>
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px">
          <a href="/" class="orbit-btn-primary">返回机场O 首页</a>
          <a href="/regions/" class="orbit-btn-secondary">全球节点图谱</a>
          <a href="/brands/" class="orbit-btn-secondary">34 家品牌库</a>
          <button type="button" class="orbit-btn-secondary" @click="searchOpen = true">站内搜索</button>
        </div>
      </div>
    </div>

    <div v-else-if="frontmatter.layout === 'home'" class="orbit-container" style="padding-top: 24px">
      <main id="main-content" class="orbit-doc-main is-home vp-doc" data-pagefind-body>
        <Content />
      </main>
    </div>

    <div v-else class="orbit-container">
      <div class="orbit-doc-shell">
        <main id="main-content" ref="docRoot" class="orbit-doc-main vp-doc" data-pagefind-body>
          <nav class="orbit-breadcrumbs" aria-label="面包屑导航" data-pagefind-ignore>
            <template v-for="(item, idx) in breadcrumbs" :key="item.href">
              <span v-if="idx > 0" style="margin: 0 6px; color: var(--orbit-muted)">/</span>
              <a v-if="idx < breadcrumbs.length - 1" :href="item.href">{{ item.label }}</a>
              <span v-else style="color: var(--orbit-ink); font-weight: 600">{{ item.label }}</span>
            </template>
          </nav>

          <div v-if="frontmatter.statusLabel || frontmatter.dateModified" class="orbit-meta-strip" data-pagefind-ignore>
            <StatusBadge
              :status="(frontmatter.dataStatus as string) || 'vendor_reported'"
              :label="(frontmatter.statusLabel as string) || '编辑研究与资料整理'"
            />
            <span>发布：{{ formatDateYmd(frontmatter.datePublished) }}</span>
            <span>更新：{{ formatDateYmd(frontmatter.dateModified) }}</span>
            <span>核实：{{ formatDateYmd(frontmatter.verifiedDate || frontmatter.dateModified) }}</span>
          </div>

          <Content />
        </main>

        <aside v-if="tocItems.length > 0" class="orbit-doc-toc" aria-label="本页目录" data-pagefind-ignore>
          <div style="font-size: 13px; font-weight: 700; color: var(--orbit-ink); margin-bottom: 10px">
            本页研究目录
          </div>
          <ul style="list-style: none; padding: 0; margin: 0; display: grid; gap: 6px">
            <li
              v-for="item in tocItems"
              :key="item.id"
              :style="{ paddingLeft: item.level === 3 ? '12px' : '0' }"
            >
              <a :href="`#${item.id}`" class="orbit-toc-link">{{ item.text }}</a>
            </li>
          </ul>
          <div style="margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--orbit-mist)">
            <a href="/tools/" class="orbit-btn-secondary" style="width: 100%; font-size: 12px">打开 O-Compare 工具</a>
          </div>
        </aside>
      </div>
    </div>

    <OrbitFooter />
    <GlobalSearchModal :open="searchOpen" @close="searchOpen = false" />
    <CompareDrawer />
  </div>
</template>

<style scoped>
.orbit-breadcrumbs {
  font-size: 13px;
  color: var(--orbit-muted);
  margin-bottom: 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}
.orbit-meta-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: 12.5px;
  color: var(--orbit-muted);
  padding: 10px 14px;
  background: var(--orbit-bg-page);
  border: 1px solid var(--orbit-mist);
  border-radius: var(--orbit-radius-sm);
  margin-bottom: 20px;
}
.orbit-toc-link {
  font-size: 12.5px;
  color: var(--orbit-muted);
  line-height: 1.45;
  display: block;
}
.orbit-toc-link:hover {
  color: var(--orbit-primary);
}
</style>
