import { ref } from 'vue';

const selectedBrandIds = ref<string[]>(['guangsuyun', 'twilight']);
const isDrawerOpen = ref(false);

export function useCompareStore() {
  function toggleBrand(id: string) {
    const idx = selectedBrandIds.value.indexOf(id);
    if (idx >= 0) {
      selectedBrandIds.value.splice(idx, 1);
    } else if (selectedBrandIds.value.length < 4) {
      selectedBrandIds.value.push(id);
    } else {
      selectedBrandIds.value = [...selectedBrandIds.value.slice(1), id];
    }
  }

  function addAndOpen(id: string) {
    if (!selectedBrandIds.value.includes(id)) {
      if (selectedBrandIds.value.length >= 4) {
        selectedBrandIds.value = [...selectedBrandIds.value.slice(1), id];
      } else {
        selectedBrandIds.value.push(id);
      }
    }
    isDrawerOpen.value = true;
  }

  return {
    selectedBrandIds,
    isDrawerOpen,
    toggleBrand,
    addAndOpen
  };
}
