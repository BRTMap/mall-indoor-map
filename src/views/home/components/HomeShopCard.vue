<template>
  <RouterLink ref="card" class="shop-card" :to="target">
    <div class="shop-image">
      <img v-if="image" :src="image" alt="" loading="lazy" @error="image = ''" />
    </div>
    <div class="shop-info">
      <div class="shop-name">{{ name }}</div>
      <div class="shop-meta">
        <span>{{ region }}</span>
        <span v-if="category" class="shop-category">{{ category }}</span>
      </div>
      <div v-if="poi.ROOM_NUM" class="room">{{ poi.ROOM_NUM }}</div>
    </div>
  </RouterLink>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { RouterLink } from "vue-router";
import { getPoiDetail } from "@/api";
import i18n from "@/i18n";

const props = defineProps({
  poi: { type: Object, required: true },
  projectId: { type: String, required: true },
  buildingId: { type: String, default: "" },
});

const card = ref(null);
const image = ref("");
let observer;
const english = computed(() => i18n.global.locale === "en");
const name = computed(() => (english.value && props.poi.NAME_EN) || props.poi.NAME);
const region = computed(() => (english.value && props.poi.REGION_EN) || props.poi.REGION_NAME);
const category = computed(() => (english.value && props.poi.CATEGORY_EN) || props.poi.CATEGORY_NAME);
const poiBuilding = computed(() => props.poi.BUILDING_ID || props.buildingId);
const target = computed(() => ({
  path: "/map",
  query: { poiId: props.poi.POI_ID, buildingId: poiBuilding.value },
}));

onMounted(() => {
  observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    observer = null;
    try {
      const response = await getPoiDetail(props.projectId, poiBuilding.value, props.poi.POI_ID);
      const result = response?.code === 0 && response.result;
      image.value = result?.images?.[0] || result?.IMAGES?.[0] || props.poi.ICON || "";
    } catch {
      image.value = props.poi.ICON || "";
    }
  }, { rootMargin: "100px 0px" });
  observer.observe(card.value.$el);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped lang="less">
.shop-card {
  display: block;
  min-width: 0;
  min-height: 186px;
  overflow: hidden;
  border-radius: 10px;
  background: #fff;
}
.shop-image {
  height: 98px;
  img { display: block; width: 100%; height: 100%; object-fit: cover; }
}
.shop-info { padding: 16px 10px 7px; }
.shop-name {
  overflow: hidden;
  font-size: 15px;
  font-weight: 600;
  line-height: 23px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.shop-meta {
  display: flex;
  min-height: 23px;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  color: #6d6d6d;
  font-size: 12px;
}
.shop-category {
  max-width: 70%;
  overflow: hidden;
  padding: 3px 5px;
  border-radius: 5px;
  background: #fef7ed;
  color: #a85517;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.shop-meta > span:empty + .shop-category { max-width: calc(100% - 4px); }
.room { color: #6d6d6d; font-size: 12px; line-height: 19px; }
</style>
