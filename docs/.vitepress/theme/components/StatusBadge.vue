<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  status: string;
  label?: string;
}>();

const normalized = computed(() => {
  const s = props.status;
  if (s === 'measured' || s === 'verified') {
    return { cls: 'orbit-badge-measured', text: props.label || '实测核实' };
  }
  if (s === 'historical') {
    return { cls: 'orbit-badge-historical', text: props.label || '历史记录' };
  }
  if (s === 'primary' || s === 'commercial') {
    return { cls: 'orbit-badge-gold', text: props.label || '商业推荐' };
  }
  if (s === 'danger' || s === 'unsupported' || s === 'review-required') {
    return { cls: 'orbit-badge-danger', text: props.label || '注意事项' };
  }
  if (s === 'unknown' || s === 'not_tested') {
    return { cls: 'orbit-badge-unknown', text: props.label || '待核实' };
  }
  return { cls: 'orbit-badge-primary', text: props.label || '品牌资料' };
});
</script>

<template>
  <span class="orbit-badge" :class="normalized.cls">{{ normalized.text }}</span>
</template>
