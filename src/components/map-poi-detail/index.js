import { createApp, reactive } from "vue";

const instance = reactive({
  _promise: null,
  object: null,
  visible: false,
  install: () => {
    if (!instance._promise) {
      instance._promise = (async () => {
        const component = (await import("./Index.vue"))?.default;
        const element = document.createElement("div");
        document.body.appendChild(element);
        instance.object = createApp(component).mount(element);
      })();
    }
    return instance._promise;
  },
  show: (poi) => {
    instance.install().then(() => {
      instance.visible = true;
      instance.object?.show?.(poi);
    });
  },
  hide: (options) => {
    instance.install().then(() => {
      instance.visible = false;
      instance.object?.hide?.(options);
    });
  },
});

export default instance;
