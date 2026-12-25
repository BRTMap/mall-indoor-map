import request from '@/api/request';
import Config from '@/config';
import i18n from '@/i18n';
import { selectProject } from '../snapshot';

const origins = {
  production: 'https://nav-api.brtmap.com',
  test: 'https://saas4-test.brtmap.com',
};

function invalidSign(data) {
  if (!data || data.code === 0) return false;
  const message = String(typeof data === 'string' ? data : data.message || data.msg || '').trim();
  return /^(?:项目)?(?:签名|sign(?:ature)?)\s*(?:有误|错误|无效|不存在)(?:$|[，。！,!.\s])/i.test(message) ||
    /^(?:project\s+)?sign(?:ature)?\s+(?:is\s+)?(?:invalid|incorrect|wrong)\b/i.test(message) ||
    /^(?:invalid|incorrect|wrong)\s+(?:project\s+)?sign(?:ature)?\b/i.test(message);
}

async function queryProject(baseURL, sign) {
  try {
    return await request.get('/saas/atom/projects:findBySign', {
      baseURL, params: { sign }, timeout: 15000,
    });
  } catch (error) {
    // 响应拦截器已提取非 2xx 响应正文。网络异常没有业务响应。
    if (error instanceof Error) throw new Error(i18n.global.t('startup.loadError'));
    if (invalidSign(error)) return error;
    throw new Error(error?.message || error?.msg || i18n.global.t('startup.loadError'));
  }
}

export async function getProject(sign = Config.baseSign) {
  if (!sign) throw new Error(i18n.global.t('startup.signInvalid'));
  let environment = 'production';
  let response = await queryProject(origins.production, sign);
  if (invalidSign(response)) {
    environment = 'test';
    response = await queryProject(origins.test, sign);
    if (invalidSign(response)) throw new Error(i18n.global.t('startup.signInvalid'));
  }
  const project = response?.result;
  if (response?.code !== 0 || !project?.id || !project.building?.id || !project.building.token) {
    throw new Error(response?.message || response?.msg || i18n.global.t('startup.loadError'));
  }
  Config.serviceURL = origins[environment];
  Config.serviceEnvironment = environment;
  request.defaults.baseURL = Config.serviceURL;
  selectProject(project);
  return response;
}

// 产品信息
export function getProduct(productId = "") {
  return request(`/c-client/h5-template/product/${productId}`)
}
// 系统设置
export function getSystemConfig(productId = "") {
  return request(`/c-client/h5-template/product/${productId}/config/system-config`)
}
// 导引屏路线的起点是机器屏位置。
export function getGuideScreenInfo(productId, screenId) {
  return request(`/guide-screen/h5-template/product/${encodeURIComponent(productId)}/guide-screen/${encodeURIComponent(screenId)}`);
}
// 地图配置
export function getMapConfig(productId = "") {
  return request(`/c-client/h5-template/product/${productId}/config/map`)
}
// 室外配置
export function getOutdoorConfig(productId = "") {
  return request(`/c-client/v5/product/${productId}/unibody-navigate/config`)
}
// 室内外路线中转点
export function getRouteWayPoints(productId = "") {
  return request(`/c-client/h5-template/product/${productId}/unibody-navigate/fixed-point`)
}

// 跨楼层设施导航图标
export function getCrossFloorImages(projectId = "") {
  return request(`/map-nav/atom/projects/${projectId}/cross-floor-facility-categories`)
}
