import { reactive, shallowRef, watch } from "vue";
import Config from "@/config";

const sdkUrl = "https://brtmap.com/sdk/tools/map-scene/editor-v6/index.js";
const sources = {
  production: "https://brtmap.com/prod/editors/map-scene-upload/building/",
  test: "https://brtmap.com/workspace/users/tanjun-ai/editors/map-scene-upload/building/",
};

// 与宿主的 $map 一一对应。只管理 EditorV6 自己的事件和资源。
export const editorV6Options = reactive({
  enabled: Config.editorV6?.enabled !== false,
  environment: Config.editorV6?.environment || "auto",
  types: { models: true, topImages: true, textures: true, ...Config.editorV6?.types },
});
export const editorV6State = shallowRef(null);

let map;
let content;
let buildingId;
let sourceBaseUrl;
let generation = 0;
let stopWatching;

function release() {
  generation++;
  content?.destroy();
  content = null;
  editorV6State.value = null;
}

function reportError(error, revision) {
  if (revision !== generation || error?.name === "AbortError") return;
  globalThis.console.warn("[map editor v6]", error);
  editorV6State.value = { ...editorV6State.value, status: "ERROR" };
}

async function loadContent(instance, revision, load) {
  // 首次投影可能早于贴图就绪，SDK 已报 READY 但视口仍有未完成对象。
  // 仅对本次加载中明确的投影错误补试一次，正常加载和楼层变化不重复请求。
  let projectionError = false;
  const onError = (error) => {
    if (error.code === "OBJECT_PROJECTION") projectionError = true;
  };
  instance.on("error", onError);
  try {
    await load();
  } finally {
    instance.off("error", onError);
  }
  if (revision !== generation || !projectionError) return;
  const state = instance.getState();
  if (state.status === "READY" && state.viewport.ready < state.viewport.expected && !state.failureCount) {
    await instance.reload();
  }
}

async function mount() {
  release();
  const revision = generation;
  editorV6State.value = { status: "LOADING" };
  try {
    const plugin = await import(/* @vite-ignore */ sdkUrl);
    if (revision !== generation) return;
    const sdk = globalThis.brtmap;
    const EditorV6 = plugin.install(sdk);
    const instance = new EditorV6({
      rootURL: "https://brtmap.com",
      sourceBaseUrl,
      sdk,
      types: { ...editorV6Options.types },
      interaction: { enabled: false, selectOnClick: false },
    });
    instance.on("statechange", (state) => {
      if (revision === generation) editorV6State.value = state;
    });
    try {
      instance.addTo(map);
    } catch (error) {
      instance.destroy();
      throw error;
    }
    content = instance;
    await loadContent(instance, revision, () => instance.whenReady());
  } catch (error) {
    reportError(error, revision);
  }
}

function buildingRendered() {
  const info = map?.getCurrentBuildingInfo();
  const id = info?.buildingID || info?.buildingId || info?.building?.buildingID || info?.building?.buildingId;
  if (!id || String(id) === buildingId) return;
  buildingId = String(id);
  void mount();
}

function detach() {
  map?.off("building.rendered", buildingRendered);
  release();
  map = null;
  buildingId = null;
}

export function stopEditorV6() {
  stopWatching?.();
  stopWatching = null;
  detach();
}

export function startEditorV6(nextMap) {
  stopEditorV6();
  stopWatching = watch(editorV6Options, async ({ enabled, environment: override, types }) => {
    if (!enabled) return detach();
    const environment = override === "test" || override === "production" ? override : Config.serviceEnvironment;
    const source = sources[environment];
    if (!map || source !== sourceBaseUrl) {
      if (map) detach();
      map = nextMap;
      sourceBaseUrl = source;
      map.on("building.rendered", buildingRendered);
      buildingRendered();
      return;
    }
    const revision = generation;
    try {
      await content?.setOptions({ types: { ...types } });
    } catch (error) {
      reportError(error, revision);
    }
  }, { immediate: true });
}

export async function reloadEditorV6() {
  if (!map || !buildingId) return;
  if (!content) return mount();
  const revision = generation;
  const instance = content;
  try {
    await loadContent(instance, revision, () => instance.reload());
  } catch (error) {
    reportError(error, revision);
  }
}
