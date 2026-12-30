# 商场导航与室内地图导购.智石科技

简体中文 · [English](README.en.md)　/　返回主仓库 · [室内地图与导航](https://github.com/BRTMap/indoor-map-examples)　·　[智石科技官网](https://brtbeacon.cn/)

**商场里怎么找到某家店？** 这个 Vue 3 商场导航示例把首页商铺目录、门店详情和室内地图连在一起。顾客可按区域、楼层、业态或首字母找店，选中门店后，在地图上查看位置并规划到店路线。

[智石科技](https://brtbeacon.cn/next/about)提供室内地图、定位与导航服务。相关产品见[智石智慧商场方案](https://brtbeacon.cn/next/solution/businessProposal)。

## 同一品牌有多家门店，如何导航到正确的一家？

[门店卡片](src/views/home/components/HomeShopCard.vue)会把楼栋和地点标识一起传给地图。即使两家店同名，顾客也能按楼栋和楼层选择目的地。接入室内定位后，可从“我的位置”开始步行导航。

## 线上体验

<p align="center">
  <strong>移动端应用</strong><br>
  <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/qr/mall-indoor-map-brtmap.png" width="212" alt="商场地图与品牌导购体验二维码"></a><br>
  <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/index.html">https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/index.html</a>
</p>

## 源码入口

| 源码入口 | 阅读重点 |
| --- | --- |
| [src/views/home/useHomeDirectory.js](src/views/home/useHomeDirectory.js) | 查看区域排序、分类与字母条件、分页查询和按 POI 去重。 |
| [src/views/home/components/HomeShopCard.vue](src/views/home/components/HomeShopCard.vue) | 查看卡片如何把 `poiId` 和 `buildingId` 带到地图。 |
| [src/views/home/Index.vue](src/views/home/Index.vue) | 查看首页商铺筛选、搜索与地图入口。 |

## 所需支持

接入自己的场馆时，登录[智石开放平台](https://open.brtmap.com)，在「建筑与地图 → 建筑管理」获取目标建筑的 `buildingID` 和对应的有效 `token`。

| 开发文档 | 接入说明 |
| --- | --- |
| [BRTMap · 室内地图](https://help.brtmap.com/docs/js/brtmap/BRTMAP.html) | 加载地图 SDK 的脚本和样式，准备有明确宽高的地图容器，再用 `brtmap.Map` 初始化地图。 |
| [BRTLoc · 室内定位](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html) | 手机端使用实时定位时，创建 `brtloc.Location`，监听 `location` 获取位置、`compass` 获取朝向。微信小程序、支付宝小程序和原生 App 的 H5 接入方式见文档。 |

将每家门店关联到对应楼栋和楼层的地图兴趣点（POI）。同一品牌有多个分店时，每家分店应有独立的地点标识。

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
| [医院科室导航](https://github.com/BRTMap/hospital-indoor-navigation) | 按楼层筛选科室，在地图上查看诊区并规划步行路线 |
| [会展地图与展位查找](https://github.com/BRTMap/exhibition-indoor-map) | 在手机上查找展位，或在横屏导引屏上规划路线后扫码同步到手机 |

## 联系方式

如需室内地图制作、跨楼层路网配置或现场定位接入，请邮件联系 [cloud@brtbeacon.com](mailto:cloud@brtbeacon.com?subject=BRTMap%20-%20Indoor%20Mapping%20Inquiry)，或用微信扫描下方二维码添加好友。添加时请备注 **BRTMap + 项目类型**，例如「BRTMap 展馆导览」。

<img src="https://raw.githubusercontent.com/BRTMap/.github/main/profile/codex-clipboard-8cf5e88d-306d-4590-93f9-7828b750b506.png" alt="微信添加好友二维码" width="240" />

## 合作品牌

<table>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-01.png" width="72" alt="华润"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-02.jpg" width="110" alt="银泰百货"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-03.jpg" width="110" alt="万达广场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-04.jpg" width="76" alt="奥特莱斯"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-05.jpg" width="106" alt="华侨城"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-06.jpg" width="110" alt="广州国际医药港"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/onepark.png" width="110" alt="湾悦城"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-08.jpg" width="96" alt="大悦城"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-09.jpg" width="110" alt="万科"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-10.jpg" width="88" alt="海雅缤纷城"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-11.jpg" width="110" alt="万象天地"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-12.png" width="53" alt="壹方城"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-13.jpg" width="103" alt="立秀宝"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-14.jpg" width="107" alt="九方"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-15.jpg" width="54" alt="华南城"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-16.jpg" width="110" alt="德汇"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-17.jpg" width="70" alt="建发集团"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-18.jpg" width="95" alt="V city"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-19.jpg" width="72" alt="杭州大厦501"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-20.jpg" width="110" alt="家汇生活广场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-21.png" width="91" alt="义乌小商品城"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-22.jpg" width="91" alt="新鸿基地产"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-23.png" width="110" alt="华润时代广场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-24.png" width="91" alt="广铁集团"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/shanghai-metro.png" width="91" alt="上海地铁"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-26.png" width="93" alt="海口美兰国际机场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-27.png" width="58" alt="青岛胶东国际机场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-28.png" width="91" alt="长沙黄花国际机场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/shenzhen-metro.png" width="110" alt="深圳地铁"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-30.png" width="91" alt="铁科院"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-31.png" width="109" alt="成都铁路局"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/nanning-airport.png" width="110" alt="南宁吴圩国际机场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-33.jpg" width="110" alt="武汉铁路局"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-34.png" width="110" alt="金科智汇谷"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-35.jpg" width="91" alt="新加坡樟宜机场"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-36.png" width="110" alt="天安云谷"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/xian-olympic.png" width="110" alt="西安奥体中心"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-38.png" width="110" alt="烟台八角湾国际会展中心"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-39.png" width="110" alt="国际橡塑展"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/shenzhen-world.png" width="110" alt="深圳国际会展中心"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-41.png" width="110" alt="成都市文化馆"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-42.png" width="110" alt="南国书香节"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-43.png" width="110" alt="锦州市中心医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-44.png" width="110" alt="绵阳市中心医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-45.png" width="110" alt="兰州大学第一医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-46.png" width="110" alt="湖南省肿瘤医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/jinan-hospital.png" width="110" alt="济南市中心医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-48.png" width="110" alt="苍南县人民医院"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-49.png" width="110" alt="上海杨浦区市东医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-50.png" width="110" alt="海宁市中医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-51.png" width="110" alt="浙江省天台县人民医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-52.png" width="110" alt="榆林康复医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-53.png" width="110" alt="浙江省舟山医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-54.png" width="110" alt="上海杨浦区中医医院"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-55.png" width="110" alt="东胜区人民医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-56.png" width="110" alt="安徽省第二人民医院"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-57.png" width="110" alt="医数通"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-58.jpg" width="91" alt="心智医联"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-59.png" width="102" alt="香港城市大学"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-60.png" width="76" alt="香港理工大学"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/tongji.png" width="110" alt="同济大学"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-62.png" width="110" alt="无限极"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-63.png" width="110" alt="科拓停车"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-64.png" width="93" alt="海康威视"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-65.png" width="91" alt="慧聪网"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-66.png" width="91" alt="雷士照明"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-67.png" width="110" alt="艾科智泊"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-68.png" width="110" alt="富士智能"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-69.png" width="91" alt="格力"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-70.png" width="96" alt="博思高"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-71.png" width="91" alt="大华"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-72.png" width="91" alt="普华永道"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-73.png" width="91" alt="立方"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-74.jpg" width="91" alt="华为"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/baidu.png" width="80" alt="百度"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/china-telecom.png" width="110" alt="中国电信"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-77.png" width="110" alt="中国联通"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/alibaba.png" width="91" alt="阿里巴巴"></td>
  </tr>
</table>

[智石科技官网 · 合作品牌](https://brtbeacon.cn/next/about#partners)

## 使用与授权

本仓库的原创示例应用源码采用 [Apache License 2.0](LICENSE)。遵守协议即可使用、修改和分发这些代码，包括用于商业项目。再分发时，请按协议第 4 条附上协议副本、标明修改过的文件，并保留适用的声明。署名信息见 [NOTICE](NOTICE)。

开源授权仅涵盖上述源码。使用其他资源时，请分别确认授权范围。

- BRTMap 地图、定位和导航 SDK，以及建筑地图、兴趣点（POI）数据和在线服务，适用各自的授权条款。部署时请使用自己获授权的 API 密钥和访问令牌。
- BRTMap 和其他品牌的名称、商标及标识归各自权利人所有。使用品牌标识须遵守相应的商标规则。
- 图片、视频、字体等素材及第三方依赖适用各自的许可条款。
