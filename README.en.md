[![BRT indoor and outdoor wayfinding at Xi’an Olympic Sports Center](docs/readme/cover.webp)](https://brtbeacon.cn/)

# BRT · Shopping mall map and store directory

[简体中文](README.md) · English　/　Main repository · [Indoor maps and navigation](https://github.com/Nanyou9/indoor-map/blob/main/README.en.md)　·　[Official website](https://brtbeacon.cn/)

[智石科技 (BRT)](https://brtbeacon.cn/next/about) develops indoor mapping and positioning technology in Chongqing, China. Its maps help visitors find their way around malls, hospitals and exhibition halls. Venue operators can use the same maps to locate staff and equipment.

[BRT mall wayfinding](https://brtbeacon.cn/next/solution/businessProposal) links a store directory to an indoor map. Shoppers can browse by area, floor, category or initial, then open a store card to locate that branch and plan a route. The home page also links to the car finder.

## Live demo

<p align="center">
  <a href="https://brtmap.com/workspace/users/jianhaoyu-ai/mall-indoor-map/index.html"><strong>Shopping mall map and store directory</strong><br><img src="docs/readme/qr/mall-indoor-map.png" width="212" alt="Scan to open Shopping mall map and store directory"></a>
</p>

## Source guide

| Source | What to look for |
| --- | --- |
| [src/views/home/useHomeDirectory.js](src/views/home/useHomeDirectory.js) | Trace area ordering, filters, pagination and POI deduplication. |
| [src/views/home/components/HomeShopCard.vue](src/views/home/components/HomeShopCard.vue) | See how cards pass `poiId` and `buildingId` to the map. |
| [src/views/home/Index.vue](src/views/home/Index.vue) | Review the directory, map and car finder shortcuts. |
| [src/views/brand-list/](src/views/brand-list/) | Compare the brand list with the home directory. |

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` in the app directory to generate `dist/` and `npm run preview` to preview the build.

## Related examples

| Example | What you can learn |
| --- | --- |
| [Parking and vehicle lookup](https://github.com/Nanyou9/indoor-parking-navigation/blob/main/README.en.md) | Find spaces near facilities or locate a parked car |
| [Touchscreen kiosks](https://github.com/Nanyou9/indoor-map-kiosk/blob/main/README.en.md) | Plan a route on a kiosk and continue on a phone |

## Selected partners

<table>
  <tr>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/onepark.png" width="132" alt="OnePark"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/shanghai-metro.png" width="102" alt="Shanghai Metro"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/shenzhen-metro.png" width="132" alt="Shenzhen Metro"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/nanning-airport.png" width="132" alt="Nanning Wuxu International Airport"></a></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/xian-olympic.png" width="132" alt="Xi’an Olympic Sports Center"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/shenzhen-world.png" width="132" alt="Shenzhen World Exhibition and Convention Center"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/jinan-hospital.png" width="132" alt="Jinan Central Hospital"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/tongji.png" width="105" alt="Tongji University"></a></td>
  </tr>
  <tr>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/baidu.png" width="98" alt="Baidu"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/china-telecom.png" width="114" alt="China Telecom"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/alibaba.png" width="114" alt="Alibaba"></a></td>
    <td align="center" valign="middle" width="25%"><a href="https://brtbeacon.cn/next/about#partners"><img src="docs/readme/partners/wechat.png" width="114" alt="WeChat"></a></td>
  </tr>
</table>

[View the full partner list on the BRT website](https://brtbeacon.cn/next/about#partners)

## Usage and licensing

This example uses BRT services. Check the permissions for the source code, SDK, maps and images before reuse or redistribution. Brand marks belong to their respective owners.
