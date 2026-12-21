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
        <RouterLink class="shortcut" to="/find-car">
          <i class="brt-icon brt-car" aria-hidden="true"></i>
          {{ t("home.parkingShortcut") }}
        </RouterLink>
      </header>

      <div ref="scrollArea" class="home-content" :class="{ 'filter-open': activeFilter }">
        <section :aria-label="t('home.allCategories')" :aria-busy="categoriesLoading">
          <div v-if="categoriesLoading" class="state" role="status">{{ t("home.loading") }}</div>
          <PageError v-else-if="categoriesError">{{ t("home.categoriesError") }}</PageError>
          <ul v-else-if="categories.length" class="category-grid">
            <li v-for="category in categories" :key="category.ID">
              <button type="button" @click="openSearch(category)">
                <span class="category-icon">
                  <img v-if="category.IMAGE_URL" :src="category.IMAGE_URL" alt="" />
                </span>
                <span>{{ categoryName(category) }}</span>
              </button>
            </li>
          </ul>
        </section>

        <div v-if="bannerLoading || bannerError || banners.length" class="banner" :aria-busy="bannerLoading">
          <div v-if="bannerLoading" class="state" role="status">{{ t("home.loading") }}</div>
          <PageError v-else-if="bannerError">{{ t("home.bannerError") }}</PageError>
          <Swiper
            v-else-if="banners.length"
            :modules="[Autoplay]"
            :autoplay="banners.length > 1 ? { delay: 5000, disableOnInteraction: false } : false"
            :loop="banners.length > 1"
          >
            <SwiperSlide v-for="banner in banners" :key="banner.id || banner.previewImgUrl">
              <img :src="banner.previewImgUrl" :alt="banner.name || ''" />
            </SwiperSlide>
          </Swiper>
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
              <li v-if="openFilter.key === 'category' && filterCategoriesLoading" class="state" role="status">{{ t("home.loading") }}</li>
              <PageError v-else-if="openFilter.key === 'category' && filterCategoriesError">{{ t("home.categoriesError") }}</PageError>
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
import HomeShopCard from "./components/HomeShopCard.vue";
import { homeKey, useHomeDirectory } from "./useHomeDirectory";

const router = useRouter();
const appStore = useAppStore();
const { t } = i18n.global;
const buildingId = computed(() => appStore.project?.building?.id);
const {
  banners, bannerLoading, bannerError, categories, categoriesLoading, categoriesError,
  filterCategories, filterCategoriesLoading, filterCategoriesError,
  regions, regionsError, records, selection, loading, error, hasMore, loadShops,
} = useHomeDirectory(appStore, buildingId);
const activeFilter = ref(null);
const scrollArea = ref(null);
const directory = ref(null);
const loadMarker = ref(null);
const letters = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

const categoryName = (item) =>
  (i18n.global.locale === "en" && item.CATEGORY_EN) || item.CATEGORY_NAME;
const filters = computed(() => [
  {
    key: "region",
    options: [
      { value: "", label: t("home.allRegions") },
      ...regions.value.map(item => ({
        value: item.REGION_ID,
        label: (i18n.global.locale === "en" && item.REGION_EN) || item.REGION_NAME,
      })),
    ],
  },
  {
    key: "category",
    options: [
      { value: "", label: t("home.allCategories"), image: allCategoriesIcon },
      ...filterCategories.value.map(item => ({
        value: item.ID,
        label: categoryName(item),
        image: item.IMAGE_URL,
        isFacility: item.CATEGORY_NAME === '公共设施',
      })),
    ],
  },
  {
    key: "letter",
    options: [{ value: "", label: "A-Z" }, ...letters.map(letter => ({ value: letter, label: letter }))],
  },
]);
const openFilter = computed(() => filters.value.find(filter => filter.key === activeFilter.value));

function openSearch(category) {
  const query = { searchVisible: "1", pageSource: homeKey, t: Date.now() };
  if (category) {
    Object.assign(query, {
      searchText: categoryName(category),
      categoryId: category.ID,
      uniqueKey: homeKey,
      searchType: "3",
    });
  }
  router.push({ path: "/map", query });
}

function selectOption(key, { value, isFacility }) {
  activeFilter.value = null;
  if (isFacility) {
    openSearch();
    return;
  }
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
    .state { grid-column: 1 / -1; }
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
