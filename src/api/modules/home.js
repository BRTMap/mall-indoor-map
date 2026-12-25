import request from "@/api/request"
import { searchMapPois } from "./map"

export function getHomeBanners(productId) {
  if (!productId) throw new Error('Missing c-client product configuration');
  return request(`/c-client/h5-template/product/${encodeURIComponent(productId)}/banner/list`)
}

export function getSearchTerms(projectId = "") {
  return request(`/map-nav/atom/projects/${projectId}/search-terms`)
}

export function getHotSelected(projectId = "", buildingId = "", key = "2", config = {}) {
  return request(`/map-poi/${projectId}/${buildingId}/public/hot/selected/${key}`, config)
}

export function extractDestinations(projectId = "", formData) {
  return request.post(`/map-nav/atom/projects/${projectId}/audios:extractsDestinations`, formData, {
    headers: {
      "Content-Type": "application/octet-stream",
    },
  })
}

export function getHomeRegions(projectId, buildingId) {
  return request(`/map-poi/${projectId}/${buildingId}/search/poi/find-region`);
}

// 分类名称没有直接命中时，按首页目录的细分类名称归集当前项目的商铺。
export async function findCategoryShops(projectId, names, isCurrent) {
  const shops = new Map();
  let pageNo = 0;
  let pageTotal = 1;
  while (pageNo < pageTotal && isCurrent()) {
    const response = await searchMapPois(projectId, {
      sort: "PINYIN_INITIALS", allowNameEmpty: false, pageNo, pageSize: 100,
    });
    const result = response?.result;
    if (response?.code !== 0 || !Array.isArray(result?.content)) throw new Error("Invalid shop response");
    for (const poi of result.content) {
      if (poi.POI_ID && names.has(poi.CATEGORY_NAME?.trim())) shops.set(poi.POI_ID, poi);
    }
    if (!result.content.length) break;
    pageTotal = Number(result.pageTotal);
    pageNo++;
  }
  return [...shops.values()];
}
