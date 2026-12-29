<template>
  <main class="home-page" @keydown.esc="activeFilter = null">
    <div class="home-frame">
      <header class="home-header">
        <button class="search-box" type="button" @click="openSearch()">
          <i class="brt-icon brt-sousuo1" aria-hidden="true"></i>
          <span>{{ t("home.searchPlaceholder") }}</span>
        </button>
        <RouterLink class="shortcut" to="/map">
          <i class="brt-icon brt-locate-on" aria-hidden="true"></i>
          {{ t("home.currentLocation") }}
        </RouterLink>
        <button
          class="shortcut language-switch"
          type="button"
          :aria-label="english ? '切换为中文 (CN)' : 'Switch to English (EN)'"
          :lang="english ? 'zh' : 'en'"
          @click="changeLanguage"
        >
          <i :class="['brt-icon', english ? 'brt-zhongwen' : 'brt-EN1']" aria-hidden="true"></i>
          {{ english ? "CN" : "EN" }}
        </button>
      </header>

      <div ref="scrollArea" class="home-content" :class="{ 'filter-open': activeFilter }">
        <section :aria-label="t('home.allCategories')">
          <ul class="category-grid" :lang="i18n.global.locale">
            <li v-for="{ value, label, image } in categories" :key="value">
              <button type="button" @click="openSearch(value)">
                <span class="category-icon">
                  <img :src="image" alt="" />
                </span>
                <span>{{ label }}</span>
              </button>
            </li>
          </ul>
        </section>

        <div class="banner" :aria-busy="bannerLoading">
          <div v-if="bannerLoading" class="state" role="status">{{ t("home.loading") }}</div>
          <Swiper
            v-else-if="banners.length"
            :modules="[Autoplay]"
            :autoplay="{ delay: 5000, disableOnInteraction: false }"
            loop
          >
            <SwiperSlide>
              <img :src="mallPromotion" :alt="t('home.mallPromotion')" />
            </SwiperSlide>
            <SwiperSlide v-for="banner in banners" :key="banner.id || banner.previewImgUrl">
              <img :src="banner.previewImgUrl" :alt="banner.name || ''" />
            </SwiperSlide>
          </Swiper>
          <img v-else :src="mallPromotion" :alt="t('home.mallPromotion')" />
          <PageError v-if="bannerError">{{ t("home.bannerError") }}</PageError>
        </div>

        <section ref="directory" class="directory" :class="{ 'filter-open': activeFilter }" :aria-label="t('home.shopDirectory')">
          <div class="filters" :class="{ 'is-open': activeFilter }">
            <div class="filter-bar">
              <button
                v-for="filter in filters"
                :key="filter.key"
                type="button"
                :aria-expanded="activeFilter === filter.key"
                :class="{ selected: activeFilter === filter.key }"
                @click="activeFilter = activeFilter === filter.key ? null : filter.key"
              >
                <span>{{ filter.options.find(option => option.value === selection[filter.key])?.label }}</span>
              </button>
            </div>
            <ul v-if="openFilter" :key="openFilter.key" class="filter-options" :class="openFilter.key">
              <li v-for="option in openFilter.options" :key="option.value">
                <button type="button" :aria-pressed="option.value === selection[openFilter.key]" @click="selectOption(openFilter.key, option)">
                  <img v-if="option.image" :src="option.image" alt="" />
                  {{ option.label }}
                </button>
              </li>
              <PageError v-if="openFilter.key === 'region' && regionsError">{{ t("home.regionsError") }}</PageError>
            </ul>
          </div>
          <ul v-if="records.length" class="shop-grid">
            <li v-for="poi in records" :key="poi.POI_ID">
              <HomeShopCard :poi="poi" :project-id="appStore.projectId" :building-id="buildingId" />
            </li>
          </ul>
          <div v-if="loading" class="state" role="status">{{ t("home.loading") }}</div>
          <PageError v-else-if="error">
            {{ t("home.shopsError") }}
            <button type="button" @click="loadShops">{{ t("home.retry") }}</button>
          </PageError>
          <div v-else-if="!records.length && !hasMore" class="state">{{ t("home.shopsEmpty") }}</div>
          <div v-if="hasMore && !error" ref="loadMarker" class="load-marker" aria-hidden="true"></div>
        </section>
      </div>
      <button v-if="activeFilter" class="filter-overlay" type="button" :aria-label="t('home.closeFilters')" tabindex="-1" @click="activeFilter = null"></button>
    </div>
  </main>
</template>

<script setup>
import PageError from "@/components/page-error/Index.vue";
import { computed, onDeactivated, ref, watchEffect } from "vue";
import { RouterLink, useRouter } from "vue-router";
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useAppStore } from "@/pinia";
import i18n from "@/i18n";
import allCategoriesIcon from "@/assets/home/menu-all.png";
import mallPromotion from "@/assets/home/mall-promotion.png";
import HomeShopCard from "./components/HomeShopCard.vue";
import { directoryCategories } from "@/modules/search/directoryCategories";
import { useHomeDirectory } from "./useHomeDirectory";

const router = useRouter();
const appStore = useAppStore();
const { t } = i18n.global;
const english = computed(() => i18n.global.locale === "en");
const categories = computed(() => directoryCategories.map(({ name, nameEn, image }) => ({
  value: name, label: english.value ? nameEn : name, image,
})));
const buildingId = computed(() => appStore.project?.building?.id);
const {
  banners, bannerLoading, bannerError,
  regions, regionsError, records, selection, loading, error, hasMore, loadShops,
} = useHomeDirectory(appStore, buildingId);
const activeFilter = ref(null);
const scrollArea = ref(null);
const directory = ref(null);
const loadMarker = ref(null);
const letters = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

const filters = computed(() => [
  {
    key: "region",
    options: [
      { value: "", label: t("home.allRegions") },
      ...regions.value.map(item => ({
        value: item.REGION_ID,
        label: (english.value && item.REGION_EN) || item.REGION_NAME,
      })),
    ],
  },
  {
    key: "category",
    options: [
      { value: "", label: t("home.allCategories"), image: allCategoriesIcon },
      ...categories.value,
    ],
  },
  {
    key: "letter",
    options: [{ value: "", label: "A-Z" }, ...letters.map(letter => ({ value: letter, label: letter }))],
  },
]);
const openFilter = computed(() => filters.value.find(filter => filter.key === activeFilter.value));

function changeLanguage() {
  i18n.global.locale = english.value ? "zh" : "en";
}

function openSearch(searchText) {
  const query = { searchVisible: "1", pageSource: "home", t: Date.now() };
  if (searchText) Object.assign(query, { searchText, searchType: "1" });
  router.push({ path: "/map", query });
}

function selectOption(key, { value }) {
  activeFilter.value = null;
  if (selection[key] === value) return;
  selection[key] = value;
  const root = scrollArea.value;
  const offset = directory.value.getBoundingClientRect().top - root.getBoundingClientRect().top;
  if (offset < 0) root.scrollTop += offset;
}

watchEffect((onCleanup) => {
  if (!scrollArea.value || !loadMarker.value || loading.value || error.value) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) loadShops();
  }, { root: scrollArea.value, rootMargin: "160px 0px" });
  observer.observe(loadMarker.value);
  onCleanup(() => observer.disconnect());
}, { flush: "post" });

onDeactivated(() => { activeFilter.value = null; });
</script>

<style scoped lang="less">
.home-page {
  --directory-background: #f8f6f7;
  --directory-accent: #ff2929;
  --home-header-height: 65px;
  --filter-bar-height: 43px;
  height: 100%;
  background: var(--directory-background);
  color: #252525;
}
.home-frame {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  max-width: 500px;
  margin-inline: auto;
}
.home-header {
  display: flex;
  flex: 0 0 var(--home-header-height);
  align-items: center;
  gap: 6px;
  padding-inline: 5%;
}
.search-box,
.shortcut,
.category-grid button,
.filter-bar button,
.filter-options button {
  font: inherit;
}
.search-box {
  display: flex;
  flex: 1;
  align-items: center;
  min-width: 0;
  height: 30px;
  gap: 8px;
  padding-inline: 11px;
  border: 1PX solid var(--directory-accent);
  border-radius: 16px;
  background: #fff;
  color: #929292;
  font-size: 12px;
  text-align: left;
  i { font-size: 16px; }
  span {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
}
.shortcut {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding-inline: 1px;
  color: var(--directory-accent);
  font-size: 10px;
  line-height: 13px;
  white-space: nowrap;
  i { font-size: 16px; line-height: 18px; }
}
.language-switch {
  min-width: 36px;
  min-height: 44px;
  justify-content: center;
  border: 0;
  background: transparent;
}
.home-content {
  flex: 1;
  min-height: 0;
  overflow: auto;
  &.filter-open { overflow: hidden; }
}
.category-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding-right: 4px;
  button {
    display: flex;
    width: 100%;
    height: 80px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding-inline: 2px;
    border: 0;
    background: none;
    color: #737373;
    font-size: 13px;
    line-height: 17px;
  }
  button > span:last-child {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  &:lang(en) button {
    gap: 5px;
    font-size: 12px;
    line-height: 14px;
    > span:last-child {
      height: 28px;
      white-space: normal;
      text-wrap: balance;
    }
  }
}
.category-icon {
  display: block;
  width: 45px;
  height: 45px;
  flex: none;
  img { display: block; width: 100%; height: 100%; object-fit: contain; }
}
.banner {
  height: 90px;
  margin: 19px 5% 20px;
  overflow: hidden;
  border-radius: 5px;
  .swiper, img { width: 100%; height: 100%; }
  img { display: block; object-fit: cover; }
}
.directory { padding-bottom: 16px; }
.filters {
  background: var(--directory-background);

  &.is-open {
    position: absolute;
    inset: var(--home-header-height) 0 auto;
    z-index: 3;
  }
}
.filter-bar {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    min-width: 0;
    height: var(--filter-bar-height);
    padding-inline: 4px;
    border: 0;
    background: var(--directory-background);
    color: #323232;
    font-size: 14px;

    &::after {
      content: "";
      border-top: 4px solid currentColor;
      border-inline: 2.5px solid transparent;
    }
    &.selected { color: #ff1a1a; }
    span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  }
}
.filter-overlay {
  position: absolute;
  inset: var(--home-header-height) 0 0;
  z-index: 2;
  width: 100%;
  border: 0;
  background: rgb(51 51 51 / 80%);
}
.filter-options {
  max-height: min(400px, calc(100dvh - var(--home-header-height) - var(--filter-bar-height)));
  overflow: auto;
  overscroll-behavior: contain;
  background: #fff;

  &::-webkit-scrollbar { width: 5px; }
  &::-webkit-scrollbar-thumb { width: 5px; border-radius: 4px; background: #999; opacity: 1; }

  button {
    position: relative;
    display: flex;
    width: 100%;
    align-items: center;
    border: 0;
    background: #fff;
    color: #222;
    font-size: 14px;
    text-align: left;

    &[aria-pressed="true"] {
      color: #ff1a1a;

      &::after {
        position: absolute;
        top: 9px;
        right: 9px;
        width: 16px;
        height: 14px;
        background: currentColor;
        clip-path: polygon(0 47%, 14% 40%, 40% 62%, 94% 5%, 100% 0, 42% 100%);
        content: "";
      }
    }
  }

  &.region button {
    height: 45px;
    padding-inline: 15px;

    &::before {
      position: absolute;
      inset: auto 15px 0;
      border-bottom: 1PX solid #f2f2f2;
      content: "";
    }
    &[aria-pressed="true"]::after { top: 12px; right: 17px; }
  }

  &.category, &.letter {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));

    li { border-bottom: 1PX solid #ebebeb; }
    li:not(:nth-child(3n)) { border-right: 1PX solid #ebebeb; }
    button {
      height: calc(90px - 1PX);
      flex-direction: column;
      justify-content: center;
      gap: 10px;
      padding: 0 4px;
      text-align: center;
    }
  }

  &.category img { width: 30px; height: 30px; object-fit: contain; }
  &.letter button { font-size: 18px; font-weight: 550; }
}
.directory.filter-open .shop-grid { margin-top: 0; }
.shop-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 4%;
  row-gap: 9px;
  margin: 7px 6% 0 5%;
}
.state {
  display: flex;
  min-height: 60px;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 8px;
  color: #777;
  font-size: 13px;
}
.banner .state { height: 100%; }
.retry { border: 0; background: none; color: var(--directory-accent); font: inherit; }
.load-marker { height: 1px; }
.home-page :is(button, a):focus-visible { outline: 2PX solid var(--directory-accent); outline-offset: -2PX; }
</style>
