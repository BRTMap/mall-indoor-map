import Config from '@/config';

function numeric(value) {
  if (value == null || value === '' || typeof value === 'boolean') return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}

// Translate /config/map fields to the current SDK's MapOptions.
export function getMapInitOptions(setting = {}, overrides = {}) {
  const options = {};
  const floorID = setting.initFloorId;
  if (floorID) options.floorID = floorID;
  const floorZoom = setting.floorInitZoom?.find(item => item.floorId === floorID)?.initZoom;
  const numbers = {
    zoom: floorZoom,
    pitch: setting.initPitch,
    heading: setting.initBearing,
    minZoom: setting.minMapZoom,
    maxZoom: setting.maxMapZoom,
  };
  for (const [key, value] of Object.entries(numbers)) {
    const number = numeric(value);
    if (number !== undefined) options[key] = number;
  }

  // Forward only documented MapOptions, not navigation/location/UI settings.
  for (const key of ['buildings', 'coordType', 'center', 'viewMode', 'floorMode', 'floorSpacing', 'visibilityMode', 'visibilityBuildings']) {
    if (setting[key] != null) options[key] = setting[key];
  }
  const labelStyle = { ...setting.labelStyle };
  if (setting.textColor) labelStyle.fontColor = setting.textColor;
  if (setting.textStroke) labelStyle.strokeColor = setting.textStroke;
  const fillStyle = { ...setting.fillStyle };
  const opacity = numeric(setting.threeDimensionalTransparency);
  if (opacity !== undefined) fillStyle.extrusionOpacity = opacity;
  return {
    ...options,
    ...overrides,
    labelStyle: { ...labelStyle, ...overrides.labelStyle },
    fillStyle: { ...fillStyle, ...overrides.fillStyle },
  };
}

let restoreTestOverrides;

export function configureMapSDK() {
  restoreTestOverrides?.();
  restoreTestOverrides = null;
  const api = { ...Config.cdns.map.api };
  delete api.baseURL;
  const sdk = window.brtmap.Config;
  Object.assign(sdk, api);
  if (Config.serviceEnvironment !== 'test') return;

  // 只撤销本次测试环境写入的配置，正式项目首次启动不写 SDK 域名。
  const location = Config.cdns.location.api;
  const navigation = Config.cdns.navigation.api;
  const overrides = [[sdk, 'baseURL'], [location, 'baseURL'], [navigation, 'onlineVoiceURL']];
  const defaults = overrides.map(([target, key]) => target[key]);
  for (const [target, key] of overrides) target[key] = '//map-sdk-test.brtmap.com';
  restoreTestOverrides = () => {
    overrides.forEach(([target, key], index) => { target[key] = defaults[index]; });
  };
}

export async function createMap(container, outdoorOpts, indoorOpts) {
  return {
    $worldMap: null,
    $map: new window.brtmap.Map(container, indoorOpts),
  };
}
