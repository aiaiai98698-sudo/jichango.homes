<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useSiteData } from '../composables/useSiteData';

const props = defineProps<{
  open: boolean;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
}>();

const { brands, regions, routes, clients } = useSiteData();
const query = ref('');
const category = ref<'all' | 'brand' | 'region' | 'route' | 'client' | 'article'>('all');
const inputRef = ref<HTMLInputElement | null>(null);
const pagefindResults = ref<Array<{ url: string; title: string; excerpt: string }>>([]);
const isLoading = ref(false);
let pagefindApi: any = null;

async function ensurePagefind() {
  if (pagefindApi) return pagefindApi;
  if (typeof window === 'undefined') return null;
  try {
    const pfUrl = '/pagefind/pagefind.js';
    const mod = await import(/* @vite-ignore */ pfUrl);
    if (mod?.init) await mod.init();
    pagefindApi = mod;
    return mod;
  } catch {
    return null;
  }
}

const structuredHits = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return [];
  const hits: Array<{ type: string; typeLabel: string; title: string; subtitle: string; url: string }> = [];

  if (category.value === 'all' || category.value === 'brand') {
    for (const b of brands) {
      if (
        b.name.toLowerCase().includes(q) ||
        b.slug.toLowerCase().includes(q) ||
        b.tagline.toLowerCase().includes(q) ||
        b.coupons.some((c) => c.code.toLowerCase().includes(q))
      ) {
        hits.push({
          type: 'brand',
          typeLabel: '品牌',
          title: `${b.name} 深度评测与档案`,
          subtitle: b.entrySummary,
          url: `/reviews/${b.slug}/`
        });
      }
    }
  }

  if (category.value === 'all' || category.value === 'region') {
    for (const r of regions) {
      if (
        r.name.toLowerCase().includes(q) ||
        r.nameEn.toLowerCase().includes(q) ||
        r.aliases.some((a) => a.toLowerCase().includes(q))
      ) {
        hits.push({
          type: 'region',
          typeLabel: '地区节点',
          title: `${r.name}（${r.nameEn}）代理节点指南`,
          subtitle: r.summary,
          url: `/regions/${r.slug}/`
        });
      }
    }
  }

  if (category.value === 'all' || category.value === 'route') {
    for (const rt of routes) {
      if (rt.name.toLowerCase().includes(q) || rt.summary.toLowerCase().includes(q)) {
        hits.push({
          type: 'route',
          typeLabel: '线路研究',
          title: rt.name,
          subtitle: rt.summary,
          url: `/routes/${rt.slug}/`
        });
      }
    }
  }

  if (category.value === 'all' || category.value === 'client') {
    for (const c of clients) {
      if (
        c.name.toLowerCase().includes(q) ||
        c.aliases.some((a) => a.toLowerCase().includes(q)) ||
        c.core.toLowerCase().includes(q)
      ) {
        hits.push({
          type: 'client',
          typeLabel: '客户端',
          title: `${c.name}（${c.core} 内核）`,
          subtitle: c.summary,
          url: `/clients/${c.slug}/`
        });
      }
    }
  }

  return hits.slice(0, 8);
});

watch(query, async (val) => {
  const q = val.trim();
  if (!q) {
    pagefindResults.value = [];
    return;
  }
  const pf = await ensurePagefind();
  if (!pf) return;
  isLoading.value = true;
  try {
    const res = await pf.search(q);
    const items = await Promise.all(res.results.slice(0, 10).map((r: any) => r.data()));
    pagefindResults.value = items.map((d: any) => ({
      url: d.url,
      title: d.meta?.title || d.url,
      excerpt: d.excerpt || ''
    }));
  } catch {
    pagefindResults.value = [];
  } finally {
    isLoading.value = false;
  }
});

watch(
  () => props.open,
  async (val) => {
    if (val) {
      await nextTick();
      inputRef.value?.focus();
    }
  }
);

function onGlobalKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (props.open) emit('close');
  } else if (e.key === 'Escape' && props.open) {
    emit('close');
  }
}

onMounted(() => window.addEventListener('keydown', onGlobalKey));
onUnmounted(() => window.removeEventListener('keydown', onGlobalKey));

const quickQueries = ['光速云', 'Roxi', '香港节点', 'IEPL', '住宅IP', 'Clash Verge Rev', '年付机场', '节点超时'];
</script>

<template>
  <div v-if="open" class="orbit-search-backdrop" role="dialog" aria-modal="true" aria-label="全站中文搜索" @click.self="emit('close')">
    <div class="orbit-search-modal">
      <div class="orbit-search-top">
        <input
          ref="inputRef"
          v-model="query"
          type="search"
          class="orbit-search-input"
          placeholder="搜索机场品牌、地区节点、IEPL/IPLC、客户端或故障关键词..."
        />
        <button type="button" class="orbit-btn-secondary" @click="emit('close')">关闭</button>
      </div>

      <div class="orbit-search-filters">
        <button
          v-for="tab in [
            { k: 'all', l: '全部' },
            { k: 'brand', l: '品牌实体' },
            { k: 'region', l: '全球节点' },
            { k: 'route', l: '线路技术' },
            { k: 'client', l: '客户端' }
          ]"
          :key="tab.k"
          type="button"
          class="orbit-filter-pill"
          :class="{ active: category === tab.k }"
          @click="category = tab.k as any"
        >
          {{ tab.l }}
        </button>
      </div>

      <div v-if="!query.trim()" class="orbit-search-empty">
        <p style="margin: 0 0 10px; font-weight: 600; color: var(--orbit-ink)">常用高频检索词：</p>
        <div class="orbit-quick-tags">
          <button v-for="qq in quickQueries" :key="qq" type="button" class="orbit-quick-tag" @click="query = qq">
            {{ qq }}
          </button>
        </div>
      </div>

      <div v-else class="orbit-search-results">
        <div v-if="structuredHits.length > 0" style="margin-bottom: 16px">
          <div class="orbit-search-group-title">结构化实体直达</div>
          <a
            v-for="h in structuredHits"
            :key="h.url + h.type"
            :href="h.url"
            class="orbit-result-item"
            @click="emit('close')"
          >
            <div class="orbit-result-meta">
              <span class="orbit-badge orbit-badge-primary">{{ h.typeLabel }}</span>
              <strong>{{ h.title }}</strong>
            </div>
            <p>{{ h.subtitle }}</p>
          </a>
        </div>

        <div v-if="category === 'all' && pagefindResults.length > 0">
          <div class="orbit-search-group-title">Pagefind 中文全文匹配</div>
          <a
            v-for="r in pagefindResults"
            :key="r.url"
            :href="r.url"
            class="orbit-result-item"
            @click="emit('close')"
          >
            <strong>{{ r.title }}</strong>
            <p class="orbit-pf-excerpt" v-html="r.excerpt"></p>
          </a>
        </div>

        <div v-if="!isLoading && structuredHits.length === 0 && pagefindResults.length === 0" class="orbit-search-empty">
          <p style="margin: 0">未找到与「{{ query }}」匹配的实体或正文。建议尝试搜索品牌名（如光速云、Roxi）、地区（香港、日本）或技术词（IEPL、Clash）。</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.orbit-search-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(21, 46, 48, 0.56);
  z-index: 120;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 56px 16px 24px;
}
.orbit-search-modal {
  width: 100%;
  max-width: 740px;
  max-height: 82vh;
  overflow-y: auto;
  background: #FFFFFF;
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-lg);
  padding: 20px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
}
.orbit-search-top {
  display: flex;
  gap: 10px;
}
.orbit-search-input {
  flex: 1;
  padding: 10px 14px;
  font-size: 15px;
  border: 1.5px solid var(--orbit-primary);
  border-radius: var(--orbit-radius-sm);
  outline: none;
}
.orbit-search-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}
.orbit-filter-pill {
  background: var(--orbit-mist);
  border: 1px solid transparent;
  color: var(--orbit-ink);
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.orbit-filter-pill.active {
  background: var(--orbit-primary);
  color: #FFFFFF;
}
.orbit-search-empty {
  margin-top: 18px;
  padding: 16px;
  background: var(--orbit-bg-page);
  border-radius: var(--orbit-radius-sm);
  color: var(--orbit-muted);
  font-size: 13.5px;
}
.orbit-quick-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.orbit-quick-tag {
  background: #FFFFFF;
  border: 1px solid var(--orbit-border);
  border-radius: 6px;
  padding: 5px 10px;
  font-size: 13px;
  cursor: pointer;
  color: var(--orbit-primary);
}
.orbit-search-results {
  margin-top: 16px;
}
.orbit-search-group-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--orbit-muted);
  margin-bottom: 8px;
  text-transform: uppercase;
}
.orbit-result-item {
  display: block;
  padding: 10px 12px;
  border: 1px solid var(--orbit-mist);
  border-radius: var(--orbit-radius-sm);
  margin-bottom: 8px;
}
.orbit-result-item:hover {
  background: var(--orbit-bg-page);
  border-color: var(--orbit-primary);
}
.orbit-result-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}
.orbit-result-item p {
  margin: 4px 0 0;
  font-size: 13px;
  color: var(--orbit-muted);
}
.orbit-pf-excerpt :deep(mark) {
  background: var(--orbit-gold-tint);
  color: var(--orbit-ink);
  padding: 0 2px;
}
</style>
