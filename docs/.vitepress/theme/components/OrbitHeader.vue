<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vitepress';
import { PRIMARY_NAV } from '../../config/navigation';
import { useCompareStore } from '../composables/useCompareStore';

const emit = defineEmits<{ (e: 'open-search'): void }>();

const route = useRoute();
const { selectedBrandIds, isDrawerOpen } = useCompareStore();

const openDropdown = ref<string | null>(null);
const mobileOpen = ref(false);
const mobileExpanded = ref<string | null>(null);
let closeTimer: ReturnType<typeof setTimeout> | null = null;

function handleMouseEnter(href: string) {
  if (closeTimer) {
    clearTimeout(closeTimer);
    closeTimer = null;
  }
  openDropdown.value = href;
}

function handleMouseLeave() {
  closeTimer = setTimeout(() => {
    openDropdown.value = null;
  }, 160);
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    openDropdown.value = null;
    mobileOpen.value = false;
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
  <header class="orbit-header" data-pagefind-ignore>
    <div class="orbit-container orbit-header-inner">
      <a href="/" class="orbit-logo-link" aria-label="机场O JichangO 首页">
        <img
          src="/brand/horizontal-logo.svg"
          alt="机场O JichangO Logo"
          width="196"
          height="39"
          class="orbit-logo-desktop"
        />
      </a>

      <nav class="orbit-nav" aria-label="主导航">
        <div
          v-for="(item, idx) in PRIMARY_NAV"
          :key="item.href"
          class="orbit-nav-item"
          @mouseenter="handleMouseEnter(item.href)"
          @mouseleave="handleMouseLeave"
          @focusin="handleMouseEnter(item.href)"
        >
          <a
            :href="item.href"
            class="orbit-nav-link"
            :class="{ active: route.path.startsWith(item.href) }"
            :aria-expanded="openDropdown === item.href"
          >
            {{ item.label }}
            <span aria-hidden="true" style="font-size: 10px; opacity: 0.7">▾</span>
          </a>

          <div
            v-if="openDropdown === item.href"
            class="orbit-dropdown"
            :class="{ 'is-right': idx >= 5 }"
            @mouseenter="handleMouseEnter(item.href)"
            @mouseleave="handleMouseLeave"
          >
            <div class="orbit-dropdown-panel orbit-mega-panel">
              <div class="orbit-mega-head">
                <strong>{{ item.label }}</strong>
                <span>{{ item.summary }}</span>
              </div>
              <div class="orbit-mega-grid">
                <a
                  v-for="child in item.children"
                  :key="child.href + child.label"
                  :href="child.href"
                  class="orbit-dropdown-link"
                  @click="openDropdown = null"
                >
                  {{ child.label }}
                  <span>{{ child.desc }}</span>
                </a>
              </div>
              <div class="orbit-mega-foot">
                <a :href="item.href" @click="openDropdown = null">{{ item.viewAllLabel }}</a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div class="orbit-header-actions">
        <button
          type="button"
          class="orbit-search-trigger"
          aria-label="打开全站搜索"
          @click="emit('open-search')"
        >
          <span>搜索</span>
          <kbd>⌘K</kbd>
        </button>

        <button
          type="button"
          class="orbit-btn-secondary"
          aria-label="打开品牌横向对比抽屉"
          @click="isDrawerOpen = true"
        >
          对比 ({{ selectedBrandIds.length }})
        </button>

        <button
          type="button"
          class="orbit-mobile-toggle"
          :aria-expanded="mobileOpen"
          aria-label="展开移动端菜单"
          @click="mobileOpen = !mobileOpen"
        >
          {{ mobileOpen ? '关闭' : '菜单' }}
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" class="orbit-mobile-drawer" aria-label="移动端导航菜单">
      <div class="orbit-container orbit-mobile-drawer-inner">
        <div v-for="item in PRIMARY_NAV" :key="item.href" class="orbit-mobile-group">
          <div class="orbit-mobile-row">
            <a :href="item.href" class="orbit-mobile-parent" @click="mobileOpen = false">
              {{ item.label }}
            </a>
            <button
              type="button"
              class="orbit-mobile-expand"
              :aria-expanded="mobileExpanded === item.href"
              @click="mobileExpanded = mobileExpanded === item.href ? null : item.href"
            >
              {{ mobileExpanded === item.href ? '收起' : '展开' }}
            </button>
          </div>
          <div v-if="mobileExpanded === item.href" class="orbit-mobile-children">
            <a
              v-for="child in item.children"
              :key="child.href"
              :href="child.href"
              class="orbit-mobile-child"
              @click="mobileOpen = false"
            >
              {{ child.label }}
            </a>
          </div>
        </div>
        <div class="orbit-mobile-quick">
          <a href="/brands/" class="orbit-btn-secondary" @click="mobileOpen = false">34家品牌大全</a>
          <a href="/tools/" class="orbit-btn-secondary" @click="mobileOpen = false">消费计算工具</a>
          <a href="/offers/" class="orbit-btn-primary" @click="mobileOpen = false">机场转达入口</a>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.orbit-mobile-drawer {
  background: var(--orbit-bg-surface);
  border-bottom: 1px solid var(--orbit-border);
  padding: 12px 0 20px;
  max-height: 78vh;
  overflow-y: auto;
}
.orbit-mobile-drawer-inner {
  display: grid;
  gap: 6px;
}
.orbit-mobile-group {
  border-bottom: 1px solid var(--orbit-mist);
  padding-bottom: 6px;
}
.orbit-mobile-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.orbit-mobile-parent {
  font-weight: 700;
  font-size: 15px;
  padding: 8px 4px;
  color: var(--orbit-ink);
}
.orbit-mobile-expand {
  background: var(--orbit-mist);
  border: none;
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 12px;
  color: var(--orbit-primary);
  cursor: pointer;
}
.orbit-mobile-children {
  display: grid;
  gap: 4px;
  padding: 4px 0 8px 12px;
}
.orbit-mobile-child {
  font-size: 13.5px;
  padding: 5px 0;
  color: var(--orbit-muted);
}
.orbit-mobile-quick {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
</style>
