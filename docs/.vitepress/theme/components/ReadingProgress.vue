<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const progress = ref(0);
const showTop = ref(false);

function onScroll() {
  const docEl = document.documentElement;
  const scrollTop = window.scrollY || docEl.scrollTop;
  const height = docEl.scrollHeight - docEl.clientHeight;
  progress.value = height > 0 ? Math.min(100, Math.round((scrollTop / height) * 100)) : 0;
  showTop.value = scrollTop > 420;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>

<template>
  <div class="orbit-progress-bar" aria-hidden="true">
    <div class="orbit-progress-fill" :style="{ width: `${progress}%` }"></div>
  </div>
  <button
    v-if="showTop"
    type="button"
    class="orbit-back-to-top"
    aria-label="返回顶部"
    @click="scrollToTop"
  >
    ↑ 顶部
  </button>
</template>

<style scoped>
.orbit-progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  z-index: 100;
  pointer-events: none;
}
.orbit-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--orbit-primary), var(--orbit-accent));
  transition: width 0.1s linear;
}
.orbit-back-to-top {
  position: fixed;
  right: 20px;
  bottom: 24px;
  z-index: 55;
  background: var(--orbit-primary);
  color: #FFFFFF;
  border: 1px solid var(--orbit-accent);
  border-radius: 999px;
  padding: 9px 14px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(22, 76, 74, 0.2);
}
.orbit-back-to-top:hover {
  background: var(--orbit-primary-hover);
}
</style>
