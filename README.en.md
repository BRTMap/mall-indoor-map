# Mall directory and indoor navigation · BRTMap

Shoppers can browse by brand, floor or category and check the building and floor before choosing a branch.

**[Try the store directory](https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/index.html)** · **[Discuss mall navigation on WeChat](#contact)** · [Integration](#setup) · [简体中文](README.md)

> **Try it**　Search for NIKE, open the store details, check the floor and set the store as your destination.

| Store map | Scan for mobile |
| :---: | :---: |
| <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/mall-indoor-map/docs/demos/mall-map.jpg" alt="Mall directory" width="142"></a> | <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/index.html"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/qr/mall-indoor-map-brtmap.png" alt="Mall directory demo QR" width="144"></a> |

**Selected BrightBeacon partners** · [More partners](https://brtbeacon.cn/next/about#partners)

<table>
  <tr>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-03.jpg" width="110" alt="Wanda Plaza"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-02.jpg" width="110" alt="Intime Department Store"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-08.jpg" width="96" alt="Joy City"></td>
    <td align="center" width="25%"><img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/mall-indoor-map/readme/partners/brand-11.jpg" width="110" alt="The MixC"></td>
  </tr>
</table>

[BrightBeacon](https://brtbeacon.cn/next/about) · [Retail solutions](https://brtbeacon.cn/next/solution/businessProposal) · [All 9 demos](https://github.com/BRTMap/indoor-map-examples/blob/main/README.en.md#demos)

## Store listings and parking

Looking for your car? Try [car finder demo](https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/indoor-parking-navigation/index.html).

Assign each branch its own map POI. The directory uses the building and POI IDs to open the right branch. Check floor information whenever tenant records change.

<a name="setup"></a>

## Use your own venue

Verify your building ID and map token in the [BRT Open Platform](https://open.brtmap.com) under 建筑与地图 → 建筑管理.

Create the Git-ignored `src/site.local.js` with a default export containing `baseSign`. Use a project signature approved for browser use. Check [public/config.js](public/config.js) for overrides. The [project lookup](src/api/modules/comm.js) validates the signature online. Ensure the project, store and map services are reachable.

[Map API](https://help.brtmap.com/docs/js/brtmap/BRTMAP.html) · [Positioning](https://help.brtmap.com/docs/js/brtloc/BRTLOC.html) · [SDK playground](https://help.brtmap.com/online-example-threejs/index.html) · [BrightBeacon](https://brtbeacon.cn/)

If you need a project configuration, try the live demo or [request evaluation access](#contact).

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

For indoor mapping, multi-floor routing or on-site positioning, email [cloud@brtbeacon.com](mailto:cloud@brtbeacon.com) or scan the QR code below to add us on WeChat. In your friend request, include **BRTMap + project type**, for example, “BRTMap exhibition guide”.

<img src="https://brtmap.com/workspace/users/jianhaoyu-ai/BRTMap/assets/mall-indoor-map/docs/readme/wechat.png" alt="Scan to add us on WeChat" width="240" />

## Usage and licensing

The original sample application code in this repository is licensed under the [Apache License 2.0](LICENSE). You may use, modify and distribute it, including in commercial projects, subject to the license. When redistributing the code, include a copy of the license, mark modified files and retain applicable notices as required by Section 4. See [NOTICE](NOTICE) for attribution.

This license covers only the original sample code. Check the terms for other resources separately.

- The BRTMap mapping, positioning and navigation SDKs, building maps, point of interest (POI) data and online services have separate terms. Use your own authorized API keys and access tokens for deployment.
- BRTMap and other brand names, trademarks and logos belong to their respective owners. Follow the applicable trademark rules when using them.
- Assets such as images, videos and fonts, as well as third-party dependencies, are subject to their own licenses.
