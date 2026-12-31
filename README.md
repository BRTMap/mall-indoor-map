# 商场电子导购与室内导航 · BRTMap

顾客按品牌、楼层或品类找店。遇到同名分店，可以核对楼栋和楼层，再规划到店路线。

**[体验商场导购](https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/index.html)** · **[微信咨询商场导购接入](#联系方式)** · [接入说明](#setup) · [English](README.en.md)

> **试一试**　搜索「NIKE」，打开门店详情，核对楼层后将这家店设为终点。

| 门店地图 | 扫码体验手机端 |
| :---: | :---: |
| <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/mall-indoor-map/docs/demos/mall-map.jpg" alt="商场电子导购" width="142"></a> | <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/qr/mall-indoor-map-brtmap.png" alt="商场电子导购体验二维码" width="144"></a> |

**智石科技 · 部分合作品牌** · [查看更多合作品牌](https://brtbeacon.cn/next/about#partners)

<table>
  <tr>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-03.jpg" width="110" alt="万达广场"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-02.jpg" width="110" alt="银泰百货"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-08.jpg" width="96" alt="大悦城"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-11.jpg" width="110" alt="万象天地"></td>
  </tr>
</table>

[智石科技](https://brtbeacon.cn/next/about) · [智慧商场方案](https://brtbeacon.cn/next/solution/businessProposal) · [全部 9 个示例](https://github.com/BRTMap/indoor-map-examples#demos)

## 门店目录与停车场寻车

离店后要找车？试试[停车场反向寻车](https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/indoor-parking-navigation/index.html)。

每个分店应有独立的地图地点 ID。目录按楼栋和地点 ID 打开门店，更新商户信息时请同步核对门店楼层。

<a name="setup"></a>

## 接入自己的建筑

从[智石开放平台](https://open.brtmap.com)的「建筑与地图 → 建筑管理」核对建筑 ID 和地图访问令牌。

在应用目录新建已被 Git 忽略的 `src/site.local.js`，默认导出含 `baseSign` 的对象，使用获准在浏览器中使用的项目签名。检查 [public/config.js](public/config.js) 中是否有同名覆盖项。启动时应用通过[项目查询接口](src/api/modules/comm.js)校验签名并获取项目。请确认网络可访问项目、门店和地图服务。

[地图 API](https://help.brtmap.com/docs/js/brtmap/BRTMAP.html) · [室内定位](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html) · [SDK 交互示例](https://help.brtmap.com/online-example-threejs/index.html) · [智石科技官网](https://brtbeacon.cn/)

还没有项目配置？可以先在线体验，或[申请试用配置](#联系方式)。

## 本地运行

使用 Node.js 22 和 npm。

```sh
npm ci
npm run dev
```

在工程目录执行 `npm run build` 生成 `dist/`，运行 `npm run preview` 预览构建结果。

## 源码入口

| 源码入口 | 阅读重点 |
| --- | --- |
| [src/views/home/useHomeDirectory.js](src/views/home/useHomeDirectory.js) | 查看区域排序、分类与字母条件、分页查询和按 POI 去重。 |
| [src/views/home/components/HomeShopCard.vue](src/views/home/components/HomeShopCard.vue) | 查看卡片如何把 `poiId` 和 `buildingId` 带到地图。 |
| [src/views/home/Index.vue](src/views/home/Index.vue) | 查看首页商铺筛选、搜索与地图入口。 |

## 接入前常见问题

**如何避免顾客走到同名门店？**

维护门店编号与建筑、楼层、POI 的映射。优先按唯一标识选择终点，搬迁或撤店后同步更新门店目录和地图。

**没有现场定位也能体验吗？**

可以。选择地图上已有的地点作起点，选择另一楼层的店铺作终点，再启动模拟导航。跨楼层路线需要已连通的楼梯或电梯路网。

**能否接入现有应用？**

可先用 H5 验证选点与路线，再确认业务系统的科室、展位、门店或车位编号与地图 POI 的对应关系。微信小程序、支付宝小程序和原生 App 的定位接入见[定位文档](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html)。

[查看全部行业功能和在线体验](https://github.com/BRTMap/indoor-map-examples#demos)

<a name="项目咨询"></a>

## 联系方式

如需室内地图制作、跨楼层路网配置或现场定位接入，请邮件联系 [cloud@brtbeacon.com](mailto:cloud@brtbeacon.com)，或用微信扫描下方二维码添加好友。添加时请备注 **BRTMap + 项目类型**，例如「BRTMap 展馆导览」。

<img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/mall-indoor-map/docs/readme/wechat.png" alt="微信添加好友二维码" width="240" />

## 使用与授权

本仓库的原创示例应用源码采用 [Apache License 2.0](LICENSE)。遵守协议即可使用、修改和分发这些代码，包括用于商业项目。再分发时，请按协议第 4 条附上协议副本、标明修改过的文件，并保留适用的声明。署名信息见 [NOTICE](NOTICE)。

开源授权仅涵盖上述源码。使用其他资源时，请分别确认授权范围。

- BRTMap 地图、定位和导航 SDK，以及建筑地图、兴趣点（POI）数据和在线服务，适用各自的授权条款。部署时请使用自己获授权的 API 密钥和访问令牌。
- BRTMap 和其他品牌的名称、商标及标识归各自权利人所有。使用品牌标识须遵守相应的商标规则。
- 图片、视频、字体等素材及第三方依赖适用各自的许可条款。
