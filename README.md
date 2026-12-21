[![智石科技 · 西安奥体中心室内外导航](docs/readme/cover.webp)](https://brtbeacon.cn/)

# BRT · 商场室内地图与品牌导购

简体中文 · [English](README.en.md)　/　返回主仓库 · [室内地图与导航](https://github.com/Nanyou9/indoor-map/blob/main/README.md)　·　[智石科技官网](https://brtbeacon.cn/)

[重庆智石网络科技有限公司](https://brtbeacon.cn/next/about)专注于数字空间技术，将室内地图与物联网定位结合起来。商场、医院和展馆可以在同一张地图上为访客提供找店、导诊和路线指引，也可以用它管理场内人员和资产。

[智石智慧商场方案](https://brtbeacon.cn/next/solution/businessProposal)把品牌目录与室内地图连接起来。顾客可以按区域、楼层、业态或首字母找店，点开门店卡片查看它在商场中的位置，再规划到店路线。首页还提供反向寻车入口。

## 线上体验

<p align="center">
  <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/mall-indoor-map/index.html"><strong>商场地图与品牌导购</strong><br><img src="docs/readme/qr/mall-indoor-map.png" width="212" alt="商场地图与品牌导购体验二维码"></a>
</p>

## 源码入口

| 源码入口 | 阅读重点 |
| --- | --- |
| [src/views/home/useHomeDirectory.js](src/views/home/useHomeDirectory.js) | 查看区域排序、分类与字母条件、分页查询和按 POI 去重。 |
| [src/views/home/components/HomeShopCard.vue](src/views/home/components/HomeShopCard.vue) | 查看卡片如何把 `poiId` 和 `buildingId` 带到地图。 |
| [src/views/home/Index.vue](src/views/home/Index.vue) | 查看店铺列表、地图与寻车入口如何组合。 |
| [src/views/brand-list/](src/views/brand-list/) | 对照独立品牌列表与首页店铺目录。 |

## 本地运行

使用 Node.js 22 和 npm。

```sh
npm ci
npm run dev
```

在工程目录执行 `npm run build` 生成 `dist/`，运行 `npm run preview` 预览构建结果。

## 相关应用示例

| 选择示例 | 适合解决的问题 |
| --- | --- |
| [停车导航与反向寻车](https://github.com/Nanyou9/indoor-parking-navigation/blob/main/README.md) | 按设施查空位，按车牌找回车辆 |
| [触摸导引屏](https://github.com/Nanyou9/indoor-map-kiosk/blob/main/README.md) | 在导引屏上规划路线，扫码后在手机上继续导航 |

## 合作品牌

<table>
  <tr>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/onepark.png" width="132" alt="湾悦城"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/shanghai-metro.png" width="102" alt="上海地铁"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/shenzhen-metro.png" width="132" alt="深圳地铁"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/nanning-airport.png" width="132" alt="南宁吴圩国际机场"></a></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/xian-olympic.png" width="132" alt="西安奥体中心"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/shenzhen-world.png" width="132" alt="深圳国际会展中心"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/jinan-hospital.png" width="132" alt="济南市中心医院"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/tongji.png" width="105" alt="同济大学"></a></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/baidu.png" width="98" alt="百度"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/china-telecom.png" width="114" alt="中国电信"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/alibaba.png" width="114" alt="阿里巴巴"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/wechat.png" width="114" alt="微信"></a></td>
  </tr>
</table>

[查看智石官网的全部合作品牌](https://brtbeacon.cn/next/about#partners)

## 使用与授权

本示例依赖 BRT 服务。复用或分发前，请确认源码、SDK、地图和图片的授权范围。各品牌标识归其权利人所有。
