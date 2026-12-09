<script setup lang="ts">
import { computed } from 'vue';
import { useSiteData } from '../composables/useSiteData';
import { useCompareStore } from '../composables/useCompareStore';
import StatusBadge from './StatusBadge.vue';

const { brands, getBrand } = useSiteData();
const { selectedBrandIds, isDrawerOpen, toggleBrand } = useCompareStore();

const selectedBrands = computed(() =>
  selectedBrandIds.value.map((id) => getBrand(id)).filter((b): b is NonNullable<typeof b> => Boolean(b))
);
</script>

<template>
  <div v-if="isDrawerOpen" class="orbit-drawer-backdrop" role="dialog" aria-modal="true" aria-label="品牌横向对比抽屉" @click.self="isDrawerOpen = false">
    <div class="orbit-drawer-panel">
      <div class="orbit-drawer-header">
        <div>
          <h3 style="margin: 0; font-size: 18px; color: var(--orbit-ink)">O-Compare 品牌横向对比抽屉（最多 4 家）</h3>
          <p style="margin: 4px 0 0; font-size: 12.5px; color: var(--orbit-muted)">
            严格读取统一数据底座，缺失字段如实标注，不作虚假排序。
          </p>
        </div>
        <button type="button" class="orbit-btn-secondary" @click="isDrawerOpen = false">关闭</button>
      </div>

      <div class="orbit-drawer-picker">
        <label for="drawer-add-brand" style="font-size: 13px; font-weight: 600">切换/添加对比品牌：</label>
        <select
          id="drawer-add-brand"
          class="orbit-select"
          @change="(e) => { const v = (e.target as HTMLSelectElement).value; if (v) toggleBrand(v); (e.target as HTMLSelectElement).value = ''; }"
        >
          <option value="">选择品牌加入或移出...</option>
          <option v-for="b in brands" :key="b.id" :value="b.id">
            {{ selectedBrandIds.includes(b.id) ? '✓ ' : '' }}{{ b.name }}（{{ b.recommendationLabel }}）
          </option>
        </select>
        <a href="/tools/" class="orbit-btn-primary" @click="isDrawerOpen = false">进入完整 12 项工具中心</a>
      </div>

      <div v-if="selectedBrands.length === 0" class="orbit-card" style="margin-top: 16px">
        请至少选择 1 家品牌进行对比。
      </div>

      <div v-else class="orbit-sticky-table-wrap" style="margin-top: 16px">
        <table class="orbit-sticky-table">
          <thead>
            <tr>
              <th>对比维度</th>
              <th v-for="b in selectedBrands" :key="b.id">
                <a :href="`/reviews/${b.slug}/`" @click="isDrawerOpen = false">{{ b.name }}</a>
                <button type="button" class="orbit-remove-chip" @click="toggleBrand(b.id)">移除</button>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>运营与档案状态</td>
              <td v-for="b in selectedBrands" :key="b.id">
                <StatusBadge :status="b.operatingStatus" :label="b.operatingStatusLabel" />
              </td>
            </tr>
            <tr>
              <td>开业资料年份</td>
              <td v-for="b in selectedBrands" :key="b.id">{{ b.operatingSince }}</td>
            </tr>
            <tr>
              <td>入门与代表套餐</td>
              <td v-for="b in selectedBrands" :key="b.id" style="white-space: normal; min-width: 190px">
                {{ b.entrySummary }}
              </td>
            </tr>
            <tr>
              <td>线路资料</td>
              <td v-for="b in selectedBrands" :key="b.id" style="white-space: normal">
                {{ b.routes.join('、') || '待核实' }}
              </td>
            </tr>
            <tr>
              <td>协议记录</td>
              <td v-for="b in selectedBrands" :key="b.id">
                {{ b.protocols.join(' / ') || '待核实' }}
              </td>
            </tr>
            <tr>
              <td>客户端与订阅政策</td>
              <td v-for="b in selectedBrands" :key="b.id" style="white-space: normal">
                {{ b.clientModeLabel }}
              </td>
            </tr>
            <tr>
              <td>同时在线设备</td>
              <td v-for="b in selectedBrands" :key="b.id" style="white-space: normal">
                {{ b.deviceLimit }}
              </td>
            </tr>
            <tr>
              <td>实测截图数</td>
              <td v-for="b in selectedBrands" :key="b.id">
                {{ b.evidenceCount > 0 ? `${b.evidenceCount} 张实测图` : '暂无实测截图' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
.orbit-drawer-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(21, 46, 48, 0.55);
  z-index: 115;
  display: flex;
  justify-content: flex-end;
}
.orbit-drawer-panel {
  width: 100%;
  max-width: 820px;
  height: 100%;
  overflow-y: auto;
  background: var(--orbit-bg-page);
  padding: 24px;
  box-shadow: -8px 0 36px rgba(0, 0, 0, 0.18);
}
.orbit-drawer-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}
.orbit-drawer-picker {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 16px;
}
.orbit-select {
  padding: 8px 12px;
  border: 1px solid var(--orbit-border);
  border-radius: var(--orbit-radius-sm);
  background: #FFFFFF;
  font-size: 13px;
}
.orbit-remove-chip {
  margin-left: 8px;
  background: transparent;
  border: 1px solid var(--orbit-border);
  border-radius: 4px;
  padding: 1px 6px;
  font-size: 11px;
  cursor: pointer;
  color: var(--orbit-muted);
}
</style>
