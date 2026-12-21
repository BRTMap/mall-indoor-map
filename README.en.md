# BRT · Shopping mall maps and store navigation

[简体中文](README.md) · English　/　Main repository · [Indoor maps and navigation](https://github.com/Nanyou9/indoor-map/blob/main/README.en.md)

**Live demo**　[Shopping mall map and store directory](https://brtmap.com/workspace/users/jianhaoyu-ai/mall-indoor-map/index.html)

This BRT Vue 3 shopping guide connects a store directory to an indoor map. Shoppers can filter by area, category or initial, open a specific store from its card and access the car finder from the home page.

## How it works

Pick an area or floor, then filter by category. Open a store card and check the building and location, especially when a brand has multiple branches.

| Source | What to look for |
| --- | --- |
| [src/views/home/useHomeDirectory.js](src/views/home/useHomeDirectory.js) | Trace area ordering, filters, pagination and POI deduplication. |
| [src/views/home/components/HomeShopCard.vue](src/views/home/components/HomeShopCard.vue) | See how cards pass `poiId` and `buildingId` to the map. |
| [src/views/home/Index.vue](src/views/home/Index.vue) | Review the directory, map and car finder shortcuts. |
| [src/views/brand-list/](src/views/brand-list/) | Compare the brand list with the home directory. |

## Run locally

### Data and publication

This source distribution excludes deployment data. Supply authorized JSON files under `public/local-data/` in each app before running. The code builds without data, but maps require it.

- `project.json` contains `code: 0`, `result.building`, `result.applications` and `result.functions`. Set the top-level `productApiOrigin` to the authorized HTTPS origin without a path or trailing slash.
- `responses.json` maps non-product paths to saved responses such as categories and search terms.
- `places.json` includes the `all` POI array and grouped lists.

Optional site artwork and settings can be exported from `src/site.local.js`. Keep server secrets out of browser code. Development and preview bind to loopback by default. **The browser and local builds can access deployment data and artwork. Do not distribute the working tree or dist.** Use separately cleared demo data and restricted browser credentials for public hosting.

Use Node.js 22 and npm. The Vue 3 app reads a local project snapshot. No project signature is required.

Retrieve project metadata privately using your authorized signature. Remove signatures and account fields before saving it. Edit `result.name` and `result.nameEn` locally. The browser reads `project.json` without transmitting a project signature.

> Product information, system settings and other product-ID requests use the online service with no snapshot fallback. Main product IDs come from `applications`, and feature IDs such as parking come from `functions`. The app fetches brand filters and listings online using the current project ID, building ID and `brand` key. General POI search and categories stay local. The map SDK and basemap require connectivity. Use only authorized test data.

[`src/config.js`](src/config.js) · [`public/config.js`](public/config.js)

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. In the same directory as `package.json`, run `npm run build` to generate `dist/`, then `npm run preview` to preview it.

## Try it

Find a store using two filters. Clear them and open the same branch from the full list. Both paths should resolve to the same building and POI.

## Frequently asked questions

### Why does a store open in the wrong building?

Compare the card’s `buildingId` and `poiId` with the map records. A brand name alone cannot identify a branch across buildings.

### Where do store updates come from?

The directory calls `searchMapPois`. Update the store-to-place mapping in the project and review filters and results before changing card fields.

## Related examples

| Example | What you can learn |
| --- | --- |
| [Parking and vehicle lookup](https://github.com/Nanyou9/indoor-parking-navigation/blob/main/README.en.md) | Find spaces near facilities or locate a parked car |
| [Touchscreen kiosks](https://github.com/Nanyou9/indoor-map-kiosk/blob/main/README.en.md) | Choose a display layout and test QR handoff |

## Usage and licensing

This repository contains front-end examples that depend on BRT services. Confirm permissions for the source, SDK, maps and content before reuse or distribution. Remove customer identifiers and unauthorized signatures from public configuration and screenshots.
