//
export const routes = [
  //
  {
    path: "/",
    redirect: "/home",
  },
  // Home
  {
    path: "/home",
    name: "home",
    meta: { uniqueKey: "home" },
    component: () => import("@/views/home/Index.vue"),
  },
  // Map
  {
    path: "/map",
    component: () => import("@/views/map/Index.vue"),
  },

  // Collection
  {
    path: "/collection",
    component: () => import("@/views/collection/Index.vue"),
  },
  // 已下线页面的旧链接返回首页，不携带原页面的查询参数。
  {
    path: "/:retired(nursing-room|empty-parking-nav|brand-list|find-car)/:pathMatch(.*)*",
    redirect: { path: "/home", query: {} },
  },
];
