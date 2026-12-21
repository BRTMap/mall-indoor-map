import { computed, onScopeDispose, reactive, ref, watch } from "vue";
import { getHomeBanners, getHomeRegions, getHotSelected, searchMapPois } from "@/api";

export const homeKey = "home";
const filterCategoryKey = "6";
const pageSize = 20;

function compareRegions(a, b) {
  const secondFloorOrder = Number(a.FLOORS?.[0]?.FLOOR_NAME === "2楼")
    - Number(b.FLOORS?.[0]?.FLOOR_NAME === "2楼");
  const areaOrder = (a.REGION_NAME[3] || "").localeCompare(b.REGION_NAME[3] || "", "en", { sensitivity: "base" });
  const floorOrder = (Number(a.REGION_NAME[1]) || 0) - (Number(b.REGION_NAME[1]) || 0);
  return secondFloorOrder || areaOrder || floorOrder;
}

export function useHomeDirectory(appStore, buildingId) {
  const banners = ref([]);
  const bannerLoading = ref(true);
  const bannerError = ref(false);
  const categories = ref([]);
  const categoriesLoading = ref(true);
  const categoriesError = ref(false);
  const configuredFilterCategories = ref([]);
  const configuredFilterLoading = ref(true);
  const configuredFilterError = ref(false);
  const filterCategories = computed(() => configuredFilterCategories.value.length
    ? configuredFilterCategories.value
    : categories.value);
  const filterCategoriesLoading = computed(() => !filterCategories.value.length
    && (configuredFilterLoading.value || categoriesLoading.value));
  const filterCategoriesError = computed(() => configuredFilterError.value || categoriesError.value);
  const regions = ref([]);
  const regionsError = ref(false);
  const records = ref([]);
  const selection = reactive({ region: "", category: "", letter: "" });
  const loading = ref(false);
  const error = ref(false);
  const hasMore = ref(false);
  let page = 0;
  let queryVersion = 0;

  watch(() => appStore.productId, async (productId, _, onCleanup) => {
    let current = true;
    onCleanup(() => { current = false; });
    banners.value = [];
    bannerError.value = false;
    bannerLoading.value = Boolean(productId);
    if (!productId) return;
    try {
      const response = await getHomeBanners(productId);
      if (response?.code !== 0 || !Array.isArray(response.result)) throw new Error("Invalid banner response");
      if (current) banners.value = response.result.filter(item => item.previewImgUrl);
    } catch {
      if (current) bannerError.value = true;
    } finally {
      if (current) bannerLoading.value = false;
    }
  }, { immediate: true });

  watch([() => appStore.projectId, buildingId], ([projectId, id], _, onCleanup) => {
    let current = true;
    onCleanup(() => { current = false; });
    categories.value = [];
    configuredFilterCategories.value = [];
    regions.value = [];
    categoriesError.value = false;
    configuredFilterError.value = false;
    regionsError.value = false;
    categoriesLoading.value = Boolean(projectId && id);
    configuredFilterLoading.value = categoriesLoading.value;
    if (!projectId || !id) return;

    getHotSelected(projectId, id, homeKey).then(response => {
      if (response?.code !== 0 || !response.result) throw new Error("Invalid category response");
      if (current) categories.value = response.result.RECOMMENDS ?? [];
    }).catch(() => {
      if (current) categoriesError.value = true;
    }).finally(() => {
      if (current) categoriesLoading.value = false;
    });

    getHotSelected(projectId, id, filterCategoryKey).then(response => {
      if (response?.code !== 0 || !response.result) throw new Error("Invalid filter category response");
      if (current) configuredFilterCategories.value = response.result.RECOMMENDS ?? [];
    }).catch(() => {
      if (current) configuredFilterError.value = true;
    }).finally(() => {
      if (current) configuredFilterLoading.value = false;
    });

    getHomeRegions(projectId, id).then(response => {
      if (response?.code !== 0 || !Array.isArray(response.result)) throw new Error("Invalid region response");
      if (current) {
        regions.value = response.result
          .filter(item => item.REGION_NAME && !item.REGION_NAME.includes("停车场"))
          .sort(compareRegions);
      }
    }).catch(() => {
      if (current) regionsError.value = true;
    });
  }, { immediate: true });

  async function loadShops() {
    if (loading.value || !hasMore.value || !appStore.projectId) return;
    const version = queryVersion;
    const params = {
      sort: "PINYIN_INITIALS",
      regionId: selection.region,
      pinyinInitials: selection.letter,
      pageNo: page,
      pageSize,
    };
    if (selection.category) params.groupV2Ids = [String(selection.category)];
    loading.value = true;
    error.value = false;
    try {
      const response = await searchMapPois(appStore.projectId, params);
      if (version !== queryVersion) return;
      const result = response?.result;
      if (response?.code !== 0 || !Array.isArray(result?.content)) throw new Error("Invalid shop response");
      const seen = new Set(records.value.map(poi => poi.POI_ID));
      const next = result.content.filter(poi => {
        if (!poi.POI_ID || seen.has(poi.POI_ID)) return false;
        seen.add(poi.POI_ID);
        return true;
      });
      records.value = records.value.concat(next);
      page++;
      hasMore.value = result.content.length > 0 && page < Number(result.pageTotal);
    } catch {
      if (version === queryVersion) error.value = true;
    } finally {
      if (version === queryVersion) loading.value = false;
    }
  }

  watch([() => appStore.projectId, () => selection.region, () => selection.category, () => selection.letter], () => {
    queryVersion++;
    page = 0;
    records.value = [];
    loading.value = false;
    error.value = false;
    hasMore.value = Boolean(appStore.projectId);
    loadShops();
  }, { immediate: true });
  onScopeDispose(() => { queryVersion++; });

  return {
    banners, bannerLoading, bannerError, categories, categoriesLoading, categoriesError,
    filterCategories, filterCategoriesLoading, filterCategoriesError,
    regions, regionsError, records, selection, loading, error, hasMore, loadShops,
  };
}
