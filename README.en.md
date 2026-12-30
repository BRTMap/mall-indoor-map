# Shopping mall navigation and store directory with BRTMap

[简体中文](README.md) · [All demos](https://github.com/BRTMap/indoor-map-examples/blob/main/README.en.md#demos) · [Integration](#setup) · [Contact](mailto:cloud@brtbeacon.com?subject=BRTMap%20Retail)

Open a store from the directory, distinguish branches by building and floor, and plan a route to the selected location.

**[Try Mall directory](https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/index.html)** · [Retail solutions](https://brtbeacon.cn/next/solution/businessProposal)

## Try a route

Search for NIKE or narrow the directory by floor and category. Open the store, check the floor and set it as the destination. For parking, use the separate [car finder demo](https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/indoor-parking-navigation/index.html).

Assign each branch its own map POI. The directory uses the building and POI IDs to open the right branch. Check floor information whenever tenant records change.

<p align="center">
  <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/index.html"><img src="https://raw.githubusercontent.com/BRTMap/indoor-map-examples/main/docs/demos/mall-map.jpg" alt="Mall directory" width="205"></a>
  <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/qr/mall-indoor-map-brtmap.png" alt="Mall directory demo QR" width="156"></a>
</p>

Open the mobile example by clicking the preview or scanning the QR code.

<a name="setup"></a>

## Use your own venue

Verify your building ID and map token in the [BRT Open Platform](https://open.brtmap.com) under 建筑与地图 → 建筑管理.

Create the Git-ignored `src/site.local.js` with a default export containing `baseSign`. Use a project signature approved for browser use. Check [public/config.js](public/config.js) for overrides. The [project lookup](src/api/modules/comm.js) validates the signature online. Ensure the project, store and map services are reachable.

Browser clients can read frontend configuration and static files. Only use data approved for client access. Keep server secrets out of these files.

[Map API](https://help.brtmap.com/docs/js/brtmap/BRTMAP.html) · [Positioning](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html) · [SDK playground](https://help.brtmap.com/online-example-threejs/index.html) · [BrightBeacon](https://brtbeacon.cn/)

If you need a project configuration, try the live demo or [request evaluation access](mailto:cloud@brtbeacon.com?subject=BRTMap%20Retail%20Demo%20Access).

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` in the app directory to generate `dist/` and `npm run preview` to preview the build.

## Source guide

| Source | What to look for |
| --- | --- |
| [src/views/home/useHomeDirectory.js](src/views/home/useHomeDirectory.js) | Trace area ordering, filters, pagination and POI deduplication. |
| [src/views/home/components/HomeShopCard.vue](src/views/home/components/HomeShopCard.vue) | See how cards pass `poiId` and `buildingId` to the map. |
| [src/views/home/Index.vue](src/views/home/Index.vue) | Review the store filters, search and map link on the home page. |

## Before integration

**How do I route to the correct branch?**

Map each branch ID to a building, floor and POI. Select destinations by unique ID and update both directory and map when a tenant moves or closes.

**Can I try directions off site?**

Yes. Set a mapped place as the start, choose a store on another floor and run simulated navigation. Routes between floors need connected stairs or lifts in the routing network.

**Can I integrate an existing app?**

Start with the mobile web demo and match your department, booth, store or space IDs to map POIs. See the [positioning guide](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html) for WeChat Mini Programs, Alipay Mini Programs and native apps.

[See all industry demos](https://github.com/BRTMap/indoor-map-examples/blob/main/README.en.md#demos)

## Contact

[cloud@brtbeacon.com](mailto:cloud@brtbeacon.com?subject=BRTMap%20Retail) · Include the venue type, number of buildings and floors, target devices and whether you need live positioning.

<img src="https://raw.githubusercontent.com/BRTMap/.github/main/profile/codex-clipboard-8cf5e88d-306d-4590-93f9-7828b750b506.png" alt="Contact us on WeChat" width="156">

## Usage and licensing

The original sample application code in this repository is licensed under the [Apache License 2.0](LICENSE). You may use, modify and distribute it, including in commercial projects, subject to the license. When redistributing the code, include a copy of the license, mark modified files and retain applicable notices as required by Section 4. See [NOTICE](NOTICE) for attribution.

This license covers only the original sample code. Check the terms for other resources separately.

- The BRTMap mapping, positioning and navigation SDKs, building maps, point of interest (POI) data and online services have separate terms. Use your own authorized API keys and access tokens for deployment.
- BRTMap and other brand names, trademarks and logos belong to their respective owners. Follow the applicable trademark rules when using them.
- Assets such as images, videos and fonts, as well as third-party dependencies, are subject to their own licenses.

<details>
<summary>BrightBeacon partners</summary>

<table>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-01.png" width="72" alt="China Resources"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-02.jpg" width="110" alt="Intime Department Store"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-03.jpg" width="110" alt="Wanda Plaza"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-04.jpg" width="76" alt="Outlet"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-05.jpg" width="106" alt="OCT"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-06.jpg" width="110" alt="Guangzhou International Medicine Port"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/onepark.png" width="110" alt="OnePark"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-08.jpg" width="96" alt="Joy City"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-09.jpg" width="110" alt="Vanke"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-10.jpg" width="88" alt="HaiYa Mega Mall"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-11.jpg" width="110" alt="The MixC"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-12.png" width="53" alt="Uniwalk"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-13.jpg" width="103" alt="Little Socium"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-14.jpg" width="107" alt="S Square"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-15.jpg" width="54" alt="China South City"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-16.jpg" width="110" alt="Doowin"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-17.jpg" width="70" alt="C&amp;D Group"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-18.jpg" width="95" alt="V city"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-19.jpg" width="72" alt="Hangzhou Tower 501"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-20.jpg" width="110" alt="Hometown"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-21.png" width="91" alt="Yiwu International Trade Market"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-22.jpg" width="91" alt="Sun Hung Kai Properties"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-23.png" width="110" alt="Times Square"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-24.png" width="91" alt="Guangzhou Railway Group"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/shanghai-metro.png" width="91" alt="Shanghai Metro"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-26.png" width="93" alt="Haikou Meilan International Airport"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-27.png" width="58" alt="Qingdao Jiaodong International Airport"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-28.png" width="91" alt="Changsha Huanghua International Airport"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/shenzhen-metro.png" width="110" alt="Shenzhen Metro"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-30.png" width="91" alt="China Academy of Railway Sciences"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-31.png" width="109" alt="Chengdu Railway Bureau"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/nanning-airport.png" width="110" alt="Nanning Wuxu International Airport"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-33.jpg" width="110" alt="Wuhan Railway Bureau"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-34.png" width="110" alt="Jinke Zhihuigu"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-35.jpg" width="91" alt="Singapore Changi Airport"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-36.png" width="110" alt="Cloud Park"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/xian-olympic.png" width="110" alt="Xi’an Olympic Sports Center"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-38.png" width="110" alt="Yantai Bajiaowan International Convention and Exhibition Center"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-39.png" width="110" alt="CHINAPLAS 2023"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/shenzhen-world.png" width="110" alt="Shenzhen World Exhibition and Convention Center"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-41.png" width="110" alt="Chengdu Cultural Center"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-42.png" width="110" alt="South China Book Festival"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-43.png" width="110" alt="Central Hospital of Jinzhou"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-44.png" width="110" alt="Mianyang Central Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-45.png" width="110" alt="The First Hospital of Lanzhou University"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-46.png" width="110" alt="Hunan Cancer Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/jinan-hospital.png" width="110" alt="Jinan Central Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-48.png" width="110" alt="Cangnan County People’s Hospital"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-49.png" width="110" alt="Shidong Hospital, Yangpu, Shanghai"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-50.png" width="110" alt="Haining Hospital of Traditional Chinese Medicine"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-51.png" width="110" alt="Tiantai County People’s Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-52.png" width="110" alt="Yulin Rehabilitation Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-53.png" width="110" alt="Zhoushan Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-54.png" width="110" alt="Yangpu Hospital of Traditional Chinese Medicine, Shanghai"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-55.png" width="110" alt="Dongsheng District People’s Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-56.png" width="110" alt="Anhui No. 2 Provincial People’s Hospital"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-57.png" width="110" alt="Y-SOFT"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-58.jpg" width="91" alt="Smart Heart"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-59.png" width="102" alt="City University of Hong Kong"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-60.png" width="76" alt="The Hong Kong Polytechnic University"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/tongji.png" width="110" alt="Tongji University"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-62.png" width="110" alt="Infinitus"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-63.png" width="110" alt="Keytop"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-64.png" width="93" alt="Hikvision"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-65.png" width="91" alt="HC360"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-66.png" width="91" alt="NVC Lighting"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-67.png" width="110" alt="AKE"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-68.png" width="110" alt="Fujica"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-69.png" width="91" alt="Gree"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-70.png" width="96" alt="Boosted Goal"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-71.png" width="91" alt="Dahua"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-72.png" width="91" alt="PwC"></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-73.png" width="91" alt="Reformer"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-74.jpg" width="91" alt="Huawei"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/baidu.png" width="80" alt="Baidu"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/china-telecom.png" width="110" alt="China Telecom"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-77.png" width="110" alt="China Unicom"></td>
    <td align="center" valign="middle" width="16%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/alibaba.png" width="91" alt="Alibaba"></td>
  </tr>
</table>

[Partners on the BRT website](https://brtbeacon.cn/next/about#partners)

</details>
