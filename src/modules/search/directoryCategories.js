const categoryImages = "https://brtmap.com/prod/uploads/projects/aiD1X31ELqq/";

// 首页筛选和分类跳转共用同一套商铺名称归类。
export const directoryCategories = [
  {
    name: "名品",
    nameEn: "Luxury",
    image: categoryImages + "6b065acfe4b06bbd1ade8d22.png",
    aliases: ["精品礼品店", "时尚配饰", "眼镜店"],
  },
  { name: "女装", nameEn: "Women", image: categoryImages + "6b065bcee4b0020d23b52e9e.png" },
  { name: "男装", nameEn: "Men", image: categoryImages + "6b065bdee4b0020d23b52e9f.png" },
  {
    name: "运动户外",
    nameEn: "Sports",
    image: categoryImages + "6b065bede4b06bbd1ade8d23.png",
    aliases: ["运动服饰", "运动健身场所"],
  },
  {
    name: "青春休闲",
    nameEn: "Casual",
    image: categoryImages + "6b065c02e4b0020d23b52ea0.png",
    aliases: ["服装店", "内衣家居服", "潮玩店", "动漫周边", "盲盒", "儿童玩具", "书店书吧", "文化用品店"],
  },
  {
    name: "鞋品箱包",
    nameEn: "Shoes & Bags",
    image: categoryImages + "6b065c13e4b0020d23b52ea1.png",
    aliases: ["女鞋", "箱包店"],
  },
  {
    name: "美妆珠宝",
    nameEn: "Beauty & Jewelry",
    image: categoryImages + "6b065c42e4b0020d23b52ea2.png",
    aliases: ["化妆护理用品", "彩妆类", "香薰", "珠宝饰品"],
  },
  {
    name: "餐饮娱乐",
    nameEn: "Food & Fun",
    image: categoryImages + "6b065c5fe4b0020d23b52ea3.png",
    aliases: [
      "餐饮美食", "中餐厅", "地方菜", "西餐", "外国餐厅", "东南亚风味", "自助餐",
      "面包西饼", "咖啡厅", "奶茶冷饮店", "冷饮店", "休闲餐饮",
      "休闲娱乐场所", "电玩游戏厅", "儿童乐园", "抓娃娃机", "体验店",
    ],
  },
];

export const categoryNames = new Map(directoryCategories.map(({ name, aliases = [] }) =>
  [name, new Set([name, ...aliases])]
));
