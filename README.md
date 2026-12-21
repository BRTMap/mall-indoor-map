# BRT · 商场室内地图：从品牌筛选到店铺导航

简体中文 · [English](README.en.md)　/　返回主仓库 · [室内地图与导航](https://github.com/Nanyou9/indoor-map/blob/main/README.md)

**线上体验**　[商场地图与品牌导购](https://brtmap.com/workspace/users/jianhaoyu-ai/mall-indoor-map/index.html)

这个 BRT Vue 3 商场导购示例展示了怎样从店铺目录进入室内地图。顾客可以按区域、分类或首字母查找商户，通过店铺卡片打开具体门店，还可以从首页进入寻车流程。

## 操作流程与源码入口

选择一个区域或楼层，再筛选类别。打开店铺卡片后，核对地图上的建筑和店铺位置，尤其要留意同一品牌的不同门店。

| 源码入口 | 阅读重点 |
| --- | --- |
| [src/views/home/useHomeDirectory.js](src/views/home/useHomeDirectory.js) | 查看区域排序、分类与字母条件、分页查询和按 POI 去重。 |
| [src/views/home/components/HomeShopCard.vue](src/views/home/components/HomeShopCard.vue) | 查看卡片如何把 `poiId` 和 `buildingId` 带到地图。 |
| [src/views/home/Index.vue](src/views/home/Index.vue) | 查看店铺列表、地图与寻车入口如何组合。 |
| [src/views/brand-list/](src/views/brand-list/) | 对照独立品牌列表与首页店铺目录。 |

## 本地运行

### 数据与发布边界

本仓库仅分发前端源码。首次运行前，请将获准使用的三份 JSON 放入**各工程**的 `public/local-data/`。每个工程独立配置。缺少数据时仍能构建，但无法展示实际地图。

| 文件 | 内容 |
| --- | --- |
| `project.json` | 包含 `code: 0`、`result.building`、`result.applications`、`result.functions` 的项目信息，顶层 `productApiOrigin` 填写获准使用的 HTTPS 服务源地址（不带路径或末尾斜杠） |
| `responses.json` | 按路径保存的非产品接口响应，如分类、搜索词与地图附加资源 |
| `places.json` | `all` 地点数组和按业务分类的地点列表 |

站点图片和定制配置可通过 `src/site.local.js` 默认导出。切勿在前端写入服务端密钥。开发与预览默认限本机。**浏览器可以读取本机演示数据，构建产物也会包含这些数据和定制素材。请勿直接分发本地目录或 dist。** 如需公开演示，应另备已授权的示例数据和受限的浏览器凭据。

建议使用 Node.js 22 和 npm。项目基于 Vue 3、Vite、Pinia 和 Vue Router，直接读取本地项目快照，无需配置项目签名。

在本机使用授权签名获取项目信息后，从响应中移除签名及账号字段，只在本地修改 `result.name` 和 `result.nameEn`。浏览器启动时直接读取 `project.json`，不发送项目签名。

> 产品信息、系统配置和其他带产品 ID 的业务请求直接访问线上服务，失败时不使用旧快照。主产品 ID 取自 `applications`，寻车等功能 ID 取自 `functions`。品牌列表和筛选项使用当前项目 ID、建筑 ID 和 `brand` 在线查询。普通 POI 搜索和分类继续读取本地文件。地图 SDK 和底图仍需联网。仅使用获准的测试数据，勿公开本地授权信息。

[`src/config.js`](src/config.js) · [`public/config.js`](public/config.js)

```sh
npm ci
npm run dev
```

打开 Vite 在终端打印的地址。在含有 `package.json` 的同一目录执行 `npm run build` 生成 `dist/`，再用 `npm run preview` 预览。

## 如何验证

用两个筛选条件定位一家店，再清空筛选并从完整列表打开同一门店。两次应指向相同的建筑与 POI。

## 常见问题

### 为什么店铺可见，地图却定位到其他楼栋？

对照卡片传出的 `buildingId`、`poiId` 与地图数据。跨楼栋门店不能仅凭品牌名做匹配。

### 更新店铺需要改页面吗？

目录通过 `searchMapPois` 查询。先更新项目中的商户与地点关联，检查筛选条件和查询结果，再决定是否需要调整卡片字段。

## 相关应用示例

| 选择示例 | 适合解决的问题 |
| --- | --- |
| [停车导航与反向寻车](https://github.com/Nanyou9/indoor-parking-navigation/blob/main/README.md) | 按设施查空位，按车牌找回车辆 |
| [触摸导引屏](https://github.com/Nanyou9/indoor-map-kiosk/blob/main/README.md) | 为公共触摸屏选择布局并验证扫码接续 |

## 使用与授权

本仓库提供前端示例，运行依赖 BRT 服务。复用或分发前，请分别确认源码、SDK、地图和业务素材的授权范围。公开配置与截图前请移除客户标识和未经授权的签名。
