var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../kindlemark-site-full/src/data.js
var data_exports = {};
__export(data_exports, {
  BCATS: () => BCATS,
  BUILDINGS: () => BUILDINGS,
  CATS: () => CATS,
  EDICTS: () => EDICTS,
  ERAS: () => ERAS,
  EVENTS: () => EVENTS,
  FOODS: () => FOODS,
  GOALS: () => GOALS,
  GOODS: () => GOODS,
  GOOD_IDS: () => GOOD_IDS,
  KEEPERS: () => KEEPERS,
  LANDS: () => LANDS,
  LEVEL_MAX: () => LEVEL_MAX,
  MAP: () => MAP,
  PERKS: () => PERKS,
  RELICS: () => RELICS,
  SEASON: () => SEASON,
  SEASONS: () => SEASONS,
  SITES: () => SITES,
  SOLID: () => SOLID,
  SPECS: () => SPECS,
  START: () => START,
  T: () => T,
  TECHS: () => TECHS,
  TICK: () => TICK,
  TNAME: () => TNAME,
  TOOLS: () => TOOLS
});
var TICK, SEASON, SEASONS, MAP, T, TNAME, SOLID, ERAS, g, GOODS, GOOD_IDS, FOODS, CATS, TOOLS, BCATS, forest, ore, BUILDINGS, START, t, TECHS, EDICTS, PERKS, LANDS, SPECS, GOALS, EVENTS, LEVEL_MAX, s, SITES, RELICS, KEEPERS;
var init_data = __esm({
  "../kindlemark-site-full/src/data.js"() {
    TICK = 0.5;
    SEASON = 240;
    SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
    MAP = 72;
    T = { WATER: 0, SAND: 1, GRASS: 2, FOREST: 3, ROCK: 4, CLAY: 5, COPPER: 6, TIN: 7, IRON: 8, COAL: 9, FERTILE: 10 };
    TNAME = ["Water", "Sand", "Grass", "Forest", "Rock", "Clay", "Copper", "Tin", "Iron", "Coal", "Rich soil"];
    SOLID = /* @__PURE__ */ new Set([T.ROCK, T.COPPER, T.TIN, T.IRON, T.COAL]);
    ERAS = [
      { name: "Age of Embers", short: "Embers" },
      { name: "Age of Clay", short: "Clay" },
      { name: "Age of Bronze", short: "Bronze" },
      { name: "Age of Iron", short: "Iron" },
      { name: "Age of Steam", short: "Steam" },
      { name: "Age of Sparks", short: "Sparks" }
    ];
    g = (name, cat, price, slots3, color) => ({ name, cat, price, slots: slots3, color });
    GOODS = {
      water: g("Water", "food", 1, 1, 4892888),
      berries: g("Berries", "food", 2, 1, 13121626),
      fish: g("Fish", "food", 3, 1, 8369092),
      bread: g("Bread", "food", 5, 1, 14129739),
      meat: g("Meat", "food", 7, 1, 11883071),
      beer: g("Beer", "comfort", 8, 1, 14722350),
      pottery: g("Pottery", "comfort", 10, 1.5, 12610108),
      clothes: g("Clothes", "comfort", 17, 1, 4161420),
      paper: g("Paper", "comfort", 12, 1, 15656655),
      wood: g("Wood", "raw", 2, 1.5, 9067059),
      stone: g("Stone", "raw", 3, 2, 10133667),
      clay: g("Clay", "raw", 3, 2, 12085578),
      wheat: g("Wheat", "raw", 2, 1, 14926159),
      wool: g("Wool", "raw", 5, 1, 15789540),
      copper: g("Copper ore", "raw", 5, 2, 13201725),
      tin: g("Tin ore", "raw", 6, 2, 12174537),
      ironore: g("Iron ore", "raw", 6, 2, 9259578),
      coal: g("Coal", "raw", 5, 1.5, 2895667),
      planks: g("Planks", "made", 5, 1.5, 13212255),
      bricks: g("Bricks", "made", 7, 2, 11553334),
      bronze: g("Bronze", "made", 20, 2, 13470522),
      iron: g("Iron", "made", 26, 2, 7174788),
      steel: g("Steel", "made", 50, 2, 12043985),
      glass: g("Glass", "made", 14, 1.5, 10476758),
      wire: g("Wire", "made", 30, 1, 14711609),
      machines: g("Machines", "made", 170, 4, 5205880),
      stonetools: g("Stone tools", "tool", 11, 2, 9146516),
      bronzetools: g("Bronze tools", "tool", 42, 2, 14260543),
      irontools: g("Iron tools", "tool", 62, 2, 6253944),
      steeltools: g("Steel tools", "tool", 115, 2, 13359328)
    };
    GOOD_IDS = Object.keys(GOODS);
    FOODS = ["berries", "fish", "bread", "meat"];
    CATS = { food: "Food and water", comfort: "Home comforts", raw: "Raw materials", made: "Made goods", tool: "Tools" };
    TOOLS = [
      { id: "stonetools", bonus: 0.2, uses: 40 },
      { id: "bronzetools", bonus: 0.45, uses: 55 },
      { id: "irontools", bonus: 0.75, uses: 70 },
      { id: "steeltools", bonus: 1.15, uses: 90 }
    ];
    BCATS = [
      ["home", "Homes"],
      ["food", "Food"],
      ["raw", "Materials"],
      ["make", "Workshops"],
      ["move", "Storage"],
      ["town", "Town"],
      ["decor", "Decor"]
    ];
    forest = { [T.FOREST]: 1 };
    ore = (t2) => ({ t: { [t2]: 1 }, r: 3, need: 5 });
    BUILDINGS = {
      hearth: {
        name: "Hearth",
        cat: "home",
        w: 2,
        h: 2,
        cost: {},
        unique: true,
        time: 2,
        house: { cap: 8, tax: 0.5, needs: [] },
        store: 80,
        carriers: 3,
        range: 16,
        desc: "The first fire. Eight people sleep around it, and it stores a little of everything."
      },
      tent: {
        name: "Tents",
        cat: "home",
        w: 2,
        h: 2,
        cost: { wood: 8 },
        time: 5,
        house: { cap: 4, tax: 0.5, needs: [] },
        carriers: 1,
        range: 14,
        next: "cottage",
        desc: "Shelter for four. Needs food and water within reach."
      },
      cottage: {
        name: "Cottage",
        cat: "home",
        w: 2,
        h: 2,
        cost: { planks: 10, stone: 8, pottery: 2 },
        time: 12,
        house: { cap: 8, tax: 1, needs: ["pottery"] },
        carriers: 2,
        range: 14,
        next: "townhouse",
        desc: "A proper home for eight. They also want pottery."
      },
      townhouse: {
        name: "Townhouse",
        cat: "home",
        w: 2,
        h: 2,
        cost: { planks: 12, bricks: 18, clothes: 2 },
        time: 20,
        house: { cap: 16, tax: 2, needs: ["pottery", "clothes", "beer"] },
        carriers: 2,
        range: 15,
        next: "apartment",
        desc: "Sixteen people over three floors. They want pottery, clothes and beer."
      },
      apartment: {
        name: "Glasshouse flats",
        cat: "home",
        w: 2,
        h: 2,
        cost: { steel: 10, glass: 16, bricks: 20 },
        time: 30,
        house: { cap: 30, tax: 4, needs: ["pottery", "clothes", "beer", "paper"] },
        carriers: 3,
        range: 16,
        desc: "Thirty people who expect every comfort, newspapers included."
      },
      waterpost: {
        name: "Water carrier",
        cat: "food",
        w: 1,
        h: 1,
        cost: { wood: 5 },
        time: 5,
        workers: 1,
        cycle: 8,
        out: { water: 4 },
        site: { t: { [T.WATER]: 1 }, r: 2, need: 3 },
        prio: 3,
        desc: "Draws water from a shore within two tiles."
      },
      well: { name: "Well", cat: "food", w: 1, h: 1, cost: { stone: 14, wood: 4 }, time: 8, workers: 1, cycle: 8, out: { water: 5 }, prio: 3, desc: "Water anywhere, no shore needed." },
      forager: {
        name: "Forager",
        cat: "food",
        w: 1,
        h: 1,
        cost: { wood: 8 },
        time: 5,
        workers: 2,
        cycle: 10,
        out: { berries: 4 },
        site: { t: { [T.FOREST]: 1, [T.GRASS]: 0.5, [T.FERTILE]: 0.8 }, r: 3, need: 16 },
        season: "forage",
        prio: 3,
        desc: "Picks berries from open grass and woodland. Slow in winter."
      },
      fishery: {
        name: "Fishing dock",
        cat: "food",
        w: 2,
        h: 1,
        cost: { wood: 16 },
        time: 8,
        workers: 2,
        cycle: 12,
        out: { fish: 5 },
        site: { t: { [T.WATER]: 1 }, r: 3, need: 10 },
        prio: 3,
        tools: 1,
        desc: "Fish all year round, winter included."
      },
      farm: {
        name: "Wheat farm",
        cat: "food",
        w: 3,
        h: 3,
        cost: { wood: 20 },
        time: 10,
        workers: 3,
        cycle: 20,
        out: { wheat: 12 },
        site: { t: { [T.FERTILE]: 1, [T.GRASS]: 0.45 }, r: 3, need: 18 },
        season: "farm",
        tools: 1,
        prio: 2,
        desc: "Wheat for bread, beer and flocks. Does best on rich soil and stops almost entirely in winter."
      },
      bakery: { name: "Bakery", cat: "food", w: 2, h: 2, cost: { wood: 14, stone: 12 }, time: 10, workers: 2, cycle: 14, in: { wheat: 4, water: 2 }, out: { bread: 7 }, likes: ["farm"], prio: 3, desc: "Turns wheat and water into bread." },
      pasture: { name: "Pasture", cat: "food", w: 3, h: 3, cost: { wood: 24, stone: 6 }, time: 10, workers: 2, cycle: 20, in: { wheat: 3, water: 2 }, out: { wool: 4, meat: 3 }, desc: "Sheep. Wool for the weaver, meat for the table." },
      brewery: { name: "Brewery", cat: "food", w: 2, h: 2, cost: { planks: 14, stone: 14 }, time: 12, workers: 2, cycle: 18, in: { wheat: 4, water: 3 }, out: { beer: 6 }, likes: ["farm"], desc: "Beer for townhouses and festivals." },
      woodcutter: { name: "Woodcutter", cat: "raw", w: 1, h: 1, cost: { wood: 5 }, time: 5, workers: 2, cycle: 12, out: { wood: 4 }, site: { t: forest, r: 3, need: 12 }, tools: 1, desc: "Fells and replants nearby woodland. More trees, more wood." },
      forester: { name: "Forester", cat: "raw", w: 1, h: 1, cost: { wood: 12 }, time: 6, workers: 1, cycle: 16, plants: 1, desc: "Plants new trees on open grass within three tiles." },
      quarry: { name: "Stonecutter", cat: "raw", w: 1, h: 1, cost: { wood: 10 }, time: 6, workers: 2, cycle: 14, out: { stone: 3 }, site: { t: { [T.ROCK]: 1 }, r: 3, need: 6 }, tools: 1, likes: ["glassworks"], desc: "Cuts stone from rocks within three tiles." },
      claypit: { name: "Clay pit", cat: "raw", w: 1, h: 1, cost: { wood: 12 }, time: 6, workers: 2, cycle: 12, out: { clay: 4 }, site: ore(T.CLAY), tools: 1, desc: "Digs clay from red banks." },
      coppermine: { name: "Copper mine", cat: "raw", w: 2, h: 2, cost: { wood: 24, stone: 16 }, time: 12, workers: 3, cycle: 14, out: { copper: 4 }, site: ore(T.COPPER), tools: 1, smoke: 0, desc: "Must sit beside a copper seam." },
      tinmine: { name: "Tin mine", cat: "raw", w: 2, h: 2, cost: { wood: 24, stone: 16 }, time: 12, workers: 3, cycle: 14, out: { tin: 3 }, site: ore(T.TIN), tools: 1, desc: "Must sit beside a tin seam." },
      ironmine: { name: "Iron mine", cat: "raw", w: 2, h: 2, cost: { planks: 20, stone: 26 }, time: 14, workers: 3, cycle: 14, out: { ironore: 4 }, site: ore(T.IRON), tools: 1, desc: "Must sit beside an iron seam." },
      coalmine: { name: "Coal mine", cat: "raw", w: 2, h: 2, cost: { planks: 20, stone: 26 }, time: 14, workers: 3, cycle: 14, out: { coal: 7 }, site: ore(T.COAL), tools: 1, desc: "Far better than burning wood for charcoal." },
      toolmaker: { name: "Toolmaker", cat: "make", w: 1, h: 1, cost: { wood: 14, stone: 8 }, time: 8, workers: 2, cycle: 20, in: { wood: 2, stone: 2 }, out: { stonetools: 2 }, desc: "Stone tools: +20% work speed wherever they are used." },
      sawmill: { name: "Sawmill", cat: "make", w: 2, h: 2, cost: { wood: 22, stone: 10 }, time: 10, workers: 2, cycle: 12, in: { wood: 3 }, out: { planks: 3 }, tools: 1, likes: ["woodcutter"], noise: 1, desc: "Planks for better buildings." },
      potter: { name: "Potter", cat: "make", w: 1, h: 1, cost: { wood: 14, clay: 6 }, time: 8, workers: 2, cycle: 15, in: { clay: 2, wood: 1 }, out: { pottery: 3 }, likes: ["claypit"], desc: "Bowls and jars for cottages and the school." },
      charcoal: { name: "Charcoal burner", cat: "make", w: 1, h: 1, cost: { wood: 16, clay: 8 }, time: 8, workers: 2, cycle: 16, in: { wood: 4 }, out: { coal: 4 }, noise: 1, likes: ["woodcutter"], desc: "Makes coal out of wood until you can mine it." },
      brickworks: { name: "Brickworks", cat: "make", w: 2, h: 2, cost: { planks: 12, stone: 16, clay: 10 }, time: 12, workers: 2, cycle: 16, in: { clay: 4, coal: 1 }, out: { bricks: 5 }, noise: 1, likes: ["claypit"], desc: "Bricks for townhouses." },
      smelter: { name: "Bronze smelter", cat: "make", w: 2, h: 2, cost: { stone: 30, clay: 14 }, time: 14, workers: 3, cycle: 18, in: { copper: 3, tin: 1, coal: 2 }, out: { bronze: 4 }, noise: 1, likes: ["coppermine", "tinmine"], desc: "Copper, a little tin, a lot of heat." },
      bronzesmith: { name: "Bronzesmith", cat: "make", w: 2, h: 2, cost: { planks: 14, stone: 14, bronze: 4 }, time: 12, workers: 2, cycle: 22, in: { bronze: 2, wood: 1 }, out: { bronzetools: 2 }, noise: 1, desc: "Bronze tools: +45% work speed." },
      weaver: { name: "Weaver", cat: "make", w: 2, h: 2, cost: { planks: 14, stone: 8 }, time: 10, workers: 2, cycle: 16, in: { wool: 3 }, out: { clothes: 3 }, likes: ["pasture"], desc: "Clothes from wool." },
      papermill: { name: "Paper mill", cat: "make", w: 2, h: 2, cost: { planks: 16, stone: 10 }, time: 10, workers: 2, cycle: 16, in: { wood: 3, water: 2 }, out: { paper: 4 }, tools: 1, desc: "Paper for schools, libraries and newspapers." },
      ironworks: { name: "Ironworks", cat: "make", w: 2, h: 2, cost: { bricks: 24, stone: 20 }, time: 16, workers: 3, cycle: 18, in: { ironore: 3, coal: 3 }, out: { iron: 3 }, noise: 1, likes: ["ironmine", "coalmine"], desc: "Ore and coal in, iron bars out." },
      ironsmith: { name: "Blacksmith", cat: "make", w: 2, h: 2, cost: { bricks: 16, planks: 10, iron: 4 }, time: 14, workers: 2, cycle: 22, in: { iron: 2, planks: 1 }, out: { irontools: 2 }, noise: 1, desc: "Iron tools: +75% work speed." },
      glassworks: { name: "Glassworks", cat: "make", w: 2, h: 2, cost: { bricks: 24, iron: 6 }, time: 16, workers: 3, cycle: 16, in: { stone: 3, coal: 2 }, out: { glass: 4 }, noise: 1, likes: ["quarry"], desc: "Crushed quartz, melted clear." },
      steelmill: { name: "Steel mill", cat: "make", w: 3, h: 2, cost: { bricks: 36, iron: 14 }, time: 20, workers: 4, cycle: 20, in: { iron: 2, coal: 3 }, out: { steel: 3 }, noise: 2, likes: ["ironworks"], desc: "The backbone of everything that comes later." },
      toolworks: { name: "Toolworks", cat: "make", w: 2, h: 2, cost: { bricks: 24, steel: 8 }, time: 18, workers: 3, cycle: 22, in: { steel: 2, planks: 1 }, out: { steeltools: 3 }, noise: 1, desc: "Steel tools: +115% work speed." },
      engineworks: { name: "Engine works", cat: "make", w: 3, h: 2, cost: { bricks: 40, steel: 16, glass: 8 }, time: 24, workers: 4, cycle: 24, in: { steel: 2, bronze: 1, glass: 1 }, out: { machines: 2 }, noise: 2, desc: "Machines, the heart of steam and sparks." },
      wireworks: { name: "Wireworks", cat: "make", w: 2, h: 2, cost: { bricks: 24, steel: 10, machines: 2 }, time: 20, workers: 3, cycle: 16, in: { copper: 3, glass: 1 }, out: { wire: 4 }, noise: 1, desc: "Copper drawn thin and wrapped in glass thread." },
      powerhouse: { name: "Boiler house", cat: "make", w: 2, h: 2, cost: { bricks: 30, steel: 8 }, time: 18, workers: 3, cycle: 20, in: { coal: 3, water: 3 }, power: { r: 9, bonus: 0.4 }, noise: 2, desc: "While burning, every workplace within nine tiles works 40% faster." },
      turbine: { name: "Wind turbine", cat: "make", w: 1, h: 1, cost: { steel: 12, wire: 10, machines: 2 }, time: 18, workers: 1, cycle: 20, in: {}, power: { r: 9, bonus: 0.4 }, desc: "The same 40% as a boiler house, without coal, noise or smoke." },
      storehouse: { name: "Storehouse", cat: "move", w: 2, h: 2, cost: { wood: 24, stone: 10 }, time: 8, workers: 1, store: 150, carriers: 4, range: 18, desc: "Four carriers fetch goods from producers in reach. You choose which goods it takes." },
      market: { name: "Market", cat: "move", w: 2, h: 2, cost: { planks: 20, stone: 16 }, time: 12, workers: 2, store: 100, carriers: 5, range: 20, only: ["food", "comfort"], aura: { r: 10, happy: 6, tax: 0.3 }, desc: "Stocks food and comforts. Homes within ten tiles are happier and pay 30% more tax." },
      tradepost: { name: "Trading post", cat: "move", w: 2, h: 2, cost: { planks: 24, stone: 20 }, time: 14, workers: 2, trade: 6, desc: "Buys and sells for coins, on standing orders you set. Each post moves six goods every two seconds." },
      dronehub: { name: "Drone hub", cat: "move", w: 2, h: 2, cost: { steel: 24, wire: 24, machines: 6 }, time: 24, workers: 2, store: 400, carriers: 9, range: 40, fly: 1, desc: "Drones fly straight over water and roofs, up to forty tiles." },
      storycircle: { name: "Story circle", cat: "town", w: 1, h: 1, cost: { wood: 8 }, time: 5, workers: 2, cycle: 12, in: { berries: 2 }, kp: 4, desc: "Elders share what they know over berries. Makes knowledge." },
      school: { name: "School", cat: "town", w: 2, h: 2, cost: { planks: 20, stone: 16, pottery: 6 }, time: 14, workers: 3, cycle: 15, in: { paper: 1, pottery: 1 }, kp: 26, desc: "Paper and pots of ink become knowledge." },
      library: { name: "Library", cat: "town", w: 2, h: 2, cost: { bricks: 26, planks: 16, paper: 16 }, time: 18, workers: 4, cycle: 16, in: { paper: 3 }, kp: 80, desc: "A lot of paper, a lot more knowledge." },
      university: { name: "University", cat: "town", w: 3, h: 3, cost: { bricks: 44, glass: 16, steel: 8 }, time: 24, workers: 5, cycle: 18, in: { paper: 3, glass: 1 }, kp: 260, desc: "Lecture halls and glassware." },
      lab: { name: "Observatory", cat: "town", w: 2, h: 2, cost: { steel: 24, glass: 24, wire: 16 }, time: 28, workers: 6, cycle: 20, in: { paper: 2, wire: 2 }, kp: 800, desc: "Everyone inside is looking up." },
      garden: { name: "Garden", cat: "town", w: 1, h: 1, cost: { wood: 6, stone: 6, water: 6 }, time: 6, aura: { r: 6, happy: 5 }, desc: "Homes within six tiles are happier. Up to three gardens count." },
      bathhouse: { name: "Bathhouse", cat: "town", w: 2, h: 2, cost: { bricks: 20, stone: 20 }, time: 16, workers: 2, cycle: 15, in: { water: 4, wood: 1 }, aura: { r: 9, happy: 10, active: 1 }, desc: "Warm water. Homes within nine tiles are much happier while it runs." },
      skylantern: {
        name: "The Skylantern",
        cat: "town",
        w: 3,
        h: 3,
        cost: { steel: 40, bricks: 60, glass: 40 },
        time: 40,
        unique: true,
        carriers: 8,
        range: 60,
        workers: 6,
        stages: [{ steel: 120, bricks: 150 }, { glass: 160, wire: 160 }, { machines: 50, clothes: 120, paper: 120 }],
        desc: "A lantern as big as a house, carrying the first ember into the night sky. Built in three stages."
      }
    };
    START = ["hearth", "tent", "forager", "waterpost", "woodcutter", "storycircle"];
    t = (era, name, cost, req, o) => ({ era, name, cost, req, ...o });
    TECHS = {
      paths: t(0, "Paths", 15, [], { roads: 1, desc: "Lay paths. Carriers move twice as fast on them." }),
      stonework: t(0, "Stonework", 20, [], { unlock: ["quarry"] }),
      fishing: t(0, "Fishing", 35, [], { unlock: ["fishery"] }),
      storage: t(0, "Storehouses", 45, ["stonework"], { unlock: ["storehouse"] }),
      bushcraft: t(0, "Bushcraft", 60, ["paths"], { fx: { forage: 0.3, wood: 0.25 }, desc: "Foragers +30%, woodcutters +25%." }),
      stonetools: t(0, "Stone tools", 70, ["stonework"], { unlock: ["toolmaker"] }),
      clayage: t(0, "Age of Clay", 140, ["storage", "stonetools"], { age: 1, pop: 20, unlock: ["claypit"] }),
      farming: t(1, "Farming", 110, ["clayage"], { unlock: ["farm"] }),
      pottery: t(1, "Pottery", 120, ["clayage"], { unlock: ["potter"] }),
      wells: t(1, "Wells", 90, ["clayage"], { unlock: ["well"] }),
      forestry: t(1, "Forestry", 130, ["clayage"], { unlock: ["forester"] }),
      baskets: t(1, "Woven baskets", 160, ["clayage"], { fx: { carry: 0.6 }, desc: "Carriers bring 60% more per trip." }),
      baking: t(1, "Baking", 190, ["farming"], { unlock: ["bakery"] }),
      carpentry: t(1, "Carpentry", 200, ["forestry"], { unlock: ["sawmill"] }),
      cottages: t(1, "Cottages", 260, ["carpentry", "pottery"], { unlock: ["cottage"] }),
      almanac: t(1, "Almanac", 260, ["farming"], { fx: { farm: 0.25 }, desc: "Farms +25%." }),
      council: t(1, "Village council", 280, ["pottery"], { fx: { slots: 1 }, desc: "Pass one edict." }),
      markets: t(1, "Markets", 320, ["cottages"], { unlock: ["market"] }),
      bronzeage: t(1, "Age of Bronze", 650, ["cottages", "baking"], { age: 2, pop: 45, unlock: ["coppermine", "tinmine"] }),
      charcoal: t(2, "Charcoal", 400, ["bronzeage"], { unlock: ["charcoal"] }),
      papermaking: t(2, "Papermaking", 500, ["bronzeage"], { unlock: ["papermill"] }),
      schooling: t(2, "Schools", 700, ["papermaking"], { unlock: ["school"] }),
      smelting: t(2, "Smelting", 700, ["charcoal"], { unlock: ["smelter"] }),
      bronzetools: t(2, "Bronze tools", 1e3, ["smelting"], { unlock: ["bronzesmith"] }),
      husbandry: t(2, "Husbandry", 700, ["bronzeage"], { unlock: ["pasture"] }),
      weaving: t(2, "Weaving", 900, ["husbandry"], { unlock: ["weaver"] }),
      brewing: t(2, "Brewing", 900, ["husbandry"], { unlock: ["brewery"] }),
      trade: t(2, "Trade", 900, ["bronzeage"], { unlock: ["tradepost"], desc: "Standing orders and contracts with neighbouring towns." }),
      paving: t(2, "Paving", 1e3, ["smelting"], { roads: 2, desc: "Paved roads: three times walking speed." }),
      gardens: t(2, "Gardens", 700, ["schooling"], { unlock: ["garden"] }),
      brickmaking: t(2, "Brickmaking", 1100, ["charcoal"], { unlock: ["brickworks"] }),
      ironage: t(2, "Age of Iron", 3e3, ["bronzetools", "schooling", "brickmaking"], { age: 3, pop: 90, unlock: ["ironmine", "coalmine"] }),
      ironworking: t(3, "Ironworking", 3e3, ["ironage"], { unlock: ["ironworks"] }),
      irontools: t(3, "Iron tools", 4e3, ["ironworking"], { unlock: ["ironsmith"] }),
      townhouses: t(3, "Townhouses", 3600, ["ironage", "weaving", "brewing"], { unlock: ["townhouse"] }),
      wheels: t(3, "Handcarts", 3500, ["ironage"], { fx: { carry: 1.2 }, desc: "Carriers bring more than twice their first load." }),
      libraries: t(3, "Libraries", 5e3, ["ironage"], { unlock: ["library"] }),
      baths: t(3, "Bathhouses", 3600, ["ironage"], { unlock: ["bathhouse"] }),
      irrigation: t(3, "Irrigation", 4200, ["ironage"], { fx: { farm: 0.4 }, desc: "Farms +40%." }),
      guilds: t(3, "Guilds", 6e3, ["irontools"], { fx: { carriers: 1 }, desc: "Every workplace gets another carrier." }),
      senate: t(3, "Town hall", 5500, ["townhouses"], { fx: { slots: 1 }, desc: "Pass another edict." }),
      steamage: t(3, "Age of Steam", 16e3, ["irontools", "libraries", "townhouses"], { age: 4, pop: 170, unlock: ["steelmill"] }),
      glass: t(4, "Glassmaking", 12e3, ["steamage"], { unlock: ["glassworks"] }),
      boilers: t(4, "Boilers", 15e3, ["steamage"], { unlock: ["powerhouse"] }),
      steeltools: t(4, "Steel tools", 18e3, ["steamage"], { unlock: ["toolworks"] }),
      fertiliser: t(4, "Fertiliser", 15e3, ["steamage"], { fx: { farm: 0.6, winterfarm: 0.3 }, desc: "Farms +60%, and they keep growing a little in winter." }),
      steamcarts: t(4, "Steam carts", 2e4, ["boilers"], { fx: { speed: 0.5, carry: 1.2 }, desc: "Carriers are 50% faster and carry much more." }),
      universities: t(4, "Universities", 22e3, ["glass"], { unlock: ["university"] }),
      flats: t(4, "Glasshouse flats", 26e3, ["glass"], { unlock: ["apartment"] }),
      engines: t(4, "Engines", 28e3, ["glass", "steeltools"], { unlock: ["engineworks"] }),
      sparkage: t(4, "Age of Sparks", 75e3, ["engines", "universities", "flats"], { age: 5, pop: 320, unlock: ["wireworks"] }),
      turbines: t(5, "Wind turbines", 5e4, ["sparkage"], { unlock: ["turbine"] }),
      observatories: t(5, "Observatories", 7e4, ["sparkage"], { unlock: ["lab"] }),
      drones: t(5, "Drones", 8e4, ["sparkage"], { unlock: ["dronehub"] }),
      assembly: t(5, "Citizens’ assembly", 7e4, ["sparkage"], { fx: { slots: 1 }, desc: "Pass a third edict." }),
      automation: t(5, "Automation", 12e4, ["turbines"], { fx: { prod: 0.35 }, desc: "Every workplace +35%." }),
      skylantern: t(5, "The Skylantern", 26e4, ["observatories", "automation"], { unlock: ["skylantern"] })
    };
    EDICTS = {
      gates: { name: "Open gates", good: "Settlers arrive twice as fast", bad: "Happiness −5", fx: { immig: 1, happy: -5 } },
      shifts: { name: "Long shifts", good: "All work +20%", bad: "Happiness −10", fx: { prod: 0.2, happy: -10 } },
      tables: { name: "Shared tables", good: "People eat and drink 30% less", bad: "All work −5%", fx: { eat: -0.3, prod: -0.05 } },
      nights: { name: "Story nights", good: "Knowledge +25%", bad: "Taxes −25%", fx: { know: 0.25, tax: -0.25 } },
      crews: { name: "Road crews", good: "Carriers 30% faster", bad: "Taxes −15%", fx: { speed: 0.3, tax: -0.15 } },
      feast: { name: "Feast days", good: "Happiness +12", bad: "People eat and drink 20% more", fx: { happy: 12, eat: 0.2 } },
      wardens: { name: "Fire wardens", good: "Homes burn 60% less wood in winter", bad: "Settlers arrive 20% slower", fx: { warm: -0.6, immig: -0.2 } },
      charter: { name: "Merchant charter", good: "Trade prices 25% better", bad: "All work −4%", fx: { trade: 0.25, prod: -0.04 } }
    };
    PERKS = {
      hands: { name: "Practised hands", desc: "All work +10%", max: 5, cost: 2, fx: { prod: 0.1 } },
      memory: { name: "Long memory", desc: "Knowledge +20%", max: 5, cost: 2, fx: { know: 0.2 } },
      packs: { name: "Better packs", desc: "Carriers bring 25% more", max: 4, cost: 2, fx: { carry: 0.25 } },
      welcome: { name: "Known by name", desc: "Settlers arrive 30% faster", max: 3, cost: 1, fx: { immig: 0.3 } },
      songs: { name: "Old songs", desc: "Happiness +4", max: 3, cost: 2, fx: { happy: 4 } },
      chest: { name: "Travel chest", desc: "Start with 80 more wood, stone and berries", max: 4, cost: 1, fx: { chest: 1 } },
      maps: { name: "Elder’s maps", desc: "Start knowing Paths, Stonework and Storehouses", max: 1, cost: 4, fx: { maps: 1 } },
      sleep: { name: "Night watch", desc: "The city keeps working 4 more hours while you are away", max: 4, cost: 1, fx: { away: 4 } },
      seal: { name: "Council seal", desc: "One more edict", max: 1, cost: 6, fx: { slots: 1 } }
    };
    LANDS = {
      valley: { name: "River valley", desc: "Plenty of rich soil along one long river. A gentle start.", fx: {} },
      lakes: { name: "Lake country", desc: "Fish everywhere, but you will need bridges. Fishing +40%.", fx: { fish: 0.4 } },
      highland: { name: "Highlands", desc: "Stone and ore close by, little soil. Mines +30%, farms −20%.", fx: { mine: 0.3, farm: -0.2 } },
      north: { name: "Northern coast", desc: "Long winters, warm hearts. Winter wood +50%, knowledge +25%.", fx: { warm: 0.5, know: 0.25 } }
    };
    SPECS = {
      fast: { name: "Quick hands", desc: "+35% work speed" },
      thrift: { name: "No waste", desc: "Uses 30% fewer inputs (gatherers: +25% output)" },
      haul: { name: "Couriers", desc: "+2 carriers and +6 reach" }
    };
    GOALS = [
      { id: "hearth", text: "Light the hearth", hint: "Click open ground near trees and water.", has: { hearth: 1 }, give: {} },
      { id: "water", text: "Build a water carrier by the shore", has: { waterpost: 1 }, give: { wood: 8 } },
      { id: "forage", text: "Build a forager", hint: "The number by the cursor shows how good the spot is.", has: { forager: 1 }, give: { wood: 8 } },
      { id: "wood", text: "Build a woodcutter among trees", has: { woodcutter: 1 }, give: { wood: 10 } },
      { id: "tents", text: "Pitch 2 tents", has: { tent: 2 }, give: { berries: 20 } },
      { id: "circle", text: "Gather a story circle", has: { storycircle: 1 }, give: { berries: 20 } },
      { id: "paths", text: "Learn Paths and lay 8 tiles", hint: "Carriers move twice as fast on paths.", roads: 8, give: { wood: 20 } },
      { id: "pop20", text: "Reach 20 people", pop: 20, give: { berries: 30, wood: 20 } },
      { id: "store", text: "Build a storehouse", has: { storehouse: 1 }, give: { stone: 20 } },
      { id: "up", text: "Upgrade any building", hint: "Select a building, then press U.", level: 2, give: { coins: 20 } },
      { id: "clay", text: "Reach the Age of Clay", era: 1, give: { coins: 30 } },
      { id: "winter", text: "Come through a winter with no hungry homes", winter: 1, give: { coins: 40 } },
      { id: "bread", text: "Bake 60 bread", made: { bread: 60 }, give: { coins: 40 } },
      { id: "cottage", text: "Have 3 cottages or better", homes: { tier: 1, n: 3 }, give: { coins: 50 } },
      { id: "edict", text: "Pass an edict", edict: 1, give: { coins: 40 } },
      { id: "spec", text: "Give a level 3 building a specialty", spec: 1, give: { coins: 80 } },
      { id: "bronze", text: "Reach the Age of Bronze", era: 2, give: { coins: 100 } },
      { id: "school", text: "Open a school", has: { school: 1 }, give: { paper: 20 } },
      { id: "btools", text: "Forge 20 bronze tools", made: { bronzetools: 20 }, give: { coins: 150 } },
      { id: "trade", text: "Earn 300 coins from trade", trade: 300, give: { coins: 150 } },
      { id: "iron", text: "Reach the Age of Iron", era: 3, give: { coins: 300 } },
      { id: "town", text: "Have 6 townhouses or better", homes: { tier: 2, n: 6 }, give: { coins: 400 } },
      { id: "pop200", text: "Reach 200 people", pop: 200, give: { coins: 500 } },
      { id: "steam", text: "Reach the Age of Steam", era: 4, give: { coins: 800 } },
      { id: "machines", text: "Build 40 machines", made: { machines: 40 }, give: { coins: 1500 } },
      { id: "sparks", text: "Reach the Age of Sparks", era: 5, give: { coins: 2500 } },
      { id: "drones", text: "Launch a drone hub", has: { dronehub: 1 }, give: { coins: 2500 } },
      { id: "lantern", text: "Release the Skylantern", won: 1, give: { coins: 1e4 } }
    ];
    EVENTS = [
      { id: "families", title: "Families on the road", text: "A handful of travellers ask for a place by the fire.", a: ["Welcome them", "Up to 4 settlers join if there are beds"], b: ["Give them supplies", "Lose 10 berries, +8 happiness for 3 minutes"] },
      { id: "elder", title: "A wandering teacher", text: "She has seen how other towns do it.", a: ["Let her teach", "Knowledge worth 90 seconds of study"], b: ["Let her tell stories", "+10 happiness for 3 minutes"] },
      { id: "fair", title: "The young want a festival", text: "They have already hung the ribbons.", a: ["Hold it", "Costs 30 food, +15 happiness for 4 minutes"], b: ["Back to work", "All work +10% for 3 minutes"] },
      { id: "caravan", title: "A caravan with a broken axle", text: "The driver needs wood and would rather not haggle.", a: ["Sell 20 wood", "Four times the usual price"], b: ["Fix it for free", "+8 happiness for 4 minutes"] },
      { id: "rain", when: (g2) => g2.season() !== 3, title: "A week of soft rain", text: "The fields drink it in. The paths turn to mud.", a: ["Tend the fields", "Farms and foragers +50% for 3 minutes"], b: ["Drain the paths", "Carriers +30% for 3 minutes"] },
      { id: "vein", title: "Something glitters", text: "A child found a seam behind the rocks.", a: ["Dig it out", "Gain 40 stone and some ore"], b: ["Sell the claim", "Gain coins"] }
    ];
    LEVEL_MAX = 10;
    Object.assign(GOODS, {
      spices: g("Spices", "comfort", 28, 1, 14181932),
      moonstone: g("Moonstone", "raw", 60, 2, 13620966),
      starglass: g("Starglass", "made", 220, 2, 9430015)
    });
    GOOD_IDS.push("spices", "moonstone", "starglass");
    ERAS.push({ name: "Age of Stars", short: "Stars" });
    Object.assign(BUILDINGS, {
      harbour: {
        name: "Harbour",
        cat: "move",
        w: 2,
        h: 2,
        cost: { planks: 20, stone: 14, pottery: 6 },
        time: 16,
        workers: 2,
        site: { t: { [T.WATER]: 1 }, r: 2, need: 6 },
        store: 150,
        carriers: 2,
        range: 16,
        chart: "sea",
        only: [],
        desc: "Sends ships to places on the sea chart. Outpost cargo arrives here. Each harbour can have one ship at sea."
      },
      stardock: {
        name: "Star dock",
        cat: "move",
        w: 3,
        h: 3,
        cost: { steel: 80, wire: 60, machines: 20 },
        time: 40,
        workers: 5,
        store: 300,
        carriers: 4,
        range: 30,
        chart: "sky",
        only: [],
        desc: "Rockets to the moon and back. Each dock can have one rocket away."
      },
      starforge: { name: "Star forge", cat: "make", w: 2, h: 2, cost: { steel: 40, machines: 10, moonstone: 10 }, time: 26, workers: 4, cycle: 20, in: { moonstone: 2, glass: 2 }, out: { starglass: 2 }, tools: 1, desc: "Moonstone and glass, fused into something that glows by itself." },
      sunlamp: { name: "Sun lamp", cat: "make", w: 2, h: 2, cost: { steel: 40, starglass: 10, machines: 8 }, time: 26, workers: 2, cycle: 20, in: {}, power: { r: 15, bonus: 0.9 }, desc: "A small, polite sun. Every workplace within fifteen tiles works 90% faster." },
      dome: { name: "Dome", cat: "home", w: 2, h: 2, cost: { steel: 24, starglass: 8, glass: 24 }, time: 36, house: { cap: 60, tax: 8, needs: ["pottery", "clothes", "beer", "paper", "spices"] }, carriers: 4, range: 18, desc: "Sixty people under one clear roof." },
      starhall: { name: "Star hall", cat: "town", w: 3, h: 3, cost: { starglass: 20, steel: 50, bricks: 80 }, time: 40, workers: 8, cycle: 20, in: { paper: 3, moonstone: 1 }, kp: 3e3, desc: "Charts, moon rock and a great deal of argument." }
    });
    BUILDINGS.apartment.next = "dome";
    Object.assign(TECHS, {
      seafaring: t(2, "Seafaring", 700, ["papermaking"], { unlock: ["harbour"], desc: "Far Shores: send ships to ruins, towns and outposts." }),
      navigation: t(3, "Navigation", 4500, ["seafaring", "ironage"], { fx: { ship: 0.35 }, desc: "Ships and rockets are 35% faster." }),
      colonies: t(4, "Colonies", 16e3, ["navigation", "steamage"], { fx: { stream: 0.5 }, desc: "Outposts send 50% more." }),
      starage: t(5, "Age of Stars", 3e5, ["skylantern"], { age: 6, pop: 400, won: 1, unlock: ["stardock"], desc: "Moonrise: follow the lantern up. Release the Skylantern first." }),
      starforging: t(6, "Star forging", 25e4, ["starage"], { unlock: ["starforge"] }),
      sunlamps: t(6, "Sun lamps", 4e5, ["starforging"], { unlock: ["sunlamp"] }),
      domes: t(6, "Domes", 45e4, ["starforging"], { unlock: ["dome"] }),
      starhalls: t(6, "Star halls", 5e5, ["starforging"], { unlock: ["starhall"] })
    });
    s = (chart, name, kind, x, y, mins, cost, req, o) => ({ chart, name, kind, x, y, mins, cost, req, ...o });
    SITES = {
      gullrock: s("sea", "Gull Rock", "ruin", 24, 62, 2, { berries: 20, planks: 10 }, [], { text: "Someone built a tower here and left in a hurry." }),
      saltmere: s("sea", "Saltmere", "town", 36, 40, 3, { pottery: 12, bread: 20 }, ["gullrock"], { text: "A fishing town that has never seen a glazed pot.", trade: 0.1, coins: 150 }),
      claybanks: s("sea", "The Redbanks", "outpost", 38, 78, 3, { planks: 24, bread: 20 }, ["gullrock"], { text: "Cliffs of clean clay, soft as butter.", stream: { clay: 9 } }),
      spiceisle: s("sea", "Ember Isle", "outpost", 56, 64, 4, { planks: 40, beer: 16, clothes: 8 }, ["claybanks"], { text: "You smell the pepper before you see the shore.", stream: { spices: 5 } }),
      wreck: s("sea", "The Long Wreck", "keeper", 52, 28, 4, { planks: 30, fish: 30 }, ["saltmere"], { text: "A ship on the rocks, and lamplight inside." }),
      oldcity: s("sea", "The Drowned City", "ruin", 68, 44, 5, { irontools: 6, bread: 40 }, ["spiceisle", "wreck"], { text: "Streets under clear water. Doors still shut." }),
      tinhead: s("sea", "Tinhead", "outpost", 70, 78, 5, { irontools: 6, bricks: 40 }, ["spiceisle"], { text: "Old workings, barely started.", stream: { tin: 6, copper: 8 } }),
      highport: s("sea", "Highport", "town", 74, 20, 6, { clothes: 30, beer: 30, paper: 20 }, ["wreck"], { text: "They have opera here. They would like better beer.", trade: 0.2, coins: 900 }),
      icegate: s("sea", "Icegate", "outpost", 88, 34, 7, { steel: 16, clothes: 40 }, ["highport", "oldcity"], { text: "Whale oil lamps, black sand, and more coal than snow.", stream: { coal: 16, ironore: 12 } }),
      firsthearth: s("sea", "The First Hearth", "ruin", 90, 66, 8, { steeltools: 6, machines: 4, bread: 80 }, ["oldcity", "tinhead"], { text: "A ring of stones, still warm." }),
      touchdown: s("sky", "Touchdown", "ruin", 24, 62, 4, { machines: 10, bread: 100, water: 100 }, [], { text: "Grey dust, and one very old footprint." }),
      bluevein: s("sky", "The Blue Vein", "outpost", 44, 40, 5, { machines: 16, steel: 60 }, ["touchdown"], { text: "A crack in the crater wall, glowing faintly.", stream: { moonstone: 9 } }),
      icewell: s("sky", "Shadow Ice", "outpost", 46, 76, 5, { machines: 16, wire: 60 }, ["touchdown"], { text: "Ice that has not seen the sun in four billion years.", stream: { water: 60 } }),
      quiet: s("sky", "The Quiet Room", "keeper", 66, 28, 6, { machines: 20, starglass: 10 }, ["bluevein"], { text: "A door in the rock, and it is not locked." }),
      farside: s("sky", "Farside", "outpost", 68, 66, 7, { starglass: 20, machines: 24 }, ["bluevein", "icewell"], { text: "No sky glow. Every star at once.", stream: { moonstone: 14, tin: 14 } }),
      secondhearth: s("sky", "The Second Hearth", "final", 88, 48, 10, { starglass: 120, machines: 80, wood: 200, berries: 100 }, ["quiet", "farside"], { text: "Carry the ember up, and light it again." })
    };
    RELICS = {
      anvil: { name: "Singing anvil", desc: "All work +12%", fx: { prod: 0.12 } },
      sickle: { name: "Bone sickle", desc: "Farms +35%", fx: { farm: 0.35 } },
      kettle: { name: "Bottomless kettle", desc: "People eat and drink 20% less", fx: { eat: -0.2 } },
      map: { name: "Folded map", desc: "Ships 40% faster", fx: { ship: 0.4 } },
      drum: { name: "Road drum", desc: "Carriers 25% faster", fx: { speed: 0.25 } },
      basket: { name: "Giant’s basket", desc: "Carriers bring 60% more", fx: { carry: 0.6 } },
      mask: { name: "Laughing mask", desc: "Happiness +8", fx: { happy: 8 } },
      book: { name: "Book with no end", desc: "Knowledge +30%", fx: { know: 0.3 } },
      scales: { name: "Honest scales", desc: "Trade prices 20% better", fx: { trade: 0.2 } },
      bell: { name: "Harbour bell", desc: "Settlers arrive 60% faster", fx: { immig: 0.6 } },
      crown: { name: "Paper crown", desc: "Taxes +35%", fx: { tax: 0.35 } },
      pick: { name: "Blue pick", desc: "Mines and quarries +40%", fx: { mine: 0.4 } },
      seed: { name: "Winter seed", desc: "Farms keep growing in winter", fx: { winterfarm: 0.45 } },
      anchor: { name: "Green anchor", desc: "Outposts send 60% more", fx: { stream: 0.6 } },
      ember: { name: "Ember in glass", desc: "Homes burn no wood in winter", fx: { warm: -1 } }
    };
    KEEPERS = {
      bram: { name: "Bram Oakhand", job: "Woodward", what: "Woodcutters, foresters and sawmills", likes: ["woodcutter", "forester", "sawmill", "papermill"] },
      ilse: { name: "Ilse Fenn", job: "Grower", what: "Farms, foragers, pastures, orchards and hives", likes: ["farm", "forager", "pasture", "fk_orchard", "fk_hives"] },
      tavi: { name: "Tavi of the Reeds", job: "Fisher", what: "Docks, wells and harbours", likes: ["fishery", "waterpost", "well", "harbour"] },
      oda: { name: "Oda Kiln", job: "Firekeeper", what: "Potters, brickworks, glass and star forges", likes: ["potter", "brickworks", "glassworks", "charcoal", "starforge"] },
      marek: { name: "Marek Stonelung", job: "Delver", what: "Quarries, pits and mines", likes: ["quarry", "claypit", "coppermine", "tinmine", "ironmine", "coalmine"] },
      suri: { name: "Suri Quill", job: "Scholar", what: "Every place of learning", likes: ["storycircle", "school", "library", "university", "lab", "starhall"] },
      hob: { name: "Hob the Loaf", job: "Cook", what: "Bakeries, breweries and the common house", likes: ["bakery", "brewery", "fk_common"] },
      petra: { name: "Petra Hammerfall", job: "Smith", what: "Smelters, smiths and mills", likes: ["smelter", "bronzesmith", "ironworks", "ironsmith", "steelmill", "toolmaker", "toolworks"] },
      nell: { name: "Nell Threadneedle", job: "Weaver", what: "Weavers and wireworks", likes: ["weaver", "wireworks", "engineworks"] },
      zeph: { name: "Zeph", job: "Stranger from the Quiet Room", what: "Anything at all", likes: "*" }
    };
    KEEPERS.quillon = { name: "Captain Quillon", job: "Boilerwright", what: "Engines, boilers and docks", likes: ["engineworks", "powerhouse", "stardock", "harbour", "turbine"] };
    GOALS.splice(
      GOALS.findIndex((x) => x.id === "btools"),
      0,
      { id: "harbour", text: "Build a harbour", hint: "It opens the sea chart.", has: { harbour: 1 }, give: { planks: 20, bread: 20 } },
      { id: "sail", text: "Finish 2 voyages", voyages: 2, give: { coins: 200 } }
    );
    GOALS.push({ id: "stars", text: "Reach the Age of Stars", era: 6, give: { coins: 2e4 } }, { id: "second", text: "Light the Second Hearth", ended: 1, give: { coins: 5e4 } });
  }
});

// ../kindlemark-site-full/src/world.js
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t2 = a;
    t2 = Math.imul(t2 ^ t2 >>> 15, t2 | 1);
    t2 ^= t2 + Math.imul(t2 ^ t2 >>> 7, t2 | 61);
    return ((t2 ^ t2 >>> 14) >>> 0) / 4294967296;
  };
}
function hash2(x, y, s2 = 0) {
  let h = x * 374761393 + y * 668265263 + s2 * 2147483647 | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
}
function noise(x, y, s2) {
  const xi = Math.floor(x), yi = Math.floor(y), f = (t2) => t2 * t2 * (3 - 2 * t2), u = f(x - xi), v = f(y - yi);
  const a = hash2(xi, yi, s2), b = hash2(xi + 1, yi, s2), c = hash2(xi, yi + 1, s2), d = hash2(xi + 1, yi + 1, s2);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function makeMap(seed, land = "valley") {
  const r = rng(seed ^ 20907), t2 = new Uint8Array(MAP * MAP), C2 = MAP / 2, ix = (x, y) => y * MAP + x;
  const bend = r() * 6.28, side = r() < 0.5 ? -1 : 1;
  for (let y = 0; y < MAP; y++) for (let x = 0; x < MAP; x++) {
    const dx = (x - C2) / C2, dy = (y - C2) / C2, d = Math.hypot(dx, dy), n = fbm(x / 13, y / 13, seed % 9973);
    let water = d + (n - 0.5) * 0.55 > 0.93;
    if (land === "valley") {
      const rx = C2 + side * (9 + Math.sin(y / 9 + bend) * 6 + Math.sin(y / 4 + bend) * 1.5);
      if (Math.abs(x - rx) < 2.1 + n) water = true;
    }
    if (land === "lakes") water = water || noise(x / 8, y / 8, seed % 7919 + 3) > 0.63 && d > 0.16;
    if (land === "highland") water = water || noise(x / 9, y / 9, seed % 7919 + 3) > 0.8;
    if (land === "north") water = water || y < 10 + n * 14 || noise(x / 9, y / 9, seed % 7919 + 3) > 0.78;
    let k = T.GRASS;
    if (water) k = T.WATER;
    else {
      const f = fbm(x / 7 + 40, y / 7 - 20, seed % 6151), h = fbm(x / 9 - 60, y / 9 + 80, seed % 4327), s2 = fbm(x / 8 + 90, y / 8 + 10, seed % 3181);
      if (h > (land === "highland" ? 0.6 : 0.7)) k = T.ROCK;
      else if (f > (land === "north" ? 0.5 : 0.54)) k = T.FOREST;
      else if (s2 > (land === "highland" ? 0.68 : land === "valley" ? 0.54 : 0.6)) k = T.FERTILE;
    }
    t2[ix(x, y)] = k;
  }
  for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) if (Math.hypot(x, y) < 5.2) t2[ix(C2 + x, C2 + y)] = T.GRASS;
  const blob = (cx, cy, rad, k, keepWater) => {
    let n = 0;
    for (let y = -rad - 1; y <= rad + 1; y++) for (let x = -rad - 1; x <= rad + 1; x++) {
      const X = cx + x, Y = cy + y;
      if (X < 1 || Y < 1 || X >= MAP - 1 || Y >= MAP - 1) continue;
      if (Math.hypot(x, y) + hash2(X, Y, seed) * 0.9 > rad + 0.35) continue;
      const i = ix(X, Y);
      if (keepWater && (t2[i] === T.WATER || t2[i] >= T.CLAY && t2[i] <= T.COAL && t2[i] !== k)) continue;
      t2[i] = k;
      n++;
    }
    return n;
  };
  const reach = () => {
    const seen2 = new Uint8Array(MAP * MAP), q = [ix(C2, C2)];
    seen2[q[0]] = 1;
    while (q.length) {
      const i = q.pop(), x = i % MAP, y = i / MAP | 0;
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const X = x + a, Y = y + b;
        if (X < 0 || Y < 0 || X >= MAP || Y >= MAP) continue;
        const j = ix(X, Y);
        if (!seen2[j] && t2[j] !== T.WATER) {
          seen2[j] = 1;
          q.push(j);
        }
      }
    }
    return seen2;
  };
  const count = (k, lo, hi) => {
    let n = 0;
    for (let y = 0; y < MAP; y++) for (let x = 0; x < MAP; x++) if (t2[ix(x, y)] === k) {
      const d = Math.hypot(x - C2, y - C2);
      if (d >= lo && d <= hi) n++;
    }
    return n;
  };
  const used = [];
  const put = (k, lo, hi, rad, gap = 5) => {
    const seen2 = reach();
    for (let relax = 0; relax < 4; relax++) for (let i = 0; i < 400; i++) {
      const a = r() * 6.283, d = lo + r() * (hi - lo + relax * 4), x = Math.round(C2 + Math.cos(a) * d), y = Math.round(C2 + Math.sin(a) * d);
      if (x < 4 || y < 4 || x > MAP - 5 || y > MAP - 5) continue;
      if (k !== T.WATER && !seen2[ix(x, y)]) continue;
      if (used.some((u) => Math.hypot(u[0] - x, u[1] - y) < gap - relax)) continue;
      if (k >= T.CLAY && k <= T.COAL) {
        let land2 = 0;
        for (let b = -2; b <= 2; b++) for (let a2 = -2; a2 <= 2; a2++) {
          const q = t2[ix(x + a2, y + b)];
          if (q !== T.WATER && (q < T.CLAY || q === T.FERTILE)) land2++;
        }
        if (land2 < 19 - relax * 2) continue;
      }
      blob(x, y, rad, k, k !== T.WATER);
      used.push([x, y]);
      return;
    }
  };
  if (count(T.WATER, 0, 10) < 10) put(T.WATER, 8, 9, 2);
  if (count(T.FOREST, 0, 10) < 45) {
    put(T.FOREST, 7, 9, 3);
    put(T.FOREST, 7, 9, 2);
  }
  if (count(T.ROCK, 0, 11) < 8) put(T.ROCK, 8, 10, 2);
  if (count(T.FERTILE, 0, 14) < 26) put(T.FERTILE, 9, 12, 3);
  put(T.CLAY, 9, 12, 1);
  put(T.CLAY, 14, 20, 2);
  put(T.COPPER, 13, 18, 2);
  put(T.TIN, 13, 19, 2);
  put(T.IRON, 15, 21, 2);
  put(T.COAL, 15, 22, 2);
  for (const k of [T.COPPER, T.TIN, T.IRON, T.COAL]) put(k, 18, 29, 2, 4);
  const o = t2.slice();
  for (let y = 1; y < MAP - 1; y++) for (let x = 1; x < MAP - 1; x++) {
    const i = ix(x, y);
    if (o[i] !== T.GRASS) continue;
    if ((o[i - 1] === 0 || o[i + 1] === 0 || o[i - MAP] === 0 || o[i + MAP] === 0) && hash2(x, y, 5) > 0.35) t2[i] = T.SAND;
  }
  return t2;
}
var fbm, buildable;
var init_world = __esm({
  "../kindlemark-site-full/src/world.js"() {
    init_data();
    fbm = (x, y, s2) => noise(x, y, s2) * 0.55 + noise(x * 2.1, y * 2.1, s2 + 7) * 0.3 + noise(x * 4.3, y * 4.3, s2 + 13) * 0.15;
    buildable = (k) => k !== T.WATER && !SOLID.has(k);
  }
});

// ../kindlemark-site-full/src/ext/rails.js
function nameOf(st, id) {
  return st.names[id] ||= NAMES[st.named % NAMES.length] + (st.named++ >= NAMES.length ? " " + Math.ceil(st.named / NAMES.length) : "");
}
function beside(st, b) {
  const o = [], add = (x, y) => {
    if (x < 0 || y < 0 || x >= N || y >= N) return;
    const k = y * N + x;
    if (st.track[k]) o.push(k);
  };
  for (let i = 0; i < b.w; i++) {
    add(b.x + i, b.y - 1);
    add(b.x + i, b.y + b.h);
  }
  for (let j = 0; j < b.h; j++) {
    add(b.x - 1, b.y + j);
    add(b.x + b.w, b.y + j);
  }
  return o;
}
function search(st, from, to) {
  if (!from.length || !to.length) return null;
  const goal2 = new Set(to), prev = /* @__PURE__ */ new Map(), q = [];
  for (const k of from) if (st.track[k] && !prev.has(k)) {
    prev.set(k, -1);
    q.push(k);
  }
  for (let i = 0; i < q.length; i++) {
    const k = q[i];
    if (goal2.has(k)) {
      const p = [];
      for (let c = k; c >= 0; c = prev.get(c)) p.push(c);
      return p.reverse();
    }
    for (const n of around(k)) if (st.track[n] && !prev.has(n)) {
      prev.set(n, k);
      q.push(n);
    }
  }
  return null;
}
function leg(g2, st, a, b) {
  const c = cache(g2), v = st.tv + ":" + g2.version;
  if (c.lv !== v) {
    c.lv = v;
    c.legs.clear();
  }
  const key = a.id + ":" + b.id;
  let p = c.legs.get(key);
  if (p === void 0) c.legs.set(key, p = search(st, beside(st, a), beside(st, b)));
  return p;
}
function lineInfo(g2, st, l) {
  const s2 = stopsOf(g2, l);
  let tiles = 0, broken = null;
  if (s2.length >= 2) for (let i = 0; i < s2.length; i++) {
    const p = leg(g2, st, s2[i], s2[(i + 1) % s2.length]);
    if (!p) {
      broken = [s2[i], s2[(i + 1) % s2.length]];
      break;
    }
    tiles += p.length;
  }
  return { stops: s2, tiles, broken };
}
function estimate(g2, st, l, kind) {
  const i = lineInfo(g2, st, l);
  if (i.stops.length < 2 || i.broken) return null;
  const k = KINDS[kind];
  const trip = i.tiles / speedOf(g2, kind) + i.stops.length * Math.max(k.stop, k.cap / k.load);
  return { trip, perMin: k.cap * 60 / trip, tiles: i.tiles };
}
function carriersDo(g2, a, b) {
  const [ax, ay] = g2.center(a), [bx, by] = g2.center(b), d = Math.hypot(ax - bx, ay - by);
  return { d, reach: d <= BUILDINGS2.storehouse.range, perMin: 4 * 6 * (1 + g2.mods.carry) * 60 / (2 * d / (1.7 * (1 + g2.mods.speed)) + 1.2) };
}
function status(g2, st, l) {
  const all = l.stops.map((id) => g2.byId.get(id)).filter((b) => b && b.type === "station");
  if (all.length < 2) return ["bad", "Needs two stations. One on this line has gone."];
  const i = lineInfo(g2, st, l);
  if (i.stops.length < 2) return ["warn", "A station on this line is still being built."];
  const lone = i.stops.find((b) => !beside(st, b).length);
  if (lone) return ["bad", `${nameOf(st, lone.id)} has no track touching it.`];
  if (i.broken) return ["bad", `No track between ${nameOf(st, i.broken[0].id)} and ${nameOf(st, i.broken[1].id)}. Lay track to join them.`];
  const tr = trainsOf(st, l);
  if (!tr.length) return ["warn", "No train yet. Build one at an engine shed and put it on this line."];
  if (tr.some((t2) => t2.state === "stuck")) return ["bad", "A train is cut off from its next stop. Mend the track, or send it back to the yard."];
  if (tr.some((t2) => t2.nocoal)) return ["warn", "Out of coal. The engine crawls at half speed."];
  if (l.quiet > 3) return ["warn", "Running empty: the stations are already even. Set one to Send or Want to steer goods."];
  if (i.tiles < 24) return ["warn", "Working, but this is short. Storehouse carriers would do nearly as well."];
  return ["ok", "Running."];
}
function planFor(g2, st, t2, b, stops) {
  const goods = new Set(Object.keys(t2.cargo));
  for (const s2 of stops) for (const k in s2.s) if (s2.s[k] >= 1) goods.add(k);
  const off = [], on2 = [];
  for (const k of goods) {
    if (!GOODS2[k]) continue;
    const rule = (s2) => st.rules[s2.id]?.[k] || "";
    if (rule(b) === "x") continue;
    const part = stops.filter((s2) => rule(s2) !== "x");
    const aboard = t2.cargo[k] || 0;
    let total = aboard, wantCap = 0, autoCap = 0;
    for (const s2 of part) {
      total += s2.s[k] || 0;
      if (rule(s2) === "w") wantCap += g2.cap(s2, k);
      else if (!rule(s2)) autoCap += g2.cap(s2, k);
    }
    const rest = Math.max(0, total - wantCap);
    const target = (s2) => rule(s2) === "s" ? 0 : rule(s2) === "w" ? g2.cap(s2, k) : Math.min(g2.cap(s2, k), autoCap ? rest * g2.cap(s2, k) / autoCap : 0);
    const have2 = b.s[k] || 0, goal2 = target(b);
    let lack = 0;
    for (const s2 of part) if (s2 !== b) lack += Math.max(0, target(s2) - (s2.s[k] || 0));
    if (aboard && have2 < goal2 - 0.5) {
      const n = Math.floor(Math.min(aboard, goal2 - have2));
      if (n > 0) off.push([k, -n]);
    } else if (aboard && lack < 1 && rule(b) !== "s") {
      const n = Math.floor(Math.min(aboard, g2.cap(b, k) - have2));
      if (n > 0) off.push([k, -n]);
    } else if (have2 > goal2) {
      const n = Math.floor(Math.min(have2 - goal2, lack - aboard));
      if (n >= (rule(b) === "s" || wantCap ? 1 : 5)) on2.push([k, n]);
    }
  }
  const space = room(t2) - off.reduce((a, [, n]) => a + n, 0), sum = on2.reduce((a, [, n]) => a + n, 0);
  if (sum > space) for (const p of on2) p[1] = Math.floor(p[1] * space / sum);
  return off.concat(on2.filter((p) => p[1] > 0));
}
function transfer(g2, st, t2, b, dt) {
  let budget = Math.ceil(KINDS[t2.kind].load * dt);
  while (budget > 0 && t2.plan.length) {
    const p = t2.plan[0], [k, n] = p;
    let m;
    if (n < 0) m = Math.floor(Math.min(-n, budget, t2.cargo[k] || 0, Math.max(0, g2.cap(b, k) - (b.s[k] || 0))));
    else m = Math.floor(Math.min(n, budget, b.s[k] || 0, room(t2)));
    if (m <= 0) {
      t2.plan.shift();
      continue;
    }
    if (n < 0) {
      t2.cargo[k] -= m;
      if (t2.cargo[k] <= 0) delete t2.cargo[k];
      b.s[k] = (b.s[k] || 0) + m;
      p[1] += m;
      st.carried += m;
    } else {
      b.s[k] -= m;
      t2.cargo[k] = (t2.cargo[k] || 0) + m;
      p[1] -= m;
    }
    budget -= m;
    if (!p[1]) t2.plan.shift();
  }
}
function dump(g2, t2) {
  if (Object.keys(t2.cargo).length) g2.give(t2.cargo);
  t2.cargo = {};
  t2.plan = [];
}
function park(g2, t2) {
  dump(g2, t2);
  Object.assign(t2, { line: 0, state: "yard", at: 0, to: 0, path: [], d: 0, nocoal: false });
}
function hold(t2, state, secs) {
  t2.state = state;
  t2.wait = secs;
}
function fuel(g2, st, t2, b, tiles) {
  const k = KINDS[t2.kind];
  if (!k.coal) {
    t2.nocoal = false;
    return;
  }
  t2.burn = (t2.burn || 0) + tiles / k.coal;
  t2.nocoal = false;
  while (t2.burn >= 1) {
    if (b && (b.s.coal || 0) >= 1) {
      b.s.coal -= 1;
      g2.use("coal", 1);
    } else if (!g2.pay({ coal: 1 })) {
      t2.nocoal = true;
      t2.burn = 0.99;
      break;
    }
    t2.burn -= 1;
  }
}
function depart(g2, st, t2) {
  const l = lineOf(st, t2.line);
  if (!l) return park(g2, t2);
  const stops = stopsOf(g2, l);
  if (stops.length < 2) {
    dump(g2, t2);
    t2.path = [];
    return hold(t2, "idle", 3);
  }
  const here = t2.at ? g2.byId.get(t2.at) : null;
  let next2 = stops.find((s2) => s2.id === t2.to && s2.id !== t2.at);
  if (!next2) {
    const i = stops.findIndex((s2) => s2.id === t2.at);
    next2 = stops[(i + 1) % stops.length];
  }
  if (here && st.trains.some((o) => o !== t2 && o.line === t2.line && o.state === "run" && o.from === t2.at && o.d < 5)) return hold(t2, "idle", 1);
  if (!here && t2.tile === void 0) {
    t2.at = stops[0].id;
    return hold(t2, "idle", 2);
  }
  const from = here ? beside(st, here) : [t2.tile];
  const path = here ? leg(g2, st, here, next2) : search(st, from, beside(st, next2));
  if (!path) {
    t2.to = next2.id;
    return hold(t2, "stuck", 2);
  }
  t2.path = path.slice();
  t2.d = 0;
  t2.from = t2.at;
  t2.to = next2.id;
  t2.at = 0;
  t2.state = "run";
  delete t2.tile;
  fuel(g2, st, t2, here, path.length);
}
function arrive(g2, st, t2) {
  const b = g2.byId.get(t2.to), l = lineOf(st, t2.line);
  t2.tile = t2.path[t2.path.length - 1];
  if (!b || b.build > 0 || !l) {
    t2.at = 0;
    return hold(t2, "idle", 1);
  }
  delete t2.tile;
  t2.at = b.id;
  t2.d = Math.max(0, t2.path.length - 1);
  t2.to = 0;
  const k = KINDS[t2.kind], stops = stopsOf(g2, l);
  t2.plan = planFor(g2, st, t2, b, stops);
  if (st.circus > g2.time) t2.plan = t2.plan.filter((p) => p[1] < 0);
  const amount = t2.plan.reduce((a, [, n]) => a + Math.abs(n), 0);
  l.quiet = amount ? 0 : (l.quiet || 0) + 1;
  const s2 = st.stat[b.id] ||= { at: -999, load: 0, paid: -999 };
  s2.load = s2.load * Math.exp(-(g2.time - Math.max(0, s2.at)) / 60) + amount;
  s2.at = g2.time;
  if (g2.time - s2.paid >= 30) {
    s2.paid = g2.time;
    let folk2 = 0;
    const [x, y] = g2.center(b);
    const rest = stations(g2).filter((o) => o !== b && st.stat[o.id] && g2.time - st.stat[o.id].at < 90).map((o) => g2.center(o));
    for (const h of g2.buildings) if (h.n && BUILDINGS2[h.type].house) {
      const [hx, hy] = g2.center(h), d = Math.hypot(hx - x, hy - y);
      if (d <= 8 && !rest.some(([ox, oy]) => Math.hypot(hx - ox, hy - oy) < d)) folk2 += h.n;
    }
    const coins = Math.ceil(folk2 * 0.1) * (k.fare || 1);
    g2.coins += coins;
    st.fares += coins;
  }
  hold(t2, "load", k.stop);
}
function reroute(g2, st) {
  for (const t2 of st.trains) {
    const stranded = t2.state !== "run" && t2.tile !== void 0 && !st.track[t2.tile];
    if (t2.state !== "run" && !stranded) continue;
    const cur = stranded ? t2.tile : t2.path[Math.min(t2.path.length - 1, Math.max(0, Math.round(t2.d)))], b = g2.byId.get(t2.to);
    if (!st.track[cur]) {
      const l = lineOf(st, t2.line), s2 = stopsOf(g2, l)[0];
      t2.path = [];
      t2.d = 0;
      t2.to = 0;
      t2.at = s2 ? s2.id : 0;
      delete t2.tile;
      hold(t2, "idle", 6);
      continue;
    }
    const p = b ? search(st, [cur], beside(st, b)) : null;
    if (p) {
      t2.path = p;
      t2.d = 0;
    } else {
      t2.path = [cur];
      t2.d = 0;
      t2.tile = cur;
      t2.from = 0;
      hold(t2, b ? "stuck" : "idle", 2);
    }
  }
}
function lay(g2, st, x, y) {
  if (x < 1 || y < 1 || x >= N - 1 || y >= N - 1) return "Off the edge of the map.";
  const k = y * N + x;
  if (st.track[k]) return "same";
  if (g2.occ[k]) return "Something is built here.";
  if (SOLID2.has(g2.terrain[k])) return "Too rocky for track. Go around.";
  const kind = g2.terrain[k] === T2.WATER ? 2 : 1;
  if (!g2.pay(TRACK_COST[kind])) return kind === 2 ? "A trestle tile needs 3 planks and 1 iron." : "Track needs 1 wood and 1 iron a tile.";
  st.track[k] = kind;
  st.tv++;
  if (g2.terrain[k] === T2.FOREST) {
    g2.setTerrain(k, T2.GRASS);
    g2.mapVersion++;
    g2.sites_();
  }
  reroute(g2, st);
  return null;
}
function lift(g2, st, x, y) {
  const k = y * N + x, kind = st.track[k];
  if (!kind) return "same";
  delete st.track[k];
  st.tv++;
  g2.give(TRACK_COST[kind]);
  reroute(g2, st);
  return null;
}
function freeShed(g2, st) {
  return sheds(g2).find((b) => b.build <= 0 && b.staff && beside(st, b).length && !st.jobs[b.id] && shedLoad(st, b.id) < PER_SHED);
}
function shedTrouble(g2, st) {
  const l = sheds(g2);
  if (!l.length) return st.trains.length ? "Your trains need an engine shed next to the track." : "Build an engine shed next to your track.";
  if (!l.some((b) => b.build <= 0)) return "The engine shed is still being built.";
  if (!l.some((b) => b.build <= 0 && beside(st, b).length)) return "The engine shed needs track touching it.";
  if (!l.some((b) => b.build <= 0 && b.staff && beside(st, b).length)) return "The engine shed has no workers.";
  if (!freeShed(g2, st)) return Object.keys(st.jobs).length ? "The shed is busy with another train." : `Each shed looks after ${PER_SHED} trains. Build another shed.`;
  return null;
}
function order(g2, st, kind) {
  if (!KINDS[kind] || !canRun(g2, kind)) return "Nobody knows how to build that yet.";
  const why = shedTrouble(g2, st);
  if (why) return why;
  if (!g2.pay(KINDS[kind].cost)) return "Not enough materials.";
  const secs = 30;
  st.jobs[freeShed(g2, st).id] = { kind, left: secs, T: secs };
  return null;
}
function newTrain(st, kind, shed) {
  const t2 = { id: st.nextTrain++, kind, shed, line: 0, state: "yard", at: 0, to: 0, from: 0, path: [], d: 0, cargo: {}, plan: [], wait: 0 };
  st.trains.push(t2);
  return t2;
}
function assign(g2, st, t2, lineId) {
  if (!t2) return "That train has gone.";
  if (!lineId) {
    park(g2, t2);
    return null;
  }
  if (!g2.byId.has(t2.shed)) return "No engine shed looks after this train. Build one with room for it.";
  const l = lineOf(st, lineId);
  if (!l) return "That line has gone.";
  if (t2.line === l.id) return null;
  if (trainsOf(st, l).length >= perLine(g2)) return g2.mods.railsignals ? "Three trains is all a line can hold." : "One train to a line until you learn Signals.";
  const stops = stopsOf(g2, l);
  if (stops.length < 2) return "That line needs two finished stations.";
  if (lineInfo(g2, st, l).broken) return "The stations on that line are not joined by track yet.";
  park(g2, t2);
  t2.line = l.id;
  const from = stops[trainsOf(st, l).length % stops.length];
  t2.at = from.id;
  hold(t2, "idle", 0.5);
  return null;
}
function html(ui, g2, st, arg) {
  const { esc: esc2, num: num3, bar: bar2, btn: btn2 } = ui.kit, act = (v, label, cls = "", extra = "") => btn2("x-rails", v, label, cls, extra);
  const all = stations(g2), trains = st.trains, len = Object.keys(st.track).length, ready = haveStations(g2);
  const step3 = (done, text) => `<div class="slot"><b class="${done ? "good" : "warn"}">${done ? "✓" : "•"}</b><span>${text}</span></div>`;
  const started = st.lines.length && trains.some((t2) => t2.line);
  let h = started ? "" : `<h3>How to start a railway</h3><div class="cards" style="margin:8px 0 18px">${[
    step3(all.length >= 2, "Build two stations, far apart. Storage shelf."),
    step3(len > 0, "Drag the Track tool from one to the other. Track must touch both."),
    step3(sheds(g2).length > 0, "Build an engine shed beside the track, then order a train below."),
    step3(st.lines.length > 0, "Make a line from your stations, and put the train on it.")
  ].join("")}</div>`;
  h += `<h3>Lines</h3><div class="cards" style="margin:8px 0 16px">${st.lines.map((l) => {
    const i = lineInfo(g2, st, l), [cls, why2] = status(g2, st, l), tr = trainsOf(st, l), e = tr.length ? estimate(g2, st, l, tr[0].kind) : estimate(g2, st, l, "horse");
    const names = l.stops.map((id) => g2.byId.has(id) ? esc2(nameOf(st, id)) : null).filter(Boolean).join(" → ");
    let cmp = "";
    if (i.stops.length >= 2 && e) {
      const c = carriersDo(g2, i.stops[0], i.stops[1]);
      cmp = c.reach ? `Carriers over the same ground: about ${num3(c.perMin)} a minute.` : `Too far for carriers (${Math.round(c.d)} tiles).`;
    }
    const spare = trains.find((t2) => !t2.line);
    return `<div class="card"><b>${names || "Empty line"}</b><span class="${cls === "ok" ? "good" : cls}">${why2}</span>${e ? `<span>${e.tiles} tiles round. ${tr.length ? `${tr.length} of ${perLine(g2)} train${perLine(g2) > 1 ? "s" : ""}` : "With a horse wagonway"}: up to ${num3(tr.length ? tr.reduce((a, t2) => a + estimate(g2, st, l, t2.kind).perMin, 0) : e.perMin)} goods a minute.</span><span class="mute">${cmp}</span>` : ""}<div class="row">${tr.length < perLine(g2) && spare ? act(`assign:${spare.id}:${l.id}`, "Add a train", "go") : ""}${act(`delline:${l.id}`, "Close line", "danger")}</div></div>`;
  }).join("") || '<p class="mute">No lines yet. A line is two to five stations a train visits in turn.</p>'}</div>`;
  const draft = st.draft.filter((id) => g2.byId.has(id));
  h += `<h3>New line</h3>${ready.length < 2 ? '<p class="mute">You need two finished stations first.</p>' : `<p class="mute">Choose two to five stations, in the order the train should call.</p><div class="row" style="flex-wrap:wrap;margin:8px 0">${ready.map((b) => {
    const n = draft.indexOf(b.id);
    return act(`draft:${b.id}`, `${n >= 0 ? n + 1 + ". " : ""}${esc2(nameOf(st, b.id))}${beside(st, b).length ? "" : " (no track)"}`, n >= 0 ? "on" : "");
  }).join("")}${act("makeline", "Make line", "go", draft.length >= 2 ? "" : "disabled")}</div>`}`;
  const why = shedTrouble(g2, st), jobs = Object.entries(st.jobs);
  h += `<h3 style="margin-top:18px">Engine shed</h3>${why ? `<p class="warn">${why}</p>` : ""}${jobs.map(([, j]) => `<p>Building a ${KINDS[j.kind].name.toLowerCase()}…</p>${bar2(1 - j.left / j.T)}`).join("")}<div class="cards" style="margin:8px 0">${Object.keys(KINDS).map((id) => {
    const k = KINDS[id], ok = canRun(g2, id);
    return `<div class="card"><b>${k.name}</b><span class="mute">${k.note}</span><span>Carries ${k.cap}, ${k.speed} tiles a second.</span>${ok ? `<span>${ui.cost(k.cost)}</span>${act(`build:${id}`, "Build", "go", !why && g2.canPay(k.cost) ? "" : "disabled")}` : `<span class="warn">${k.era ? "Arrives with the Age of Steam." : "Study Electric railways."}</span>`}</div>`;
  }).join("")}</div>`;
  if (trains.length) h += `<table><tbody>${trains.map((t2) => {
    const load2 = Object.entries(t2.cargo).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, n]) => `${ui.gi(k)}${num3(n)}`).join(" ");
    const where3 = t2.state === "yard" ? "In the yard" : t2.state === "stuck" ? "Cut off" : t2.state === "load" ? `At ${esc2(nameOf(st, t2.at))}` : t2.state === "run" && t2.to ? `Heading to ${esc2(nameOf(st, t2.to))}` : "Waiting";
    return `<tr><td>${KINDS[t2.kind].name} ${t2.id}</td><td>${where3}</td><td>${load2 || '<span class="mute">empty</span>'}</td><td><select data-c="x-rails" data-v="line:${t2.id}"><option value="0">Yard</option>${st.lines.map((l, i) => `<option value="${l.id}" ${t2.line === l.id ? "selected" : ""}>Line ${i + 1}</option>`).join("")}</select> ${act(`scrap:${t2.id}`, "Scrap", "danger")}</td></tr>`;
  }).join("")}</tbody></table>`;
  if (all.length) {
    const sel = g2.byId.get(+st.sel)?.type === "station" ? g2.byId.get(+st.sel) : all[0];
    const goods = GOOD_IDS.filter((k) => st.rules[sel.id]?.[k] || all.some((b) => (b.s[k] || 0) >= 1) || trains.some((t2) => t2.cargo[k]));
    h += `<h3 style="margin-top:18px">What each station sends and wants</h3><p class="mute">Auto evens goods out between the stations on a line. Send empties this one, Want fills it, Leave keeps trains off that good.</p><div class="row" style="flex-wrap:wrap;margin:8px 0">${all.map((b) => act(`pick:${b.id}`, esc2(nameOf(st, b.id)), b === sel ? "on" : "")).join("")}</div>`;
    h += goods.length ? `<table style="max-width:680px"><tbody>${goods.map((k) => `<tr><td>${ui.gi(k)} ${GOODS2[k].name}</td><td>${num3(sel.s[k] || 0)} of ${num3(g2.cap(sel, k))}</td><td><span class="row" style="justify-content:flex-end;gap:2px">${RULES.map((r) => act(`rule:${sel.id}:${k}:${r}`, RULE_NAME[r], (st.rules[sel.id]?.[k] || "") === r ? "on" : "")).join("")}</span></td></tr>`).join("")}</tbody></table>` : '<p class="mute">Nothing stored at any station yet. Station carriers gather from workshops within 12 tiles.</p>';
  }
  return h;
}
var N, T2, SOLID2, GOODS2, BUILDINGS2, KINDS, NAMES, TRACK_COST, PER_SHED, RULES, RULE_NAME, CACHE, cache, stations, sheds, around, lineOf, stopsOf, trainsOf, perLine, speedOf, room, canRun, shedLoad, haveStations, ICON, RAILS_SVG, running, lineCount, when, rails_default;
var init_rails = __esm({
  "../kindlemark-site-full/src/ext/rails.js"() {
    init_data();
    ({ MAP: N, T: T2, SOLID: SOLID2, GOODS: GOODS2, BUILDINGS: BUILDINGS2 } = data_exports);
    KINDS = {
      horse: { name: "Horse wagonway", note: "A patient horse on iron rails. Cheap, slow, burns nothing.", cost: { planks: 16, iron: 8 }, cap: 100, speed: 3, load: 20, stop: 14 },
      steam: { name: "Steam engine", note: "The biggest loads. Burns 1 coal every 30 tiles, or crawls at half speed without it.", cost: { iron: 10, steel: 12, machines: 3 }, cap: 220, speed: 5, load: 35, stop: 12, coal: 30, era: 4 },
      express: { name: "Electric express", note: "Very fast and popular with travellers (double fares), but smaller wagons than steam.", cost: { steel: 16, wire: 20, machines: 6 }, cap: 150, speed: 10, load: 60, stop: 6, fare: 2, mod: "railexpress" }
    };
    NAMES = ["Alder Halt", "Birch Cross", "Cinder Lane", "Dunmere", "Elm Sidings", "Foxglove", "Gorse Hill", "Hazel End", "Ivybridge", "Juniper", "Kettle Row", "Larkfield", "Mossgate", "Nettle Bank", "Otterford", "Pinder Wharf", "Quarry Road", "Rushy Mead", "Sorrel", "Thornby"];
    TRACK_COST = { 1: { wood: 1, iron: 1 }, 2: { planks: 3, iron: 1 } };
    PER_SHED = 3;
    RULES = ["", "s", "w", "x"];
    RULE_NAME = { "": "Auto", s: "Send", w: "Want", x: "Leave" };
    CACHE = /* @__PURE__ */ new WeakMap();
    cache = (g2) => {
      let c = CACHE.get(g2);
      if (!c) CACHE.set(g2, c = { v: -1, comp: null, legs: /* @__PURE__ */ new Map(), lv: "", busy: [] });
      return c;
    };
    stations = (g2) => g2.buildings.filter((b) => b.type === "station");
    sheds = (g2) => g2.buildings.filter((b) => b.type === "engineshed");
    around = (k) => {
      const x = k % N, o = [];
      if (x > 0) o.push(k - 1);
      if (x < N - 1) o.push(k + 1);
      if (k >= N) o.push(k - N);
      if (k < N * (N - 1)) o.push(k + N);
      return o;
    };
    lineOf = (st, id) => st.lines.find((l) => l.id === id);
    stopsOf = (g2, l) => l ? l.stops.map((id) => g2.byId.get(id)).filter((b) => b && b.type === "station" && b.build <= 0) : [];
    trainsOf = (st, l) => st.trains.filter((t2) => t2.line === l.id);
    perLine = (g2) => g2.mods.railsignals ? 3 : 1;
    speedOf = (g2, kind) => KINDS[kind].speed * Math.max(0.3, 1 + (g2.mods.railspeed || 0));
    room = (t2) => KINDS[t2.kind].cap - Object.values(t2.cargo).reduce((a, n) => a + n, 0);
    canRun = (g2, kind) => {
      const k = KINDS[kind];
      return (!k.era || g2.era >= k.era) && (!k.mod || !!g2.mods[k.mod]);
    };
    shedLoad = (st, id) => st.trains.filter((t2) => t2.shed === id).length + (st.jobs[id] ? 1 : 0);
    haveStations = (g2) => stations(g2).filter((b) => b.build <= 0);
    ICON = (inner) => `<svg viewBox="0 0 60 56" width="60" height="56">${inner}</svg>`;
    RAILS_SVG = `<g stroke="#8a5a33" stroke-width="5">${[10, 22, 34, 46].map((y) => `<path d="M${18 - y * 0.18} ${y}H${42 + y * 0.18}"/>`).join("")}</g><g stroke="#c9d2d8" stroke-width="3"><path d="M22 4 14 52M38 4 46 52"/></g>`;
    running = (g2, st) => st.trains.some((t2) => t2.line && t2.state !== "stuck");
    lineCount = (g2, st, n) => st.lines.reduce((m, l) => Math.max(m, trainsOf(st, l).length ? n(l) : 0), 0);
    when = (g2) => g2.unlocked("station");
    rails_default = {
      id: "rails",
      name: "Iron Roads",
      blurb: "Lay track, raise stations and send trains full of goods across the land.",
      content: {
        mods: ["railsignals", "railexpress", "railspeed"],
        buildings: {
          station: { name: "Station", cat: "move", w: 2, h: 2, cost: { planks: 20, stone: 16, iron: 4 }, time: 14, workers: 1, store: 200, carriers: 2, range: 12, desc: "A goods store with a platform. Put it against track. Trains move goods between stations, and travellers cheer homes within eight tiles." },
          engineshed: { name: "Engine shed", cat: "move", w: 2, h: 2, cost: { bricks: 18, planks: 14, iron: 6 }, time: 16, workers: 2, desc: "Builds and looks after up to three trains. Put it against track." }
        },
        techs: {
          rails: { era: 3, name: "Wagonways", cost: 4500, req: ["ironworking"], unlock: ["station", "engineshed"], desc: "Iron rails, stations and horse-drawn wagons. Long hauls stop being a problem." },
          railsignals: { era: 4, name: "Signals", cost: 16e3, req: ["rails", "steamage"], fx: { railsignals: 1 }, desc: "Three trains may share a line instead of one." },
          railexpress: { era: 5, name: "Electric railways", cost: 55e3, req: ["rails", "sparkage"], fx: { railexpress: 1 }, desc: "Electric express trains: twice the speed of steam and no coal." }
        },
        goals: [
          { id: "rails_track", text: "Lay 12 tiles of track", hint: "Storage shelf, Track.", when, test: (g2) => [Math.min(12, Object.keys(g2.x.rails.track).length), 12], give: { coins: 80 } },
          { id: "rails_first", text: "Deliver goods by train", hint: "Two stations, track, an engine shed, then a line in the Railway book.", when, test: (g2) => [Math.min(1, g2.x.rails.carried), 1], give: { coins: 200 } },
          { id: "rails_long", text: "Run a line 30 tiles round", when, test: (g2) => [Math.min(30, lineCount(g2, g2.x.rails, (l) => lineInfo(g2, g2.x.rails, l).tiles)), 30], give: { iron: 20 } },
          { id: "rails_haul", text: "Carry 2,000 goods by rail", when, test: (g2) => [Math.min(2e3, g2.x.rails.carried), 2e3], give: { coins: 600 } },
          { id: "rails_three", text: "Run a line through three stations", when, test: (g2) => [Math.min(3, lineCount(g2, g2.x.rails, (l) => stopsOf(g2, l).length)), 3], give: { planks: 40, iron: 20 } },
          { id: "rails_steam", text: "Put a steam engine to work", when: (g2) => when(g2) && g2.era >= 4, test: (g2) => [g2.x.rails.trains.some((t2) => t2.kind === "steam" && t2.line) ? 1 : 0, 1], give: { coins: 900 } }
        ],
        events: [
          { id: "rails_cow", title: "A cow on the line", text: "She is very large and in no hurry whatsoever.", a: ["Wait for her", "Trains 30% slower for 90 s. Everyone enjoys it: happiness +6 for 3 min."], b: ["Tempt her off", "Costs 15 berries. No delay."], when: (g2) => running(g2, g2.x.rails), do: (g2, c) => {
            if (c === "a") {
              g2.buff("A cow on the line", { railspeed: -0.3 }, 90);
              g2.buff("The cow story", { happy: 6 }, 180);
            } else if (!g2.pay({ berries: 15 })) return "You do not have 15 berries.";
            return null;
          } },
          { id: "rails_circus", title: "A circus wants a ride", text: "Jugglers, a strongman and something in a very big crate.", a: ["Carry them free", "Trains take no goods for 60 s. Happiness +12 for 4 min."], b: ["Sell them tickets", "Coins now, and they ride quietly."], when: (g2) => running(g2, g2.x.rails), do: (g2, c) => {
            if (c === "a") {
              g2.x.rails.circus = g2.time + 60;
              g2.buff("The circus came", { happy: 12 }, 240);
            } else {
              g2.coins += 60 * g2.era;
              g2.say(`The circus paid ${60 * g2.era} coins.`, "good");
            }
            return null;
          } },
          { id: "rails_surveyor", title: "A railway surveyor", text: "She has walked your whole line and has opinions about the sleepers.", a: ["Pay for new sleepers", "Costs 200 coins. Trains 25% faster for 10 min."], b: ["Ask for a lecture", "Some free knowledge."], when: (g2) => running(g2, g2.x.rails), do: (g2, c) => {
            if (c === "a") {
              if (g2.coins < 200) return "You do not have 200 coins.";
              g2.coins -= 200;
              g2.buff("New sleepers", { railspeed: 0.25 }, 600);
            } else g2.learn(Math.max(60, g2.kpRate * 1.5));
            return null;
          } }
        ]
      },
      init: () => ({ track: {}, tv: 1, lines: [], trains: [], rules: {}, names: {}, named: 0, stat: {}, jobs: {}, nextLine: 1, nextTrain: 1, carried: 0, fares: 0, circus: 0, draft: [], sel: 0 }),
      loaded(g2) {
        CACHE.delete(g2);
      },
      second(g2, st) {
        for (const id in st.jobs) {
          const b = g2.byId.get(+id), j = st.jobs[id];
          if (!b) {
            g2.give(KINDS[j.kind].cost);
            delete st.jobs[id];
            continue;
          }
          if (b.build > 0 || !b.staff || !beside(st, b).length) continue;
          if (--j.left <= 0) {
            delete st.jobs[id];
            newTrain(st, j.kind, b.id);
            g2.say(`A ${KINDS[j.kind].name.toLowerCase()} is ready. Put it on a line.`, "good", b.id);
          }
        }
        for (const t2 of st.trains) if (!g2.byId.has(t2.shed)) {
          const home = sheds(g2).find((b) => shedLoad(st, b.id) < PER_SHED);
          if (home) t2.shed = home.id;
          else if (t2.line) {
            park(g2, t2);
            g2.say("A train has no engine shed to look after it and is back in the yard.", "bad");
          }
        }
        let grew = false;
        for (const k in st.track) if (g2.terrain[k] === T2.FOREST) {
          g2.setTerrain(+k, T2.GRASS);
          grew = true;
        }
        if (grew) {
          g2.mapVersion++;
          g2.sites_();
        }
        const c = cache(g2);
        c.busy = [];
        for (const id in st.stat) {
          const s2 = st.stat[id], b = g2.byId.get(+id);
          if (!b) {
            delete st.stat[id];
            continue;
          }
          if (g2.time - s2.at > 90) continue;
          const [x, y] = g2.center(b);
          c.busy.push([x, y, s2.load * Math.exp(-(g2.time - s2.at) / 60) >= 60]);
        }
      },
      step(g2, st, dt) {
        for (const t2 of st.trains) {
          if (t2.state === "run") {
            t2.d += speedOf(g2, t2.kind) * dt * (t2.nocoal ? 0.5 : 1);
            if (t2.d >= t2.path.length - 1) arrive(g2, st, t2);
          } else if (t2.state === "load") {
            const b = g2.byId.get(t2.at);
            if (b && t2.plan.length) transfer(g2, st, t2, b, dt);
            else t2.plan = [];
            t2.wait -= dt;
            if (t2.wait <= 0 && !t2.plan.length) depart(g2, st, t2);
          } else if (t2.state !== "yard") {
            t2.wait -= dt;
            if (t2.wait <= 0) depart(g2, st, t2);
          }
        }
      },
      home(g2, st, b, put) {
        const busy2 = cache(g2).busy;
        if (!busy2.length) return;
        const x = b.x + b.w / 2, y = b.y + b.h / 2;
        let near = false, loud = false;
        for (const [sx, sy, freight] of busy2) {
          const d = (sx - x) * (sx - x) + (sy - y) * (sy - y);
          if (d <= 64) near = true;
          if (freight && d <= 20.25) loud = true;
        }
        if (near) put(6, "Travellers on the railway");
        if (loud) put(-8, "Freight yard next door");
      },
      canPlace(g2, st, type, x, y, w, h) {
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (st.track[(y + j) * N + x + i]) return "A railway track runs here.";
        return null;
      },
      on(g2, st, type, data) {
        if (type === "place" && data.type === "station") nameOf(st, data.id);
        if ((type === "remove" || type === "move") && data && (data.type === "station" || data.type === "engineshed")) {
          if (data.type === "station") {
            for (const t2 of st.trains) if (t2.at === data.id) {
              t2.at = 0;
              t2.plan = [];
              delete t2.tile;
              t2.at = stopsOf(g2, lineOf(st, t2.line)).find((s2) => s2.id !== data.id)?.id || 0;
              t2.path = [];
              t2.d = 0;
              if (t2.state !== "yard") hold(t2, "idle", 2);
            }
            for (const t2 of st.trains) if (t2.to === data.id && type === "remove") {
              const cur = t2.path[Math.min(t2.path.length - 1, Math.round(t2.d))];
              t2.to = 0;
              t2.at = 0;
              if (cur !== void 0 && st.track[cur]) {
                t2.tile = cur;
                t2.path = [cur];
                t2.d = 0;
                hold(t2, "idle", 1);
              }
            }
            st.draft = st.draft.filter((id) => id !== data.id);
          }
          reroute(g2, st);
        }
      },
      explain(g2, st, b) {
        if (b.type === "station") {
          if (!beside(st, b).length) return ["bad", "No track touches this station. Lay track against one of its sides."];
          const l = st.lines.filter((q) => q.stops.includes(b.id));
          if (!l.length) return ["warn", "Not on any line yet. Open the Railway book (I)."];
          const [cls, why] = status(g2, st, l[0]);
          return [cls, why];
        }
        if (b.type === "engineshed") {
          if (!beside(st, b).length) return ["bad", "No track touches this shed. Lay track against one of its sides."];
          if (!b.staff) return null;
          const j = st.jobs[b.id];
          return ["ok", j ? `Building a ${KINDS[j.kind].name.toLowerCase()}: ${Math.ceil(j.left)} s left.` : `Looks after ${st.trains.filter((t2) => t2.shed === b.id).length} of ${PER_SHED} trains.`];
        }
        return null;
      },
      advice(g2, st, add) {
        const lone = g2.buildings.find((b) => (b.type === "station" || b.type === "engineshed") && b.build <= 0 && !beside(st, b).length);
        if (lone) add(1, `${BUILDINGS2[lone.type].name} needs track beside it`, lone.id);
        for (const l of st.lines) {
          const [cls, why] = status(g2, st, l);
          if (cls === "bad") {
            add(2, `Railway: ${why}`, l.stops.find((id) => g2.byId.has(id)));
            break;
          }
        }
        if (st.trains.some((t2) => !t2.line)) add(1, "A train is waiting in the yard");
      },
      inspect(ui, g2, st, b) {
        if (b.type !== "station" && b.type !== "engineshed") return "";
        const s2 = st.stat[b.id];
        return `<section>${b.type === "station" ? `<h3>${ui.kit.esc(nameOf(st, b.id))}</h3><p class="mute">${s2 && g2.time - s2.at < 90 ? "Busy: homes within 8 tiles are happier." + (s2.load >= 60 ? " Freight noise within 4 tiles." : "") : "No train lately."}</p>` : ""}${ui.kit.btn("open", "rails", "Open the Railway book", "go")}</section>`;
      },
      book: {
        label: "Railway",
        key: "I",
        title: "Iron Roads",
        show: (g2, st) => g2.unlocked("station") || st.lines.length > 0,
        dot: (g2, st) => st.trains.some((t2) => !t2.line || t2.state === "stuck"),
        side: (ui, g2, st) => `<span class="mute">${ui.kit.num(st.carried)} goods carried, ${ui.kit.num(st.fares)} coins from travellers.</span>`,
        html
      },
      actions: {
        draft(app2, g2, st, id) {
          id = +id;
          const i = st.draft.indexOf(id);
          if (i >= 0) st.draft.splice(i, 1);
          else if (st.draft.length >= 5) return "Five stations is the most for one line.";
          else st.draft.push(id);
        },
        makeline(app2, g2, st) {
          const s2 = st.draft.filter((id) => g2.byId.get(id)?.type === "station");
          if (s2.length < 2) return "Choose at least two stations.";
          const l = { id: st.nextLine++, stops: s2, quiet: 0 };
          st.lines.push(l);
          st.draft = [];
          const t2 = st.trains.find((q) => !q.line);
          if (t2) assign(g2, st, t2, l.id);
        },
        delline(app2, g2, st, id) {
          for (const t2 of st.trains) if (t2.line === +id) park(g2, t2);
          st.lines = st.lines.filter((l) => l.id !== +id);
        },
        assign(app2, g2, st, tid, lid) {
          return assign(g2, st, st.trains.find((t2) => t2.id === +tid), +lid);
        },
        scrap(app2, g2, st, tid) {
          const t2 = st.trains.find((q) => q.id === +tid);
          if (!t2) return "That train has gone.";
          dump(g2, t2);
          g2.give(KINDS[t2.kind].cost);
          st.trains.splice(st.trains.indexOf(t2), 1);
        },
        build(app2, g2, st, kind) {
          return order(g2, st, kind);
        },
        rule(app2, g2, st, sid, good, r) {
          const o = st.rules[sid] ||= {};
          if (r) o[good] = r;
          else delete o[good];
          for (const l of st.lines) l.quiet = 0;
        },
        pick(app2, g2, st, id) {
          st.sel = +id;
        }
      },
      change(app2, g2, st, key, el) {
        const [what, tid] = key.split(":");
        if (what !== "line") return;
        const r = assign(g2, st, st.trains.find((t2) => t2.id === +tid), +el.value);
        if (r) app2.ui.toast(r, "bad");
        app2.ui.paintModal?.();
      },
      tools(g2, st) {
        if (!g2.unlocked("station") && !Object.keys(st.track).length) return [];
        return [
          { id: "track", cat: "move", label: "Track", mode: {}, icon: ICON(RAILS_SVG), tip: "<b>Track</b><p>Drag to lay it. 1 wood and 1 iron a tile; over water it becomes a trestle at 3 planks and 1 iron. May cross paths. Nothing can be built on it.</p>" },
          { id: "lift", cat: "move", label: "Lift track", mode: {}, icon: ICON(`${RAILS_SVG}<path d="M14 14l32 30M46 14 14 44" stroke="#ff8a6b" stroke-width="6" stroke-linecap="round"/>`), tip: "<b>Lift track</b><p>Drag over track to take it up. You get every plank and bar back. A train on a lifted tile is walked back to a station with its load.</p>" }
        ];
      },
      paint(app2, g2, st, mode, x, y) {
        if (mode.tool === "lift") return lift(g2, st, x, y);
        const p = mode.last;
        if (p && Math.abs(p[0] - x) === 1 && Math.abs(p[1] - y) === 1) {
          const r2 = lay(g2, st, x, p[1]);
          if (r2 && r2 !== "same") lay(g2, st, p[0], y);
        }
        const r = lay(g2, st, x, y);
        mode.last = [x, y];
        return r;
      },
      hover(app2, g2, st, mode, at3) {
        const [x, y] = at3, k = y * N + x;
        if (mode.tool === "lift") return st.track[k] ? "Lift this track" : "No track here";
        if (st.track[k]) return `Track. ${Object.keys(st.track).length} tiles laid.`;
        return g2.terrain[k] === T2.WATER ? "Trestle: 3 planks, 1 iron" : SOLID2.has(g2.terrain[k]) ? "Too rocky" : "Track: 1 wood, 1 iron";
      },
      pick(app2, g2, st, at3) {
        if (app2.mode.k !== "none") return false;
        const k = at3[1] * N + at3[0];
        if (st.trains.some((t2) => t2.state !== "yard" && t2.path.length && t2.path[Math.min(t2.path.length - 1, Math.round(t2.d))] === k)) {
          app2.ui.open("rails");
          return true;
        }
        return false;
      },
      demo(g2, st) {
        Object.assign(g2.done, { ironworking: 1, rails: 1, railsignals: 1 });
        g2.era = 4;
        g2.unlockCache = null;
        g2.computeMods();
        const hb = g2.buildings[0], cx = hb.x + 1, cy = hb.y + 1;
        const clear = (x0, y0, x1, y1) => {
          for (const b2 of [...g2.buildings]) if (b2 !== hb && b2.x + b2.w > x0 && b2.x <= x1 && b2.y + b2.h > y0 && b2.y <= y1) g2.remove(b2.id, false);
          for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
            const k = y * N + x;
            if (g2.terrain[k] !== T2.GRASS) g2.setTerrain(k, T2.GRASS);
            g2.road[k] = 0;
          }
          g2.mapVersion++;
          g2.sites_();
          g2.touch();
        };
        clear(cx - 10, cy + 2, cx + 9, cy + 8);
        clear(cx + 4, cy - 6, cx + 9, cy + 2);
        g2.give({ wood: 200, iron: 200, planks: 100 });
        const put = (type, x, y) => {
          const r = g2.place(type, x, y, 0, true);
          if (r.b) r.b.build = 0;
          return r.b;
        };
        for (let x = cx - 8; x <= cx + 8; x++) lay(g2, st, x, cy + 5);
        for (let y = cy + 4; y >= cy - 4; y--) lay(g2, st, cx + 8, y);
        const a = put("station", cx - 8, cy + 3), b = put("station", cx + 1, cy + 6), c = put("station", cx + 6, cy - 4), shed = put("engineshed", cx - 4, cy + 3);
        if (!a || !b || !c || !shed) return;
        a.s = { wood: 180, stone: 120, clay: 60 };
        b.s = { bread: 90, pottery: 60 };
        c.s = { iron: 60, planks: 80 };
        st.lines = [{ id: st.nextLine++, stops: [a.id, b.id, c.id], quiet: 0 }];
        for (const kind of ["steam", "horse"]) assign(g2, st, newTrain(st, kind, shed.id), st.lines[0].id);
        newTrain(st, "horse", shed.id);
        st.sel = a.id;
        for (let i = 0; i < 37; i++) g2.step();
        g2.event = null;
      }
    };
  }
});

// ../kindlemark-site-full/src/ext/deep.js
function layers(g2) {
  let l = cache2.get(g2);
  if (l) return l;
  const r = rng(g2.seed ^ 24301 | 0);
  l = [];
  const used = /* @__PURE__ */ new Set();
  for (let i = 0; i < DEPTH; i++) {
    const z = zoneOf(i), pick = (a) => a[Math.floor(r() * a.length) % a.length];
    let name = i === DEPTH - 1 ? "The threshold" : pick(NAMES2[z]);
    for (let n = 0; used.has(name) && n < 30; n++) name = pick(NAMES2[z].filter((x) => x !== "The threshold"));
    used.add(name);
    const pool = [...PALETTE[z]], uses = [], count = r() < 0.45 ? 2 : 3;
    while (uses.length < count) uses.push(pool.splice(Math.floor(r() * pool.length) % pool.length, 1)[0]);
    const ore2 = pick(ZONES[z].gallery);
    const find = i % 5 === 4 ? { gems: 3 + z * 2 } : i % 3 === 1 ? { coins: 30 + i * 8 } : { [ore2]: 10 + i };
    l.push({ name, zone: z, uses, ore: ore2, find });
  }
  cache2.set(g2, l);
  return l;
}
function supplies(g2, i) {
  const cost = { planks: 6 + i }, points = 2 + Math.floor(i / 4);
  let need = points;
  for (const [k, v] of TOOL_PTS) {
    if (need <= 0) break;
    const n = Math.min(g2.stock(k), Math.ceil(need / v));
    if (n > 0) {
      cost[k] = n;
      need -= n * v;
    }
  }
  return { cost, points, short: Math.max(0, need), ok: need <= 0 && g2.canPay({ planks: cost.planks }) };
}
function digSpeed(g2, st) {
  const h = head(g2), f = [];
  if (!h) return { v: 0, f: [[0, "No shaft head"]] };
  const i = Math.min(st.depth, DEPTH - 1), need = lampNeed(i), lamps = dark(g2) ? 0 : Math.min(st.lamps.dig, need);
  f.push([staffing(g2), `${h.staff || 0} of 4 diggers`]);
  f.push([0.25 + 0.75 * (lamps / need), dark(g2) && st.lamps.dig ? "No coal: working by touch" : `${lamps} of ${need} lamps`]);
  if (h.lvl > 1) f.push([1 + 0.25 * (h.lvl - 1), `Shaft head level ${h.lvl}`]);
  if (st.beer && g2.stock("beer") >= 1) f.push([1.35, "Beer ration"]);
  if (g2.mods.prod) f.push([1 + g2.mods.prod, "Know-how, edicts and relics"]);
  return { v: f.reduce((a, [x]) => a * x, 1), f };
}
function lit(g2, st) {
  const out = {};
  let left2 = dark(g2) ? 0 : st.lamps.rooms;
  for (const [, i] of chambers(st).reverse()) {
    const n = roomNeed(i);
    if (left2 >= n) {
      out[i] = 1;
      left2 -= n;
    }
  }
  return out;
}
function yields(g2, st, i, use = st.rooms[i], light = lit(g2, st)[i]) {
  const L = layers(g2)[i], z = L.zone, f = (light ? 1 : 0.4) * staffing(g2);
  if (use === "gallery") return { good: L.ore, n: ZONES[z].rate * f };
  if (use === "beds") return { good: "berries", n: (8 + z * 3) * f };
  if (use === "reservoir") return { good: "water", n: (16 + z * 4) * f };
  if (use === "crystal") return { good: "kp", n: (20 + z * 16) * f * (1 + g2.mods.know) };
  if (use === "gems") return { good: "gems", n: (0.6 + z * 0.35) * f };
  return null;
}
function lampsBurning(g2, st) {
  if (!head(g2) || !staffing(g2)) return 0;
  const i = Math.min(st.depth, DEPTH - 1);
  const dig = st.digging && st.depth < DEPTH && !st.bail ? Math.min(st.lamps.dig, lampNeed(i)) : 0;
  const rooms = Math.min(st.lamps.rooms, chambers(st).reduce((a, [, k]) => a + roomNeed(k), 0));
  return dig + rooms + (st.depth > 0 ? st.lamps.explore : 0);
}
function sig(st, g2) {
  let shrine = 0, vault = 0;
  if (staffing(g2)) {
    for (const [r, i] of chambers(st)) if (st.trouble?.layer !== i) {
      if (r === "shrine") shrine++;
      if (r === "vault") vault++;
    }
  }
  return `${Math.min(4, shrine)},${Math.min(3, vault)},${st.power || ""}`;
}
function breakthrough(g2, st) {
  const i = st.depth, L = layers(g2)[i];
  st.depth++;
  st.prog = 0;
  st.paid = false;
  st.sel = i;
  g2.give(L.find);
  if (L.find.gems) g2.make("gems", L.find.gems);
  const got = Object.entries(L.find).map(([k, n]) => `${n} ${k === "coins" ? "coins" : GOODS[k].name.toLowerCase()}`).join(", ");
  g2.say(`The diggers broke into ${L.name.toLowerCase()}, ${st.depth} down. Found ${got}.`, "good");
  if (NOTES[i]) {
    st.notes.push(i);
    g2.say(`Someone was here before: ${NOTES[i][0].toLowerCase()}.`, "info");
  }
  if (st.depth === DEPTH) {
    st.digging = false;
    g2.say("At the bottom of the shaft, something is asleep.", "great");
  }
  g2.emit("deep", st.depth);
}
function sidePassage(g2, st) {
  const i = Math.floor(g2.rand() * st.depth), z = zoneOf(i);
  st.explored++;
  if (st.explored % 3 === 0 && st.side < SIDE_NOTES.length) {
    st.side++;
    g2.say(`In a side passage: ${SIDE_NOTES[st.side - 1][0].toLowerCase()}.`, "good");
    return;
  }
  const n = 1 + z;
  g2.give({ gems: n, coins: 10 + i * 4 });
  g2.make("gems", n);
  g2.say(`A side passage gave up ${n} gems and ${10 + i * 4} coins.`, "good");
}
function troubleAt(g2, st, layer, k) {
  st.trouble = { layer, k, left: SELF_FIX };
  g2.say(`${TROUBLES[k].name}: ${layer === st.depth ? "at the digging face" : layers(g2)[layer].name.toLowerCase()}.`, "bad", head(g2)?.id);
  g2.computeMods();
}
var DEPTH, ZONES, zoneOf, NAMES2, USES, PALETTE, NOTES, SIDE_NOTES, TROUBLES, SELF_FIX, POWERS, TOOL_PTS, LAMP_MAX, EXPLORE_WORK, cache2, head, lampNeed, roomNeed, layerWork, chamberCost, chambers, staffing, dark, deep_default;
var init_deep = __esm({
  "../kindlemark-site-full/src/ext/deep.js"() {
    init_data();
    init_world();
    DEPTH = 30;
    ZONES = [
      { name: "The roots", rock: "#6e4c33", glow: "#c79a5a", gallery: ["stone", "clay"], rate: 5 },
      { name: "The old mines", rock: "#5d5a55", glow: "#e9b243", gallery: ["copper", "tin", "coal"], rate: 4 },
      { name: "The crystal caves", rock: "#33525c", glow: "#8fe3ff", gallery: ["ironore", "coal", "stone"], rate: 5 },
      { name: "The black lake", rock: "#14262e", glow: "#5fc3dc", gallery: ["ironore", "coal"], rate: 6 },
      { name: "The warm dark", rock: "#4a241c", glow: "#ff8a4a", gallery: ["coal", "ironore"], rate: 8 }
    ];
    zoneOf = (i) => Math.min(4, Math.floor(i / 6));
    NAMES2 = [
      ["Root tangle", "Badger hall", "Flint bed", "Potsherd floor", "Cold spring", "Worm clay", "Buried stump"],
      ["Timbered drift", "Cart road", "Tally wall", "Bell chamber", "Ladder well", "Sump room", "Pick store"],
      ["Glass throat", "Singing geode", "Lantern hall", "Needle garden", "Mirror cleft", "Salt chapel", "Blue stair"],
      ["Still shore", "Drowned pier", "Eel gallery", "Echo beach", "Black ford", "Ferry ledge", "Mist shelf"],
      ["Ember seam", "Breathing wall", "Soft floor", "Red orchard", "Slow drum", "Hearth vein", "The threshold"]
    ];
    USES = {
      gallery: { name: "Ore gallery", desc: "Cuts the rock here into the shaft store." },
      beds: { name: "Mushroom beds", desc: "Food all year, winter too. Carried out as berries." },
      reservoir: { name: "Reservoir", desc: "Clean water from the rock." },
      vault: { name: "Cool vault", desc: "Food keeps longer. People eat 3% less. Counts up to three." },
      shrine: { name: "Shrine", desc: "A quiet place for lamps. Happiness +2. Counts up to four." },
      crystal: { name: "Crystal garden", desc: "Scholars grow crystals and learn from them." },
      gems: { name: "Gem seam", desc: "Slow, careful work that turns up gems." }
    };
    PALETTE = [["gallery", "beds", "reservoir", "vault"], ["gallery", "vault", "shrine", "beds"], ["crystal", "gems", "shrine", "gallery"], ["reservoir", "beds", "gems", "crystal"], ["gems", "gallery", "shrine", "crystal"]];
    NOTES = {
      0: ["A tally stick", "Forty one notches, then one carved deeper than the rest. Under it, very small: first day. Mother says we go down because the winter will not."],
      3: ["Ink on a potsherd", "Wenna Dask, who holds the lamp, writes this. We found water. We drank it. Nobody turned blue, so I am writing that it is good."],
      7: ["Chalk on a prop", "Do not take the third prop. It looks spare. It is not spare. Ask Obbe why he walks like that."],
      10: ["A folded skin", "The young ones hum while they pick. I told them to stop. Then I heard something below hum the next line, and I told them to carry on, so it would think we had not noticed."],
      13: ["Scratched into crystal", "Obbe says the stones hold light. I say they hold the look of it. He took one home to his daughter and she stopped being afraid of the night, so I have lost the argument."],
      17: ["A wax tablet", "We vote tonight whether to go on. The ore is good here. There is no need to go on. I already know how I will vote and I am not proud of it."],
      19: ["Carved on the pier", "Nine of us built a boat for the black water. Nine of us came back. I want that written first, because of how the rest will sound."],
      22: ["A letter never sent", "Little Bet, the lake shows stars. There are none above it, only rock. Your mother has counted them and some are not where they were yesterday."],
      25: ["Paint on warm stone", "It is warm as a loaf here. No lamps needed to sleep. Obbe lies with his ear to the floor and smiles, and will not say what he hears."],
      28: ["The last page", "It is not a treasure and it is not a monster. It is asleep. We are sealing the shaft, not from fear, but because we could not agree what to ask of it. Perhaps you can. Be kind to it. W."]
    };
    SIDE_NOTES = [
      ["A child’s boot", "Stuffed with dry moss and set neatly on a ledge, as if someone meant to come back when the foot grew."],
      ["A lunch tin", "Inside, a fossil and a note: not to be eaten, Obbe."],
      ["A wall of hands", "Red ochre handprints, small ones low down. One has six fingers and is drawn twice as carefully."],
      ["A broken song", "Three verses about a lamp that would not go out. The fourth is rubbed away by many thumbs."],
      ["Wenna’s rule", "Count the diggers going down. Count them coming up. Then, and only then, count the ore."]
    ];
    TROUBLES = {
      flood: { name: "Flooding", text: "Water is coming through the wall.", fix: ["Build a plank trough", { planks: 10 }], wait: ["Crew bails by hand", 90] },
      air: { name: "Bad air", text: "The lamps burn low and heads ache.", fix: ["Burn coal to draw it out", { coal: 8 }], wait: ["Crew fans it with cloaks", 75] },
      cavein: { name: "Cave-in", text: "A slab has come down across the way. Nobody was under it.", fix: ["Shore it with timber", { wood: 14, stone: 6 }], wait: ["Crew clears it by hand", 120] }
    };
    SELF_FIX = 480;
    POWERS = {
      hearth: { name: "Ask for its warmth", desc: "Homes burn no wood in winter and farms keep growing through it.", cost: { gems: 30, coal: 60 }, fx: { warm: -1, winterfarm: 0.5 } },
      dream: { name: "Ask for its dreams", desc: "Knowledge +50% and settlers arrive 30% faster.", cost: { gems: 30, beer: 40 }, fx: { know: 0.5, immig: 0.3 } },
      forge: { name: "Ask for its strength", desc: "All work +20% and mines +40%. It groans at night: happiness −6.", cost: { gems: 30, planks: 80 }, fx: { prod: 0.2, mine: 0.4, happy: -6 } }
    };
    TOOL_PTS = [["stonetools", 1], ["bronzetools", 2], ["irontools", 3], ["steeltools", 4]];
    LAMP_MAX = 6;
    EXPLORE_WORK = 240;
    cache2 = /* @__PURE__ */ new WeakMap();
    head = (g2) => g2.buildings.find((b) => b.type === "shafthead" && b.build <= 0) || null;
    lampNeed = (i) => 1 + zoneOf(i);
    roomNeed = (i) => zoneOf(i) >= 3 ? 2 : 1;
    layerWork = (i) => 50 + i * 12;
    chamberCost = (i) => ({ planks: 6 + zoneOf(i) * 4, stone: 6 + zoneOf(i) * 4 });
    chambers = (st) => st.rooms.map((r, i) => [r, i]).filter(([r, i]) => r && i < st.depth);
    staffing = (g2) => {
      const h = head(g2);
      return h ? Math.min(1, (h.staff || 0) / 4) : 0;
    };
    dark = (g2) => g2.stock("coal") < 1;
    deep_default = {
      id: "deep",
      name: "The Deep",
      blurb: "Sink a shaft, fill the caverns below, and find out who dug there first.",
      content: {
        goods: { gems: { name: "Gems", cat: "comfort", price: 34, slots: 1, color: 4639144 } },
        buildings: {
          shafthead: {
            name: "Shaft head",
            cat: "raw",
            w: 2,
            h: 2,
            cost: { planks: 24, stone: 30 },
            time: 16,
            workers: 4,
            unique: true,
            store: 120,
            carriers: 0,
            only: [],
            gives: ["gems"],
            site: { t: { [T.ROCK]: 1, [T.COPPER]: 1, [T.TIN]: 1, [T.IRON]: 1, [T.COAL]: 1 }, r: 4, need: 3 },
            desc: "A winch over a hole that keeps going. Four diggers sink it near rock, and whatever comes up waits here for carriers."
          },
          lapidary: {
            name: "Gem cutter",
            cat: "town",
            w: 2,
            h: 2,
            cost: { planks: 16, bricks: 12, gems: 6 },
            time: 16,
            workers: 2,
            cycle: 60,
            in: { gems: 1 },
            aura: { r: 10, happy: 9, active: 1 },
            desc: "Cuts gems into charms and window drops. Homes within ten tiles are happier while there are gems to cut."
          }
        },
        techs: {
          shafts: { era: 2, name: "Shafts", cost: 900, req: ["charcoal"], unlock: ["shafthead"], desc: "The Deep: sink a shaft near rock and see what is down there." },
          gemcraft: { era: 2, name: "Gem cutting", cost: 1500, req: ["shafts"], unlock: ["lapidary"], desc: "Turn gems from the deep into happier streets." }
        },
        goals: [
          { id: "deep_head", text: "Sink a shaft head near rock", give: { planks: 20 }, when: (g2) => !!g2.done.shafts, test: (g2) => [head(g2) || g2.x.deep.depth ? 1 : 0, 1] },
          { id: "deep_6", text: "Dig through the roots", hint: "Open the Deep book (J) and start the diggers.", give: { coins: 120 }, when: (g2) => !!g2.done.shafts, test: (g2) => [g2.x.deep.depth, 6] },
          { id: "deep_rooms", text: "Put 4 caverns to use", give: { stone: 40 }, when: (g2) => g2.x.deep.depth > 0, test: (g2) => [chambers(g2.x.deep).length, 4] },
          { id: "deep_18", text: "Reach the black lake", give: { coins: 500 }, when: (g2) => g2.x.deep.depth >= 6, test: (g2) => [g2.x.deep.depth, 19] },
          { id: "deep_wake", text: "Speak to what sleeps at the bottom", give: { coins: 2e3 }, when: (g2) => g2.x.deep.depth >= 19, test: (g2) => [g2.x.deep.power ? 1 : 0, 1] }
        ],
        events: [
          {
            id: "deep_knock",
            title: "Knocking from below",
            text: "Three slow knocks on the rock, then a wait, as if it is being polite.",
            a: ["Knock back", "The scholars take notes: knowledge worth a minute of study"],
            b: ["Sit and listen", "+8 happiness for 3 minutes, digging stops for 45 seconds"],
            when: (g2) => g2.x.deep?.depth >= 4 && !!head(g2),
            do: (g2, w) => {
              if (w === "a") g2.learn(Math.max(20, g2.kpRate));
              else {
                g2.buff("Listening", { happy: 8 }, 180);
                g2.x.deep.bail = Math.max(g2.x.deep.bail, 45);
              }
              return null;
            }
          },
          {
            id: "deep_pony",
            title: "The diggers found a pit pony",
            text: "A wooden one, hand high, well loved. They want to give it to the children with a bit of a do.",
            a: ["Stand them a round", "Costs 8 beer, +12 happiness for 4 minutes"],
            b: ["Sell it to a collector", "Gain 60 coins"],
            when: (g2) => g2.x.deep?.depth >= 2 && !!head(g2),
            do: (g2, w) => {
              if (w === "b") {
                g2.coins += 60;
                return null;
              }
              if (!g2.pay({ beer: 8 })) return "You do not have 8 beer.";
              g2.buff("A round for the diggers", { happy: 12 }, 240);
              return null;
            }
          }
        ]
      },
      init: () => ({ depth: 0, prog: 0, paid: false, digging: false, beer: false, lamps: { dig: 1, rooms: 0, explore: 0 }, rooms: [], trouble: null, bail: 0, next: 500, debt: 0, beerDebt: 0, seek: 0, explored: 0, side: 0, notes: [], sel: 0, power: null, sig: "0,0," }),
      loaded(g2) {
        g2.prices.gems ||= 1;
      },
      second(g2, st) {
        const h = head(g2);
        if (h && staffing(g2)) {
          if (st.bail > 0) st.bail--;
          const burn = lampsBurning(g2, st);
          if (burn && !dark(g2)) {
            st.debt += burn / 60;
            while (st.debt >= 1 && g2.pay({ coal: 1 })) st.debt -= 1;
            st.debt = Math.min(st.debt, 1);
          }
          if (st.digging && st.depth < DEPTH && !st.bail && st.trouble?.layer !== st.depth) {
            if (!st.paid) {
              const s2 = supplies(g2, st.depth);
              if (s2.ok && g2.pay(s2.cost)) st.paid = true;
            }
            if (st.paid) {
              st.prog += digSpeed(g2, st).v;
              if (st.beer && g2.stock("beer") >= 1) {
                st.beerDebt += 2 / 60;
                if (st.beerDebt >= 1 && g2.pay({ beer: 1 })) st.beerDebt -= 1;
              }
              if (st.prog >= layerWork(st.depth)) breakthrough(g2, st);
            }
          }
          const light = lit(g2, st);
          for (const [use, i] of chambers(st)) {
            if (st.trouble?.layer === i) continue;
            const y = yields(g2, st, i, use, light[i]);
            if (!y) continue;
            if (y.good === "kp") {
              g2.learn(y.n / 60);
              continue;
            }
            const room3 = g2.cap(h, y.good) - (h.s[y.good] || 0), n = Math.min(y.n / 60, room3);
            if (n > 0) {
              h.s[y.good] = (h.s[y.good] || 0) + n;
              g2.make(y.good, n);
            }
          }
          if (st.depth > 0 && st.lamps.explore && !dark(g2) && !st.bail) {
            st.seek += st.lamps.explore * staffing(g2);
            if (st.seek >= EXPLORE_WORK) {
              st.seek -= EXPLORE_WORK;
              sidePassage(g2, st);
            }
          }
          if (!g2.quiet && st.depth >= 3 && !st.trouble && (st.digging || chambers(st).length) && --st.next <= 0) {
            st.next = 420 + Math.floor(g2.rand() * 360);
            const spots = chambers(st).map(([, i]) => i);
            if (st.digging && st.depth < DEPTH) spots.push(st.depth);
            troubleAt(g2, st, spots[Math.floor(g2.rand() * spots.length)], ["flood", "air", "cavein"][Math.floor(g2.rand() * 3)]);
          }
        }
        if (st.trouble && --st.trouble.left <= 0) {
          g2.say(`The ${TROUBLES[st.trouble.k].name.toLowerCase()} has settled on its own.`, "info");
          st.trouble = null;
        }
        if (sig(st, g2) !== st.sig) g2.computeMods();
      },
      mods(g2, st, add) {
        st.sig = sig(st, g2);
        const [shrine, vault] = st.sig.split(",").map(Number);
        if (shrine) add({ happy: 2 * shrine });
        if (vault) add({ eat: -0.03 * vault });
        if (st.power) add(POWERS[st.power].fx);
      },
      explain(g2, st, b) {
        if (b.type !== "shafthead") return null;
        if (!b.staff) return null;
        if (st.trouble) return ["warn", `${TROUBLES[st.trouble.k].name} below. Open the Deep book to deal with it.`];
        if (st.depth >= DEPTH) return ["ok", st.power ? "The shaft is quiet and warm." : "The bottom is reached. Something there is waiting."];
        if (!st.digging) return ["ok", `${st.depth} of ${DEPTH} layers down. The diggers are resting.`];
        if (!st.paid && !supplies(g2, st.depth).ok) return ["warn", "Waiting for planks and tools before the next layer."];
        return ["ok", `Digging layer ${st.depth + 1}: ${Math.floor(100 * st.prog / layerWork(st.depth))}%.`];
      },
      advice(g2, st, add) {
        const h = head(g2);
        if (!h) return;
        if (st.trouble) add(2, `${TROUBLES[st.trouble.k].name} in the shaft`, h.id);
        else if (st.depth >= DEPTH && !st.power) add(1, "Something at the bottom of the shaft is waiting", h.id);
        else if (st.digging && !st.paid && !supplies(g2, st.depth).ok) add(1, "The diggers want planks and tools", h.id);
        else if (dark(g2) && lampsBurning(g2, st)) add(1, "The shaft lamps are out: no coal", h.id);
      },
      inspect(ui, g2, st, b) {
        if (b.type !== "shafthead") return "";
        return `<section><h3>Below</h3><p class="mute">${st.depth} of ${DEPTH} layers, ${chambers(st).length} caverns in use. Each level of the shaft head digs 25% faster.</p>${ui.kit.btn("open", "deep", "Open the shaft (J)", "go")}</section>`;
      },
      book: {
        label: "Deep",
        key: "J",
        title: "The Deep",
        show: (g2, st) => g2.era >= 2 || st.depth > 0,
        dot: (g2, st) => !!head(g2) && (!!st.trouble || st.depth >= DEPTH && !st.power || !st.digging && st.depth === 0),
        side: (ui, g2, st) => `<span class="mute">${st.depth} of ${DEPTH} layers down. ${ui.gi("coal")} ${ui.kit.num(g2.stock("coal"))} ${ui.gi("planks")} ${ui.kit.num(g2.stock("planks"))} ${ui.gi("gems")} ${ui.kit.num(g2.stock("gems"))}</span>`,
        html(ui, g2, st) {
          const { num: num3, span: span2, bar: bar2, btn: btn2, esc: esc2 } = ui.kit;
          const cost = (c) => ui.cost(c), h = head(g2);
          let left2 = "";
          if (!h) left2 = `<div class="card"><h3>${st.depth ? "The shaft is uncovered" : "No shaft yet"}</h3><span>${!g2.done.shafts ? "Study Shafts (Age of Bronze, after Charcoal) to begin." : g2.buildings.some((b) => b.type === "shafthead") ? "The shaft head is still being built." : "Build a Shaft head from the Materials shelf, close to rock."}</span>${st.depth ? '<span class="mute">Everything you dug is still there. Caverns wait until a shaft head stands over them.</span>' : ""}</div>`;
          else {
            const t2 = st.trouble;
            if (t2) {
              const q = TROUBLES[t2.k];
              left2 += `<div class="card"><h3 class="warn">${q.name}</h3><span>${q.text} ${t2.layer === st.depth ? "Digging is stopped." : `${esc2(layers(g2)[t2.layer].name)} is idle.`}</span>${btn2("x-deep", "fix:a", `${q.fix[0]} ${cost(q.fix[1])}`, "go", g2.canPay(q.fix[1]) ? "" : "disabled")}${btn2("x-deep", "fix:b", `${q.wait[0]}: no digging for ${q.wait[1]} s`, "")}<span class="mute">Or leave it. It settles by itself in ${span2(t2.left)}.</span></div>`;
            }
            if (st.depth >= DEPTH) {
              left2 += st.power ? `<div class="card"><h3 class="warn">${POWERS[st.power].name}</h3><span>It heard you. ${POWERS[st.power].desc}</span><span class="mute">This stays with the city.</span></div>` : `<h3>Something is asleep</h3><p class="mute">You may ask one thing of it, once. The answer lasts as long as the city does.</p>${Object.entries(POWERS).map(([k, p]) => `<button class="card" style="border-color:var(--line)" data-a="x-deep" data-v="wake:${k}"><b>${p.name}</b><span>${p.desc}</span><span>${cost(p.cost)}</span></button>`).join("")}`;
            } else {
              const i2 = st.depth, s2 = supplies(g2, i2), sp = digSpeed(g2, st), W3 = layerWork(i2);
              const state = st.bail ? `The crew is busy for ${span2(st.bail)}.` : !st.digging ? "The diggers are resting." : t2?.layer === i2 ? "Stopped by trouble." : !st.paid && !s2.ok ? "Waiting for supplies." : sp.v ? `About ${span2((W3 - st.prog) / sp.v)} to go.` : "Nobody is on shift.";
              left2 += `<div class="card"><h3>Layer ${i2 + 1}: ${ZONES[zoneOf(i2)].name.toLowerCase()}</h3>${bar2(st.prog / W3)}<span>${state}</span><span>${st.paid ? '<span class="good">Supplies are down the shaft.</span>' : `Needs ${cost(s2.cost)}`}${!st.paid && s2.short ? ` <span class="bad">and ${s2.short} more tool points</span>` : ""}</span>${st.paid ? "" : `<span class="mute">Tool points: ${s2.points}. Stone 1, bronze 2, iron 3, steel 4.</span>`}<span class="mute">Speed ${Math.round(sp.v * 100)}%: ${sp.f.map(([x, why]) => `${esc2(why)} ×${x.toFixed(2)}`).join(", ")}</span><div class="row">${st.digging ? btn2("x-deep", "dig", "Rest the diggers") : btn2("x-deep", "dig", "Start digging", "go")}${btn2("x-deep", "beer", `Beer ration: ${st.beer ? "on" : "off"}`, st.beer ? "on" : "")}</div><span class="mute">A ration digs 35% faster and drinks 2 beer a minute.</span></div>`;
            }
            const burn = lampsBurning(g2, st), rooms = chambers(st), lights2 = lit(g2, st), want = rooms.reduce((a, [, i2]) => a + roomNeed(i2), 0);
            const lampRow = (k, label, note2) => `<tr><td>${label}<br><span class="mute">${note2}</span></td><td style="white-space:nowrap">${btn2("x-deep", `lamp:${k}:-1`, "−", "", st.lamps[k] > 0 ? "" : "disabled")} <b>${st.lamps[k]}</b> ${btn2("x-deep", `lamp:${k}:1`, "+", "", st.lamps[k] < (k === "rooms" ? 40 : LAMP_MAX) ? "" : "disabled")}</td></tr>`;
            left2 += `<div class="card"><h3>Lamps</h3><span class="${dark(g2) && burn ? "bad" : "mute"}">${dark(g2) && burn ? "No coal. The lamps are out." : `Each burning lamp uses 1 coal a minute. Burning now: ${burn}.`}</span><table><tbody>${lampRow("dig", "Digging", st.depth < DEPTH ? `this depth wants ${lampNeed(st.depth)}; with none, 25% speed` : "finished")}${lampRow("rooms", "Caverns", `${rooms.length ? `${want} would light all ${rooms.length}; dark ones give 40%` : "nothing to light yet"}`)}${lampRow("explore", "Side passages", st.lamps.explore ? `a find every ${span2(EXPLORE_WORK / (st.lamps.explore * (staffing(g2) || 1)))}` : "gems, coins and old things")}</tbody></table></div>`;
            const i = Math.min(st.sel, st.depth - 1);
            if (i >= 0) {
              const L = layers(g2)[i], cur = st.rooms[i];
              const gives = (u) => {
                const y = yields(g2, st, i, u, true);
                return !y ? "" : y.good === "kp" ? `${ui.spark()} ${num3(y.n)} knowledge a minute` : `${ui.gi(y.good)} ${num3(y.n)} ${GOODS[y.good].name.toLowerCase()} a minute`;
              };
              left2 += `<div class="card"><h3>${i + 1}. ${esc2(L.name)}</h3>${cur ? `<span><b>${USES[cur].name}</b>: ${USES[cur].desc}</span><span class="${lights2[i] ? "good" : "warn"}">${yields(g2, st, i) ? `${lights2[i] ? "Lit" : "Dark"}: ${(() => {
                const y = yields(g2, st, i);
                return `${num3(y.n)} ${y.good === "kp" ? "knowledge" : GOODS[y.good].name.toLowerCase()} a minute now`;
              })()}` : "At work."}</span>${btn2("x-deep", `clear:${i}`, "Fill it in and choose again")}` : `<span class="mute">Choose one use. Setting it up costs ${cost(chamberCost(i))}. Figures are for a full crew with a lamp.</span>${L.uses.map((u) => `<button class="card" style="border-color:var(--line)" data-a="x-deep" data-v="use:${i}:${u}" ${g2.canPay(chamberCost(i)) ? "" : "disabled"}><b>${USES[u].name}</b><span>${USES[u].desc}</span><span class="good">${gives(u)}</span></button>`).join("")}`}</div>`;
            }
          }
          const all = layers(g2), RH = 17, W2 = 400, shown = Math.min(DEPTH, st.depth + 1), lights = lit(g2, st);
          let svg = `<rect x="0" y="0" width="${W2}" height="22" fill="#86ad4c"/><path d="M14 22 L26 6 L38 22 M20 14 H32" stroke="#5f3f28" stroke-width="3" fill="none"/>`;
          for (let i = 0; i < DEPTH; i++) {
            const y = 22 + i * RH, L = all[i], Z4 = ZONES[L.zone], seen2 = i < st.depth, face = i === st.depth, bad = st.trouble?.layer === i, use = st.rooms[i];
            svg += `<g ${seen2 ? `data-a="x-deep" data-v="sel:${i}" style="cursor:pointer"` : ""}><rect x="0" y="${y}" width="${W2}" height="${RH}" fill="${i < shown || i % 6 === 0 ? Z4.rock : "#0d1a1e"}"/>`;
            if (seen2) svg += `<path d="M52 ${y + 2} Q120 ${y - 1} 200 ${y + 3} T388 ${y + 2} L384 ${y + RH - 2} Q260 ${y + RH + 1} 150 ${y + RH - 3} L52 ${y + RH - 1}Z" fill="#000" opacity="${use && lights[i] ? 0.2 : 0.42}"/>${use && lights[i] ? `<circle cx="62" cy="${y + 9}" r="6" fill="#ffd27a" opacity=".35"/><circle cx="62" cy="${y + 9}" r="2.5" fill="#ffd27a"/>` : ""}<text x="74" y="${y + 12.5}" font-size="11" fill="#f3ecd9">${esc2(L.name)}</text><text x="380" y="${y + 12.5}" font-size="11" text-anchor="end" fill="${use ? Z4.glow : "#a8c0be"}">${bad ? "" : use ? USES[use].name : "empty"}</text>`;
            else if (i % 6 === 0) svg += `<text x="74" y="${y + 12.5}" font-size="11" fill="#cdbfa6" opacity=".8">${Z4.name}</text>`;
            if (bad) svg += `<text x="380" y="${y + 12.5}" font-size="11" text-anchor="end" fill="#ffb347">${TROUBLES[st.trouble.k].name}</text>`;
            if (i < st.depth || face && st.prog) svg += `<rect x="20" y="${y}" width="12" height="${seen2 ? RH : Math.max(3, RH * st.prog / layerWork(i))}" fill="#0b0806"/><path d="M22 ${y + 4}H30 M22 ${y + 11}H30" stroke="#94623a" stroke-width="1.5"/>`;
            if (face && h) svg += `<circle cx="26" cy="${y + 8}" r="4" fill="#ffd27a"/><text x="38" y="${y + 12.5}" font-size="11" fill="#ffd27a">◀ digging face</text>`;
            if (i === st.sel && seen2) svg += `<rect x="1" y="${y + 0.5}" width="${W2 - 2}" height="${RH - 1}" fill="none" stroke="#f3ecd9" stroke-width="1.2"/>`;
            svg += "</g>";
          }
          const by = 22 + DEPTH * RH;
          svg += `<rect x="0" y="${by}" width="${W2}" height="34" fill="#2a100c"/>${st.depth >= DEPTH ? `<ellipse cx="200" cy="${by + 17}" rx="120" ry="14" fill="#ff8a4a" opacity=".45"/><ellipse cx="200" cy="${by + 20}" rx="55" ry="9" fill="#ffb347" opacity=".8"/><text x="200" y="${by + 14}" text-anchor="middle" font-size="11" fill="#fff3dc">${st.power ? "awake enough to listen" : "asleep"}</text>` : ""}`;
          const found = [...st.notes].reverse().map((k) => NOTES[k]).concat(SIDE_NOTES.slice(0, st.side).reverse());
          return `<div class="two"><div><svg viewBox="0 0 ${W2} ${by + 34}" style="width:100%;border-radius:8px;display:block" role="img" aria-label="Cutaway of the shaft">${svg}</svg>
${found.length ? `<h3 style="margin:14px 0 6px">Left by the first diggers</h3><div class="menu">${found.map(([t2, x]) => `<div class="card"><b>${t2}</b><span>${x}</span></div>`).join("")}</div>` : ""}</div><div class="menu">${left2}</div></div>`;
        }
      },
      actions: {
        sel(app2, g2, st, i) {
          st.sel = +i;
        },
        dig(app2, g2, st) {
          if (!head(g2)) return "Build a shaft head first.";
          st.digging = !st.digging && st.depth < DEPTH;
          return null;
        },
        beer(app2, g2, st) {
          st.beer = !st.beer;
          return null;
        },
        lamp(app2, g2, st, k, d) {
          if (k in st.lamps) st.lamps[k] = Math.max(0, Math.min(k === "rooms" ? 40 : LAMP_MAX, st.lamps[k] + +d));
          return null;
        },
        use(app2, g2, st, i, u) {
          i = +i;
          if (!head(g2)) return "Build a shaft head first.";
          if (i >= st.depth || st.rooms[i] || !layers(g2)[i].uses.includes(u)) return "That cavern is not free.";
          if (!g2.pay(chamberCost(i))) return "Not enough planks and stone.";
          while (st.rooms.length < i) st.rooms.push(null);
          st.rooms[i] = u;
          st.sel = i;
          g2.computeMods();
          return null;
        },
        clear(app2, g2, st, i) {
          st.rooms[+i] = null;
          g2.computeMods();
          return null;
        },
        fix(app2, g2, st, how) {
          const t2 = st.trouble;
          if (!t2) return null;
          const q = TROUBLES[t2.k];
          if (how === "a") {
            if (!g2.pay(q.fix[1])) return "Not enough in store.";
          } else st.bail = Math.max(st.bail, q.wait[1]);
          st.trouble = null;
          g2.computeMods();
          return null;
        },
        wake(app2, g2, st, k) {
          if (st.depth < DEPTH || st.power || !POWERS[k]) return "Not yet.";
          if (!head(g2)) return "Build a shaft head first.";
          if (!g2.pay(POWERS[k].cost)) return "You cannot bring that much yet.";
          st.power = k;
          g2.computeMods();
          g2.say(`${POWERS[k].name}: it answered.`, "great");
          g2.emit("deep", "wake");
          return null;
        }
      },
      demo(g2, st) {
        Object.assign(g2.done, { charcoal: 1, shafts: 1, gemcraft: 1 });
        g2.unlockCache = null;
        const c = MAP / 2, spot = (type) => {
          let best2 = null, bd = 1e9;
          for (let y = 2; y < MAP - 4; y++) for (let x = 2; x < MAP - 4; x++) {
            const d = Math.hypot(x - c, y - c);
            if (d < bd && !g2.canPlace(type, x, y)) {
              bd = d;
              best2 = [x, y];
            }
          }
          return best2;
        };
        let h = g2.buildings.find((b) => b.type === "shafthead");
        for (const type of ["shafthead", "lapidary"]) {
          if (g2.buildings.some((b) => b.type === type)) continue;
          const p = spot(type);
          if (!p) continue;
          const r = g2.place(type, ...p, 0, true);
          if (r.b) {
            r.b.build = 0;
            r.b.staff = type === "shafthead" ? 4 : 2;
            if (type === "shafthead") h = r.b;
          }
        }
        g2.touch();
        g2.give({ coal: 120, planks: 120, stone: 90, stonetools: 20, beer: 30, wood: 60 });
        if (h) Object.assign(h.s, { gems: 34, coal: 60, planks: 50 });
        const L = layers(g2);
        Object.assign(st, { depth: 20, prog: 110, paid: true, digging: true, lamps: { dig: 4, rooms: 12, explore: 1 }, notes: Object.keys(NOTES).map(Number).filter((i) => i < 20), side: 2, sel: 19 });
        st.rooms = Array.from({ length: 19 }, (_, i) => i % 7 === 5 ? null : L[i].uses[i % L[i].uses.length]);
        troubleAt(g2, st, 9, "flood");
        g2.computeMods();
        g2.second();
      }
    };
  }
});

// ../kindlemark-site-full/src/ext/neighbours.js
function giftFavour(g2, st, id, k, size) {
  const t2 = TOWNS[id], tm = taste(id, k);
  let v = SIZES[size].fav * tm;
  if (tm > 0) {
    v *= moodMul(st.towns[id].mood);
    if (g2.season() === t2.habit) v *= 1.3;
  }
  return Math.round(v);
}
function restPoint(g2, st, id) {
  let r = 30;
  const t2 = TOWNS[id];
  for (const p of st.pacts) if (p.town === id) r += 15;
  for (const e of g2.edicts) r += (t2.edicts[e] || 0) * 10;
  return clamp(r, 0, 100);
}
function favour(g2, st, id, n, spread = true) {
  const t2 = st.towns[id];
  if (!t2?.met || !n) return;
  const before = tierOf(t2.fav);
  t2.fav = clamp(t2.fav + n, 0, 100);
  if (t2.fav >= 100 && !t2.gift) {
    t2.gift = true;
    g2.say(`${TOWNS[id].leader} of ${TOWNS[id].name} gives you something of theirs: the ${BUILDINGS[TOWNS[id].gift].name.toLowerCase()} can now be built.`, "great");
  }
  const after = tierOf(t2.fav);
  if (after > before) g2.say(`${TOWNS[id].name} think better of you: ${TOWNS[id].perks[after - 1]}.`, "good");
  if (spread && n > 0) {
    for (const f of TOWNS[id].friend) favour(g2, st, f, Math.round(n * 0.25), false);
    for (const r of TOWNS[id].rival) favour(g2, st, r, -Math.round(n * 0.4), false);
  }
  sync(g2, st);
}
function sig2(g2, st) {
  return IDS.map((id) => {
    const t2 = st.towns[id];
    return t2.met ? `${tierOf(t2.fav)}${t2.fav < 15 ? "c" : ""}` : "-";
  }).join("") + st.pacts.map((p) => p.kind).join("") + (hosts(g2) ? "h" : "") + (st.expert?.town || "") + (st.road.done ? "r" : "") + (st.feast > g2.time ? "f" : "");
}
function sync(g2, st) {
  const s2 = sig2(g2, st);
  if (SIG.get(g2) !== s2) {
    SIG.set(g2, s2);
    g2.computeMods();
  }
}
function meet(g2, st, id) {
  const t2 = st.towns[id];
  if (t2.met) return;
  t2.met = true;
  t2.fav = 30;
  t2.mood = 0;
  g2.say(`An envoy from ${TOWNS[id].name} has arrived. ${TOWNS[id].leader}: "${TOWNS[id].voice.hello}"`, "great");
  st.trips.push({ town: id, t: g2.time, kind: "hello" });
  sync(g2, st);
}
function makeRequest(g2, st, id) {
  const pool = askable(g2, id);
  if (!pool.length || st.reqs.some((r) => r.town === id)) return false;
  const good = pool[g2.rand() * pool.length | 0], n = Math.max(5, Math.round(60 * mult(g2) / GOODS[good].price / 5) * 5);
  const people = g2.rand() < 0.35, coins = Math.round(n * GOODS[good].price * 1.2);
  st.reqs.push({ id: ++st.nextReq, town: id, good, n, until: g2.time + 480, fav: 12, ...people ? { people: 2 } : { coins } });
  g2.say(`${TOWNS[id].name} asks for ${n} ${G(good)}.`, "info");
  return true;
}
function settle(g2, n) {
  let left2 = n;
  for (const b of g2.buildings) {
    const h = BUILDINGS[b.type].house;
    while (h && left2 && b.build <= 0 && b.n < h.cap) {
      b.n++;
      left2--;
    }
  }
  return n - left2;
}
function gift(g2, st, id, good, size) {
  const t2 = st.towns[id];
  if (!t2?.met) return "You have not met them yet.";
  if (!hosts(g2)) return "Build a guest house first, so envoys have somewhere to sleep.";
  if (!SIZES[size] || !GOODS[good]) return "Choose a present.";
  if (left(g2, st, "gift:" + id) > 0) return "Their envoy is still on the road with your last present.";
  const n = giftAmount(g2, good, size), v = giftFavour(g2, st, id, good, size);
  if (!g2.pay({ [good]: n })) return `You need ${n} ${G(good)}.`;
  st.cd["gift:" + id] = g2.time + cooldown(g2, "gift");
  st.trips.push({ town: id, t: g2.time, kind: "gift" });
  st.given++;
  favour(g2, st, id, v, v > 0);
  g2.say(`${TOWNS[id].leader}: "${v >= SIZES[size].fav ? TOWNS[id].voice.thank : TOWNS[id].voice.poor}"`, v > 0 ? "good" : "bad");
  return null;
}
function feast(g2, st, id) {
  const t2 = st.towns[id];
  if (!t2?.met) return "You have not met them yet.";
  if (!hosts(g2)) return "Build a guest house first.";
  if (left(g2, st, "feast") > 0) return "The cooks are still recovering from the last feast.";
  if (!g2.pay(feastCost(g2))) return "Not enough bread or coins for a feast.";
  st.cd.feast = g2.time + cooldown(g2, "feast");
  st.feast = g2.time + 180;
  st.trips.push({ town: id, t: g2.time, kind: "feast" });
  favour(g2, st, id, 14);
  g2.say(`A feast for ${TOWNS[id].name}. The whole street smells of it.`, "good");
  return null;
}
function ask(g2, st, id) {
  const t2 = st.towns[id], a = ASK[id];
  if (!t2?.met) return "You have not met them yet.";
  if (!hosts(g2)) return "Build a guest house first.";
  if (t2.fav < ASK_AT) return `${TOWNS[id].leader} will not do favours below ${ASK_AT} favour.`;
  if (left(g2, st, "ask:" + id) > 0) return "You asked recently. Give them a little while.";
  if (a.people) {
    const n = settle(g2, a.people);
    if (!n) return "No beds free for anyone.";
    g2.say(`${n} settlers arrive from ${TOWNS[id].name}.`, "good");
  } else if (a.learn) g2.learn(Math.max(30, Math.round(g2.kpRate * 1.5)));
  else {
    const give = a.give(g2);
    for (const k in give) if (!give[k]) delete give[k];
    g2.give(give);
  }
  st.cd["ask:" + id] = g2.time + cooldown(g2, "ask");
  st.trips.push({ town: id, t: g2.time, kind: "ask" });
  favour(g2, st, id, -ASK_COST, false);
  return null;
}
function borrow(g2, st, id) {
  const t2 = st.towns[id];
  if (!t2?.met) return "You have not met them yet.";
  if (!hosts(g2)) return "Build a guest house first.";
  if (t2.fav < EXPERT_AT) return `They lend people only at ${EXPERT_AT} favour or more.`;
  if (st.expert) return `${EXPERT[st.expert.town].name[0].toUpperCase()}${EXPERT[st.expert.town].name.slice(1)} is already staying with you.`;
  if (left(g2, st, "expert") > 0) return "Nobody can be spared just yet.";
  if (!g2.pay(expertCost(g2))) return "Not enough coins for their wages.";
  st.expert = { town: id, until: g2.time + EXPERT_SECS };
  st.cd.expert = g2.time + EXPERT_SECS + cooldown(g2, "expert");
  st.trips.push({ town: id, t: g2.time, kind: "expert" });
  sync(g2, st);
  return null;
}
function sign(g2, st, id, kind) {
  const t2 = st.towns[id], p = PACTS[kind];
  if (!t2?.met || !p) return "You have not met them yet.";
  if (!hosts(g2)) return "Build a guest house first.";
  if (t2.fav < PACT_AT) return `A pact needs ${PACT_AT} favour.`;
  if (st.pacts.some((q) => q.town === id)) return `You already have a pact with ${TOWNS[id].name}.`;
  if (st.pacts.some((q) => q.kind === kind)) return `You already hold a ${p.name.toLowerCase()}.`;
  if (st.pacts.length >= slots(g2, st)) return "No free pact places. An embassy adds one.";
  if (p.build && !g2.pay(p.build)) return "Not enough materials to seal it.";
  st.pacts.push({ town: id, kind });
  st.signed++;
  st.trips.push({ town: id, t: g2.time, kind: "pact" });
  favour(g2, st, id, 6);
  g2.say(`${p.name} signed with ${TOWNS[id].name}.`, "great");
  sync(g2, st);
  return null;
}
function breakPact(g2, st, id, lapsed = false) {
  const i = st.pacts.findIndex((q) => q.town === id);
  if (i < 0) return "No pact with them.";
  const [p] = st.pacts.splice(i, 1);
  if (!lapsed) favour(g2, st, id, -15, false);
  g2.say(lapsed ? `The ${PACTS[p.kind].name.toLowerCase()} with ${TOWNS[id].name} has lapsed.` : `${TOWNS[id].leader}: "${TOWNS[id].voice.no}"`, "bad");
  sync(g2, st);
  return null;
}
function deliver(g2, st, rid) {
  const r = st.reqs.find((q) => q.id === rid);
  if (!r) return "That request has gone.";
  if (!g2.pay({ [r.good]: r.n })) return `Not enough ${G(r.good)} in store yet.`;
  st.reqs.splice(st.reqs.indexOf(r), 1);
  if (r.coins) g2.coins += r.coins;
  if (r.people) {
    const n = settle(g2, r.people);
    g2.say(n ? `${n} of their people stay on.` : "Their helpers found no beds and went home.", "good");
  }
  st.trips.push({ town: r.town, t: g2.time, kind: "gift" });
  favour(g2, st, r.town, r.fav);
  g2.say(`${TOWNS[r.town].leader}: "${TOWNS[r.town].voice.thank}"`, "good");
  return null;
}
function refuse(g2, st, rid) {
  const r = st.reqs.find((q) => q.id === rid);
  if (!r) return "That request has gone.";
  st.reqs.splice(st.reqs.indexOf(r), 1);
  favour(g2, st, r.town, -4, false);
  g2.say(`${TOWNS[r.town].leader}: "${TOWNS[r.town].voice.no}"`, "bad");
  return null;
}
function roadBlock(g2, st) {
  if (st.road.done) return "The Long Road is finished.";
  if (!has(g2, "nb_embassy")) return "It needs an embassy to agree the route.";
  const n = roadFriends(st).length;
  if (n < ROAD_TOWNS) return `It needs ${ROAD_TOWNS} towns at ${ROAD_AT} favour or more (${n} so far).`;
  return null;
}
function roadSend(g2, st) {
  const why = roadBlock(g2, st);
  if (why) return why;
  const R = st.road, stage = ROAD[R.stage], send = {};
  for (const k in stage.need) {
    const want = stage.need[k] - (R.paid[k] || 0), have2 = k === "coins" ? Math.floor(g2.coins) : g2.stock(k), n = Math.min(want, have2);
    if (n > 0) send[k] = n;
  }
  if (!Object.keys(send).length) return "Nothing in store that the road needs.";
  g2.pay(send);
  for (const k in send) R.paid[k] = (R.paid[k] || 0) + send[k];
  if (Object.keys(stage.need).every((k) => (R.paid[k] || 0) >= stage.need[k])) {
    R.stage++;
    R.paid = {};
    if (R.stage >= ROAD.length) {
      R.done = true;
      R.partners = roadFriends(st);
      g2.say("The Long Road is finished. Wagons come and go all day.", "great");
    } else g2.say(`The Long Road: ${stage.name.toLowerCase()} is done.`, "great");
    for (const id of roadFriends(st)) favour(g2, st, id, 5, false);
    sync(g2, st);
  }
  return null;
}
function init() {
  const towns = {};
  for (const id of IDS) towns[id] = { met: false, fav: 0, mood: 0, gift: false };
  return { towns, pacts: [], reqs: [], nextReq: 0, cd: {}, expert: null, feast: 0, road: { stage: 0, paid: {}, done: false, partners: [] }, trips: [], meetAt: 0, reqAt: 0, given: 0, signed: 0, last: 0 };
}
function second(g2, st) {
  const dt = clamp(g2.time - (st.last || g2.time), 0, 5);
  st.last = g2.time;
  const host = hosts(g2);
  if (st.trips.length && (st.trips.length > 8 || g2.time - st.trips[0].t > 90)) st.trips.shift();
  if (st.expert && g2.time >= st.expert.until) {
    g2.say(`${TOWNS[st.expert.town].name}'s ${EXPERT[st.expert.town].name.replace(/^an? /, "")} packs up and heads home.`);
    st.expert = null;
  }
  if (host && g2.era >= 1) {
    const next2 = IDS.find((id) => !st.towns[id].met && TOWNS[id].era <= g2.era);
    if (next2) {
      if (!st.meetAt) st.meetAt = g2.time + (metIds(st).length ? 240 : 20);
      else if (g2.time >= st.meetAt) {
        meet(g2, st, next2);
        st.meetAt = 0;
      }
    }
  }
  const met = metIds(st);
  for (const id of met) {
    const t2 = st.towns[id], r = restPoint(g2, st, id);
    if (Math.abs(t2.fav - r) > 0.01 && !(g2.quiet && t2.fav > r)) t2.fav += clamp(r - t2.fav, -dt / 60, dt / 60);
  }
  if (g2.quiet) {
    for (const r of st.reqs) r.until += dt;
  } else {
    for (const r of st.reqs.filter((q) => g2.time > q.until)) {
      st.reqs.splice(st.reqs.indexOf(r), 1);
      favour(g2, st, r.town, -6, false);
      g2.say(`${TOWNS[r.town].name} stopped waiting for their ${G(r.good)}.`, "bad");
    }
    if (host && met.length && st.reqs.length < 2) {
      if (!st.reqAt) st.reqAt = g2.time + 200;
      else if (g2.time >= st.reqAt) {
        st.reqAt = g2.time + 240 + g2.rand() * 120;
        const free = met.filter((id) => !st.reqs.some((r) => r.town === id));
        if (free.length) makeRequest(g2, st, free[g2.rand() * free.length | 0]);
      }
    }
  }
  for (const p of st.pacts.slice()) if (st.towns[p.town].fav < 25) breakPact(g2, st, p.town, true);
  sync(g2, st);
}
function season(g2, st, s2) {
  for (const id of metIds(st)) {
    const t2 = st.towns[id];
    t2.mood = clamp(t2.mood + Math.round(g2.rand() * 6 - 3), -6, 6);
  }
  if (!hosts(g2)) return;
  for (const p of st.pacts.slice()) {
    const c = PACTS[p.kind].coins * mult(g2);
    if (c) {
      if (g2.coins >= c) g2.coins -= c;
      else if (!g2.quiet) {
        breakPact(g2, st, p.town, true);
        continue;
      }
    }
    if (p.kind === "harvest" && s2 === 2) {
      let need = Math.round(30 * mult(g2));
      const pay = {};
      for (const f of FOODS) {
        const n = Math.min(need, g2.stock(f));
        if (n > 0) {
          pay[f] = n;
          need -= n;
        }
      }
      if (!need) {
        g2.pay(pay);
        favour(g2, st, p.town, 4, false);
        g2.say(`Your harvest wagons reach ${TOWNS[p.town].name}.`, "good");
      } else if (!g2.quiet) {
        favour(g2, st, p.town, -10, false);
        g2.say(`${TOWNS[p.town].leader}: "You promised us a share of the harvest."`, "bad");
      }
    }
  }
  const tier = (id) => st.towns[id].met ? tierOf(st.towns[id].fav) : 0;
  if (s2 === 0 && tier("reed") >= 2) g2.give({ fish: Math.round(30 * mult(g2)) });
  if (s2 === 2 && tier("bracken") >= 2) g2.give({ stone: Math.round(30 * mult(g2)), coal: Math.round(10 * mult(g2)) });
  if (s2 === 1 && tier("cinder") >= 3) g2.give({ [g2.era >= 4 ? "steeltools" : "irontools"]: 6 });
}
function mods(g2, st, add) {
  const host = hosts(g2);
  for (const id of metIds(st)) {
    const t2 = st.towns[id], n = host ? tierOf(t2.fav) : 0;
    for (let i = 0; i < Math.min(3, n); i++) if (PERK_FX[id][i]) add(PERK_FX[id][i]);
    if (t2.fav < 15) add({ trade: -0.04, immig: -0.08 });
  }
  if (host) for (const p of st.pacts) add(PACTS[p.kind].fx);
  if (st.expert) add(EXPERT[st.expert.town].fx);
  if (st.road.done && host) add(ROAD_FX);
  if (st.feast > g2.time) add({ happy: 8 });
}
function canPlace(g2, st, type) {
  for (const id of IDS) if (TOWNS[id].gift === type && !st.towns[id].gift) return st.towns[id].met ? `${TOWNS[id].leader} has not given you this yet. Reach 100 favour with ${TOWNS[id].name}.` : "A gift from a town you have not met. Reach 100 favour with them.";
  return null;
}
function explain(g2, st, b) {
  if (b.type !== "nb_guest" && b.type !== "nb_embassy") return null;
  if (g2.era < 1) return ["warn", "No town sends envoys yet. They start in the Age of Clay."];
  const n = metIds(st).length;
  return ["ok", n ? `${n} town${n > 1 ? "s" : ""} know the way here. Open Neighbours (N).` : "The beds are made. The first envoy is on the road."];
}
function advice(g2, st, add) {
  const gu = has(g2, "nb_guest") || has(g2, "nb_embassy");
  if (!gu && metIds(st).length) add(2, "Envoys have nowhere to sleep. Build a guest house.");
  const soon = st.reqs.find((r) => r.until - g2.time < 150);
  if (soon && gu) add(2, `${TOWNS[soon.town].name} is waiting on ${soon.n} ${G(soon.good)}.`, gu.id);
  for (const id of metIds(st)) if (st.towns[id].fav < 15) add(1, `${TOWNS[id].name} are snubbing you (worse prices, fewer settlers). A present would help.`, gu?.id);
}
function demo(g2, st) {
  g2.era = Math.max(g2.era, 3);
  g2.done.nb_envoys = g2.done.nb_embassies = 1;
  g2.unlockCache = null;
  const h = g2.buildings.find((b) => b.type === "hearth") || g2.place("hearth", 35, 35, 0, true).b;
  const near = (type) => {
    if (g2.buildings.some((b) => b.type === type)) return;
    for (let r = 2; r < 20; r++) for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
      if (Math.max(Math.abs(x), Math.abs(y)) !== r) continue;
      const out = g2.place(type, h.x + x, h.y + y, 0, true);
      if (out.b) {
        out.b.build = 0;
        return;
      }
    }
  };
  near("nb_guest");
  near("nb_embassy");
  const favs = { reed: 82, bracken: 46, amber: 100, cinder: 12, high: 63 };
  for (const id of IDS) {
    meet(g2, st, id);
    st.towns[id].fav = favs[id];
  }
  st.towns.amber.gift = true;
  st.towns.bracken.mood = -4;
  st.towns.amber.mood = 4;
  near("nb_maytree");
  st.pacts = [{ town: "reed", kind: "trade" }, { town: "amber", kind: "harvest" }];
  st.reqs = [{ id: 1, town: "bracken", good: "beer", n: 20, until: g2.time + 300, fav: 12, coins: 190 }, { id: 2, town: "reed", good: "bread", n: 40, until: g2.time + 420, fav: 12, people: 2 }];
  st.nextReq = 2;
  st.road = { stage: 1, paid: { bricks: 60, iron: 20 }, done: false, partners: [] };
  g2.give({ bread: 120, beer: 40, pottery: 30, planks: 60, paper: 20 });
  g2.coins += 800;
  st.trips = IDS.map((id, i) => ({ town: id, t: g2.time - i * 7, kind: i % 2 ? "gift" : "pact" }));
  g2.computeMods();
}
function giftChoices(g2, st, id) {
  const all = GOOD_IDS.filter((k) => g2.stock(k) >= 1);
  all.sort((a, b) => taste(id, b) - taste(id, a) || g2.stock(b) - g2.stock(a));
  return all;
}
function card(ui, g2, st, id) {
  const { esc: esc2, num: num3, bar: bar2, btn: btn2 } = ui.kit, T8 = TOWNS[id], t2 = st.towns[id], n = tierOf(t2.fav), P2 = pickOf(g2)[id] || (pickOf(g2)[id] = {});
  const all = giftChoices(g2, st, id);
  if (!all.includes(P2.good)) P2.good = all[0];
  P2.size ||= "fair";
  const pact = st.pacts.find((p) => p.town === id), say = t2.fav < 15 ? T8.voice.cold : T8.voice.hello, host = hosts(g2);
  const rest = restPoint(g2, st, id), giftWait = left(g2, st, "gift:" + id);
  let gift2 = '<p class="mute">Nothing in store to send.</p>';
  if (P2.good) {
    const amt = giftAmount(g2, P2.good, P2.size), v = giftFavour(g2, st, id, P2.good, P2.size);
    gift2 = `<div class="row" style="flex-wrap:wrap"><select aria-label="Present for ${esc2(T8.name)}" data-c="x-neighbours" data-v="good:${id}">${all.map((k) => `<option value="${k}" ${k === P2.good ? "selected" : ""}>${esc2(GOODS[k].name)}${taste(id, k) > 1 ? " (loved)" : taste(id, k) < 0 ? " (disliked)" : ""}</option>`).join("")}</select><select aria-label="Size" data-c="x-neighbours" data-v="size:${id}">${Object.entries(SIZES).map(([k, s2]) => `<option value="${k}" ${k === P2.size ? "selected" : ""}>${s2.name}</option>`).join("")}</select></div><div class="row">${btn2("x-neighbours", `gift:${id}`, giftWait ? `Sent (${clock(giftWait)})` : "Send", "go", host && !giftWait && g2.stock(P2.good) >= amt ? "" : "disabled")}<span class="${g2.stock(P2.good) >= amt ? "" : "bad"}">${ui.gi(P2.good)} ${num3(amt)}</span><span class="${v > 0 ? "good" : "bad"}">${v > 0 ? "+" : "−"}${Math.abs(v)} favour</span></div>`;
  }
  const fc = feastCost(g2), ec = expertCost(g2), a = ASK[id], ex = EXPERT[id], askWait = left(g2, st, "ask:" + id), exWait = left(g2, st, "expert"), feastWait = left(g2, st, "feast");
  const pacts = pact ? `<div class="row"><span class="grow good">${PACTS[pact.kind].name}: ${PACTS[pact.kind].desc.toLowerCase()}</span>${btn2("x-neighbours", `break:${id}`, "Break", "danger")}</div>` : t2.fav >= PACT_AT ? `<div class="row" style="flex-wrap:wrap">${Object.entries(PACTS).filter(([k]) => !st.pacts.some((p) => p.kind === k)).map(([k, p]) => btn2("x-neighbours", `sign:${id}:${k}`, p.name, "", `title="${esc2(p.desc)}${k === "harvest" ? ` (${Math.round(30 * mult(g2))})` : ""}. ${p.coins ? `${p.coins * mult(g2)} coins a season. ` : ""}${p.build ? "Costs " + Object.entries(p.build).map(([q, m]) => `${m} ${G(q)}`).join(", ") + "." : ""}" ${host && st.pacts.length < slots(g2, st) && (!p.build || g2.canPay(p.build)) ? "" : "disabled"}`)).join("")}</div>` : `<span class="mute">Pacts from ${PACT_AT} favour.</span>`;
  return `<div class="card" style="border-top:4px solid ${T8.css}"><div class="row"><h3 class="grow">${esc2(T8.name)}</h3><b>${Math.round(t2.fav)}</b></div><span class="mute">${esc2(T8.leader)}, ${esc2(T8.title)}. Mood ${moodName(t2.mood)}.</span>${bar2(t2.fav / 100, t2.fav < 15 ? "b" : t2.fav >= 50 ? "m" : "")}<i class="mute">"${esc2(say)}"</i>
<span>Loves ${T8.likes.map((k) => ui.gi(k)).join(" ")} <span class="mute">Dislikes</span> ${T8.dislikes.map((k) => ui.gi(k)).join(" ")}</span><span class="mute">${T8.habitSay}. Friend of ${T8.friend.map((q) => TOWNS[q].name).join(" and ")}, rival of ${T8.rival.map((q) => TOWNS[q].name).join(" and ")}. Settles at ${rest}.</span>
<div>${T8.perks.map((p, i) => `<div class="${i < n || i === 3 && t2.gift ? "good" : "mute"}">${TIERS[i]}: ${esc2(p)}</div>`).join("")}</div>${gift2}<hr style="border:0;border-top:1px solid var(--line);width:100%">
<div class="row">${btn2("x-neighbours", `feast:${id}`, feastWait ? `Feast (${clock(feastWait)})` : "Feast them", "", host && !feastWait && g2.canPay(fc) ? "" : "disabled")}<span class="mute">+14 favour</span>${ui.cost(fc)}</div>
<div class="row">${btn2("x-neighbours", `ask:${id}`, askWait ? `${a.name} (${clock(askWait)})` : a.name, "", host && !askWait && t2.fav >= ASK_AT ? "" : "disabled")}<span class="mute">${esc2(a.desc)}. Needs ${ASK_AT}, costs ${ASK_COST}.</span></div>
<div class="row">${btn2("x-neighbours", `expert:${id}`, "Borrow " + ex.name, "", host && !st.expert && !exWait && t2.fav >= EXPERT_AT && g2.canPay(ec) ? "" : "disabled")}<span class="mute">${ex.desc} for ${EXPERT_SECS / 60} min. Needs ${EXPERT_AT}.</span>${ui.cost(ec)}</div>${pacts}</div>`;
}
function html2(ui, g2, st) {
  const { esc: esc2, num: num3, bar: bar2, btn: btn2 } = ui.kit, met = metIds(st);
  if (!met.length) return `<p style="max-width:60ch">Nobody has found your city yet. ${g2.era < 1 ? "Reach the Age of Clay, learn Envoys and build a guest house." : hosts(g2) ? "The guest house is ready. The first envoy is on the road." : g2.done.nb_envoys ? "Build a guest house (Town) so envoys have somewhere to sleep." : "Learn Envoys, then build a guest house."}</p><p class="mute" style="max-width:60ch;margin-top:8px">Five towns live around you. Each has a taste, a grudge and something to give. Helping one pleases its friend and cools its rival.</p>`;
  const reqs = st.reqs.map((r) => `<div class="slot"><div class="grow"><b style="color:${TOWNS[r.town].css}">${esc2(TOWNS[r.town].name)}</b> wants ${ui.gi(r.good)} ${num3(r.n)} ${G(r.good)} <span class="mute">${clock(Math.max(0, r.until - g2.time))} left. +${r.fav} favour, ${r.coins ? `${num3(r.coins)} coins` : `${r.people} settlers`}</span></div>${btn2("x-neighbours", `deliver:${r.id}`, `Send (${num3(Math.min(g2.stock(r.good), r.n))}/${num3(r.n)})`, "go", g2.stock(r.good) >= r.n ? "" : "disabled")}${btn2("x-neighbours", `refuse:${r.id}`, "Refuse (−4)")}</div>`).join("");
  const why = roadBlock(g2, st), R = st.road, stage = ROAD[Math.min(R.stage, ROAD.length - 1)];
  const road = R.done ? '<div class="slot"><div class="grow"><b>The Long Road</b> <span class="good">finished: carriers 15% faster, trade 15% better, settlers 20% faster, one more pact place</span></div></div>' : `<div class="slot"><div class="grow"><b>The Long Road</b> <span class="mute">stage ${R.stage + 1} of ${ROAD.length}: ${stage.name}. When done: carriers 15% faster, trade 15% better, settlers 20% faster, one more pact place.</span>${Object.entries(stage.need).map(([k, v]) => `<div class="row"><span style="width:110px">${k === "coins" ? ui.coin() : ui.gi(k)} ${num3(R.paid[k] || 0)}/${num3(v)}</span><div class="grow">${bar2((R.paid[k] || 0) / v, "m")}</div></div>`).join("")}${why ? `<span class="warn">${why}</span>` : ""}</div>${btn2("x-neighbours", "road", "Send what we can", "go", why ? "disabled" : "")}</div>`;
  const ex = st.expert ? `<span class="good">${esc2(EXPERT[st.expert.town].name)} from ${TOWNS[st.expert.town].name} is staying: ${EXPERT[st.expert.town].desc}, ${clock(Math.max(0, st.expert.until - g2.time))} left.</span>` : "";
  const next2 = IDS.find((id) => !st.towns[id].met);
  return `${hosts(g2) ? "" : '<p class="bad">Envoys have nowhere to sleep. Build a guest house to deal with anyone. Until then their gifts of friendship, pacts and the Long Road do nothing.</p>'}<p class="mute" style="margin-bottom:9px">Favour settles slowly back to each town’s resting point (30, +15 with a pact, +10 or −10 for edicts they care about). Below 15 they snub you: trade 4% worse, settlers 8% slower. ${ex}</p>
${reqs ? `<h3 style="margin-bottom:6px">Requests</h3><div class="menu" style="margin-bottom:12px">${reqs}</div>` : ""}<div style="margin-bottom:12px">${road}</div>
<div class="cards" style="grid-template-columns:repeat(auto-fill,minmax(318px,1fr))">${met.map((id) => card(ui, g2, st, id)).join("")}</div>${next2 ? `<p class="mute" style="margin-top:10px">${TOWNS[next2].era > g2.era ? `Another town will find you in the ${ERAS[TOWNS[next2].era].name}.` : "Another envoy is on the way."}</p>` : ""}`;
}
var SIZES, ERA_MULT, mult, TIERS, tierOf, clamp, G, TOWNS, IDS, PACTS, ASK, EXPERT, ASK_AT, ASK_COST, PACT_AT, EXPERT_AT, EXPERT_SECS, COOL, ROAD, ROAD_AT, ROAD_TOWNS, ROAD_FX, has, hosts, slots, cooldown, left, metIds, moodName, moodMul, taste, giftAmount, feastCost, expertCost, SIG, askable, roadFriends, PERK_FX, PICK, pickOf, clock, anyFav, nb, neighbours_default;
var init_neighbours = __esm({
  "../kindlemark-site-full/src/ext/neighbours.js"() {
    init_data();
    SIZES = { small: { name: "Small", coins: 40, fav: 6 }, fair: { name: "Fair", coins: 120, fav: 14 }, lavish: { name: "Lavish", coins: 320, fav: 28 } };
    ERA_MULT = [1, 1, 1.5, 2.5, 4, 6, 8];
    mult = (g2) => ERA_MULT[g2.era] || 8;
    TIERS = [25, 50, 75, 100];
    tierOf = (f) => TIERS.filter((t2) => f >= t2 - 1e-9).length;
    clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    G = (k) => GOODS[k].name.toLowerCase();
    TOWNS = {
      reed: {
        name: "Reedwater",
        leader: "Mother Osk",
        title: "eel-wife and headwoman",
        color: 3116938,
        css: "#3fb0a8",
        dir: [-1, 0.25],
        era: 1,
        likes: ["bread", "pottery", "planks"],
        dislikes: ["coal", "meat"],
        edicts: { tables: 1, shifts: -1 },
        habit: 0,
        habitSay: "Spring presents count for more",
        friend: ["amber"],
        rival: ["cinder"],
        gift: "nb_weir",
        voice: { hello: "Sit. The river is slow today, so we can be.", thank: "That will keep the little ones fed. I won’t forget it.", poor: "Hm. We’ll find a corner for it.", no: "Still water keeps count, dear.", cold: "The ford is high. We are not trading this week." },
        perks: ["Their net menders teach you: fishing +15%", "A boat of fish every spring", "Reed thatch: homes burn 20% less wood", "Eel weir, a fishing trap you can build"]
      },
      bracken: {
        name: "Brackenhold",
        leader: "Warden Tull",
        title: "keeper of the hill gate",
        color: 9067059,
        css: "#c98a52",
        dir: [0.35, -1],
        era: 1,
        likes: ["beer", "meat", "stonetools", "bronzetools"],
        dislikes: ["paper", "berries"],
        edicts: { wardens: 1, feast: -1 },
        habit: 3,
        habitSay: "Winter presents count for more",
        friend: ["cinder"],
        rival: ["amber"],
        gift: "nb_shaft",
        voice: { hello: "State your business. Then drink something.", thank: "Good weight. Honest. Accepted.", poor: "Berries. You sent me berries.", no: "Noted. Written down, in fact.", cold: "Gate is shut. Come back with manners." },
        perks: ["Hill craft: mines and quarries +15%", "A sledge of stone and coal each autumn", "Pack frames: carriers bring 15% more", "Deep shaft, a mine that needs no seam"]
      },
      amber: {
        name: "Ambermead",
        leader: "Jessamy Voll",
        title: "mistress of the cider barns",
        color: 14260779,
        css: "#e8b045",
        dir: [1, 0.3],
        era: 2,
        likes: ["wheat", "berries", "clothes", "fish"],
        dislikes: ["stone", "ironore"],
        edicts: { feast: 1, shifts: -1 },
        habit: 2,
        habitSay: "Autumn presents count for more",
        friend: ["reed", "high"],
        rival: ["bracken"],
        gift: "nb_maytree",
        voice: { hello: "Oh, you came. Nobody ever comes on a weekday.", thank: "You darling. We’ll drink to you twice.", poor: "How very... sturdy.", no: "Well. Somebody is not getting a garland.", cold: "No songs for you this season, pet." },
        perks: ["Their songs travel: happiness +3", "Young people follow the wagons: settlers arrive 30% faster", "Pickling lore: people eat 10% less", "May tree, a tree the whole street dances round"]
      },
      cinder: {
        name: "Cindermoor",
        leader: "Dace Harrow",
        title: "forge foreman",
        color: 12863535,
        css: "#e2654a",
        dir: [-0.4, 1],
        era: 3,
        likes: ["coal", "ironore", "bronze", "iron"],
        dislikes: ["wool", "clothes"],
        edicts: { shifts: 1, charter: 1, wardens: -1 },
        habit: 1,
        habitSay: "Summer presents count for more",
        friend: ["bracken"],
        rival: ["reed", "high"],
        gift: "nb_hammer",
        voice: { hello: "Talk quick. The metal does not wait.", thank: "Now that I can use. Good.", poor: "What am I meant to do with that, wear it?", no: "Fine. I have other customers.", cold: "No orders from your lot. Price of being slack." },
        perks: ["Better terms: trade prices 10% better", "Shift bells: all work +6%", "A crate of tools every summer", "Harrow hammer, a forge that speeds its neighbours"]
      },
      high: {
        name: "Highcairn",
        leader: "Abbot Ivo Lanne",
        title: "keeper of the books",
        color: 3960752,
        css: "#6aa0dc",
        dir: [-0.8, -0.7],
        era: 3,
        likes: ["paper", "glass", "clothes", "pottery"],
        dislikes: ["beer", "bronzetools"],
        edicts: { nights: 1, gates: -1 },
        habit: 0,
        habitSay: "Spring presents count for more",
        friend: ["amber"],
        rival: ["cinder"],
        gift: "nb_tower",
        voice: { hello: "Forgive the dust. We were in the middle of a footnote.", thank: "A considered gift. I shall catalogue it.", poor: "Ah. It will prop a door.", no: "I see. I shall record it without comment.", cold: "The library is closed to you, for now." },
        perks: ["Copied pages: knowledge +10%", "Fair clerks: taxes +10%", "The long shelves: knowledge +20% more", "Reading tower, a quiet house of study"]
      }
    };
    IDS = Object.keys(TOWNS);
    PACTS = {
      trade: { name: "Trade pact", desc: "Trade prices 8% better", fx: { trade: 0.08 }, coins: 25 },
      road: { name: "Shared road", desc: "Carriers 12% faster", fx: { speed: 0.12 }, coins: 20, build: { stone: 30, planks: 20 } },
      scholars: { name: "Scholars’ exchange", desc: "Knowledge +15%", fx: { know: 0.15 }, coins: 35, build: { paper: 10 } },
      harvest: { name: "Harvest promise", desc: "Farms and foragers +15%, and each autumn you send them food", fx: { farm: 0.15, forage: 0.15 }, coins: 0 }
    };
    ASK = {
      reed: { name: "Send fish", desc: "A catch from their nets", give: (g2) => ({ fish: Math.round(30 * mult(g2)) }) },
      bracken: { name: "Send stone", desc: "Loaded sledges from the hills", give: (g2) => ({ stone: Math.round(30 * mult(g2)), coal: g2.era >= 2 ? Math.round(10 * mult(g2)) : 0 }) },
      amber: { name: "Send people", desc: "Up to 3 settlers, if there are beds", people: 3 },
      cinder: { name: "Send tools", desc: "A crate of their best", give: (g2) => ({ [g2.era >= 4 ? "steeltools" : g2.era >= 3 ? "irontools" : g2.era >= 2 ? "bronzetools" : "stonetools"]: 8 }) },
      high: { name: "Share their notes", desc: "Knowledge worth 90 seconds of study", learn: 90 }
    };
    EXPERT = {
      reed: { name: "a net mender", desc: "Fishing +40%", fx: { fish: 0.4 } },
      bracken: { name: "a hill surveyor", desc: "Mines and quarries +40%", fx: { mine: 0.4 } },
      amber: { name: "a fiddler", desc: "Happiness +8", fx: { happy: 8 } },
      cinder: { name: "a forge foreman", desc: "All work +12%", fx: { prod: 0.12 } },
      high: { name: "a copyist", desc: "Knowledge +30%", fx: { know: 0.3 } }
    };
    ASK_AT = 35;
    ASK_COST = 10;
    PACT_AT = 40;
    EXPERT_AT = 40;
    EXPERT_SECS = 240;
    COOL = { gift: 150, feast: 600, ask: 480, expert: 360 };
    ROAD = [
      { name: "Survey and clear the way", need: { stone: 150, planks: 120 } },
      { name: "Lay the bed and bridges", need: { bricks: 150, iron: 60 } },
      { name: "Inns, markers and lamps", need: { coins: 3e3, bread: 150, glass: 40 } }
    ];
    ROAD_AT = 60;
    ROAD_TOWNS = 3;
    ROAD_FX = { speed: 0.15, trade: 0.15, immig: 0.2 };
    has = (g2, type) => g2.buildings.find((b) => b.type === type && b.build <= 0);
    hosts = (g2) => !!has(g2, "nb_guest") || !!has(g2, "nb_embassy");
    slots = (g2, st) => (has(g2, "nb_guest") ? 1 : 0) + (has(g2, "nb_embassy") ? 1 : 0) + (st.road.done ? 1 : 0);
    cooldown = (g2, kind) => Math.round(COOL[kind] * (has(g2, "nb_embassy") ? 0.7 : 1));
    left = (g2, st, key) => Math.max(0, (st.cd[key] || 0) - g2.time);
    metIds = (st) => IDS.filter((id) => st.towns[id]?.met);
    moodName = (m) => m >= 3 ? "cheerful" : m <= -3 ? "sour" : "even";
    moodMul = (m) => m >= 3 ? 1.25 : m <= -3 ? 0.75 : 1;
    taste = (id, k) => TOWNS[id].likes.includes(k) ? 1.6 : TOWNS[id].dislikes.includes(k) ? -0.5 : 0.7;
    giftAmount = (g2, k, size) => Math.max(1, Math.ceil(SIZES[size].coins * mult(g2) / GOODS[k].price));
    feastCost = (g2) => ({ bread: Math.round(20 * mult(g2)), coins: Math.round(40 * mult(g2)) });
    expertCost = (g2) => ({ coins: Math.round(60 * mult(g2)) });
    SIG = /* @__PURE__ */ new WeakMap();
    askable = (g2, id) => TOWNS[id].likes.filter((k) => g2.made[k] || g2.stock(k) > 0);
    roadFriends = (st) => metIds(st).filter((id) => st.towns[id].fav >= ROAD_AT);
    PERK_FX = {
      reed: [{ fish: 0.15 }, null, { warm: -0.2 }],
      bracken: [{ mine: 0.15 }, null, { carry: 0.15 }],
      amber: [{ happy: 3 }, { immig: 0.3 }, { eat: -0.1 }],
      cinder: [{ trade: 0.1 }, { prod: 0.06 }, null],
      high: [{ know: 0.1 }, { tax: 0.1 }, { know: 0.2 }]
    };
    PICK = /* @__PURE__ */ new WeakMap();
    pickOf = (g2) => {
      let p = PICK.get(g2);
      if (!p) PICK.set(g2, p = {});
      return p;
    };
    clock = (s2) => `${Math.floor(s2 / 60)}:${String(Math.floor(s2 % 60)).padStart(2, "0")}`;
    anyFav = (st, n) => metIds(st).filter((id) => st.towns[id].fav >= n).length;
    nb = (g2) => g2.x.neighbours;
    neighbours_default = {
      id: "neighbours",
      name: "Neighbours",
      blurb: "Five towns with their own leaders, tastes and grudges come calling.",
      content: {
        buildings: {
          nb_guest: { name: "Guest house", cat: "town", w: 2, h: 2, cost: { wood: 24, stone: 14 }, time: 14, unique: true, desc: "Envoys sleep here. Neighbour towns only deal with cities that have one. One pact place." },
          nb_embassy: { name: "Embassy", cat: "town", w: 3, h: 2, cost: { bricks: 30, planks: 24, pottery: 10 }, time: 26, unique: true, desc: "A second pact place, shorter waits between visits, and the Long Road can be agreed." },
          nb_weir: { name: "Eel weir", cat: "food", w: 2, h: 1, cost: { wood: 20, planks: 6 }, time: 10, unique: true, workers: 2, cycle: 12, out: { fish: 10 }, site: { t: { 0: 1 }, r: 3, need: 8 }, desc: "A gift from Reedwater. Traps that catch twice what a dock does." },
          nb_shaft: { name: "Deep shaft", cat: "raw", w: 2, h: 2, cost: { planks: 20, stone: 20 }, time: 16, unique: true, workers: 3, cycle: 14, out: { stone: 5, coal: 4 }, desc: "A gift from Brackenhold. Stone and coal from anywhere, no seam needed." },
          nb_maytree: { name: "May tree", cat: "town", w: 1, h: 1, cost: { wood: 10, clothes: 2 }, time: 8, unique: true, aura: { r: 12, happy: 14 }, desc: "A gift from Ambermead. Homes within twelve tiles are much happier." },
          nb_hammer: { name: "Harrow hammer", cat: "make", w: 2, h: 2, cost: { bricks: 20, iron: 10 }, time: 18, unique: true, workers: 2, cycle: 20, in: { coal: 2 }, power: { r: 9, bonus: 0.5 }, noise: 1, desc: "A gift from Cindermoor. While fed with coal, workplaces within nine tiles work 50% faster." },
          nb_tower: { name: "Reading tower", cat: "town", w: 2, h: 2, cost: { bricks: 20, glass: 8, paper: 10 }, time: 20, unique: true, workers: 3, cycle: 16, in: { paper: 1 }, kp: 140, desc: "A gift from Highcairn. A lot of knowledge from very little paper." }
        },
        techs: {
          nb_envoys: { era: 1, name: "Envoys", cost: 180, req: ["clayage"], unlock: ["nb_guest", "nb_weir", "nb_shaft", "nb_maytree", "nb_hammer", "nb_tower"], desc: "Neighbours: host other towns, send presents, make pacts." },
          nb_embassies: { era: 3, name: "Embassies", cost: 3200, req: ["nb_envoys", "ironage"], unlock: ["nb_embassy"], desc: "A house for ambassadors. The Long Road becomes possible." }
        },
        goals: [
          { id: "nb_meet", text: "Host an envoy from another town", hint: "Learn Envoys and build a guest house.", give: { coins: 60 }, when: (g2) => g2.era >= 1, test: (g2) => [metIds(nb(g2)).length, 1] },
          { id: "nb_gift", text: "Send 3 presents to neighbours", give: { coins: 80 }, when: (g2) => metIds(nb(g2)).length > 0, test: (g2) => [nb(g2).given, 3] },
          { id: "nb_pact", text: "Sign a pact with a neighbour", give: { coins: 150 }, when: (g2) => metIds(nb(g2)).length > 0, test: (g2) => [nb(g2).signed, 1] },
          { id: "nb_friends", text: "Have 3 neighbours at 60 favour", give: { coins: 600 }, when: (g2) => metIds(nb(g2)).length >= 3, test: (g2) => [anyFav(nb(g2), 60), 3] },
          { id: "nb_road", text: "Finish the Long Road", give: { coins: 2500 }, when: (g2) => g2.era >= 3 && metIds(nb(g2)).length >= 3, test: (g2) => [nb(g2).road.stage, ROAD.length] }
        ],
        events: [
          {
            id: "nb_quarrel",
            title: "Two envoys, one bench",
            text: "Reedwater and Brackenhold are arguing over who was here first. Both look at you.",
            a: ["Side with Reedwater", "Reedwater +10, Brackenhold −8"],
            b: ["Side with Brackenhold", "Brackenhold +10, Reedwater −8"],
            when: (g2) => hosts(g2) && nb(g2).towns.reed.met && nb(g2).towns.bracken.met,
            do: (g2, w) => {
              const st = nb(g2), a = w === "a";
              favour(g2, st, a ? "reed" : "bracken", 10, false);
              favour(g2, st, a ? "bracken" : "reed", -8, false);
              return null;
            }
          },
          {
            id: "nb_fever",
            title: "An envoy takes ill",
            text: "She is grey and shivering in the guest bed.",
            a: ["Nurse her", "Costs 20 water and 10 food. Her town +12"],
            b: ["Send her home", "Her town −6"],
            when: (g2) => hosts(g2) && metIds(nb(g2)).length > 0,
            do: (g2, w) => {
              const st = nb(g2), id = metIds(st).reduce((p, q) => st.towns[q].fav < st.towns[p].fav ? q : p);
              if (w === "a") {
                const food = FOODS.find((f) => g2.stock(f) >= 10);
                if (!food || g2.stock("water") < 20) return "Not enough water and food.";
                g2.pay({ water: 20, [food]: 10 });
                favour(g2, st, id, 12, false);
                g2.say(`${TOWNS[id].name} will remember you sat up with her.`, "good");
              } else favour(g2, st, id, -6, false);
              return null;
            }
          },
          {
            id: "nb_players",
            title: "Ambermead players",
            text: "A cartload of singers wants to put on a show, loudly, tonight.",
            a: ["Feed them and watch", "Costs 20 food. Happiness +10 for 4 minutes, Ambermead +8"],
            b: ["Ask for quiet", "All work +8% for 3 minutes, Ambermead −4"],
            when: (g2) => hosts(g2) && nb(g2).towns.amber.met,
            do: (g2, w) => {
              const st = nb(g2);
              if (w === "a") {
                const food = FOODS.find((f) => g2.stock(f) >= 20);
                if (!food) return "Not enough food for them.";
                g2.pay({ [food]: 20 });
                g2.buff("Players", { happy: 10 }, 240);
                favour(g2, st, "amber", 8);
              } else {
                g2.buff("An early night", { prod: 0.08 }, 180);
                favour(g2, st, "amber", -4, false);
              }
              return null;
            }
          }
        ]
      },
      init,
      second,
      season,
      mods,
      canPlace,
      explain,
      advice,
      demo,
      loaded(g2, st) {
        SIG.delete(g2);
        const fresh = init();
        for (const id of IDS) st.towns[id] = { ...fresh.towns[id], ...st.towns[id] };
        st.road = { ...fresh.road, ...st.road };
        SIG.set(g2, sig2(g2, st));
      },
      on(g2, st, type) {
        if (type === "remove" || type === "built" || type === "place") sync(g2, st);
      },
      inspect(ui, g2, st, b) {
        if (b.type !== "nb_guest" && b.type !== "nb_embassy") return "";
        return `<section><p class="mute">Pact places in use: ${st.pacts.length} of ${slots(g2, st)}. Open requests: ${st.reqs.length}.</p><p style="margin-top:6px">${ui.kit.btn("open", "neighbours", "Open Neighbours", "go")}</p></section>`;
      },
      book: {
        label: "Neighbours",
        key: "N",
        title: "Neighbours",
        show: (g2, st) => g2.era >= 1 || metIds(st).length > 0,
        dot: (g2, st) => hosts(g2) && st.reqs.some((r) => g2.stock(r.good) >= r.n),
        html: html2
      },
      actions: {
        gift(app2, g2, st, id) {
          const p = pickOf(g2)[id];
          return p?.good ? gift(g2, st, id, p.good, p.size || "fair") : "Choose a present.";
        },
        feast: (app2, g2, st, id) => feast(g2, st, id),
        ask: (app2, g2, st, id) => ask(g2, st, id),
        expert: (app2, g2, st, id) => borrow(g2, st, id),
        sign: (app2, g2, st, id, kind) => sign(g2, st, id, kind),
        break: (app2, g2, st, id) => breakPact(g2, st, id),
        deliver: (app2, g2, st, rid) => deliver(g2, st, +rid),
        refuse: (app2, g2, st, rid) => refuse(g2, st, +rid),
        road: (app2, g2, st) => roadSend(g2, st)
      },
      change(app2, g2, st, key, el) {
        const [k, id] = key.split(":");
        (pickOf(g2)[id] ||= {})[k] = el.value;
      }
    };
  }
});

// ../kindlemark-site-full/src/ext/wild.js
function survey(g2) {
  const t2 = g2.terrain, quiet = new Uint8Array(N2 * N2).fill(1);
  const hush = (cx, cy, r) => {
    for (let y = Math.max(0, cy - r); y <= Math.min(N2 - 1, cy + r); y++) for (let x = Math.max(0, cx - r); x <= Math.min(N2 - 1, cx + r); x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r + r) quiet[y * N2 + x] = 0;
  };
  for (const b of g2.buildings) {
    if (b.type === "wild_lodge" || b.type === "wild_mews") continue;
    const d = B[b.type];
    hush(Math.floor(b.x + b.w / 2), Math.floor(b.y + b.h / 2), d.noise || /mine$|quarry/.test(b.type) ? 7 : 3);
  }
  for (let k = 0; k < N2 * N2; k++) if (g2.road[k]) {
    quiet[k] = 0;
    quiet[k - 1] = 0;
    quiet[k + 1] = 0;
  }
  const hab = { wood: [], root: [], den: [], shore: [], bank: [], crag: [] }, all = { wood: 0, root: 0, den: 0, shore: 0, bank: 0, crag: 0 };
  const near = (x, y, r, f) => {
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (f(t2[(y + j) * N2 + x + i])) return true;
    return false;
  };
  const isForest = (v) => v === T3.FOREST, isRock = (v) => SOLID.has(v), isLand = (v) => v !== T3.WATER;
  const add = (h, k) => {
    all[h]++;
    if (quiet[k] && !g2.occ[k]) hab[h].push(k);
  };
  for (let y = 2; y < N2 - 2; y++) for (let x = 2; x < N2 - 2; x++) {
    const k = y * N2 + x, v = t2[k];
    if (v === T3.WATER) {
      if (near(x, y, 1, isLand)) {
        add("shore", k);
        if (near(x, y, 2, isForest)) add("bank", k);
      }
      continue;
    }
    if (isRock(v)) continue;
    const forest2 = v === T3.FOREST;
    if (forest2 || (v === T3.GRASS || v === T3.FERTILE) && near(x, y, 1, isForest)) add("wood", k);
    if (forest2 || v === T3.FERTILE && near(x, y, 2, isForest)) add("root", k);
    const rocky = near(x, y, 2, isRock);
    if (rocky) add("crag", k);
    if (forest2 && (rocky || near(x, y, 2, (w) => w !== T3.FOREST) === false)) add("den", k);
  }
  const nat = {};
  for (const s2 of IDS2) {
    const q = SPECIES[s2];
    nat[s2] = Math.max(q.floor + 1, Math.min(q.max, hab[q.hab].length / q.per));
  }
  const info2 = { hab, all, nat, quiet };
  CACHE2.set(g2, info2);
  return info2;
}
function balance(g2, st) {
  const I = info(g2);
  let h = 0, q = 0, a = 0, hunted = 0;
  for (const s2 of IDS2) {
    const r = st.pop[s2] / I.nat[s2];
    h += r < 0.7 ? r / 0.7 : r <= 1.2 ? 1 : Math.max(0.3, 2.2 - r);
    if (policy(g2, st, s2) === "hunt") hunted++;
  }
  for (const k in I.all) {
    a += I.all[k];
    q += I.hab[k].length;
  }
  const herds = Math.round(60 * h / IDS2.length), room3 = Math.round(40 * Math.min(1, a ? q / a / 0.8 : 0)), hunt = hunted * 4;
  return { herds, room: room3, hunt, score: Math.max(0, Math.min(100, herds + room3 - hunt)) };
}
function rescore(g2, st) {
  const b = balance(g2, st);
  st.score = b.score;
  const x = bonusOf(b.score), key = `${x.happy},${x.forage}`;
  if (key !== st.bkey) {
    st.bkey = key;
    g2.computeMods();
  }
}
function pickHome(g2, st, s2) {
  const I = info(g2), l = I.hab[SPECIES[s2].hab];
  return l.length ? l[g2.rand() * l.length | 0] : -1;
}
function moveHerds(g2, st) {
  const I = info(g2);
  for (const s2 of IDS2) {
    const q = SPECIES[s2], want = Math.min(4, Math.ceil(st.pop[s2] / 4)), list = st.herds[s2] ||= [];
    list.length = Math.min(list.length, want);
    for (let i = 0; i < want; i++) {
      const k = list[i];
      if (k === void 0 || k < 0 || !I.quiet[k] || g2.occ[k] || (q.wet ? g2.terrain[k] !== T3.WATER : g2.terrain[k] === T3.WATER)) list[i] = pickHome(g2, st, s2);
    }
  }
}
function herdSize(st, s2) {
  return Math.round(st.pop[s2]);
}
function where(g2, st, s2, i, time = g2.time) {
  const list = st.herds[s2];
  if (!list?.length) return null;
  const k = list[i % list.length];
  if (k < 0) return null;
  const wet = SPECIES[s2].wet, hx = k % N2 + 0.5, hy = Math.floor(k / N2) + 0.5, rank = Math.floor(i / list.length), ph = i * 2.399 + k;
  const R = wet ? 0.18 : 0.55, v = s2 === "wolf" ? 0.22 : 0.11;
  let x = hx + Math.cos(ph) * (wet ? 0.28 : 0.45 * Math.sqrt(rank)) + Math.sin(time * v + ph) * R, y = hy + Math.sin(ph) * (wet ? 0.28 : 0.45 * Math.sqrt(rank)) + Math.cos(time * v * 0.8 + ph * 1.7) * R;
  const at3 = Math.floor(y) * N2 + Math.floor(x);
  if (g2.occ[at3] || (wet ? g2.terrain[at3] !== T3.WATER : g2.terrain[at3] === T3.WATER || SOLID.has(g2.terrain[at3]))) {
    x = hx + Math.sin(ph) * 0.2;
    y = hy + Math.cos(ph) * 0.2;
  }
  const a = Math.atan2(Math.cos(time * v + ph), -Math.sin(time * v * 0.8 + ph * 1.7) * 0.8);
  return { x, y, a };
}
function room2(g2, k) {
  let n = 0;
  for (const b of g2.buildings) if (B[b.type].store && b.build <= 0) n += Math.max(0, g2.cap(b, k) - (b.s[k] || 0));
  return n;
}
function eat(g2, good, n) {
  if (g2.stock(good) >= n) return g2.pay({ [good]: n });
  return good !== "berries" && g2.stock("berries") >= n * 2 && g2.pay({ berries: n * 2 });
}
function round(g2, st) {
  const I = survey(g2), lg = lodge(g2);
  for (const s2 of IDS2) if (st.pop[s2] === void 0) st.pop[s2] = Math.round(I.nat[s2] * 0.7);
  for (const s2 of IDS2) {
    const q = SPECIES[s2], pol = policy(g2, st, s2), sleep = asleep(g2, s2);
    let p = st.pop[s2], nat = I.nat[s2], fed = false;
    if (pol === "feed" && !sleep) {
      st.feedDue[s2] = (st.feedDue[s2] || 0) + p * 0.08;
      const n = Math.floor(st.feedDue[s2]);
      if (n >= 1) {
        if (eat(g2, q.feed, n)) {
          st.feedDue[s2] -= n;
          st.short[s2] = 0;
        } else {
          st.feedDue[s2] = 1;
          st.short[s2] = 1;
        }
      }
      fed = !st.short[s2];
    } else st.short[s2] = 0;
    let K = nat * (fed ? 1.45 : 1);
    if (s2 === "deer" && st.pop.wolf < I.nat.wolf * 0.5) K *= 1.3;
    if (s2 === "wolf") K = Math.min(K, (st.pop.deer + st.pop.boar) / 3 + 1);
    if (!sleep) p += p <= K ? (fed ? 0.09 : 0.045) * p * (1 - p / Math.max(1, K)) + (p < K * 0.3 ? 0.08 : 0) : -(p - K) * 0.04;
    if (s2 === "deer") p -= st.pop.wolf * 0.015 * Math.min(1.5, p / nat);
    const tame = st.tame[s2] ?? 10;
    st.tame[s2] = Math.max(0, Math.min(100, tame + (pol === "watch" ? 0.8 : fed ? 1.6 : pol === "hunt" ? -3 : (10 - tame) * 0.01)));
    if (pol === "watch" && !sleep) g2.learn(p * 0.12 * (1 + g2.mods.know));
    if (pol === "hunt" && !sleep && p > Math.max(q.floor + 1, nat * 0.5)) {
      st.kill[s2] = (st.kill[s2] || 0) + p * 0.012;
      if (st.kill[s2] >= 1) {
        st.kill[s2] -= 1;
        if (Object.keys(q.yields).some((k) => room2(g2, k) >= 1)) {
          const got = {};
          for (const k in q.yields) {
            const n = Math.min(q.yields[k], Math.floor(room2(g2, k)));
            if (n) {
              got[k] = n;
              g2.make(k, n);
            }
          }
          g2.give(got);
          p -= 1;
          st.hunted[s2] = (st.hunted[s2] || 0) + 1;
        }
      }
    }
    st.pop[s2] = Math.max(q.floor, Math.min(q.max * 1.6, p));
  }
  woods(g2, st, I);
  moveHerds(g2, st);
  keepPals(g2, st, lg);
  offers(g2, st);
  legends(g2, st);
  rescore(g2, st);
}
function woods(g2, st, I) {
  if (++st.woodT < 3) return;
  st.woodT = 0;
  const r = st.pop.deer / I.nat.deer;
  if (r > 1.2 && st.thinned.length < 60) {
    const l = I.hab.wood.filter((k2) => g2.terrain[k2] === T3.FOREST && !g2.road[k2]);
    if (l.length < 40) return;
    const k = l[g2.rand() * l.length | 0];
    g2.setTerrain(k, T3.GRASS);
    st.thinned.push(k);
    g2.mapVersion++;
    g2.sites_();
    if (st.thinned.length === 1 || st.thinned.length % 10 === 0) g2.say("Too many deer are stripping the woods. Feed them less, hunt lightly, or let the wolves recover.", "bad");
  } else if (r < 1.05 && st.thinned.length) {
    const k = st.thinned.shift();
    if (g2.terrain[k] === T3.GRASS && !g2.occ[k] && !g2.road[k]) {
      g2.setTerrain(k, T3.FOREST);
      g2.mapVersion++;
      g2.sites_();
    }
  }
}
function palAwake(g2, p) {
  return !(p.kind === "bear" && g2.season() === 3);
}
function palJob(g2, kind, b) {
  if (!b) return false;
  const d = B[b.type];
  if (kind === "otter") return b.type === "fishery";
  if (kind === "beaver") return ["woodcutter", "forester", "sawmill"].includes(b.type);
  if (kind === "bear") return !!d.cycle;
  if (kind === "hawk") return b.type === "harbour" || !!(d.site && d.cycle);
  return false;
}
function palWorks(g2, st, p) {
  if (!mews(g2) || p.hungry || !palAwake(g2, p)) return false;
  return !KINDS2[p.kind].job || palJob(g2, p.kind, g2.byId.get(p.at));
}
function keepPals(g2, st, lg) {
  let changed = false;
  for (const p of st.pals) {
    if (p.at && !g2.byId.get(p.at)) p.at = 0;
    const was = p.hungry ? 1 : 0;
    if (palAwake(g2, p)) {
      p.due = (p.due || 0) + palEat(p) / 6;
      const n = Math.floor(p.due);
      if (n >= 1) {
        if (eat(g2, KINDS2[p.kind].feed, n)) {
          p.due -= n;
          p.hungry = 0;
        } else {
          p.due = 1;
          p.hungry = 1;
        }
      }
    }
    if (was !== (p.hungry || 0)) changed = true;
  }
  if (changed) g2.computeMods();
}
function syncPals(g2, st) {
  const sig3 = st.pals.map((p) => `${p.id}:${palWorks(g2, st, p) ? p.at : "x"}`).join();
  if (sig3 !== st.palSig) {
    st.palSig = sig3;
    g2.computeMods();
  }
}
function whyNoOffer(g2, st, kind) {
  const q = KINDS2[kind];
  if (st.pals.some((p) => p.kind === kind)) return "Already with you.";
  if (kind === "hawk") {
    if (info(g2).all.crag < 10) return "No rocky ground for a nest in this valley.";
    return (st.score ?? 0) >= 45 ? null : "A hawk nests once the balance is 45 or more.";
  }
  const s2 = q.from;
  if (st.pop[s2] < SPECIES[s2].floor + 2) return `Needs at least ${SPECIES[s2].floor + 2} ${SPECIES[s2].name.toLowerCase()} (now ${Math.round(st.pop[s2])}).`;
  if ((st.tame[s2] ?? 0) < q.tame) return `${SPECIES[s2].name} are still shy: tameness ${Math.floor(st.tame[s2] ?? 0)} of ${q.tame}. Watch or feed them.`;
  return null;
}
function newOffer(g2, kind) {
  const n = NAMES3[kind], t2 = Object.keys(TRAITS);
  return { name: n[g2.rand() * n.length | 0], trait: t2[g2.rand() * t2.length | 0] };
}
function offers(g2, st) {
  for (const kind in KINDS2) if (!st.offers[kind] && !whyNoOffer(g2, st, kind) && g2.time >= (st.wait[kind] || 0)) st.offers[kind] = newOffer(g2, kind);
}
function legends(g2, st) {
  if (g2.quiet) return;
  const cur = activeLegend(st);
  if (cur) {
    const l = st.legends[cur];
    if (l.home < 0 || g2.occ[l.home]) l.home = pickHome(g2, st, LEGENDS[cur].of);
    if (!l.told && legendReady(g2, st, cur)) {
      l.told = 1;
      g2.say(`${LEGENDS[cur].name} is waiting on you. Open the wild book (B).`, "great");
    }
    return;
  }
  for (const id in LEGENDS) if (!st.gifts[id] && needsMet(g2, st, id)) {
    st.legends[id] = { step: 0, at: g2.time, favour: 0, told: 1, home: pickHome(g2, st, LEGENDS[id].of) };
    g2.say(`${LEGENDS[id].name} has been seen. Open the wild book (B).`, "great");
    return;
  }
}
function legendChoose(g2, st, id, which) {
  const L = LEGENDS[id], l = st.legends[id];
  if (!L || !l || st.gifts[id]) return "That moment has passed.";
  if (!legendReady(g2, st, id)) return "It is not here just now.";
  const step3 = L.steps[l.step], [, , cost, fav, act] = step3[which === "a" ? "a" : "b"];
  if (cost && !g2.pay(cost)) return `You need ${Object.keys(cost).map((k) => `${cost[k]} ${GOODS3[k].name.toLowerCase()}`).join(" and ")}.`;
  l.favour += fav;
  act?.(g2, st);
  if (l.step < L.steps.length - 1) {
    l.step++;
    l.at = g2.time + STEP_WAIT;
    l.told = 0;
    return null;
  }
  const half = (st.hunted[L.of] || 0) >= HURT || l.favour < 2, gift2 = L.gift[which];
  st.gifts[id] = { which: which === "a" ? "a" : "b", half: half ? 1 : 0 };
  const m = half ? 0.5 : 1;
  if (gift2.coins) g2.coins += gift2.coins * m;
  if (gift2.give) {
    const o = {};
    for (const k in gift2.give) o[k] = gift2.give[k] * m;
    g2.give(o);
  }
  g2.computeMods();
  g2.say(`${gift2.name} is yours${half ? ", at half strength" : ""}.`, "great");
  return null;
}
function speciesCard(ui, g2, st, s2, arg) {
  const { btn: btn2, bar: bar2, num: num3 } = ui.kit, q = SPECIES[s2], I = info(g2), lg = lodge(g2), pol = policy(g2, st, s2), p = Math.round(st.pop[s2]), nat = Math.round(I.nat[s2]), tame = Math.floor(st.tame[s2] ?? 10);
  const used = IDS2.filter((k) => (st.pol[k] || "leave") !== "leave").length;
  let line = POLICIES[pol].text;
  if (pol === "watch") line = `About ${num3(st.pop[s2] * 0.72 * (1 + g2.mods.know))} knowledge a minute.`;
  if (pol === "feed") line = st.short[s2] ? `No ${low(q.feed)}${q.feed === "berries" ? "" : " or berries"} to spare, so they are fending for themselves.` : `About ${num3(st.pop[s2] * 0.48)} ${low(q.feed)} a minute${q.feed === "berries" ? "" : " (or twice the berries)"}.`;
  if (pol === "hunt") line = `About ${num3(st.pop[s2] * 0.072)} ${q.one} a minute, ${Object.keys(q.yields).map((k) => `${q.yields[k]} ${low(k)}`).join(" and ")} each. Stops at half of what the land holds.`;
  if (asleep(g2, s2)) line = "Asleep until spring.";
  return `<div class="card"${arg === s2 ? ' style="border-color:var(--ember)"' : ""}><h3>${q.name} <span class="mute">${p}</span></h3><span class="mute">Home: ${q.land}. Room for about ${nat}.</span>${bar2(Math.min(1, st.pop[s2] / I.nat[s2]), "m")}<span class="mute">Tameness ${tame} of 100</span>${bar2(tame / 100, "s")}
<div class="seg">${Object.keys(POLICIES).map((k) => btn2("x-wild", `policy:${s2}:${k}`, POLICIES[k].name, pol === k ? "on" : "", !lg || k !== "leave" && pol === "leave" && used >= slots2(g2) ? "disabled" : "")).join("")}</div><span>${line}</span></div>`;
}
function legendCard(ui, g2, st, id) {
  const { btn: btn2 } = ui.kit, L = LEGENDS[id], gift2 = st.gifts[id], l = st.legends[id];
  if (gift2) {
    const x = L.gift[gift2.which];
    return `<div class="card"><h3>${L.name}</h3><span class="good">${x.name}${gift2.half ? ", at half strength" : ""}</span><span class="mute">Yours for good.</span></div>`;
  }
  const check = L.needs.map(([t2, f]) => {
    const ok = st.score !== null && f(g2, st);
    return `<span class="${ok ? "good" : "mute"}">${ok ? "✓" : "○"} ${t2}</span>`;
  }).join("") + `<span class="${lodge(g2) ? "good" : "mute"}">${lodge(g2) ? "✓" : "○"} A staffed ranger lodge</span>`;
  if (!l) return `<div class="card"><h3>${L.name}</h3><span class="mute">Comes only when the valley is right:</span>${check}</div>`;
  const step3 = L.steps[l.step], head2 = `<h3>${L.name} <span class="mute">${l.step + 1} of ${L.steps.length}</span></h3>`;
  if (!needsMet(g2, st, id)) return `<div class="card">${head2}<span class="warn">Gone back into hiding. Nothing is lost; put these right:</span>${check}</div>`;
  if (g2.time < l.at) return `<div class="card">${head2}<span class="mute">You will hear more in ${Math.ceil(l.at - g2.time)} s.</span></div>`;
  const hurt = st.hunted[L.of] || 0;
  return `<div class="card" style="border-color:var(--ember)">${head2}<span>${step3.text}</span>${["a", "b"].map((w) => btn2("x-wild", `legend:${id}:${w}`, `<b>${step3[w][0]}</b><br>${step3[w][1]}`, "", step3[w][2] && !g2.canPay(step3[w][2]) ? "disabled" : "")).join("")}${l.step === 2 ? `<span class="mute">Full strength needs two kindnesses (you have ${l.favour}, this choice may add one) and fewer than ${HURT} ${SPECIES[L.of].name.toLowerCase()} hunted (you hunted ${hurt}).</span>` : ""}</div>`;
}
function palsHtml(ui, g2, st) {
  const { btn: btn2, esc: esc2 } = ui.kit, mw = mews(g2);
  if (!mw && !st.pals.length) {
    const built2 = g2.buildings.some((b) => b.type === "wild_mews");
    return `<p class="mute">${built2 ? "The kennel needs a worker before anyone can move in." : g2.unlocked("wild_mews") ? "Build a kennel and mews (Town shelf) to befriend a hound, a hawk, an otter, a beaver or a bear." : "Learn Kennel and mews (Age of Bronze) to befriend animals."}</p>`;
  }
  const mine = st.pals.map((p) => {
    const k = KINDS2[p.kind], b = g2.byId.get(p.at);
    const state = !mw ? '<span class="warn">Waiting: the kennel is gone or has no worker.</span>' : p.hungry ? `<span class="bad">Hungry: no ${low(k.feed)} or berries. Not helping.</span>` : !palAwake(g2, p) ? '<span class="mute">Asleep for the winter.</span>' : k.job && !b ? '<span class="warn">Needs a workplace.</span>' : `<span class="good">${b ? `Helping at the ${B[b.type].name.toLowerCase()}.` : "Running with the carriers."}</span>`;
    return `<div class="card"><h3>${esc2(p.name)} <span class="mute">${TRAITS[p.trait].name.toLowerCase()} ${k.name.toLowerCase()}</span></h3><span>${k.what}</span><span class="mute">${TRAITS[p.trait].name}: ${TRAITS[p.trait].text}. Eats ${Math.round(palEat(p) * 10) / 10} ${low(k.feed)} a minute.</span>${state}${k.job ? btn2("x-wild", `assign:${p.id}`, b ? "Move to another workplace" : "Choose a workplace", b ? "" : "go", mw ? "" : "disabled") : ""}${btn2("x-wild", `release:${p.id}`, "Set free")}</div>`;
  }).join("");
  const offers2 = !mw ? "" : Object.keys(KINDS2).filter((k) => !st.pals.some((p) => p.kind === k)).map((kind) => {
    const k = KINDS2[kind], o = st.offers[kind], why = whyNoOffer(g2, st, kind);
    if (!o || why) return `<div class="card"><b>${k.name}</b><span>${k.what}</span><span class="mute">${why || "Nobody has come by yet."}</span></div>`;
    const cost = Object.keys(k.cost)[0], n = k.cost[cost], full = st.pals.length >= PAL_MAX;
    return `<div class="card"><h3>${esc2(o.name)} <span class="mute">${TRAITS[o.trait].name.toLowerCase()} ${k.name.toLowerCase()}</span></h3><span>${k.what}</span><span class="mute">${TRAITS[o.trait].name}: ${TRAITS[o.trait].text}. Costs ${n} ${low(cost)}${cost === "berries" ? "" : ` (or ${n * 2} berries)`} to win over.${k.from ? ` One fewer ${SPECIES[k.from].one} in the wild.` : ""}</span>${btn2("x-wild", `befriend:${kind}`, full ? `Three friends already` : "Befriend", "go", full || !canFeed(g2, cost, n) ? "disabled" : "")}${btn2("x-wild", `pass:${kind}`, "Wait for another")}</div>`;
  }).join("");
  return `<div class="cards">${mine}${offers2}</div>`;
}
function html3(ui, g2, st, arg) {
  const { bar: bar2, btn: btn2 } = ui.kit;
  if (st.score === null) return "<p>Light the hearth and give the animals a moment to show themselves.</p>";
  const bal = balance(g2, st), x = bonusOf(st.score), lg = lodge(g2), built2 = g2.buildings.some((b) => b.type === "wild_lodge");
  const how = lg ? `Rangers can tend ${slots2(g2)} kinds at once. ${IDS2.filter((k) => (st.pol[k] || "leave") !== "leave").length} chosen.` : built2 ? "The lodge needs a ranger. Until then every animal is left alone." : g2.unlocked("wild_lodge") ? "Build a ranger lodge (Town shelf) to watch, feed or hunt." : "Learn Wildcraft (Age of Clay) to build a ranger lodge. Until then every animal is left alone.";
  const fx = [x.happy ? `happiness ${x.happy > 0 ? "+" : ""}${x.happy}` : "", x.forage ? `foragers +${Math.round(x.forage * 100)}%` : ""].filter(Boolean).join(", ") || "no bonus yet (happiness from 55, foragers from 62)";
  return `<div class="two"><div><h3>Valley balance ${st.score} of 100</h3>${bar2(st.score / 100, st.score < 30 ? "b" : "m")}<p>Now giving: ${fx}.</p></div>
<div><table><tbody><tr><td>Herds near what the land holds</td><td>${bal.herds} of 60</td></tr><tr><td>Quiet ground, away from roofs, noise and paths</td><td>${bal.room} of 40</td></tr><tr><td>Kinds being hunted</td><td>${bal.hunt ? `-${bal.hunt}` : 0}</td></tr></tbody></table></div></div>
<p style="margin:10px 0">${how}</p><div class="cards">${IDS2.map((s2) => speciesCard(ui, g2, st, s2, arg)).join("")}</div>
${st.thinned.length ? `<p class="warn" style="margin-top:8px">${st.thinned.length} patches of woodland stripped by deer. They grow back when the herd is down.</p>` : ""}
<h3 style="margin:16px 0 8px">Friends</h3>${palsHtml(ui, g2, st)}
<h3 style="margin:16px 0 8px">Legends</h3><div class="cards">${Object.keys(LEGENDS).map((id) => legendCard(ui, g2, st, id)).join("")}</div>
<p class="mute" style="margin-top:12px">Click an animal in the valley to find it here. Beavers within nine tiles of a farm or pasture keep the soil wet (up to 15% faster). No kind ever dies out.</p>`;
}
function assignPal(g2, st, p, b) {
  if (!b || b.build > 0) return "Choose a finished workplace.";
  if (!palJob(g2, p.kind, b)) return { otter: "An otter helps at a fishing dock.", beaver: "A beaver helps at a woodcutter, forester or sawmill.", bear: "A bear needs a place where things are made.", hawk: "A hawk helps at a harbour, or a place that lives off the land." }[p.kind] || "It needs no workplace.";
  const old = g2.byId.get(p.at);
  p.at = b.id;
  g2.computeMods();
  if (old) g2.rate(old);
  g2.rate(b);
  st.palSig = "";
  return null;
}
var N2, T3, B, GOODS3, SPECIES, IDS2, POLICIES, KINDS2, TRAITS, NAMES3, PAL_MAX, LEGENDS, STEP_WAIT, HURT, CACHE2, lodge, mews, policy, slots2, asleep, info, bonusOf, canFeed, palBoost, palEat, activeLegend, needsMet, legendReady, have, bump, content, low, wild_default, ui_esc;
var init_wild = __esm({
  "../kindlemark-site-full/src/ext/wild.js"() {
    init_data();
    ({ MAP: N2, T: T3, BUILDINGS: B, GOODS: GOODS3 } = data_exports);
    SPECIES = {
      deer: { name: "Deer", one: "deer", land: "woodland edge", hab: "wood", per: 12, max: 24, floor: 3, feed: "berries", yields: { meat: 5 } },
      boar: { name: "Boar", one: "boar", land: "woods and rich soil", hab: "root", per: 18, max: 14, floor: 2, feed: "berries", yields: { meat: 6 } },
      wolf: { name: "Wolves", one: "wolf", land: "deep woods by rock", hab: "den", per: 25, max: 8, floor: 2, feed: "meat", yields: { clothes: 1 } },
      otter: { name: "Otters", one: "otter", land: "open shore", hab: "shore", per: 7, max: 10, floor: 2, feed: "fish", yields: { clothes: 1 }, wet: 1 },
      beaver: { name: "Beavers", one: "beaver", land: "wooded shore", hab: "bank", per: 6, max: 10, floor: 2, feed: "berries", yields: { clothes: 1, meat: 1 }, wet: 1 },
      bear: { name: "Bears", one: "bear", land: "rocky hills", hab: "crag", per: 30, max: 5, floor: 1, feed: "fish", yields: { meat: 10, clothes: 2 } },
      heron: { name: "Herons", one: "heron", land: "shallows and meadow water", hab: "shore", per: 8, max: 12, floor: 2, feed: "fish", yields: { meat: 2 }, wet: 1 }
    };
    IDS2 = Object.keys(SPECIES);
    POLICIES = {
      leave: { name: "Leave", text: "No cost, no gain. Numbers find their own level." },
      watch: { name: "Watch", text: "Rangers take notes: knowledge, and the animals slowly grow used to people." },
      feed: { name: "Feed", text: "Costs food. The herd grows faster and larger, and tames twice as fast. Too many deer strip the woods." },
      hunt: { name: "Hunt", text: "A light hunt brings meat and hides (as clothes). Lowers balance by 4 and makes them shy." }
    };
    KINDS2 = {
      hound: { name: "Hound", from: "wolf", tame: 40, feed: "meat", eat: 1.5, cost: { meat: 15 }, what: "Every carrier walks 10% faster." },
      hawk: { name: "Hawk", from: null, tame: 0, feed: "meat", eat: 1, cost: { meat: 15 }, what: "At a harbour: voyages 25% faster. At a place that lives off the land: 15% more work.", job: 1 },
      otter: { name: "Otter", from: "otter", tame: 40, feed: "fish", eat: 1.5, cost: { fish: 20 }, what: "A fishing dock works 30% faster.", job: 1 },
      beaver: { name: "Beaver", from: "beaver", tame: 40, feed: "berries", eat: 2, cost: { berries: 30 }, what: "A woodcutter, forester or sawmill works 30% faster.", job: 1 },
      bear: { name: "Bear", from: "bear", tame: 50, feed: "fish", eat: 4, cost: { fish: 40 }, what: "Any one workplace works 25% faster. Homes within four tiles are wary (-3 happiness). Sleeps all winter.", job: 1 }
    };
    TRAITS = { steady: { name: "Steady", boost: 1, eat: 1, text: "as described" }, keen: { name: "Keen", boost: 1.3, eat: 1.6, text: "helps 30% more, eats 60% more" }, thrifty: { name: "Thrifty", boost: 0.75, eat: 0.5, text: "eats half, helps a quarter less" } };
    NAMES3 = { hound: ["Bramble", "Sorrel", "Tuck", "Ash", "Nettle", "Quill"], hawk: ["Skell", "Merrin", "Vane", "Peregrine Pip", "Oriel", "Flint"], otter: ["Pebble", "Rill", "Minnow", "Sedge", "Dapple", "Brook"], beaver: ["Burdock", "Chip", "Alder", "Mallow", "Withy", "Stump"], bear: ["Old Comfrey", "Barley", "Gorse", "Big Hazel", "Moss", "Rowan"] };
    PAL_MAX = 3;
    LEGENDS = {
      stag: {
        name: "The White Stag",
        of: "deer",
        needs: [["Balance 65 or more", (g2, st) => st.score >= 65], ["10 deer", (g2, st) => st.pop.deer >= 10], ["Deer tameness 40", (g2, st) => st.tame.deer >= 40], ["Deer are not being hunted", (g2, st) => policy(g2, st, "deer") !== "hunt"]],
        steps: [
          { text: "Pale hoofprints circle the lodge, and no snow has fallen.", a: ["Leave salt and berries", "Costs 20 berries. He will remember it.", { berries: 20 }, 1], b: ["Send trackers after him", "+60 knowledge. He does not care to be followed.", null, 0, (g2) => g2.learn(60)] },
          { text: "He stands at the tree line while the woodcutters work, watching them.", a: ["Hang up the axes for a while", "Woodcutters work 30% slower for three minutes. He will remember it.", null, 1, (g2) => g2.buff("Quiet woods", { wood: -0.3 }, 180)], b: ["Work on", "Nothing changes.", null, 0] },
          { text: "At first light the White Stag walks to the edge of the village and waits.", a: ["Bow and let him pass", "His blessing: foragers +25%, happiness +3.", null, 1], b: ["Ask for an antler", "The antler: all work +5% and 500 coins from pilgrims.", null, 0] }
        ],
        gift: { a: { name: "The Stag’s blessing", fx: { forage: 0.25, happy: 3 } }, b: { name: "The white antler", fx: { prod: 0.05 }, coins: 500 } }
      },
      boar: {
        name: "Old Mother Boar",
        of: "boar",
        needs: [["Balance 55 or more", (g2, st) => st.score >= 55], ["6 boar", (g2, st) => st.pop.boar >= 6], ["Boar tameness 30", (g2, st) => st.tame.boar >= 30], ["A wheat farm", (g2) => g2.buildings.some((b) => b.type === "farm" && b.build <= 0)]],
        steps: [
          { text: "Something the size of a cart has been rooting along the field edge.", a: ["Leave her the windfalls", "Costs 30 berries. She will remember it.", { berries: 30 }, 1], b: ["Bang pots all night", "She moves off. 2 boar go with her.", null, 0, (g2, st) => {
            st.pop.boar = Math.max(SPECIES.boar.floor, st.pop.boar - 2);
          }] },
          { text: "She comes back with a line of striped piglets and eyes the furrows.", a: ["Give up a corner of the harvest", "Farms work 25% slower for three minutes. She will remember it.", null, 1, (g2) => g2.buff("Her corner", { farm: -0.25 }, 180)], b: ["Raise a fence", "Costs 30 wood. She is not impressed.", { wood: 30 }, 0] },
          { text: "Old Mother Boar lies down in the middle of the field and will not be hurried.", a: ["Sit with her until she goes", "Her furrows: farms +20%.", null, 1], b: ["Drive her to the pot", "Her tusk on the plough: farms +8%, and 80 meat.", null, 0] }
        ],
        gift: { a: { name: "Mother Boar’s furrows", fx: { farm: 0.2 } }, b: { name: "The tusk plough", fx: { farm: 0.08 }, give: { meat: 80 } } }
      },
      heron: {
        name: "The Heron King",
        of: "heron",
        needs: [["Balance 60 or more", (g2, st) => st.score >= 60], ["6 herons", (g2, st) => st.pop.heron >= 6], ["Heron tameness 40", (g2, st) => st.tame.heron >= 40], ["4 otters and 4 beavers", (g2, st) => st.pop.otter >= 4 && st.pop.beaver >= 4]],
        steps: [
          { text: "Every heron on the water is facing the same way.", a: ["Keep the nets out of the shallows", "Fishing 30% slower for three minutes. He will remember it.", null, 1, (g2) => g2.buff("Still water", { fish: -0.3 }, 180)], b: ["Fish while they are distracted", "Gain 40 fish.", null, 0, (g2) => g2.give({ fish: 40 })] },
          { text: "A heron taller than a man, with a gold crest, drops a river stone at the dock.", a: ["Return a gift", "Costs 30 fish. He will remember it.", { fish: 30 }, 1], b: ["Sell the stone", "Gain 150 coins.", null, 0, (g2) => {
            g2.coins += 150;
          }] },
          { text: "The Heron King wades in at dusk and speaks, very slowly.", a: ["Listen until morning", "His counsel: knowledge +15%, voyages 15% faster.", null, 1], b: ["Ask him where the traders go", "His map of the rivers: trade prices 15% better.", null, 0] }
        ],
        gift: { a: { name: "The Heron King’s counsel", fx: { know: 0.15, ship: 0.15 } }, b: { name: "The river map", fx: { trade: 0.15 } } }
      }
    };
    STEP_WAIT = 45;
    HURT = 5;
    CACHE2 = /* @__PURE__ */ new WeakMap();
    lodge = (g2) => g2.buildings.find((b) => b.type === "wild_lodge" && b.build <= 0 && b.staff > 0) || null;
    mews = (g2) => g2.buildings.find((b) => b.type === "wild_mews" && b.build <= 0 && b.staff > 0) || null;
    policy = (g2, st, s2) => lodge(g2) ? st.pol[s2] || "leave" : "leave";
    slots2 = (g2) => g2.done.wild_falconry ? 4 : 3;
    asleep = (g2, s2) => s2 === "bear" && g2.season() === 3;
    info = (g2) => CACHE2.get(g2) || survey(g2);
    bonusOf = (score) => ({ happy: score >= 50 ? Math.round((score - 50) / 50 * 6) : score < 30 ? -3 : 0, forage: score > 60 ? Math.round((score - 60) / 40 * 15) / 100 : 0 });
    canFeed = (g2, good, n) => g2.stock(good) >= n || good !== "berries" && g2.stock("berries") >= n * 2;
    palBoost = (p, v) => v * TRAITS[p.trait].boost;
    palEat = (p) => KINDS2[p.kind].eat * TRAITS[p.trait].eat;
    activeLegend = (st) => Object.keys(st.legends).find((k) => !st.gifts[k]) || null;
    needsMet = (g2, st, id) => !!lodge(g2) && st.score !== null && LEGENDS[id].needs.every(([, f]) => f(g2, st));
    legendReady = (g2, st, id) => {
      const l = st.legends[id];
      return !!l && !st.gifts[id] && g2.time >= l.at && needsMet(g2, st, id);
    };
    have = (g2) => g2.x.wild;
    bump = (st, s2, n) => {
      st.pop[s2] = Math.max(SPECIES[s2].floor, (st.pop[s2] || SPECIES[s2].floor) + n);
    };
    content = {
      buildings: {
        wild_lodge: {
          name: "Ranger lodge",
          cat: "town",
          w: 2,
          h: 2,
          cost: { wood: 24, stone: 12 },
          time: 12,
          workers: 2,
          unique: true,
          prio: 2,
          desc: "Two rangers look after the wild. Choose in the wild book (B) whether each kind of animal is left alone, watched, fed or hunted."
        },
        wild_mews: {
          name: "Kennel and mews",
          cat: "town",
          w: 2,
          h: 2,
          cost: { planks: 16, stone: 14, pottery: 4 },
          time: 14,
          workers: 1,
          unique: true,
          prio: 2,
          desc: "Befriend up to three animals. Each has a name, a temper and something it is good at."
        }
      },
      techs: {
        wild_wildcraft: { era: 1, name: "Wildcraft", cost: 220, req: ["clayage"], unlock: ["wild_lodge"], desc: "Wild Things: a lodge for rangers who look after the animals." },
        wild_falconry: { era: 2, name: "Kennel and mews", cost: 800, req: ["wild_wildcraft", "bronzeage"], unlock: ["wild_mews"], desc: "Befriend animals. Rangers can also tend a fourth kind." }
      },
      goals: [
        { id: "wild_lodge", text: "Build a ranger lodge", hint: "Learn Wildcraft first. The wild book is B.", when: (g2) => g2.era >= 1, give: { coins: 60 }, test: (g2) => [g2.buildings.some((b) => b.type === "wild_lodge" && b.build <= 0) ? 1 : 0, 1] },
        { id: "wild_tend", text: "Have rangers tend 3 kinds of animal", give: { berries: 40 }, when: (g2) => g2.era >= 1, test: (g2) => [have(g2) ? IDS2.filter((s2) => policy(g2, have(g2), s2) !== "leave").length : 0, 3] },
        { id: "wild_balance", text: "Bring the valley to balance 75", hint: "Healthy numbers and quiet ground.", give: { coins: 150 }, when: (g2) => g2.era >= 1, test: (g2) => [have(g2)?.score || 0, 75] },
        { id: "wild_friend", text: "Befriend an animal", give: { coins: 120 }, when: (g2) => g2.unlocked("wild_mews"), test: (g2) => [Math.min(1, have(g2)?.pals.length || 0), 1] },
        { id: "wild_legend", text: "Receive a gift from a legendary beast", give: { coins: 300 }, when: (g2) => g2.unlocked("wild_lodge"), test: (g2) => [Math.min(1, Object.keys(have(g2)?.gifts || {}).length), 1] },
        { id: "wild_all", text: "Receive all three legendary gifts", give: { coins: 1500 }, when: (g2) => g2.unlocked("wild_lodge"), test: (g2) => [Object.keys(have(g2)?.gifts || {}).length, 3] }
      ],
      events: [
        {
          id: "wild_furrows",
          title: "Boar in the furrows",
          text: "A family of boar has found the softest field in the valley.",
          a: ["Let them root", "Costs 20 berries to tempt them off the crop. Boar +2 and tamer"],
          b: ["Drive them off", "Boar -3. Farms +20% for 3 minutes"],
          when: (g2) => !!have(g2) && have(g2).pop.boar >= 4 && g2.buildings.some((b) => b.type === "farm"),
          do: (g2, w) => {
            const st = have(g2);
            if (!st) return null;
            if (w === "a") {
              if (!g2.pay({ berries: 20 })) return "You do not have 20 berries.";
              bump(st, "boar", 2);
              st.tame.boar = Math.min(100, (st.tame.boar || 0) + 12);
            } else {
              bump(st, "boar", -3);
              g2.buff("Trampled rows turned", { farm: 0.2 }, 180);
            }
            return null;
          }
        },
        {
          id: "wild_pup",
          title: "A wolf pup by the fire",
          text: "It followed somebody home and will not stop looking at the stew.",
          a: ["Feed it up", "Costs 15 meat or 30 berries. Wolves much tamer"],
          b: ["Carry it back", "Wolves +1. +6 happiness for 3 minutes"],
          when: (g2) => !!have(g2) && g2.buildings.some((b) => b.type === "wild_lodge" && b.build <= 0),
          do: (g2, w) => {
            const st = have(g2);
            if (!st) return null;
            if (w === "a") {
              if (!eat(g2, "meat", 15)) return "Not enough meat or berries.";
              st.tame.wolf = Math.min(100, (st.tame.wolf || 0) + 30);
            } else {
              bump(st, "wolf", 1);
              g2.buff("A small kindness", { happy: 6 }, 180);
            }
            return null;
          }
        },
        {
          id: "wild_hunters",
          title: "Hunters from over the hill",
          text: "They have noticed your deer, and they have brought money.",
          a: ["Sell them a week", "Gain 90 coins. Deer -6, and they are shyer"],
          b: ["Turn them away", "+6 happiness for 3 minutes"],
          when: (g2) => !!have(g2) && have(g2).pop.deer >= 10,
          do: (g2, w) => {
            const st = have(g2);
            if (!st) return null;
            if (w === "a") {
              g2.coins += 90;
              st.hunted.deer = (st.hunted.deer || 0) + 6;
              bump(st, "deer", -6);
              st.tame.deer = Math.max(0, (st.tame.deer || 0) - 15);
            } else g2.buff("Our woods", { happy: 6 }, 180);
            return null;
          }
        }
      ]
    };
    low = (k) => GOODS3[k].name.toLowerCase();
    wild_default = {
      id: "wild",
      name: "Wild Things",
      blurb: "Animals live in the valley; care for them, hunt them or befriend them.",
      content,
      init: () => ({ pop: {}, tame: {}, pol: {}, herds: {}, acc: 9, woodT: 0, thinned: [], feedDue: {}, short: {}, kill: {}, hunted: {}, pals: [], nextPal: 1, offers: {}, wait: {}, legends: {}, gifts: {}, score: null, bkey: "0,0", palSig: "" }),
      loaded(g2, st) {
        CACHE2.delete(g2);
        st.palSig = "";
        if (st.score !== null) {
          moveHerds(g2, st);
          g2.computeMods();
        }
      },
      second(g2, st) {
        if (!g2.buildings.length) return;
        if (++st.acc >= 10) {
          st.acc = 0;
          round(g2, st);
        }
        syncPals(g2, st);
      },
      mods(g2, st, add) {
        if (st.score !== null) add(bonusOf(st.score));
        for (const p of st.pals) {
          if (!palWorks(g2, st, p)) continue;
          if (p.kind === "hound") add({ speed: palBoost(p, 0.1) });
          if (p.kind === "hawk" && g2.byId.get(p.at)?.type === "harbour") add({ ship: palBoost(p, 0.25) });
        }
        for (const id in st.gifts) add(LEGENDS[id].gift[st.gifts[id].which].fx, st.gifts[id].half ? 0.5 : 1);
      },
      rate(g2, st, b, x) {
        for (const p of st.pals) if (p.at === b.id && b.type !== "harbour" && palWorks(g2, st, p)) x(1 + palBoost(p, { otter: 0.3, beaver: 0.3, bear: 0.25, hawk: 0.15 }[p.kind] || 0), `${p.name} the ${KINDS2[p.kind].name.toLowerCase()}`);
        if ((b.type === "farm" || b.type === "pasture") && st.herds.beaver?.length) {
          const [cx, cy] = g2.center(b);
          if (st.herds.beaver.some((k) => k >= 0 && Math.hypot(k % N2 + 0.5 - cx, Math.floor(k / N2) + 0.5 - cy) <= 9)) x(1 + Math.round(15 * Math.min(1, st.pop.beaver / 8)) / 100, "Beaver ponds keep the soil wet");
        }
      },
      home(g2, st, b, put) {
        for (const p of st.pals) {
          if (p.kind !== "bear" || !palWorks(g2, st, p)) continue;
          const o = g2.byId.get(p.at);
          const [x, y] = g2.center(o), [cx, cy] = g2.center(b);
          if (Math.hypot(x - cx, y - cy) <= 4) put(-3, "A bear next door");
        }
      },
      explain(g2, st, b) {
        if (b.type === "wild_lodge" && b.staff) {
          const n = IDS2.filter((k) => policy(g2, st, k) !== "leave").length;
          return ["ok", n ? `Rangers are tending ${n} kind${n > 1 ? "s" : ""} of animal.` : "Rangers are waiting. Open the wild book (B) and choose."];
        }
        if (b.type === "wild_mews" && b.staff) return ["ok", st.pals.length ? `${st.pals.length} of ${PAL_MAX} friends live here.` : "Empty. See who has come by in the wild book (B)."];
        return null;
      },
      advice(g2, st, add) {
        const p = st.pals.find((q) => q.hungry);
        if (p) add(1, `${p.name} is hungry`, mews(g2)?.id);
        if (st.thinned.length >= 10) add(1, "Deer are stripping the woods");
      },
      on(g2, st, type, data) {
        if (type === "remove" && data) {
          for (const p of st.pals) if (p.at === data.id) p.at = 0;
          CACHE2.delete(g2);
          if (st.score !== null) g2.computeMods();
        }
      },
      inspect(ui, g2, st, b) {
        const { btn: btn2, esc: esc2 } = ui.kit;
        const here = st.pals.filter((p) => p.at === b.id).map((p) => `<p>${esc2(p.name)} the ${KINDS2[p.kind].name.toLowerCase()} ${palWorks(g2, st, p) ? "helps here." : "is resting here."}</p>`).join("");
        if (b.type === "wild_lodge" || b.type === "wild_mews") return `<section>${st.score !== null ? `<p>Valley balance ${st.score} of 100.</p>` : ""}${btn2("open", "wild", "Open the wild book", "go")}</section>`;
        return here ? `<section>${here}</section>` : "";
      },
      book: {
        label: "Wild",
        key: "B",
        title: "Wild things",
        show: (g2) => g2.buildings.length > 0,
        dot: (g2, st) => {
          const id = activeLegend(st);
          return !!id && legendReady(g2, st, id);
        },
        side: (ui, g2, st) => st.score === null ? "" : `<span class="mute">Balance ${st.score}</span>`,
        html: html3
      },
      actions: {
        policy(app2, g2, st, s2, p) {
          if (!SPECIES[s2] || !POLICIES[p]) return "No such choice.";
          if (!lodge(g2)) return "You need a staffed ranger lodge first.";
          if (p !== "leave" && (st.pol[s2] || "leave") === "leave" && IDS2.filter((k) => (st.pol[k] || "leave") !== "leave").length >= slots2(g2)) return `Rangers can only tend ${slots2(g2)} kinds. Set another to Leave first.`;
          st.pol[s2] = p;
          st.short[s2] = 0;
          rescore(g2, st);
          return null;
        },
        befriend(app2, g2, st, kind) {
          const k = KINDS2[kind], o = st.offers[kind];
          if (!mews(g2)) return "You need a staffed kennel and mews.";
          if (!o || whyNoOffer(g2, st, kind)) return "Nobody to befriend just now.";
          if (st.pals.length >= PAL_MAX) return "Three friends is all the kennel holds. Set one free first.";
          const good = Object.keys(k.cost)[0];
          if (!eat(g2, good, k.cost[good])) return `You need ${k.cost[good]} ${low(good)}.`;
          st.pals.push({ id: st.nextPal++, kind, name: o.name, trait: o.trait, at: 0, due: 0, hungry: 0 });
          delete st.offers[kind];
          if (k.from) bump(st, k.from, -1);
          g2.say(`${o.name} the ${k.name.toLowerCase()} has moved in.`, "great");
          g2.computeMods();
          return null;
        },
        pass(app2, g2, st, kind) {
          delete st.offers[kind];
          st.wait[kind] = g2.time + 60;
          return null;
        },
        release(app2, g2, st, id) {
          const i = st.pals.findIndex((p2) => p2.id === +id);
          if (i < 0) return "Already gone.";
          const [p] = st.pals.splice(i, 1);
          if (KINDS2[p.kind].from) bump(st, KINDS2[p.kind].from, 1);
          st.wait[p.kind] = g2.time + 60;
          g2.computeMods();
          return null;
        },
        assign(app2, g2, st, id) {
          if (!st.pals.some((p) => p.id === +id)) return "Already gone.";
          app2.ui.close();
          app2.setMode({ k: "ext", id: "wild", tool: "assign", pal: +id });
          return null;
        },
        legend(app2, g2, st, id, w) {
          return legendChoose(g2, st, id, w);
        }
      },
      hover(app2, g2, st, mode) {
        if (mode.tool !== "assign") return "";
        const p = st.pals.find((q) => q.id === mode.pal);
        return p ? `<b>${ui_esc(p.name)}</b><p>${KINDS2[p.kind].what}</p><p class="mute">Click a workplace. Esc to cancel.</p>` : "";
      },
      click(app2, g2, st, mode, at3, b) {
        if (mode.tool !== "assign") return null;
        const p = st.pals.find((q) => q.id === mode.pal);
        if (!p) {
          app2.setMode({ k: "none" });
          return null;
        }
        const err = assignPal(g2, st, p, b);
        if (err) return err;
        app2.setMode({ k: "none" });
        app2.select?.(b);
        return null;
      },
      pick(app2, g2, st, at3) {
        if (st.score === null || !at3) return false;
        const [tx, ty, fx, fy] = at3;
        if (g2.occ[ty * N2 + tx]) return false;
        const id = activeLegend(st);
        if (id && needsMet(g2, st, id)) {
          const k = st.legends[id].home;
          if (k >= 0 && Math.hypot(k % N2 + 0.5 - fx, Math.floor(k / N2) + 0.5 - fy) < 0.9) {
            app2.ui.open("wild", LEGENDS[id].of);
            return true;
          }
        }
        for (const s2 of IDS2) {
          if (asleep(g2, s2)) continue;
          const n = herdSize(st, s2);
          for (let i = 0; i < n; i++) {
            const w = where(g2, st, s2, i);
            if (w && Math.hypot(w.x - fx, w.y - fy) < 0.45) {
              app2.ui.open("wild", s2);
              return true;
            }
          }
        }
        return false;
      },
      demo(g2, st) {
        g2.done.wild_wildcraft = 1;
        g2.done.wild_falconry = 1;
        g2.unlockCache = null;
        g2.computeMods();
        const h = g2.buildings.find((b) => b.type === "hearth");
        if (!h) return;
        const put = (type) => {
          if (g2.buildings.some((b) => b.type === type)) return;
          for (let r = 4; r < 20; r++) for (let dy = r; dy >= -r; dy--) for (let dx = -r; dx <= r; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
            if (!g2.canPlace(type, h.x + dx, h.y + dy)) {
              const q = g2.place(type, h.x + dx, h.y + dy, 0, true);
              if (q.b) {
                q.b.build = 0;
                q.b.prio = 3;
                q.b.staff = B[type].workers;
              }
              return;
            }
          }
        };
        put("wild_lodge");
        put("wild_mews");
        g2.give({ berries: 120, fish: 80, meat: 60 });
        for (let i = 0; i < 2; i++) g2.second();
        for (const b of g2.buildings) if (b.type === "wild_lodge" || b.type === "wild_mews") b.staff = B[b.type].workers;
        survey(g2);
        const I = info(g2);
        for (const s2 of IDS2) {
          st.pop[s2] = Math.max(SPECIES[s2].floor + 3, I.nat[s2] * 0.9);
          st.tame[s2] = 55;
        }
        st.pop.deer = Math.max(14, st.pop.deer);
        st.pop.boar = Math.max(7, st.pop.boar);
        const hx = h.x + 1, hy = h.y + 1, far = (k) => Math.hypot(k % N2 - hx, Math.floor(k / N2) - hy);
        const taken = [];
        for (const s2 of IDS2) {
          const l = [...I.hab[SPECIES[s2].hab]].sort((a, b) => far(a) - far(b)), want = Math.min(4, Math.ceil(st.pop[s2] / 4)), mine = [];
          for (const k of l) {
            if (mine.length >= want) break;
            if (taken.every((q) => Math.hypot(k % N2 - q % N2, Math.floor(k / N2) - Math.floor(q / N2)) >= 3)) {
              mine.push(k);
              taken.push(k);
            }
          }
          st.herds[s2] = mine;
        }
        st.pol = { deer: "watch", otter: "feed", wolf: "watch", beaver: "feed" };
        rescore(g2, st);
        st.pals = [{ id: 1, kind: "hound", name: "Bramble", trait: "keen", at: 0, due: 0, hungry: 0 }];
        st.nextPal = 2;
        const wc = g2.buildings.find((b) => b.type === "woodcutter");
        if (wc) {
          st.pals.push({ id: 2, kind: "beaver", name: "Burdock", trait: "steady", at: wc.id, due: 0, hungry: 0 });
          st.nextPal = 3;
        }
        st.offers.otter = { name: "Pebble", trait: "thrifty" };
        st.legends = { stag: { step: 1, at: 0, favour: 1, told: 1, home: st.herds.deer[0] ?? pickHome(g2, st, "deer") } };
        g2.computeMods();
      }
    };
    ui_esc = (s2) => String(s2).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  }
});

// ../kindlemark-site-full/src/ext/works.js
function lacking(g2, cost) {
  const out = [];
  for (const k in cost) {
    const have2 = k === "food" ? foodStock(g2) : g2.stock(k);
    const keep2 = k === "food" ? Math.ceil(g2.foodRate()) : k === "water" ? Math.ceil(g2.foodRate()) : k === "wood" && g2.season() >= 2 ? Math.ceil(g2.pop || 0) : 0;
    if (have2 - keep2 < cost[k]) out.push([k, Math.ceil(cost[k] - Math.max(0, have2 - keep2))]);
  }
  return out;
}
function take(g2, cost) {
  if (lacking(g2, cost).length) return false;
  for (const k in cost) {
    if (k !== "food") {
      g2.pay({ [k]: cost[k] });
      continue;
    }
    let need = cost[k];
    for (const f of [...FOODS].sort((a, b) => g2.stock(b) - g2.stock(a))) {
      const n = Math.min(need, g2.stock(f));
      if (n > 0 && g2.pay({ [f]: n })) need -= n;
      if (need <= 0) break;
    }
  }
  return true;
}
function endPlan(st, season3) {
  const p = st.plan[season3];
  if (p && !p.repeat) st.plan[season3] = null;
}
function begin(g2, st, season3) {
  const p = st.plan[season3];
  if (!p || st.now || !unlockedFest(g2, p.id)) return;
  st.now = { id: p.id, season: season3, phase: "wait", left: 120, k: 0, supplied: false };
}
function advance(g2, st) {
  const n = st.now;
  if (!n) return;
  const f = FESTIVALS[n.id];
  if (n.phase === "wait") {
    if (take(g2, f.cost)) {
      n.phase = "prep";
      n.left = f.prep;
      g2.say(`Getting ready for the ${f.name}.`, "info");
      return;
    }
    if (--n.left <= 0) {
      st.now = null;
      endPlan(st, n.season);
      st.skipped = n.id;
      g2.say(`The ${f.name} was called off. There was not enough to spare.`, "info");
    }
    return;
  }
  if (--n.left > 0) return;
  if (n.phase === "prep") {
    n.supplied = take(g2, f.extra);
    n.k = strength(st, n.id) * (n.supplied ? EXTRA : 1);
    n.phase = "on";
    n.left = lastsFor(n.id, n.season);
    const fresh = !st.held[n.id];
    st.fame += 8 * n.k + (fresh ? 10 : 0);
    st.held[n.id] = (st.held[n.id] || 0) + 1;
    st.count++;
    st.skipped = null;
    for (const k in st.heat) if (k !== n.id) st.heat[k] = Math.max(0, st.heat[k] - 0.5);
    st.heat[n.id] = Math.min(3, (st.heat[n.id] || 0) + 1);
    g2.say(`The ${f.name} begins.${n.supplied ? " The tables are full." : ""}`, "good");
    g2.computeMods();
    return;
  }
  st.now = null;
  endPlan(st, n.season);
  g2.computeMods();
}
function plan(g2, st, season3, id) {
  if (!(season3 >= 0 && season3 < 4)) return "No such season.";
  if (id && !FESTIVALS[id]) return "No such festival.";
  if (id && !unlockedFest(g2, id)) return `Not yet. ${FESTIVALS[id].lock}.`;
  if (st.now?.season === season3 && st.now.phase === "wait") st.now = null;
  st.plan[season3] = id ? { id, repeat: st.plan[season3]?.repeat ?? true } : null;
  if (id && season3 === g2.season() && g2.seasonLeft() > 45) begin(g2, st, season3);
  return null;
}
function dedicate(g2, st, type, id) {
  const w = WORKS[type], p = w?.powers.find((q) => q.id === id);
  if (!p) return "No such dedication.";
  if (!finished(g2, type)) return `The ${w.name} is not finished.`;
  if (st.power[type] === id) return null;
  if (st.power[type]) {
    if (g2.coins < w.change) return `A new dedication costs ${w.change} coins.`;
    g2.coins -= w.change;
  }
  st.power[type] = id;
  g2.computeMods();
  g2.say(`The ${w.name} is dedicated: ${p.name.toLowerCase()}.`, "great");
  return null;
}
function powerButtons(ui, g2, st, t2) {
  const w = WORKS[t2], cur = st.power[t2];
  return `<div class="menu">${w.powers.map((p) => `<button class="${cur === p.id ? "on" : ""}" style="text-align:left" data-a="x-works" data-v="dedicate:${t2}:${p.id}" ${cur && cur !== p.id && g2.coins < w.change ? "disabled" : ""}><b>${p.name}</b>${cur === p.id ? " (chosen)" : ""}<br>${p.desc}</button>`).join("")}</div><small class="mute">${cur ? `Choosing another costs ${ui.kit.num(w.change)} coins.` : `The first choice is free. Changing it later costs ${ui.kit.num(w.change)} coins.`}</small>`;
}
function workCard(ui, g2, st, t2) {
  const w = WORKS[t2], { bar: bar2, num: num3 } = ui.kit, b = g2.buildings.find((x) => x.type === t2), n = w.stages.length, open2 = g2.unlocked(t2);
  let h = `<div class="row" style="gap:8px">${ui.bi(t2).replace('alt=""', 'alt="" style="width:52px;height:52px"')}<div><h3>${w.name}</h3><span class="mute">${ERAS[w.era].name}</span></div></div>`;
  const list = w.powers.map((p) => `<span class="mute"><b>${p.name}</b>: ${p.desc}</span>`).join("");
  if (!b) {
    const ruin = st.ruins[t2];
    h += standing(g2).length >= LIMIT ? `<span class="warn">You already have ${LIMIT}. Remove one to build this.</span>` : !open2 ? `<span class="mute">Research ${w.name} in the ${ERAS[w.era].name}.</span>` : `<span>Ready to build, under Town. ${ui.cost(w.cost)}</span>${ruin ? `<span class="good">${ruin} of ${n} stages are remembered.</span>` : ""}`;
    return `<div class="card">${h}${list}</div>`;
  }
  const s2 = b.stage || 0;
  if (b.build > 0) return `<div class="card">${h}<span>Laying foundations: ${Math.ceil(b.build)} s</span>${list}</div>`;
  if (s2 < n) {
    const need = w.stages[s2], total = Object.values(need).reduce((a, v) => a + v, 0), got = Object.keys(need).reduce((a, k) => a + Math.min(need[k], b.s[k] || 0), 0);
    h += `<span>Stage ${s2 + 1} of ${n}</span>${bar2((s2 + got / total) / n)}<span>Still missing: ${Object.keys(need).filter((k) => (b.s[k] || 0) < need[k]).map((k) => `<span style="white-space:nowrap">${ui.gi(k)} ${num3(Math.ceil(need[k] - (b.s[k] || 0)))} ${GOODS[k].name.toLowerCase()} <span class="mute">(${num3(g2.stock(k))} in store)</span></span>`).join(", ") || "nothing"}</span>` + (!b.staff ? `<span class="bad">${b.prio === 0 ? "Paused. Select it on the map and give it a priority." : "No workers free, so nothing is being fetched."}</span>` : "") + list;
    return `<div class="card">${h}</div>`;
  }
  return `<div class="card">${h}${st.power[t2] ? "" : '<span class="warn">Finished. Choose its dedication.</span>'}${powerButtons(ui, g2, st, t2)}</div>`;
}
function seasonCard(ui, g2, st, s2) {
  const { bar: bar2, btn: btn2 } = ui.kit, p = st.plan[s2], f = p && FESTIVALS[p.id], n = st.now?.season === s2 ? st.now : null;
  const opts = `<option value="">Nothing planned</option>${Object.keys(FESTIVALS).filter((id) => unlockedFest(g2, id)).map((id) => `<option value="${id}" ${p?.id === id ? "selected" : ""}>${FESTIVALS[id].name}</option>`).join("")}`;
  let h = `<h3>${SEASONS[s2]}${g2.season() === s2 ? ' <span class="mute">(now)</span>' : ""}</h3><select data-c="x-works" data-v="plan:${s2}">${opts}</select>`;
  if (!f) return `<div class="card">${h}<span class="mute">No festival. Pick one above.</span></div>`;
  h += `<span><b>${f.gives}</b></span><span>Costs ${goodList(ui, f.cost)}</span><span class="mute">Better with ${goodList(ui, f.extra)}</span><span class="mute">${f.prep} s to prepare, lasts ${lastsFor(p.id, s2)} s${f.home === s2 ? " (its own season)" : ""}</span><span class="${strength(st, p.id) < 1 ? "warn" : "good"}">${n?.phase === "on" ? "Next time" : "Strength"} ${Math.round(strength(st, p.id) * 100)}%</span>`;
  if (n?.phase === "wait") {
    const l = lacking(g2, f.cost);
    h += `<span class="bad">Waiting for ${l.map(([k, v]) => `${v} more ${k === "food" ? "food" : GOODS[k].name.toLowerCase()}`).join(", ") || "a moment"}. Called off in ${n.left} s.</span>`;
  } else if (n?.phase === "prep") h += `<span>Preparing, ${n.left} s</span>${bar2(1 - n.left / f.prep)}`;
  else if (n?.phase === "on") h += `<span class="good">Under way at ${Math.round(n.k * 100)}%${n.supplied ? ", well supplied" : ""}. ${n.left} s left</span>${bar2(n.left / lastsFor(p.id, s2))}`;
  h += btn2("x-works", `repeat:${s2}`, p.repeat ? "Every year: on" : "Every year: off", p.repeat ? "on" : "");
  return `<div class="card">${h}</div>`;
}
function panel(ui, g2, st) {
  const { bar: bar2, num: num3 } = ui.kit, r = renown(g2, st), have2 = standing(g2).length;
  const rows = Object.keys(FESTIVALS).map((id) => {
    const f = FESTIVALS[id], open2 = unlockedFest(g2, id);
    return `<tr><td style="text-align:left">${open2 ? `<b>${f.name}</b>` : `<span class="mute">${f.name}</span>`}</td><td style="text-align:left">${f.gives}</td><td>${goodList(ui, f.cost)}</td><td>${SEASONS[f.home]}</td><td style="text-align:left">${open2 ? `${Math.round(strength(st, id) * 100)}%` : `<span class="mute">${f.lock}</span>`}</td></tr>`;
  }).join("");
  return `<div class="two"><div><h3>Renown ${num3(r)}</h3>${bar2(r / 300)}<p class="mute">Settlers arrive ${Math.round(renownImmig(r) * 100)}% faster and new contracts pay ${Math.round(renownContract(r) * 100)}% more.</p></div><div><p class="mute">Each dedicated great work is worth 25 renown. Festivals add more, most when well supplied or new, and that part fades by a tenth each season (now ${num3(st.fame)}).</p></div></div><h3 style="margin-top:14px">Festival calendar</h3><p class="mute">One festival a season. Holding the same one again wears it thin: 35% weaker each time, never below 25%. Every other festival you hold wins half of that back. Extra supplies make it half as strong again.</p><div class="cards" style="margin:8px 0">${[0, 1, 2, 3].map((s2) => seasonCard(ui, g2, st, s2)).join("")}</div><h3 style="margin-top:16px">Great works (${have2} of ${LIMIT})</h3><p class="mute">${have2 ? STAGE_SECS_NOTE : `Nothing raised yet. Research a great work, then place it from Town on the build shelf. ${STAGE_SECS_NOTE} There are seven and you can own ${LIMIT}, so choose with care.`}</p><div class="cards" style="margin:8px 0 18px">${WORK_IDS.filter((t2) => WORKS[t2].era <= g2.era + 1 || g2.buildings.some((b) => b.type === t2)).map((t2) => workCard(ui, g2, st, t2)).join("")}</div><h3>All festivals</h3><table><thead><tr><th style="text-align:left">Festival</th><th style="text-align:left">Gives</th><th>Costs</th><th>Its season</th><th style="text-align:left">Strength</th></tr></thead><tbody>${rows}</tbody></table><p class="mute">A festival never takes the last minute of food or water, or the winter firewood.</p>`;
}
function demo2(g2, st) {
  const [hx, hy] = (() => {
    const h = g2.buildings.find((b) => b.type === "hearth");
    return h ? [h.x, h.y] : [MAP / 2, MAP / 2];
  })();
  g2.era = Math.max(g2.era, 3);
  g2.unlockCache = null;
  for (const t2 of WORK_IDS.slice(0, 4)) g2.done[WORKS[t2].tech] = 1;
  g2.coins = Math.max(g2.coins, 6e3);
  const put = (type, stage) => {
    for (let r = 3; r < 26; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
      const x = hx + dx, y = hy + dy;
      if (g2.canPlace(type, x, y)) continue;
      const { b } = g2.place(type, x, y, 0, true);
      if (!b) continue;
      b.build = 0;
      b.stage = stage;
      b.prio = stage >= 3 ? 0 : 2;
      b.st = stage >= 3 ? "done" : "gather";
      return b;
    }
    return null;
  };
  put("gw_stones", 3);
  put("gw_granary", 3);
  put("gw_theatre", 2);
  const c = put("gw_colossus", 1);
  if (c) c.s = { bronze: 30, planks: 45 };
  st.power.gw_stones = "sun";
  st.fame = 70;
  st.held = { seed: 1, fires: 1 };
  st.heat = { seed: 0.5 };
  st.count = 2;
  const s2 = g2.season();
  st.plan = [0, 1, 2, 3].map((i) => ({ id: ["seed", "fires", "harvest", "lantern"][i], repeat: true }));
  st.now = { id: st.plan[s2].id, season: s2, phase: "on", left: 110, k: 1.5, supplied: true };
  g2.computeMods();
  g2.touch();
}
var LIMIT, STAGE_SECS_NOTE, work, P, WORKS, WORK_IDS, isWork, F, FESTIVALS, EXTRA, standing, isDone, finished, doneCount, powerOf, dedicated, renown, renownImmig, renownContract, strength, unlockedFest, lastsFor, foodStock, buildings, techs, unfinished, raised, hasAny, st_, goals, masonPrice, events, goodList, works_default;
var init_works = __esm({
  "../kindlemark-site-full/src/ext/works.js"() {
    init_data();
    LIMIT = 4;
    STAGE_SECS_NOTE = "Carriers gather each stage by themselves. It needs four workers until it is finished.";
    work = (name, era, o) => ({ name, era, ...o });
    P = (id, name, desc, fx) => ({ id, name, desc, fx });
    WORKS = {
      gw_stones: work("Standing Stones", 0, {
        tech: "gw_t_stones",
        techCost: 60,
        req: ["stonework"],
        change: 150,
        cost: { wood: 20, stone: 12 },
        stages: [{ stone: 30 }, { stone: 40, wood: 30 }, { stone: 30, berries: 40 }],
        desc: "A ring of tall stones that marks the turn of the sun.",
        powers: [P("sun", "Sun alignment", "Farms and foragers +25%", { farm: 0.25, forage: 0.25 }), P("moot", "Meeting ring", "One more edict, happiness +3", { slots: 1, happy: 3 }), P("tally", "Counting stones", "Knowledge +30%", { know: 0.3 })]
      }),
      gw_granary: work("Long Granary", 1, {
        tech: "gw_t_granary",
        techCost: 260,
        req: ["clayage"],
        change: 500,
        cost: { wood: 40, stone: 30 },
        stages: [{ wood: 70, stone: 50 }, { planks: 50, clay: 40 }, { wheat: 100, pottery: 15 }],
        desc: "A great raised barn, long as a street.",
        powers: [P("bins", "Deep bins", "People eat and drink 25% less", { eat: -0.25 }), P("seed", "Seed vault", "Farms +15%, and they keep growing in winter", { farm: 0.15, winterfarm: 0.4 }), P("doors", "Open doors", "Settlers arrive 80% faster, happiness +4", { immig: 0.8, happy: 4 })]
      }),
      gw_colossus: work("Bronze Colossus", 2, {
        tech: "gw_t_colossus",
        techCost: 1100,
        req: ["bronzeage"],
        change: 1500,
        cost: { stone: 60, clay: 20 },
        stages: [{ stone: 150, clay: 50 }, { bronze: 50, planks: 60 }, { bronze: 70, paper: 30 }],
        desc: "A giant of bronze holding a fire up to the road.",
        powers: [P("watch", "The Watcher", "Trade prices 30% better, taxes +15%", { trade: 0.3, tax: 0.15 }), P("smith", "The Smith", "All work +12%, mines and quarries +25%", { prod: 0.12, mine: 0.25 })]
      }),
      gw_theatre: work("Great Theatre", 3, {
        tech: "gw_t_theatre",
        techCost: 5e3,
        req: ["ironage"],
        change: 4e3,
        cost: { bricks: 40, stone: 80 },
        stages: [{ bricks: 100, stone: 120 }, { planks: 120, clothes: 30 }, { iron: 40, paper: 80, beer: 50 }],
        desc: "Tiered seats, a painted stage and the whole city talking.",
        powers: [P("comedy", "Comedies", "Happiness +12", { happy: 12 }), P("histories", "Histories", "Knowledge +35%, the city works 4 more hours while you are away", { know: 0.35, away: 4 }), P("boxes", "Box seats", "Taxes +35%", { tax: 0.35 })]
      }),
      gw_clock: work("Clock Tower", 4, {
        tech: "gw_t_clock",
        techCost: 19e3,
        req: ["steamage"],
        change: 12e3,
        cost: { bricks: 80, iron: 30 },
        stages: [{ bricks: 220, iron: 70 }, { steel: 80, glass: 50 }, { bronze: 90, steel: 60, glass: 40 }],
        desc: "Four faces and one bell. Everybody finally agrees what time it is.",
        powers: [P("shifts", "Punctual shifts", "All work +18%", { prod: 0.18 }), P("timetable", "Timetables", "Carriers 35% faster and carry more", { speed: 0.35, carry: 0.5 }), P("evenings", "Closing bell", "Happiness +8, settlers arrive 50% faster", { happy: 8, immig: 0.5 })]
      }),
      gw_fair: work("World’s Fair", 5, {
        tech: "gw_t_fair",
        techCost: 9e4,
        req: ["sparkage"],
        change: 4e4,
        cost: { steel: 40, glass: 40 },
        stages: [{ steel: 140, bricks: 220 }, { glass: 140, wire: 90 }, { machines: 40, clothes: 120, paper: 120 }],
        desc: "A glass hall, a great wheel and visitors from every shore.",
        powers: [P("engines", "Hall of engines", "All work +25%", { prod: 0.25 }), P("nations", "Pavilion of nations", "Trade 40% better, voyages 40% faster, outposts send 30% more", { trade: 0.4, ship: 0.4, stream: 0.3 }), P("lamps", "Lamp parade", "Happiness +10, settlers arrive twice as fast", { happy: 10, immig: 1 })]
      }),
      gw_garden: work("Star Garden", 6, {
        tech: "gw_t_garden",
        techCost: 42e4,
        req: ["starage"],
        change: 15e4,
        cost: { steel: 100, glass: 100 },
        stages: [{ steel: 260, glass: 200 }, { wire: 220, machines: 60 }, { machines: 90, wire: 180, clothes: 200 }],
        desc: "Glass blossoms that hold starlight through the night.",
        powers: [P("bloom", "Everbloom", "Homes burn 60% less wood, happiness +10", { warm: -0.6, happy: 10 }), P("charts", "Star charts", "Knowledge +60%, voyages 50% faster", { know: 0.6, ship: 0.5 })]
      })
    };
    WORK_IDS = Object.keys(WORKS);
    isWork = (t2) => !!WORKS[t2];
    F = (name, home, o) => ({ name, home, ...o });
    FESTIVALS = {
      seed: F("Seed Fair", 0, { cost: { food: 16, wood: 10 }, extra: { water: 20 }, prep: 30, lasts: 80, fx: { farm: 0.25, forage: 0.25 }, gives: "Farms and foragers +25%", color: 7323466 }),
      fires: F("Midsummer Fires", 1, { cost: { wood: 30 }, extra: { food: 20 }, prep: 30, lasts: 80, fx: { happy: 10, immig: 0.6 }, gives: "Happiness +10, settlers arrive 60% faster", color: 15229740 }),
      harvest: F("Harvest Table", 2, { cost: { food: 40 }, extra: { beer: 12 }, prep: 45, lasts: 90, fx: { eat: -0.2, happy: 6 }, gives: "People eat 20% less, happiness +6", color: 14922300, lock: "Reach 20 people", open: (g2) => g2.peakPop >= 20 }),
      lantern: F("Lantern Night", 3, { cost: { wood: 20, pottery: 6 }, extra: { clothes: 8 }, prep: 45, lasts: 90, fx: { warm: -0.3, happy: 9 }, gives: "Homes burn 30% less wood, happiness +9", color: 16764762, lock: "Reach the Age of Clay", open: (g2) => g2.era >= 1 }),
      market: F("Goose Market", 1, { cost: { planks: 20, food: 20 }, extra: { pottery: 12 }, prep: 60, lasts: 90, fx: { trade: 0.25, tax: 0.35 }, gives: "Trade 25% better, taxes +35%", color: 3116938, lock: "Reach the Age of Bronze", open: (g2) => g2.era >= 2 }),
      vigil: F("Stone Vigil", 3, { cost: { food: 30, wood: 15 }, extra: { beer: 10 }, prep: 30, lasts: 90, fx: { know: 0.4 }, gives: "Knowledge +40%", color: 10467017, lock: "Finish the Standing Stones", open: (g2) => finished(g2, "gw_stones") }),
      masks: F("Feast of Masks", 0, { cost: { clothes: 16, beer: 24 }, extra: { paper: 16 }, prep: 60, lasts: 100, fx: { happy: 18, tax: 0.2 }, gives: "Happiness +18, taxes +20%", color: 13912170, lock: "Finish the Great Theatre", open: (g2) => finished(g2, "gw_theatre") }),
      founders: F("Founders’ Parade", 2, { cost: { food: 50, planks: 25 }, extra: { clothes: 12 }, prep: 60, lasts: 100, fx: { prod: 0.15, happy: 5 }, gives: "All work +15%, happiness +5", color: 3960772, lock: "Finish two great works", open: (g2) => doneCount(g2) >= 2 })
    };
    EXTRA = 1.5;
    standing = (g2) => g2.buildings.filter((b) => isWork(b.type));
    isDone = (b) => (b.stage || 0) >= WORKS[b.type].stages.length;
    finished = (g2, t2) => g2.buildings.some((b) => b.type === t2 && b.build <= 0 && isDone(b));
    doneCount = (g2) => g2.buildings.filter((b) => isWork(b.type) && b.build <= 0 && isDone(b)).length;
    powerOf = (st, t2) => WORKS[t2].powers.find((p) => p.id === st.power[t2]) || null;
    dedicated = (g2, st) => standing(g2).filter((b) => b.build <= 0 && isDone(b) && powerOf(st, b.type));
    renown = (g2, st) => Math.round(st.fame + 25 * dedicated(g2, st).length);
    renownImmig = (n) => Math.min(1, n / 300);
    renownContract = (n) => Math.min(0.5, n / 400);
    strength = (st, id) => Math.max(0.25, 1 - 0.35 * (st.heat[id] || 0));
    unlockedFest = (g2, id) => !FESTIVALS[id].open || FESTIVALS[id].open(g2);
    lastsFor = (id, season3) => Math.round(FESTIVALS[id].lasts * (FESTIVALS[id].home === season3 ? 1.5 : 1));
    foodStock = (g2) => FOODS.reduce((s2, f) => s2 + g2.stock(f), 0);
    buildings = {};
    techs = {};
    for (const id of WORK_IDS) {
      const w = WORKS[id];
      buildings[id] = { name: w.name, cat: "town", w: 3, h: 3, cost: w.cost, time: 12 + w.era * 4, unique: true, workers: 4, carriers: 6, range: 40, stages: w.stages, desc: `${w.desc} Built in three stages. You can own ${LIMIT} great works.` };
      techs[w.tech] = { era: w.era, name: w.name, cost: w.techCost, req: w.req, unlock: [id], desc: `A great work: ${w.desc}` };
    }
    unfinished = (g2) => g2.buildings.find((b) => isWork(b.type) && b.build <= 0 && !isDone(b));
    raised = (g2) => standing(g2).reduce((s2, b) => s2 + (b.stage || 0), 0);
    hasAny = (g2) => standing(g2).length > 0;
    st_ = (g2) => g2.x.works;
    goals = [
      { id: "gw_g_fest", text: "Hold a festival", hint: "Open Works (H) and plan one for a season.", give: { berries: 30 }, when: (g2) => g2.peakPop >= 12, test: (g2) => [Math.min(1, st_(g2)?.count || 0), 1] },
      { id: "gw_g_raise", text: "Raise the first stage of a great work", give: { stone: 30 }, when: (g2) => WORK_IDS.some((t2) => g2.unlocked(t2)), test: (g2) => [Math.min(1, raised(g2)), 1] },
      { id: "gw_g_done", text: "Finish a great work and dedicate it", give: { coins: 150 }, when: hasAny, test: (g2) => [Math.min(1, dedicated(g2, st_(g2)).length), 1] },
      { id: "gw_g_four", text: "Hold 4 different festivals", give: { coins: 300 }, when: (g2) => g2.era >= 1, test: (g2) => [Math.min(4, Object.keys(st_(g2)?.held || {}).length), 4] },
      { id: "gw_g_renown", text: "Reach 100 renown", hint: "Vary your festivals and finish great works.", give: { coins: 600 }, when: (g2) => g2.era >= 2, test: (g2) => [Math.min(100, renown(g2, st_(g2))), 100] }
    ];
    masonPrice = (g2) => 30 * (g2.era + 1) * (g2.era + 1);
    events = [
      {
        id: "gw_mason",
        title: "A travelling mason",
        text: "She has raised bigger things than yours and offers a hand.",
        a: ["Hire her crew", "Coins for a quarter of the current stage"],
        b: ["Ask how it is done", "Knowledge worth a minute of study"],
        when: (g2) => !!unfinished(g2),
        do: (g2, w) => {
          if (w === "b") {
            g2.learn(Math.max(15, g2.kpRate));
            return null;
          }
          const b = unfinished(g2);
          if (!b) return "There is nothing left to build.";
          const price = masonPrice(g2);
          if (g2.coins < price) return `She asks ${price} coins.`;
          g2.coins -= price;
          const s2 = WORKS[b.type].stages[b.stage || 0];
          for (const k in s2) b.s[k] = Math.min(s2[k], (b.s[k] || 0) + Math.ceil(s2[k] / 4));
          g2.say(`The mason’s crew hauled a quarter of the stage for ${price} coins.`, "good");
          return null;
        }
      },
      {
        id: "gw_minstrels",
        title: "Minstrels at the gate",
        text: "They will sing about your city all the way down the road, for a meal.",
        a: ["Feed them", "Costs 20 food, +15 renown"],
        b: ["Just one song", "+8 happiness for 3 minutes"],
        do: (g2, w) => {
          if (w === "b") {
            g2.buff("A good song", { happy: 8 }, 180);
            return null;
          }
          if (!take(g2, { food: 20 })) return "There is not 20 food to spare.";
          st_(g2).fame += 15;
          g2.computeMods();
          return null;
        }
      },
      {
        id: "gw_rival",
        title: "A boast from over the hill",
        text: "The next town says their fair is the finest anyone has seen.",
        a: ["Send them gifts", "Coins spent, +25 renown"],
        b: ["Get on with it", "All work +10% for 3 minutes"],
        when: (g2) => (st_(g2)?.count || 0) >= 2,
        do: (g2, w) => {
          if (w === "b") {
            g2.buff("Something to prove", { prod: 0.1 }, 180);
            return null;
          }
          const price = masonPrice(g2);
          if (g2.coins < price) return `Fine gifts cost ${price} coins.`;
          g2.coins -= price;
          st_(g2).fame += 25;
          g2.computeMods();
          return null;
        }
      }
    ];
    goodList = (ui, o) => Object.keys(o).map((k) => `<span style="white-space:nowrap">${k === "food" ? "food" : ui.gi(k)} ${o[k]}</span>`).join(" ");
    works_default = {
      id: "works",
      name: "Great Works",
      blurb: "Raise great monuments and fill the year with festivals.",
      content: { buildings, techs, goals, events },
      init: () => ({ power: {}, ruins: {}, plan: [null, null, null, null], now: null, heat: {}, held: {}, fame: 0, count: 0, skipped: null, at: -1 }),
      loaded(g2, st) {
        if (st.now && !FESTIVALS[st.now.id]) st.now = null;
        st.plan = [0, 1, 2, 3].map((i) => st.plan?.[i] && FESTIVALS[st.plan[i].id] ? st.plan[i] : null);
      },
      second(g2, st) {
        if (st.at === g2.time) return;
        st.at = g2.time;
        advance(g2, st);
        if (!g2.contracts.length) return;
        const bonus = renownContract(renown(g2, st));
        for (const c of g2.contracts) if (!c.famed) {
          c.famed = 1;
          c.coins = Math.round(c.coins * (1 + bonus));
        }
      },
      season(g2, st, s2) {
        st.fame *= 0.9;
        if (st.now?.phase === "wait") {
          endPlan(st, st.now.season);
          st.now = null;
        }
        begin(g2, st, s2);
        g2.computeMods();
      },
      mods(g2, st, add) {
        if (!g2.buildings) return;
        for (const b of dedicated(g2, st)) add(powerOf(st, b.type).fx);
        const n = st.now;
        if (n?.phase === "on") {
          const fx = FESTIVALS[n.id].fx, o = {};
          for (const k in fx) o[k] = fx[k] * n.k;
          add(o);
        }
        add({ immig: renownImmig(renown(g2, st)) });
      },
      canPlace(g2, st, type, x, y, w, h, ignore) {
        if (!isWork(type) || ignore) return null;
        return standing(g2).length >= LIMIT ? `A city can only hold ${LIMIT} great works.` : null;
      },
      on(g2, st, type, b) {
        if (!b || !isWork(b.type)) return;
        if (type === "place") {
          const r = st.ruins[b.type];
          if (r && !b.stage) {
            b.stage = r;
            if (isDone(b)) b.prio = 0;
          }
          delete st.ruins[b.type];
        }
        if (type === "remove") {
          if (b.stage) st.ruins[b.type] = b.stage;
        }
        if (type === "finished") b.prio = 0;
        if (["place", "remove", "built", "finished"].includes(type)) g2.computeMods();
      },
      explain(g2, st, b) {
        if (!isWork(b.type) || !isDone(b)) return null;
        const p = powerOf(st, b.type);
        return p ? ["ok", `Dedicated to ${p.name.toLowerCase()}: ${p.desc.toLowerCase()}.`] : ["warn", "Finished. Choose how to dedicate it, below."];
      },
      inspect(ui, g2, st, b) {
        if (!isWork(b.type)) return "";
        if (isDone(b)) return `<section><h3>Dedication</h3>${powerButtons(ui, g2, st, b.type)}</section>`;
        return `<section><h3>When finished</h3>${WORKS[b.type].powers.map((p) => `<p><b>${p.name}</b>: ${p.desc}</p>`).join("")}<p class="mute">Stages raised stay remembered if you remove it.</p></section>`;
      },
      advice(g2, st, add) {
        for (const b of standing(g2)) if (b.build <= 0 && isDone(b) && !powerOf(st, b.type)) add(2, `The ${WORKS[b.type].name} is waiting to be dedicated`, b.id);
        if (st.now?.phase === "wait") add(1, `Not enough to spare yet for the ${FESTIVALS[st.now.id].name}`);
      },
      book: {
        label: "Works",
        key: "H",
        title: "Great works and festivals",
        dot: (g2, st) => standing(g2).some((b) => b.build <= 0 && isDone(b) && !powerOf(st, b.type)) || st.now?.phase === "wait",
        html: panel
      },
      actions: {
        dedicate: (app2, g2, st, t2, id) => dedicate(g2, st, t2, id),
        repeat: (app2, g2, st, s2) => {
          const p = st.plan[+s2];
          if (p) p.repeat = !p.repeat;
          return null;
        }
      },
      change(app2, g2, st, key, el) {
        el.blur?.();
        const [what, s2] = key.split(":");
        if (what !== "plan") return;
        const err = plan(g2, st, +s2, el.value);
        if (err) app2.ui.toast(err, "bad");
      },
      demo: demo2
    };
  }
});

// ../kindlemark-site-full/src/ext/trials.js
function dailySpec(r, l, date) {
  const row = DAILY[r], gold = row[3 + l] || 20;
  return {
    id: `daily:${date}`,
    name: `Trial of ${date}`,
    icon: "sun",
    land: LANDS2[l],
    seed: 1e3 + r * 10 + l,
    twists: [row[0], row[1]],
    aim: { pop: row[2] },
    medals: [gold, Math.ceil(gold * 1.4), Math.ceil(gold * 2.2)],
    text: "Two rules picked by the date, the same for everyone today.",
    stock: { wood: 100, berries: 60, water: 40 },
    date
  };
}
function daily(date) {
  let h = 2166136261;
  for (const c of date) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  return dailySpec(h % DAILY.length, (h >>> 8) % 4, date);
}
function record() {
  if (hasStore()) try {
    return { m: {}, purse: 0, ...JSON.parse(localStorage.getItem("km-medals") || "{}") };
  } catch {
  }
  return { m: { ...memory.m }, purse: memory.purse };
}
function keep(r) {
  memory = r;
  if (hasStore()) try {
    localStorage.setItem("km-medals", JSON.stringify(r));
  } catch {
  }
}
function award(g2, st, tier) {
  const r = record(), have2 = best(g2, st.trial);
  if (tier <= have2) return 0;
  let pay = 0;
  for (let i = have2 + 1; i <= tier; i++) pay += EMBERS[i];
  r.m[st.trial] = tier;
  r.purse += pay;
  keep(r);
  (g2.legacy.medals ||= {})[st.trial] = tier;
  return pay;
}
function nextMedal(sp, secs) {
  const t2 = tierFor(sp, secs);
  return t2 ? { name: MEDAL[t2], left: sp.medals[3 - t2] * 60 - secs } : null;
}
function rig(g2, st) {
  if (!st.trial) return;
  if (has2(st, "winters")) g2.season = () => Math.floor(g2.time / SEASON) % 4 ? 3 : 0;
  g2.embersNow = () => 0;
  g2.nextLegacy = () => ({ perks: {}, embers: 0, total: 0, cities: 0, moon: false, ...structuredClone(st.kept || {}), medals: { ...st.kept?.medals, ...g2.legacy.medals } });
  const i = GOALS.findIndex((q) => q.id === "trial_half");
  if (i > 1) {
    const mine = GOALS.filter((q) => q.ext === "trials");
    for (const q of mine) GOALS.splice(GOALS.indexOf(q), 1);
    GOALS.splice(1, 0, ...mine);
  }
}
function begin2(g2, st, hearth) {
  const sp = specOf(st.trial);
  st.set = true;
  st.t0 = g2.time;
  for (const k in sp.stock || {}) hearth.s[k] = Math.max(hearth.s[k] || 0, sp.stock[k]);
  if (sp.coins) g2.coins = sp.coins;
  if (sp.orders) Object.assign(g2.orders, structuredClone(sp.orders));
  st.post = raise(g2, hearth, 1);
  g2.say(`${sp.name}. ${sp.twists.map((k) => TWISTS[k].say).join(" ")}`, "great", hearth.id);
}
function raise(g2, near, w, not = null) {
  const [cx, cy] = g2.center(near);
  for (let r = 3; r < 14; r++) for (const [dx, dy] of [[-r, 0], [r, 0], [-r, r], [r, r], [0, r], [-r, -r], [r, -r], [0, -r]]) {
    const x = Math.round(cx + dx - w / 2), y = Math.round(cy + dy - 0.5);
    if (clearAt(g2, x, y, w) && !(not && Math.hypot(x - not[0], (y - not[1]) * 1.6) < 4)) return [x, y, w];
  }
  return null;
}
function groves(g2) {
  const C2 = N3 / 2, spots = [[C2 - 8, C2 - 4], [C2 + 7, C2 + 5]];
  for (let y = 0; y < N3; y++) for (let x = 0; x < N3; x++) {
    const k = y * N3 + x, in_ = spots.some(([a, b]) => Math.hypot(x - a, y - b) < 2.6);
    if (in_) {
      if (g2.terrain[k] !== T4.WATER) g2.setTerrain(k, T4.FOREST);
    } else if (g2.terrain[k] === T4.FOREST) g2.setTerrain(k, T4.GRASS);
  }
  g2.mapVersion++;
}
function today(d = /* @__PURE__ */ new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function card2(ui, g2, sp, blocked) {
  const { btn: btn2, esc: esc2 } = ui.kit, t2 = best(g2, sp.id);
  return `<div class="card"><h3>${medalIcon(t2)} ${esc2(sp.name)}</h3><span class="mute">${LANDS[sp.land].name}. ${sp.text}</span>${sp.twists.map((k) => `<span class="warn">${TWISTS[k].say}</span>`).join("")}<span><b>${aimText(sp)}</b></span><span>${times(sp)}</span>${btn2("x-trials", `start:${sp.id}`, t2 ? "Play it again" : "Start this trial", t2 ? "" : "go", blocked ? "disabled" : "")}</div>`;
}
function status2(ui, g2, st) {
  const sp = specOf(st.trial), { bar: bar2, btn: btn2, esc: esc2 } = ui.kit, secs = elapsed(g2, st), now = st.done ? st.done.tier : tierFor(sp, secs);
  const goals2 = progress(g2, sp).map(([v, n, l]) => `<div class="goal">${Math.min(v, n).toLocaleString("en-US")} of ${n.toLocaleString("en-US")} ${l}${bar2(st.done ? 1 : v / n, "m")}</div>`).join("");
  const rows = [3, 2, 1].map((t2) => {
    const lim = sp.medals[3 - t2] * 60;
    const s2 = st.done ? st.done.tier >= t2 ? '<span class="good">earned</span>' : '<span class="mute">missed</span>' : secs <= lim ? `<span class="good">${clock2(lim - secs)} left</span>` : '<span class="mute">passed</span>';
    return `<tr><td>${medalIcon(t2, 17)} ${MEDAL[t2]}</td><td>${clock2(lim)}</td><td>${s2}</td></tr>`;
  }).join("");
  const head2 = st.done ? `Finished in ${clock2(st.done.t)}: ${MEDAL[now].toLowerCase()}` : st.t0 === null ? "Light the hearth to start the clock" : `${clock2(secs)} on the clock`;
  return `<div class="two"><div class="menu"><h3>${esc2(sp.name)}</h3>${sp.twists.map((k) => `<span class="warn">${TWISTS[k].say}</span>`).join("")}<span class="mute">${sp.text}</span>${goals2}</div><div class="menu"><h3>${head2}</h3><table><thead><tr><th>Medal</th><th>Within</th><th></th></tr></thead><tbody>${rows}</tbody></table>${st.post ? btn2("x-trials", "post", "Ask the herald to stand somewhere else") : ""}<span class="mute">Time is city time, so faster speeds do not change your medal. A trial city earns no embers of its own.</span></div></div>`;
}
function halve(g2) {
  const homes = g2.buildings.filter((b) => B2[b.type].house), cap = (b) => Math.ceil(B2[b.type].house.cap / 2);
  let spare = 0;
  for (const b of homes) if (b.n > cap(b)) {
    spare += b.n - cap(b);
    b.n = cap(b);
  }
  for (const b of homes) {
    if (!spare) break;
    if (b.build <= 0) {
      const n = Math.min(spare, cap(b) - b.n);
      if (n > 0) {
        b.n += n;
        spare -= n;
      }
    }
  }
  g2.pop = homes.reduce((a, b) => a + b.n, 0);
  g2.beds = homes.reduce((a, b) => a + (b.build > 0 ? b.n : cap(b)), 0);
}
var N3, T4, B2, TECHS2, FOODS2, EMBERS, MEDAL, OTHERS, GATHER, TWISTS, nb2, TIER, AIMS, clay, TRIALS, DAILY, LANDS2, specOf, memory, hasStore, best, spec, elapsed, tierFor, progress, share, clock2, statusLine, twistsOf, has2, clearAt, onPatch, active, goal, within, content2, TINT, medalIcon, times, aimText, trials_default;
var init_trials = __esm({
  "../kindlemark-site-full/src/ext/trials.js"() {
    init_data();
    ({ MAP: N3, T: T4, BUILDINGS: B2, TECHS: TECHS2, FOODS: FOODS2 } = data_exports);
    EMBERS = [0, 1, 1, 2];
    MEDAL = ["No medal", "Bronze", "Silver", "Gold"];
    OTHERS = ["rails", "deep", "neighbours", "wild", "works", "folk", "street", "skies", "digs"];
    GATHER = ["forager", "fishery", "farm", "woodcutter", "forester", "quarry", "claypit", "coppermine", "tinmine", "ironmine", "coalmine"];
    TWISTS = {
      winters: { say: "Three winters a year: spring, then winter, winter, winter." },
      fewtrees: { say: "Two small groves are all the woodland there is. Foresters can plant more." },
      halfbeds: { say: "Homes hold half as many. In return happiness is +25 and all work is 15% faster.", fx: { happy: 25, prod: 0.15 } },
      paper: { say: "Nobody pays tax and there is no trading post. Places of learning work 50% faster.", fx: { tax: -1 }, ban: { tradepost: "This kingdom deals in paper, not coin." }, rate: (g2, b) => B2[b.type].kp ? [1.5, "Paper Kingdom"] : null },
      coin: { say: "Nothing grows or digs here: no gatherers or mines. Buy what you need at a trading post. Homes pay twenty-four times the tax, and people need jobs.", fx: { tax: 23 }, ban: Object.fromEntries(GATHER.map((k) => [k, "Nothing grows here. Buy it at a trading post."])) },
      quiet: { say: "Noisy workshops are forbidden. What you cannot make quietly you must have brought or bought.", banDef: (d) => d.noise ? "Too loud for the Quiet Town." : null },
      onehearth: { say: "No storehouses or markets. The hearth is the only store.", ban: { storehouse: "One hearth, one store.", market: "One hearth, one store.", dronehub: "One hearth, one store." } },
      eager: { say: "Word travels: settlers arrive three times as fast, and everyone eats and drinks 25% more.", fx: { immig: 2, eat: 0.25 } },
      giants: { say: "These are giants. They eat and drink three times as much, and work 50% faster.", fx: { eat: 2, prod: 0.5 } },
      sparks: { say: "You begin in the Age of Sparks with full crates and an empty map." },
      cramped: { say: "Room for thirty buildings and no more. Upgrade what you have.", limit: 30 }
    };
    nb2 = (g2, f) => g2.buildings.filter((b) => b.build <= 0 && f(b)).length;
    TIER = { cottage: 1, townhouse: 2, apartment: 3, dome: 4 };
    AIMS = {
      pop: { label: "people", now: (g2) => g2.pop || 0 },
      know: { label: "knowledge learned", now: (g2) => Math.floor(g2.kpTotal) },
      coins: { label: "coins in the chest", now: (g2) => Math.floor(g2.coins) },
      cottages: { label: "cottages or better", now: (g2) => nb2(g2, (b) => TIER[b.type] >= 1) },
      happy: { label: "% happiness", now: (g2) => g2.pop ? Math.round(g2.happy) : 0 },
      wire: { label: "wire made", now: (g2) => Math.floor(g2.made.wire || 0) }
    };
    clay = ["paths", "stonework", "storage", "stonetools", "clayage"];
    TRIALS = [
      {
        id: "longwinter",
        name: "The Long Winter",
        icon: "snow",
        land: "north",
        seed: 4411,
        twists: ["winters"],
        aim: { pop: 40 },
        medals: [15, 21, 34],
        text: "Stock wood before you grow. Fish and forage carry you; wheat barely does.",
        stock: { wood: 60, berries: 30 }
      },
      {
        id: "twotrees",
        name: "Island of Two Trees",
        icon: "tree",
        land: "lakes",
        seed: 2207,
        twists: ["fewtrees"],
        aim: { pop: 50 },
        medals: [13, 18, 28],
        text: "Every plank is a choice: a tent now, or a forester for later.",
        techs: ["forestry"],
        stock: { wood: 120 }
      },
      {
        id: "nosleep",
        name: "Nobody Sleeps",
        icon: "owl",
        land: "valley",
        seed: 9031,
        twists: ["halfbeds"],
        aim: { pop: 50 },
        medals: [17, 24, 38],
        text: "Merry, tireless and very short of beds. You will need twice the tents.",
        stock: { wood: 60 }
      },
      {
        id: "paper",
        name: "Paper Kingdom",
        icon: "book",
        land: "valley",
        seed: 3178,
        twists: ["paper"],
        aim: { know: 2500 },
        medals: [21, 29, 45],
        text: "Only what you learn counts. Every story circle also eats berries.",
        stock: { berries: 40, wood: 40 }
      },
      {
        id: "coin",
        name: "Coin and Nothing Else",
        icon: "coin",
        land: "highland",
        seed: 5520,
        twists: ["coin"],
        aim: { coins: 3e3 },
        medals: [29, 40, 60],
        text: "More people pay more tax and eat more bought bread. Set your standing orders with care.",
        techs: [...clay, "farming", "wells", "trade"],
        era: 1,
        coins: 900,
        stock: { wood: 90, stone: 40, planks: 40, berries: 80, water: 40 },
        orders: { berries: { mode: "buy", at: 60 }, wood: { mode: "buy", at: 40 }, stone: { mode: "buy", at: 20 } }
      },
      {
        id: "quiet",
        name: "The Quiet Town",
        icon: "ear",
        land: "valley",
        seed: 7741,
        twists: ["quiet"],
        aim: { cottages: 6, happy: 65 },
        medals: [7, 11, 20],
        text: "No sawmill. Spend your planks well: every cottage needs ten, and more can only be bought dear.",
        techs: [...clay, "pottery", "cottages", "gardens", "wells", "trade"],
        era: 1,
        stock: { planks: 70, wood: 40, stone: 30 }
      },
      {
        id: "onehearth",
        name: "One Hearth",
        icon: "fire",
        land: "valley",
        seed: 1290,
        twists: ["onehearth"],
        aim: { pop: 40 },
        medals: [13, 18, 28],
        text: "Homes must reach their food on their own. Build close, or go without.",
        stock: { wood: 60 }
      },
      {
        id: "friends",
        name: "Fast Friends",
        icon: "hands",
        land: "valley",
        seed: 6605,
        twists: ["eager"],
        aim: { pop: 200 },
        medals: [90, 115, 155],
        text: "They will come faster than you can feed them. Keep food ahead of beds.",
        techs: [...clay, "farming", "baking", "wells", "baskets", "forestry", "carpentry", "pottery", "cottages", "markets", "almanac"],
        era: 1,
        stock: { wood: 160, stone: 40, berries: 80, water: 50 }
      },
      {
        id: "giants",
        name: "Hungry Giants",
        icon: "loaf",
        land: "lakes",
        seed: 8150,
        twists: ["giants"],
        aim: { pop: 70 },
        medals: [25, 36, 65],
        text: "Three times the appetite. Two food places for every one you expected.",
        stock: { wood: 60, berries: 60, water: 40 }
      },
      {
        id: "moonrace",
        name: "Moonrace",
        icon: "moon",
        land: "highland",
        seed: 4096,
        twists: ["sparks"],
        aim: { wire: 400 },
        medals: [22, 30, 45],
        text: "Every art is known and nothing is built. Wire needs copper, glass, and a town to run it.",
        era: 5,
        all: true,
        stock: { wood: 400, stone: 400, planks: 400, bricks: 400, steel: 200, machines: 40, iron: 80, glass: 80, pottery: 40, berries: 200, water: 100 },
        coins: 1500
      },
      {
        id: "cramped",
        name: "Thirty Roofs",
        icon: "roof",
        land: "valley",
        seed: 2468,
        twists: ["cramped"],
        aim: { pop: 45 },
        medals: [13, 20, 35],
        text: "Count every roof. A better building beats a second one.",
        techs: clay,
        era: 1,
        stock: { wood: 100, stone: 40 }
      }
    ];
    DAILY = [
      ["winters", "halfbeds", 45, 14, 12, 12, 15],
      ["winters", "onehearth", 45, 11, 10, 12, 15],
      ["winters", "eager", 90, 40, 42, 41, 37],
      ["halfbeds", "onehearth", 50, 18, 15, 15, 24],
      ["halfbeds", "quiet", 50, 15, 17, 14, 13],
      ["onehearth", "quiet", 45, 13, 12, 13, 13],
      ["onehearth", "eager", 90, 36, 36, 31, 34],
      ["fewtrees", "halfbeds", 50, 13, 14, 13, 14],
      ["fewtrees", "onehearth", 45, 13, 13, 13, 13],
      ["giants", "onehearth", 70, 16, 15, 26, 14],
      ["fewtrees", "winters", 45, 12, 9, 13, 14],
      ["giants", "halfbeds", 70, 14, 13, 14, 14],
      ["eager", "halfbeds", 80, 28, 31, 30, 26]
    ];
    LANDS2 = ["valley", "lakes", "highland", "north"];
    specOf = (id) => id?.startsWith("daily:") ? daily(id.slice(6)) : TRIALS.find((t2) => t2.id === id) || null;
    memory = { m: {}, purse: 0 };
    hasStore = () => typeof window !== "undefined" && typeof localStorage !== "undefined";
    best = (g2, id) => Math.max(record().m[id] || 0, g2.legacy.medals?.[id] || 0);
    spec = (g2) => specOf(g2.x.trials?.trial);
    elapsed = (g2, st) => st.done ? st.done.t : st.t0 === null ? 0 : g2.time - st.t0;
    tierFor = (sp, secs) => secs <= sp.medals[0] * 60 ? 3 : secs <= sp.medals[1] * 60 ? 2 : secs <= sp.medals[2] * 60 ? 1 : 0;
    progress = (g2, sp) => Object.entries(sp?.aim || {}).map(([k, n]) => [AIMS[k].now(g2), n, AIMS[k].label]);
    share = (g2, sp) => {
      const p = progress(g2, sp);
      return p.length ? p.reduce((a, [v, n]) => a + Math.min(1, v / n), 0) / p.length : 0;
    };
    clock2 = (s2) => {
      s2 = Math.max(0, Math.floor(s2));
      return `${Math.floor(s2 / 60)}:${String(s2 % 60).padStart(2, "0")}`;
    };
    statusLine = (g2, st) => {
      const sp = specOf(st.trial);
      if (!sp) return "";
      if (st.done) return `${sp.name}: finished in ${clock2(st.done.t)}. ${MEDAL[st.done.tier]}.`;
      const n = nextMedal(sp, elapsed(g2, st));
      const goal2 = progress(g2, sp).map(([v, t2, l]) => `${Math.min(v, t2)}/${t2} ${l}`).join(", ");
      return `${sp.name}: ${goal2}. ${clock2(elapsed(g2, st))} gone, ${n ? `${clock2(n.left)} left for ${n.name.toLowerCase()}` : "medal times passed, finish when you like"}.`;
    };
    twistsOf = (st) => (specOf(st.trial)?.twists || []).map((k) => TWISTS[k]).filter(Boolean);
    has2 = (st, t2) => !!specOf(st.trial)?.twists.includes(t2);
    clearAt = (g2, x, y, w) => {
      for (let i = 0; i < w; i++) {
        const X = x + i, k = y * N3 + X;
        if (X < 2 || y < 2 || X >= N3 - 2 || y >= N3 - 2 || g2.occ[k] || g2.road[k] || ![T4.GRASS, T4.SAND, T4.FERTILE].includes(g2.terrain[k])) return false;
      }
      return true;
    };
    onPatch = (p, x, y, w = 1, h = 1) => !!p && p[1] >= y && p[1] < y + h && p[0] < x + w && p[0] + p[2] > x;
    active = (g2) => !!g2.x.trials?.trial;
    goal = (id, text, hint, coins, test, when2) => ({ id, text, hint, give: { coins }, test, when: (g2) => active(g2) && (!when2 || when2(g2, g2.x.trials, spec(g2))) });
    within = (tier) => (g2, st, sp) => st.done ? st.done.tier >= tier : elapsed(g2, st) <= sp.medals[3 - tier] * 60;
    content2 = {
      goals: [
        goal("trial_half", "Get half way to the trial goal", "The Trials book (Y) shows the rules and the clock.", 30, (g2) => [Math.floor(share(g2, spec(g2)) * 100), 50]),
        goal("trial_done", "Meet the trial goal", void 0, 60, (g2) => [g2.x.trials.done ? 1 : 0, 1]),
        goal("trial_silver", "Finish the trial inside the silver time", void 0, 80, (g2) => [g2.x.trials.done?.tier >= 2 ? 1 : 0, 1], within(2)),
        goal("trial_gold", "Finish the trial inside the gold time", void 0, 120, (g2) => [g2.x.trials.done?.tier >= 3 ? 1 : 0, 1], within(3))
      ],
      events: [
        {
          id: "trial_wager",
          title: "A wager at the post",
          text: "The herald says you will never manage it. People are rolling up their sleeves.",
          a: ["Take the wager", "All work +25% and happiness −12 for 3 minutes"],
          b: ["Laugh it off", "+8 happiness for 3 minutes"],
          when: (g2) => active(g2) && !g2.x.trials.done,
          do: (g2, w) => {
            if (w === "a") g2.buff("Wager", { prod: 0.25, happy: -12 }, 180);
            else g2.buff("Good humour", { happy: 8 }, 180);
            return null;
          }
        },
        {
          id: "trial_crowd",
          title: "People come to watch",
          text: "Word of your trial has spread. A small crowd stands at the edge of town.",
          a: ["Feed them all", "Costs 20 food, up to 3 of them settle if there are beds"],
          b: ["Let them cheer", "All work +10% for 3 minutes"],
          when: (g2) => active(g2) && !g2.x.trials.done,
          do: (g2, w) => {
            if (w === "b") {
              g2.buff("Cheering crowd", { prod: 0.1 }, 180);
              return null;
            }
            const c = {};
            let n = 20;
            for (const f of FOODS2) {
              const x = Math.min(n, g2.stock(f));
              if (x) {
                c[f] = x;
                n -= x;
              }
            }
            if (n) return "You need 20 food in store to feed them.";
            g2.pay(c);
            let left2 = 3;
            const half = has2(g2.x.trials, "halfbeds");
            for (const b of g2.buildings) {
              const h = B2[b.type].house;
              while (h && left2 && b.build <= 0 && b.n < (half ? Math.ceil(h.cap / 2) : h.cap)) {
                b.n++;
                left2--;
              }
            }
            g2.say(left2 === 3 ? "No beds free, so they ate and went home." : `${3 - left2} of them stayed.`, "good");
            return null;
          }
        }
      ]
    };
    TINT = ["#a8c0be", "#d18b52", "#dfe8ec", "#ffc95c"];
    medalIcon = (t2, s2 = 20) => `<svg width="${s2}" height="${s2}" viewBox="0 0 20 20" style="vertical-align:-4px" aria-label="${MEDAL[t2]}"><path d="M5 1h4l2 7H8zM15 1h-4L9 8h3z" fill="${t2 ? "#b84a38" : "#3a6a74"}"/><circle cx="10" cy="13" r="6" fill="${t2 ? TINT[t2] : "none"}" stroke="${t2 ? "#5f3f28" : "#3a6a74"}" stroke-width="1.5"/></svg>`;
    times = (sp) => `${medalIcon(3, 15)} ${sp.medals[0]} ${medalIcon(2, 15)} ${sp.medals[1]} ${medalIcon(1, 15)} ${sp.medals[2]} min`;
    aimText = (sp) => "Goal: " + Object.entries(sp.aim).map(([k, n]) => k === "happy" ? `${n}% happiness` : `${n.toLocaleString("en-US")} ${AIMS[k].label}`).join(" and ");
    trials_default = {
      id: "trials",
      name: "Trials",
      always: true,
      blurb: "Short challenge cities with medals, opened from the Trials book.",
      content: content2,
      init(g2, o) {
        const sp = specOf(o?.trial), st = { trial: sp ? sp.id : null, set: false, t0: null, done: null, post: null, arch: null, kept: null };
        if (!sp) return st;
        g2.name = sp.name;
        st.kept = o.kept ? structuredClone(o.kept) : null;
        if (sp.all) for (const k in TECHS2) {
          if (TECHS2[k].era <= 5 && !TECHS2[k].ext) g2.done[k] = 1;
        }
        for (const k of sp.techs || []) g2.done[k] = 1;
        g2.era = sp.era || 0;
        g2.unlockCache = null;
        if (sp.twists.includes("fewtrees")) groves(g2);
        rig(g2, st);
        return st;
      },
      loaded(g2, st) {
        rig(g2, st);
      },
      on(g2, st, type, d) {
        if (!st.trial || st.set || type !== "place" || d.type !== "hearth") return;
        begin2(g2, st, d);
      },
      mods(g2, st, add) {
        if (st?.trial) for (const t2 of twistsOf(st)) add(t2.fx);
      },
      rate(g2, st, b, x) {
        if (st.trial) for (const t2 of twistsOf(st)) {
          const r = t2.rate?.(g2, b);
          if (r) x(...r);
        }
      },
      canPlace(g2, st, type, x, y, w, h, ignore) {
        if (!st.trial) return null;
        if (onPatch(st.post, x, y, w, h)) return "The herald’s post stands here.";
        if (onPatch(st.arch, x, y, w, h)) return "The laurel arch stands here.";
        for (const t2 of twistsOf(st)) {
          const why = t2.ban?.[type] || t2.banDef?.(B2[type]);
          if (why) return why;
          if (t2.limit && !ignore && g2.buildings.length >= t2.limit) return `Thirty roofs is all there is room for.`;
        }
        return null;
      },
      second(g2, st) {
        if (!st.trial || !st.set) return;
        if (has2(st, "halfbeds")) halve(g2);
        if (st.done) return;
        const sp = specOf(st.trial);
        if (!progress(g2, sp).every(([v, n]) => v >= n)) return;
        const t2 = g2.time - st.t0, tier = tierFor(sp, t2);
        st.done = { t: t2, tier };
        const pay = tier && !st.demo ? award(g2, st, tier) : 0;
        if (tier) {
          const h = g2.buildings.find((b) => b.type === "hearth");
          if (h) st.arch = raise(g2, h, 2, st.post);
        }
        g2.say(`${sp.name} done in ${clock2(t2)}. ${tier ? `${MEDAL[tier]} medal.` : "No medal this time, but it is done."}${pay ? ` ${pay} ${pay > 1 ? "embers wait" : "ember waits"} in the Trials book for your next ordinary city.` : ""}`, "great");
      },
      explain(g2, st, b) {
        if (st.trial && has2(st, "halfbeds") && B2[b.type].house && b.n >= Math.ceil(B2[b.type].house.cap / 2) && (b.sat.food ?? 1) >= 0.6 && (b.sat.water ?? 1) >= 0.6 && (b.sat.warm ?? 1) >= 0.6) return ["ok", `Full. Nobody Sleeps homes hold ${Math.ceil(B2[b.type].house.cap / 2)}, not ${B2[b.type].house.cap}.`];
        return null;
      },
      advice(g2, st, add) {
        if (st.trial && st.set) add(st.done ? 1 : 2, statusLine(g2, st));
      },
      // clicking the post opens the book
      pick(app2, g2, st, at3) {
        if (!st.trial || !st.post || !onPatch(st.post, at3[0], at3[1])) return false;
        app2.ui.open("trials");
        return true;
      },
      book: {
        label: "Trials",
        key: "Y",
        title: "Trials",
        dot: (g2, st) => !st.trial && record().purse > 0,
        side: (ui, g2) => {
          const all = TRIALS.map((t2) => best(g2, t2.id));
          return `<span class="mute">${medalIcon(3, 16)} ${all.filter((t2) => t2 === 3).length} ${medalIcon(2, 16)} ${all.filter((t2) => t2 === 2).length} ${medalIcon(1, 16)} ${all.filter((t2) => t2 === 1).length} won, ${TRIALS.length} trials in all</span>`;
        },
        html(ui, g2, st) {
          const app2 = ui.app, { btn: btn2 } = ui.kit, purse = record().purse;
          const blocked = !!app2?.hasCity && !app2.slots.some((s2) => !s2.meta && s2.id !== app2.slot);
          const d = daily(today());
          return `${st.trial ? status2(ui, g2, st) : '<p style="max-width:74ch">A trial is a small new city with odd rules and a clock. It opens in an empty city slot, so the city you have now is saved and kept. Pick one below. Each medal you win for the first time pays embers.</p>'}
${!st.trial && purse ? `<p style="margin-top:10px">${btn2("x-trials", "collect", `Add ${purse} ${purse > 1 ? "embers" : "ember"} from medals to this city`, "go")} <span class="mute">Spend them in the Legacy book.</span></p>` : ""}
${blocked ? '<p class="bad" style="margin-top:10px">All three city slots are in use. Export a city from the menu and start over in its slot, then come back.</p>' : ""}
<h3 style="margin:18px 0 8px">Today</h3><div class="cards">${card2(ui, g2, d, blocked)}</div>
<h3 style="margin:18px 0 8px">The trials</h3><div class="cards">${TRIALS.map((t2) => card2(ui, g2, t2, blocked)).join("")}</div>
<p class="mute" style="margin-top:12px">Trials use the base game only, without your perks or other expansions, so times can be compared.</p>`;
        }
      },
      actions: {
        start(app2, g2, st, ...id) {
          const sp = specOf(id.join(":"));
          if (!sp) return "No such trial.";
          const kept = st.trial ? st.kept : structuredClone(g2.legacy);
          return app2.startCity({ name: sp.name, land: sp.land, seed: sp.seed, trial: sp.id, kept, legacy: { embers: 0, total: 0, perks: {}, cities: 0, moon: false, medals: { ...g2.legacy.medals } }, off: Object.fromEntries(OTHERS.map((k) => [k, 1])) });
        },
        post(app2, g2, st) {
          const h = g2.buildings.find((b) => b.type === "hearth");
          if (!h || !st.trial) return "Light the hearth first.";
          const next2 = raise(g2, h, 1, st.post);
          if (!next2 || onPatch(st.arch, next2[0], next2[1])) return "No other clear ground near the hearth.";
          st.post = next2;
          return null;
        },
        collect(app2, g2, st) {
          const r = record();
          if (st.trial) return "Collect these in an ordinary city.";
          if (!r.purse) return "Nothing to collect.";
          g2.legacy.embers += r.purse;
          g2.legacy.total += r.purse;
          g2.legacy.medals = { ...g2.legacy.medals, ...r.m };
          g2.say(`${r.purse} ${r.purse > 1 ? "embers" : "ember"} from your medals.`, "good");
          r.purse = 0;
          keep(r);
          return null;
        }
      },
      demo(g2, st) {
        const sp = specOf("friends");
        st.demo = true;
        g2.legacy.medals = { longwinter: 1, twotrees: 3, onehearth: 2 };
        st.trial = sp.id;
        st.set = true;
        st.t0 = g2.time - 2500;
        st.done = null;
        st.kept = null;
        let h = g2.buildings.find((b) => b.type === "hearth");
        if (!h) {
          g2.place("hearth", N3 / 2 - 1, N3 / 2 - 1, 0, true);
          h = g2.buildings.find((b) => b.type === "hearth");
        }
        st.post = raise(g2, h, 1);
        st.arch = raise(g2, h, 2, st.post);
        for (const [t2, dx, dy] of [["tent", -4, -3], ["tent", 3, -3], ["tent", -5, 1], ["forager", 4, 1], ["woodcutter", -3, 4]]) {
          if (g2.buildings.filter((b) => b.type === t2).length >= 3) continue;
          const x = h.x + dx, y = h.y + dy;
          const r = g2.place(t2, x, y, 0, true);
          if (r.b) {
            r.b.build = 0;
            if (B2[t2].house) r.b.n = 4;
          }
        }
        g2.pop = g2.buildings.reduce((a, b) => a + (b.n || 0), 0);
        g2.name = sp.name;
        rig(g2, st);
        g2.computeMods();
      }
    };
  }
});

// ../kindlemark-site-full/src/ext/folk.js
function fkHomes(g2) {
  return g2.buildings.filter((b) => BUILDINGS[b.type].house && b.build <= 0 && b.n > 0);
}
function fkNear(g2, b, types, r) {
  const [cx, cy] = g2.center(b);
  return g2.buildings.some((o) => o !== b && o.build <= 0 && types.includes(o.type) && Math.hypot(g2.center(o)[0] - cx, g2.center(o)[1] - cy) <= r);
}
function fkPath(g2, b) {
  for (let y = b.y - 1; y <= b.y + b.h; y++) for (let x = b.x - 1; x <= b.x + b.w; x++) if (g2.road[y * MAP + x]) return true;
  return false;
}
function fkQuiet(g2, b) {
  const [cx, cy] = g2.center(b);
  return !g2.buildings.some((o) => BUILDINGS[o.type].noise && o.build <= 0 && Math.hypot(g2.center(o)[0] - cx, g2.center(o)[1] - cy) < 5);
}
// what a wish asks for, in words
function fkAsk(w) {
  if (w.good) return `Bring ${w.n} ${GOODS[w.good].name.toLowerCase()}`;
  if (w.near) return `Have a ${BUILDINGS[w.near[0]].name.toLowerCase()} within ${w.r} tiles of the home`;
  if (w.path) return "Lay a path that touches the home";
  if (w.happy) return `Bring the home to ${w.happy}% happiness`;
  if (w.quiet) return "Keep noisy workshops five tiles from the home";
  if (w.kinds) return `Keep ${w.kinds} kinds of food in the home`;
  if (w.tier) return `Rebuild the home as a ${["", "cottage", "townhouse", "glasshouse flat"][w.tier]} or better`;
  return "";
}
// [now, needed]
function fkAt(g2, w) {
  const b = g2.byId.get(w.home);
  if (!b) return [0, 1];
  if (w.good) return [g2.stock(w.good), w.n];
  if (w.near) return [fkNear(g2, b, w.near, w.r) ? 1 : 0, 1];
  if (w.path) return [fkPath(g2, b) ? 1 : 0, 1];
  if (w.happy) return [Math.round(b.hap), w.happy];
  if (w.quiet) return [fkQuiet(g2, b) ? 1 : 0, 1];
  if (w.kinds) return [b.kinds || 0, w.kinds];
  if (w.tier) return [Math.min(w.tier, FK_TIER[b.type] || 0), w.tier];
  return [0, 1];
}
function fkReady(g2, w) {
  const [a, n] = fkAt(g2, w);
  return a >= n;
}
// can the city do this at all yet?
function fkCan(g2, c) {
  if ((c.era || 0) > g2.era) return false;
  if (c.good) return (g2.made[c.good] || 0) >= 1 || g2.stock(c.good) >= 1;
  if (c.near) return c.near.some((t2) => g2.unlocked(t2));
  if (c.path) return g2.roadLevel() > 0;
  if (c.tier) return g2.unlocked(["", "cottage", "townhouse", "apartment"][c.tier]);
  return true;
}
function fkRoom(g2) {
  return 2 + (g2.buildings.some((b) => b.type === "fk_common" && b.build <= 0) ? 1 : 0);
}
function fkFamHome(g2, st, id) {
  const f = st.fam[id];
  let b = f && g2.byId.get(f.home);
  if (b && BUILDINGS[b.type].house) return b;
  const used = new Set(Object.values(st.fam).map((q) => q.home));
  const free = fkHomes(g2).filter((q) => !used.has(q.id));
  if (!free.length) return null;
  b = free[g2.rand() * free.length | 0];
  (st.fam[id] ||= { ch: 0 }).home = b.id;
  return b;
}
function fkSpawn(g2, st) {
  const busy2 = new Set(st.open.map((w2) => w2.home)), scale = 1 + Math.min(9, (g2.pop || 0) / 40);
  const stories = Object.keys(FK_FAMILIES).filter((id) => {
    const ch = st.fam[id]?.ch || 0, c = FK_FAMILIES[id].story[ch];
    return c && !st.open.some((w2) => w2.fam === id) && g2.time >= (st.fam[id]?.rest || 0) && fkCan(g2, c);
  });
  let w = null;
  if (stories.length && (g2.rand() < 0.65 || !st.count)) {
    // families already met come first, so stories move along
    const known = stories.filter((id2) => st.fam[id2]?.ch), id = known.length && g2.rand() < 0.6 ? known[g2.rand() * known.length | 0] : stories[g2.rand() * stories.length | 0];
    const b = fkFamHome(g2, st, id);
    if (b && !busy2.has(b.id)) {
      const { text, thanks, era, ...c } = FK_FAMILIES[id].story[st.fam[id].ch];
      w = { fam: id, ch: st.fam[id].ch, home: b.id, ...structuredClone(c) };
    }
  }
  if (!w) {
    const homes = fkHomes(g2).filter((b2) => !busy2.has(b2.id) && !Object.values(st.fam).some((f) => f.home === b2.id));
    const pool = FK_SMALL.map((q, i) => [q, i]).filter(([q]) => fkCan(g2, q) && !st.open.some((o) => o.good && o.good === q.good));
    if (!homes.length || !pool.length) return false;
    const b = homes[g2.rand() * homes.length | 0], [q, i] = pool[g2.rand() * pool.length | 0];
    if (q.path && fkPath(g2, b)) return false;
    w = { small: i, who: FK_NAMES[g2.rand() * FK_NAMES.length | 0], home: b.id, good: q.good, path: q.path };
    if (q.good) w.n = Math.max(1, Math.round(q.n * scale));
  }
  w.id = ++st.seq;
  w.until = g2.time + (w.fam ? 900 : 480);
  st.open.push(w);
  st.count++;
  if (!g2.quiet) g2.say(`${fkWho(w)} has a wish.`, "info", w.home);
  g2.emit("wish", w);
  return true;
}
function fkPay(g2, w) {
  const e = g2.era + 1;
  return w.fam ? Math.round(14 * Math.pow(e, 1.6)) : Math.round(5 * Math.pow(e, 1.4) + (w.good ? w.n * GOODS[w.good].price * 1.2 : 0));
}
function fkGrant(g2, st, id) {
  const w = st.open.find((q) => q.id === +id);
  if (!w) return "That wish has passed.";
  if (!fkReady(g2, w)) return w.good ? "Not enough in store yet." : "Not done yet.";
  if (w.good && !g2.pay({ [w.good]: w.n })) return "Not enough in store yet.";
  const coins = fkPay(g2, w), fav = w.fam ? 2 : 1;
  g2.coins += coins;
  st.favours = Math.min(FK_MOST, st.favours + fav);
  st.granted++;
  st.open.splice(st.open.indexOf(w), 1);
  const b = g2.byId.get(w.home);
  if (b) b.hap = Math.min(100, b.hap + 12);
  if (w.fam) {
    const F = FK_FAMILIES[w.fam], f = st.fam[w.fam];
    f.ch = w.ch + 1;
    f.rest = g2.time + 240;
    if (f.ch >= F.story.length) {
      g2.say(`${F.name}: story complete. They give the city ${F.gift.name}. ${F.gift.desc}.`, "great", w.home);
      g2.computeMods();
    } else g2.say(`${F.story[w.ch].thanks} +${coins} coins, +${fav} favours.`, "good", w.home);
  } else g2.say(`${w.who} is grateful. +${coins} coins, +1 favour.`, "good", w.home);
  g2.emit("granted", w);
  return null;
}
function fkCall(g2, st, id) {
  const f = FK_FAVOURS[id];
  if (!f) return "No such favour.";
  const wait = (st.cool[id] || 0) - g2.time;
  if (wait > 0) return `They need a rest: ${Math.ceil(wait)} s.`;
  if (st.favours < f.cost) return `That takes ${f.cost} favours. You have ${st.favours}.`;
  const err = f.do(g2);
  if (err) return err;
  st.favours -= f.cost;
  st.cool[id] = g2.time + 240;
  st.called++;
  g2.say(f.said, "good");
  return null;
}
function fkTopUp(g2, good) {
  let n = 0;
  for (const b of fkHomes(g2)) {
    const k = good === "water" ? "water" : FOODS.reduce((a, f) => (b.s[f] || 0) > (b.s[a] || 0) ? f : a, "berries");
    b.s[k] = Math.max(b.s[k] || 0, g2.cap(b, k));
    b.sat[good] = 1;
    n++;
  }
  return n ? null : "Nobody lives here yet.";
}
function fkWho(w) {
  return w.fam ? FK_FAMILIES[w.fam].name : w.who;
}
function fkCard(ui, g2, st, w, inside) {
  const { esc: esc2, btn: btn2, bar: bar2, num: num3, span: span3 } = ui.kit, [a, n] = fkAt(g2, w), ok = a >= n, F = w.fam && FK_FAMILIES[w.fam], b = g2.byId.get(w.home);
  const text = F ? F.story[w.ch].text : FK_SMALL[w.small].text;
  return `<div class="${inside ? "wish" : "card wish"}"><div class="row">${fkFace(w.fam || w.who)}<div class="grow"><b>${esc2(fkWho(w))}</b><br><span class="mute">${F ? `Chapter ${w.ch + 1} of ${F.story.length}` : "A small favour"}</span></div></div><p>${esc2(text)}</p><p><b>${w.good ? `${ui.gi(w.good)} ` : ""}${fkAsk(w)}</b>${n > 1 ? ` <span class="${ok ? "good" : "mute"}">${num3(Math.min(a, 9999))} of ${n}</span>` : ""}</p>${n > 1 ? bar2(a / n, "m") : ""}<div class="row">${btn2("x-folk", `grant:${w.id}`, w.good ? "Give it" : ok ? "Tell them it is done" : "Not done yet", "go grow", ok ? "" : "disabled")}${inside || !b ? "" : btn2("x-folk", `show:${w.home}`, "Show home")}</div><small class="mute">${ui.coin()} ${num3(fkPay(g2, w))} and ${w.fam ? 2 : 1} favour${w.fam ? "s" : ""}. ${span3(w.until - g2.time)} left${F ? ", then they ask again later" : ""}.</small></div>`;
}
var FK_TIER, FK_MOST, FK_NAMES, FK_FAMILIES, FK_SMALL, FK_FAVOURS, folk_default;
var init_folk = __esm({
  "../kindlemark-site-full/src/ext/folk.js"() {
    init_data();
    FK_TIER = { cottage: 1, townhouse: 2, apartment: 3, dome: 4 };
    FK_MOST = 20;
    FK_NAMES = ["Anwen", "Bartle", "Cosmo", "Dilly", "Edda", "Fitch", "Greta", "Harl", "Isolde", "Jory", "Kit", "Lark", "Merrin", "Nob", "Oriel", "Piers"];
    FK_FAMILIES = {
      ashby: {
        name: "Mina Ashby",
        about: "Hums while she works, and is about to be married.",
        story: [
          { good: "berries", n: 15, text: "He said yes! There has to be a supper, and all I own is a spoon.", thanks: "Mina sang all through supper." },
          { path: 1, text: "His family walk over from the far shore. I would like them to arrive with dry feet.", thanks: "The guests arrived with clean shoes." },
          { good: "pottery", n: 8, era: 1, text: "Eight bowls that match. Well, eight bowls that nearly match.", thanks: "Every bowl was used twice." },
          { near: ["garden"], r: 6, era: 2, text: "We want to say our vows somewhere green, close to home.", thanks: "The whole street came." }
        ],
        gift: { name: "the wedding bell", desc: "Happiness +3", fx: { happy: 3 } }
      },
      pell: {
        name: "Old Pell",
        about: "Remembers the first winter, and will tell you about it.",
        story: [
          { good: "wood", n: 25, text: "My bones say snow. My bones are never wrong. A good pile of wood, please.", thanks: "Pell sat by his fire and was right about the snow." },
          { kinds: 2, text: "Berries, berries, berries. A man wants something else on his plate before he dies.", thanks: "Pell had seconds, and then thirds." },
          { quiet: 1, era: 1, text: "I am trying to remember a song, and somebody nearby keeps hammering.", thanks: "He remembered the song. It has forty verses." },
          { good: "paper", n: 10, era: 2, text: "Somebody ought to write it all down while I still have it straight.", thanks: "Ten pages, both sides." }
        ],
        gift: { name: "Pell’s diary", desc: "Knowledge +10%", fx: { know: 0.1 } }
      },
      thistle: {
        name: "The Thistle twins",
        about: "Rue and Wren, aged nine. They have a plan.",
        story: [
          { good: "wood", n: 12, text: "We need wood for a raft. It is not a secret raft. Do not ask about the raft.", thanks: "The raft floated for nearly a minute." },
          { good: "planks", n: 10, era: 1, text: "Round wood rolls. We have learned this. Flat wood now, please.", thanks: "The second raft reached the other bank." },
          { near: ["school"], r: 12, era: 2, text: "Is it true a school has maps in it? We would go to a school, if it was close.", thanks: "They were first through the door." },
          { good: "paper", n: 12, era: 2, text: "Boats are finished. Everybody has boats. We are going up.", thanks: "The kite was seen from every roof in town." }
        ],
        gift: { name: "the red kite", desc: "Settlers arrive 15% faster", fx: { immig: 0.15 } }
      },
      corrin: {
        name: "Corrin Dray",
        about: "A carter with one good knee and strong views on ruts.",
        story: [
          { path: 1, text: "Every load I bring home, I carry the last stretch through mud.", thanks: "Corrin walked the new path twice, just to hear it." },
          { good: "stonetools", n: 3, text: "Axle has gone. I can cut another if someone lends me a decent edge.", thanks: "The new axle does not even squeak." },
          { good: "planks", n: 14, era: 1, text: "This cart was my mother’s. It wants a new bed before the bottom falls out.", thanks: "Same cart, new boards, same dent." },
          { good: "bronze", n: 5, era: 2, text: "Bronze on the wheel rims and she will outlast the both of us.", thanks: "You can hear Corrin coming now. He likes that." }
        ],
        gift: { name: "the mended cart", desc: "Carriers 8% faster", fx: { speed: 0.08 } }
      },
      vane: {
        name: "Sister Vane",
        about: "Sits up with the sick and never says she is tired.",
        story: [
          { good: "water", n: 25, text: "Clean water, more than I can carry. There is a fever two doors down.", thanks: "The fever broke in the night." },
          { good: "pottery", n: 8, era: 1, text: "Jars with lids. What is in them works better if I can find it.", thanks: "Every jar has a label now." },
          { good: "clothes", n: 6, era: 2, text: "Good clean cloth. I have been tearing up my own sheets.", thanks: "Vane has sheets again." },
          { near: ["bathhouse"], r: 9, era: 3, text: "Half of what I treat would wash off. Warm water nearby, and I might get to sit down.", thanks: "She sat down. She fell asleep at once." }
        ],
        gift: { name: "Vane’s satchel", desc: "People eat and drink 5% less", fx: { eat: -0.05 } }
      },
      lodd: {
        name: "Lodd Barm",
        about: "Has burned a hundred loaves on the way to a good one.",
        story: [
          { good: "berries", n: 18, text: "I will start with tarts. Nobody is afraid of a tart.", thanks: "The tarts were good. The crust was brave." },
          { good: "wheat", n: 24, era: 1, text: "Wheat. I will grind it myself. I have a rock.", thanks: "Lodd ground it all. The rock is now smaller." },
          { near: ["bakery"], r: 8, era: 1, text: "If I lived nearer a real oven I could be there before the sun is.", thanks: "The bakery has a new apprentice, and it is always him first." },
          { good: "bread", n: 40, era: 1, text: "Forty loaves for the street, and I want to be the one who hands them out.", thanks: "Not one loaf was burned." }
        ],
        gift: { name: "Lodd’s starter", desc: "Farms +10%", fx: { farm: 0.1 } }
      },
      bexley: {
        name: "Dame Bexley",
        about: "Newly arrived. Not yet sure about any of this.",
        story: [
          { happy: 62, text: "One hears it is pleasant here. One has yet to see it.", thanks: "“Adequate,” she said, and unpacked a second trunk." },
          { tier: 1, era: 1, text: "It is a tent. I have been very patient about the tent.", thanks: "She has hung curtains." },
          { near: ["garden"], r: 6, era: 2, text: "There is nothing to look at from the window. I now have a window, and nothing to look at.", thanks: "She was seen talking to the roses." },
          { tier: 2, era: 3, text: "Stairs. I should like to come down some stairs.", thanks: "She came down them four times on the first day." }
        ],
        gift: { name: "Bexley’s ledger", desc: "Taxes +10%", fx: { tax: 0.1 } }
      },
      marrow: {
        name: "Tam Marrow",
        about: "Walks the edge of town at night so nobody else has to.",
        story: [
          { good: "stone", n: 18, text: "A ring of stone for the watch fire, so it keeps in the wind.", thanks: "The watch fire burned till morning." },
          { good: "clothes", n: 4, era: 2, text: "It is colder out there than anybody thinks. A coat, if one is going.", thanks: "The coat is too big. He says that is where the bread goes." },
          { good: "coal", n: 12, era: 2, text: "Coal burns low and long. Better for a lamp than wood.", thanks: "There is a light at the edge of town now." },
          { good: "glass", n: 6, era: 4, text: "Glass for the lamp, and the wind can do what it likes.", thanks: "It has not gone out since." }
        ],
        gift: { name: "Marrow’s lamp", desc: "Homes burn 15% less wood in winter", fx: { warm: -0.15 } }
      }
    };
    FK_SMALL = [
      { good: "berries", n: 6, text: "My sister is visiting and she eats for three." },
      { good: "wood", n: 8, text: "The door has come off. I would rather not say how." },
      { good: "water", n: 10, text: "Washing day, and the jar is dry." },
      { good: "fish", n: 5, text: "The cat has had kittens. All of them are hungry." },
      { good: "stone", n: 5, text: "I am building a wall. A small wall. It is for sitting on." },
      { good: "bread", n: 6, text: "It is my turn to feed the crew tomorrow, and I forgot." },
      { good: "pottery", n: 2, text: "There was a goat in the kitchen. There are no bowls now." },
      { good: "clothes", n: 2, text: "He has grown again. Nothing reaches his ankles." },
      { good: "beer", n: 4, text: "We finished the roof! The people who helped are thirsty." },
      { good: "apples", n: 6, text: "Grandmother’s pie needs exactly this many apples. She counts." },
      { good: "honey", n: 3, text: "A spoonful for a sore throat, and some for everyone who will ask for one too." },
      { good: "paper", n: 3, text: "I have written a poem. I would like to write a shorter one." },
      { good: "planks", n: 4, text: "The baby walks now. We need a gate." },
      { path: 1, text: "It rained, and I lost a boot between here and the well." }
    ];
    FK_FAVOURS = {
      raise: { name: "Barn raising", cost: 2, desc: "Everything being built is finished at once", said: "Everyone lent a hand. The building work is done.", do: (g2) => {
        const l = g2.buildings.filter((b) => b.build > 0);
        if (!l.length) return "Nothing is being built right now.";
        for (const b of l) b.build = 0.01;
        return null;
      } },
      chain: { name: "Bucket chain", cost: 2, desc: "Fills the water jars in every home", said: "Buckets went from hand to hand. Every jar is full.", do: (g2) => fkTopUp(g2, "water") },
      pot: { name: "One big pot", cost: 3, desc: "Fills the larder in every home", said: "One pot, the whole street. Every larder is full.", do: (g2) => fkTopUp(g2, "food") },
      hands: { name: "All hands", cost: 4, desc: "All work +30% for 2 minutes", said: "Sleeves are rolled up all over town.", do: (g2) => {
        g2.buff("All hands", { prod: 0.3 }, 120);
        return null;
      } },
      evening: { name: "A long evening", cost: 3, desc: "Two minutes of knowledge, all at once", said: "People stayed up late and talked it through.", do: (g2) => {
        g2.learn(Math.max(20, g2.kpRate * 2));
        return null;
      } }
    };
    folk_default = {
      id: "folk",
      name: "Townsfolk",
      blurb: "Families with wishes and stories of their own, favours to call in, and orchards, bees and a common house.",
      content: {
        foods: ["apples"],
        goods: {
          apples: { name: "Apples", cat: "food", price: 3, slots: 1, color: 13386280 },
          honey: { name: "Honey", cat: "comfort", price: 9, slots: 1, color: 15773219 }
        },
        buildings: {
          fk_orchard: { name: "Orchard", cat: "food", w: 3, h: 3, cost: { wood: 24, water: 10 }, time: 12, workers: 2, cycle: 20, out: { apples: 10 }, site: { t: { [T.FERTILE]: 1, [T.GRASS]: 0.55 }, r: 3, need: 18 }, season: "farm", prio: 3, likes: ["fk_hives"], desc: "Apples: one more kind of food for every home. Heaviest in autumn, almost bare in winter." },
          fk_hives: { name: "Beehives", cat: "food", w: 1, h: 1, cost: { wood: 10, clay: 4 }, time: 6, workers: 1, cycle: 24, out: { honey: 3 }, site: { t: { [T.FERTILE]: 1, [T.GRASS]: 0.6, [T.FOREST]: 0.6 }, r: 3, need: 14 }, season: "forage", desc: "Honey, and busy bees: farms, orchards and foragers within six tiles work 15% faster." },
          fk_common: { name: "Common house", cat: "town", w: 2, h: 2, cost: { planks: 18, stone: 14, pottery: 4 }, time: 14, workers: 2, cycle: 20, in: { apples: 2, honey: 1 }, aura: { r: 9, happy: 7, active: 1 }, desc: "Baked apples and honey by the fire. Homes within nine tiles are happier while it runs, and one more household can bring you a wish." }
        },
        techs: {
          fk_bees: { era: 1, name: "Beekeeping", cost: 170, req: ["clayage"], unlock: ["fk_hives"] },
          fk_orchards: { era: 1, name: "Orchards", cost: 180, req: ["farming"], unlock: ["fk_orchard"] },
          fk_common: { era: 1, name: "Common house", cost: 340, req: ["fk_bees", "fk_orchards", "carpentry", "pottery"], unlock: ["fk_common"] }
        },
        goals: [
          { id: "fk_wish", text: "Grant a household’s wish", hint: "Look for a speech bubble over a home and click it.", give: { coins: 20 }, test: (g2) => [Math.min(1, g2.x.folk.granted), 1], when: (g2) => g2.x.folk.open.length > 0 || g2.x.folk.granted > 0 },
          { id: "fk_call", text: "Call in a favour", hint: "The Folk book (P) lists what people will do for you.", give: { berries: 20 }, test: (g2) => [Math.min(1, g2.x.folk.called), 1], when: (g2) => g2.x.folk.favours >= 2 || g2.x.folk.called > 0 },
          { id: "fk_apples", text: "Pick 60 apples", hint: "Learn Orchards. Beehives next door help.", give: { coins: 50 }, test: (g2) => [Math.floor(g2.made.apples || 0), 60], when: (g2) => g2.era >= 1 },
          { id: "fk_story", text: "See a family’s story to its end", give: { coins: 150 }, test: (g2) => [Math.min(1, fkEnded(g2.x.folk).length), 1], when: (g2) => g2.x.folk.granted >= 3 },
          { id: "fk_ten", text: "Grant 25 wishes", give: { coins: 400 }, test: (g2) => [g2.x.folk.granted, 25], when: (g2) => g2.x.folk.granted >= 5 },
          { id: "fk_all", text: "Finish all eight family stories", give: { coins: 3e3 }, test: (g2) => [fkEnded(g2.x.folk).length, 8], when: (g2) => fkEnded(g2.x.folk).length > 0 }
        ],
        events: [
          {
            id: "fk_swarm",
            title: "A swarm on the signpost",
            text: "Several thousand bees have chosen a post in the middle of town. They seem pleased with it.",
            a: ["Coax them into a basket", "Gain 12 honey"],
            b: ["Leave them be", "Farms and foragers +30% for 3 minutes"],
            when: (g2) => g2.era >= 1 && g2.season() !== 3,
            do: (g2, w) => {
              if (w === "a") g2.give({ honey: 12 });
              else g2.buff("Bees about town", { farm: 0.3, forage: 0.3 }, 180);
              return null;
            }
          },
          {
            id: "fk_fence",
            title: "The matter of the fence",
            text: "Two neighbours, one fence, and a line that has moved. Both have brought witnesses.",
            a: ["Judge it fairly", "+2 favours"],
            b: ["Give each a fence", "Costs 16 wood, +10 happiness for 3 minutes"],
            when: (g2) => (g2.pop || 0) >= 14,
            do: (g2, w) => {
              const st = g2.x.folk;
              if (w === "a") st.favours = Math.min(FK_MOST, st.favours + 2);
              else {
                if (!g2.pay({ wood: 16 })) return "You do not have 16 wood.";
                g2.buff("Two good fences", { happy: 10 }, 180);
              }
              return null;
            }
          }
        ]
      },
      init: () => ({ open: [], fam: {}, favours: 0, granted: 0, called: 0, count: 0, seq: 0, next: 150, cool: {} }),
      loaded(g2, st) {
        // a city from before this expansion hears its first wish soon, not at once
        if (!st.count) st.next = Math.max(st.next, g2.time + 40);
        st.open = st.open.filter((w) => g2.byId.has(w.home) && (!w.good || GOODS[w.good]));
      },
      on(g2, st, type, d) {
        if (type === "remove") st.open = st.open.filter((w) => w.home !== d.id);
      },
      mods(g2, st, add) {
        for (const id of fkEnded(st)) add(FK_FAMILIES[id].gift.fx);
      },
      rate(g2, st, b, x) {
        if (b.type !== "farm" && b.type !== "fk_orchard" && b.type !== "forager") return;
        if (b.beeV !== g2.version) {
          b.beeV = g2.version;
          b.bees = g2.buildings.filter((o) => o.type === "fk_hives" && Math.hypot(g2.center(o)[0] - g2.center(b)[0], g2.center(o)[1] - g2.center(b)[1]) <= 6);
        }
        if (b.bees.some((o) => o.staff && o.build <= 0)) x(1.15, "Bees nearby");
      },
      second(g2, st) {
        if (g2.quiet || g2.still) {
          // wishes wait while you are away
          if (g2.quiet) {
            for (const w of st.open) w.until++;
            st.next++;
          }
          return;
        }
        for (const w of st.open.filter((q) => q.until <= g2.time)) {
          st.open.splice(st.open.indexOf(w), 1);
          if (w.fam) st.fam[w.fam].rest = g2.time + 120;
        }
        if (g2.time < st.next || st.open.length >= fkRoom(g2) || (g2.pop || 0) < 10) return;
        st.next = g2.time + (fkSpawn(g2, st) ? 120 + g2.rand() * 100 : 20);
      },
      advice(g2, st, add) {
        const w = st.open.find((q) => fkReady(g2, q));
        if (w) add(2, `${fkWho(w)}’s wish can be granted`, w.home);
      },
      // shown above everything else about a home
      first(ui, g2, st, b) {
        if (!BUILDINGS[b.type].house) return "";
        const w = st.open.find((q) => q.home === b.id), id = Object.keys(st.fam).find((k) => st.fam[k].home === b.id);
        if (w) return `<section>${fkCard(ui, g2, st, w, true)}</section>`;
        return id ? `<section><div class="row">${fkFace(id)}<span><b>${ui.kit.esc(FK_FAMILIES[id].name)}</b> lives here.<br><span class="mute">${ui.kit.esc(FK_FAMILIES[id].about)}</span></span></div></section>` : "";
      },
      // a tap on the bubble opens the home it belongs to
      pick(app2, g2, st, at3) {
        for (const w of st.open) {
          const b = g2.byId.get(w.home);
          if (!b) continue;
          const [x, y] = fkBubbleAt(b);
          if (Math.abs(at3[2] * 32 - x) < 17 && at3[3] * 32 > y - 34 && at3[3] * 32 < y + 4) {
            app2.select(b);
            return true;
          }
        }
        return false;
      },
      book: {
        label: "Folk",
        key: "P",
        title: "Townsfolk",
        show: (g2, st) => st.count > 0,
        dot: (g2, st) => st.open.some((w) => fkReady(g2, w)),
        side: (ui, g2, st) => `<span><b class="warn">${st.favours}</b> favour${st.favours === 1 ? "" : "s"} owed to you</span>`,
        html(ui, g2, st) {
          const { btn: btn2, esc: esc2 } = ui.kit;
          const open2 = st.open.map((w) => fkCard(ui, g2, st, w)).join("") || '<p class="mute">Nobody needs anything just now. Someone will soon.</p>';
          const fav = Object.keys(FK_FAVOURS).map((k) => {
            const f = FK_FAVOURS[k], wait = Math.ceil((st.cool[k] || 0) - g2.time);
            return `<div class="card"><b>${f.name}</b><span class="grow">${f.desc}</span>${btn2("x-folk", `call:${k}`, wait > 0 ? `Resting, ${ui.kit.span(wait)}` : `Ask for ${f.cost} favours`, "", wait > 0 || st.favours < f.cost ? "disabled" : "")}</div>`;
          }).join("");
          const fams = Object.keys(FK_FAMILIES).map((k) => {
            const F = FK_FAMILIES[k], f = st.fam[k], ch = f?.ch || 0, n = F.story.length, end = ch >= n;
            if (!f) return '<div class="card" style="opacity:.6"><b>Someone you have not met</b><span class="mute">They will knock when they need something.</span></div>';
            const c = F.story[ch], lock = !end && !fkCan(g2, c);
            return `<div class="card"><div class="row">${fkFace(k)}<div><b>${esc2(F.name)}</b><br><span class="mute">${esc2(F.about)}</span></div></div>${ui.kit.bar(ch / n, "m")}<span class="${end ? "good" : "mute"}">${end ? `Gave ${F.gift.name}: ${F.gift.desc}` : `${ch} of ${n} chapters${lock ? `. The next waits for ${(c.era || 0) > g2.era ? `the ${ERAS[c.era].name}` : c.good ? GOODS[c.good].name.toLowerCase() : c.path ? "paths" : "new buildings"}` : ""}`}</span></div>`;
          }).join("");
          return `<h3>Wishes</h3><div class="cards" style="margin:8px 0 18px">${open2}</div><h3>Call in a favour</h3><p class="mute">Every wish you grant earns favours. You can hold ${FK_MOST}.</p><div class="cards" style="margin:8px 0 18px">${fav}</div><h3>Families</h3><p class="mute">Each has a story in four parts, and gives the city something lasting at the end.</p><div class="cards" style="margin-top:8px">${fams}</div>`;
        }
      },
      actions: {
        grant: (app2, g2, st, id) => fkGrant(g2, st, id),
        call: (app2, g2, st, id) => fkCall(g2, st, id),
        show(app2, g2, st, id) {
          const b = g2.byId.get(+id);
          if (!b) return "That home is gone.";
          app2.ui.close();
          app2.select(b);
          app2.view.focus(b);
          return null;
        }
      },
      demo(g2, st) {
        const h = g2.buildings.find((b) => b.type === "hearth"), put = (type) => {
          for (let r = 3; r < 22; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r || g2.canPlace(type, h.x + dx, h.y + dy)) continue;
            const q = g2.place(type, h.x + dx, h.y + dy, 0, true);
            if (q.b) q.b.build = 0;
            return;
          }
        };
        for (const k of ["fk_bees", "fk_orchards", "fk_common"]) g2.done[k] = 1;
        g2.unlockCache = null;
        put("fk_common");
        put("fk_orchard");
        put("fk_hives");
        g2.give({ apples: 60, honey: 30, berries: 60, wood: 80 });
        st.favours = 7;
        st.granted = 9;
        for (const [k, ch] of [["ashby", 4], ["pell", 2], ["thistle", 1]]) {
          st.fam[k] = { ch };
          fkFamHome(g2, st, k);
        }
        for (let i = 0; i < 40 && st.open.length < 3; i++) fkSpawn(g2, st);
        st.next = g2.time + 60;
        g2.computeMods();
      }
    };
  }
});
var fkEnded = (st) => Object.keys(FK_FAMILIES).filter((k) => (st.fam[k]?.ch || 0) >= FK_FAMILIES[k].story.length);
var fkBubbleAt = (b) => [(b.x + b.w / 2) * 32, b.y * 32 + 2];

// ../kindlemark-site-full/src/ext/street.js
var ST_IDS, street_default;
var init_street = __esm({
  "../kindlemark-site-full/src/ext/street.js"() {
    init_data();
    const d = (name, cost, desc, o = {}) => ({ name, cat: "decor", w: 1, h: 1, cost, time: 2, desc: `${desc} Homes within four tiles gain +1 happiness for each different kind of decoration, up to 6.`, ...o });
    const buildings = {
      st_flowers: d("Flower bed", { wood: 2, water: 2 }, "Whatever is in season."),
      st_bench: d("Bench", { wood: 5 }, "Somebody is always on it."),
      st_sign: d("Signpost", { wood: 4 }, "Points three ways, two of them right."),
      st_hedge: d("Clipped hedge", { wood: 4, water: 4 }, "It was meant to be a swan."),
      st_lamp: d("Street lamp", { wood: 6, clay: 4 }, "Lit at dusk, every dusk."),
      st_pots: d("Painted pots", { pottery: 2, clay: 2 }, "No two the same."),
      st_flags: d("Bunting pole", { wood: 6, clothes: 1 }, "Left up since the last festival."),
      st_statue: d("Founder’s statue", { stone: 24, bronze: 2 }, "Nobody agrees who it is."),
      st_pond: d("Lily pond", { stone: 20, water: 20 }, "Two ducks, by arrangement.", { w: 2, h: 2, time: 5 }),
      st_fountain: d("Fountain", { stone: 40, bricks: 16, water: 20 }, "You can hear it from the next street.", { w: 2, h: 2, time: 8 }),
      st_clock: d("Clock tower", { bricks: 24, iron: 6, glass: 4 }, "Four faces, nearly in step.", { time: 8 }),
      st_glow: d("Glowglobe", { glass: 6, wire: 4 }, "Bottled lightning, set to gentle.")
    };
    ST_IDS = Object.keys(buildings);
    // distinct kinds near a home, worked out again only when something is built or moved
    const near = (g2, b) => {
      if (b.stV === g2.version) return b.st_;
      b.stV = g2.version;
      const [cx, cy] = g2.center(b), kinds = /* @__PURE__ */ new Set();
      for (const o of g2.buildings) if (BUILDINGS[o.type].cat === "decor" && o.build <= 0) {
        const [x, y] = g2.center(o);
        if (Math.hypot(x - cx, y - cy) <= 4.6) kinds.add(o.type);
      }
      return b.st_ = kinds.size;
    };
    const pretty = (g2) => g2.buildings.filter((b) => BUILDINGS[b.type].house && b.build <= 0 && near(g2, b) >= 4).length;
    const kinds2 = (g2) => new Set(g2.buildings.filter((b) => BUILDINGS[b.type].cat === "decor").map((b) => b.type)).size;
    street_default = {
      id: "street",
      name: "Street life",
      blurb: "Benches, lamps, ponds and statues to make a street your own. A mix of them makes homes happier.",
      content: {
        buildings,
        techs: {
          st_garden: { era: 0, name: "Tidy corners", cost: 40, req: ["paths"], unlock: ["st_flowers", "st_bench", "st_sign", "st_hedge"], desc: "Decorations: flower beds, benches, signposts and hedges." },
          st_craft: { era: 1, name: "Street crafts", cost: 200, req: ["st_garden", "pottery"], unlock: ["st_lamp", "st_pots", "st_pond", "st_flags"], desc: "Decorations: lamps, painted pots, ponds and bunting." },
          st_square: { era: 2, name: "Town squares", cost: 1100, req: ["st_craft", "brickmaking"], unlock: ["st_statue", "st_fountain"], desc: "Decorations: statues and fountains." },
          st_modern: { era: 4, name: "Bright streets", cost: 14e3, req: ["st_square", "glass"], unlock: ["st_clock"], desc: "Decoration: the clock tower." },
          st_electric: { era: 5, name: "Glowglobes", cost: 5e4, req: ["st_modern", "sparkage"], unlock: ["st_glow"], desc: "Decoration: soft electric light." }
        },
        goals: [
          { id: "st_one", text: "Make 2 homes proud", hint: "Put four different decorations within four tiles of a home.", give: { coins: 40 }, test: (g2) => [pretty(g2), 2], when: (g2) => !!g2.done.st_garden },
          { id: "st_eight", text: "Put up 8 different decorations", give: { coins: 200 }, test: (g2) => [kinds2(g2), 8], when: (g2) => !!g2.done.st_craft },
          { id: "st_ten", text: "Make 12 homes proud", give: { coins: 500 }, test: (g2) => [pretty(g2), 12], when: (g2) => !!g2.goalsDone.st_one }
        ]
      },
      init: () => ({}),
      home(g2, st, b, put) {
        const n = Math.min(6, near(g2, b));
        if (n) put(n, n > 3 ? "A pretty street" : "Something nice outside");
      },
      demo(g2) {
        for (const k of ["st_garden", "st_craft", "st_square", "st_modern", "st_electric"]) g2.done[k] = 1;
        g2.unlockCache = null;
        const h = g2.buildings.find((b) => b.type === "hearth");
        for (const type of ST_IDS) out: for (let r = 2; r < 14; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r || g2.canPlace(type, h.x + dx, h.y + dy)) continue;
          const q = g2.place(type, h.x + dx, h.y + dy, 0, true);
          if (q.b) q.b.build = 0;
          break out;
        }
      }
    };
  }
});

// ../kindlemark-site-full/src/ext/skies.js
function skPick(g2, st) {
  const s2 = g2.season(), pool = [];
  for (const id in SK) {
    let w = SK[id].odds[s2];
    if (st.last === id) w *= 0.25;
    if (!st.seen[id]) w *= 1.6;
    if (w > 0) pool.push([id, w]);
  }
  let r = g2.rand() * pool.reduce((a, q) => a + q[1], 0);
  for (const [id, w] of pool) if ((r -= w) <= 0) return id;
  return pool[0][0];
}
function skHas(g2, type) {
  return g2.buildings.some((b) => b.type === type && b.build <= 0);
}
// is the bad half of this weather dealt with?
function skCalm(g2, id, ready) {
  if (ready) return true;
  if (id === "fog") return g2.buildings.filter((b) => b.type === "st_lamp" || b.type === "st_glow").length >= 4;
  if (id === "heat") return g2.buildings.some((b) => b.type === "sk_cistern" && (b.s.water || 0) >= 20);
  return false;
}
function skBegin(g2, st) {
  const id = st.next.id, W2 = SK[id], fresh = !st.seen[id];
  st.now = { id, left: W2.last, T: W2.last, ready: st.next.ready ? 1 : 0, bolt: 14 };
  st.last = id;
  st.seen[id] = (st.seen[id] || 0) + 1;
  st.next = null;
  g2.computeMods();
  g2.say(`${W2.say}${fresh ? " First time you have seen it." : ""}`, W2.bad && !st.now.ready ? "bad" : "good");
  if (fresh) g2.learn(Math.max(10, g2.kpRate));
}
function skEnd(g2, st) {
  const was = st.now.id;
  st.now = null;
  if ((was === "rain" || was === "storm") && g2.rand() < 0.35) st.now = { id: "bow", left: SK.bow.last, T: SK.bow.last, ready: 0, bolt: 0 };
  if (st.now) {
    st.seen.bow = (st.seen.bow || 0) + 1;
    g2.say(SK.bow.say, "good");
  }
  skAhead(g2, st);
  g2.computeMods();
}
function skAhead(g2, st) {
  st.next = { id: skPick(g2, st), at: g2.time + 150 + g2.rand() * 170, ready: 0 };
}
function skBolt(g2, st) {
  const mast = g2.buildings.find((b) => b.type === "sk_mast" && b.build <= 0);
  if (mast) {
    st.flash = { x: mast.x + 0.5, y: mast.y + 0.3, t: g2.time };
    st.caught++;
    g2.learn(Math.max(30, g2.kpRate * 0.35));
    g2.say("Lightning, straight down the mast. The scholars are delighted.", "good", mast.id);
    return;
  }
  const l = g2.buildings.filter((b) => b.build <= 0 && b.type !== "hearth" && !b.type.startsWith("gw_") && BUILDINGS[b.type].cycle && !st.fires.some((f) => f.id === b.id));
  if (!l.length || st.now.ready && g2.rand() < 0.6) return;
  const b = l[g2.rand() * l.length | 0], [x, y] = g2.center(b);
  st.flash = { x, y, t: g2.time };
  st.fires.push({ id: b.id, left: 80, bell: 0 });
  g2.say(`Lightning! The ${BUILDINGS[b.type].name.toLowerCase()} is burning. Touch the flame to put it out.`, "bad", b.id);
}
function skDouse(g2, st, id, how) {
  const i = st.fires.findIndex((f) => f.id === +id);
  if (i < 0) return "That fire is out.";
  if (!how && !g2.pay({ water: 6 })) return "You need 6 water to put it out.";
  st.fires.splice(i, 1);
  st.doused++;
  const b = g2.byId.get(+id);
  if (b) g2.rate(b);
  g2.say(how ? "The fire bell brought people running. It is out." : "Out. A bit singed, nothing worse.", "good", +id);
  return null;
}
function skStar(g2, st) {
  const h = g2.buildings.find((b) => b.type === "hearth");
  if (!h) return;
  for (let i = 0; i < 60; i++) {
    const a = g2.rand() * 6.283, r = 4 + g2.rand() * 9, x = Math.round(h.x + Math.cos(a) * r), y = Math.round(h.y + Math.sin(a) * r), k = y * MAP + x;
    if (x < 2 || y < 2 || x > MAP - 3 || y > MAP - 3 || g2.occ[k] || ![T.GRASS, T.SAND, T.FERTILE].includes(g2.terrain[k])) continue;
    st.star = { x, y, left: 75, born: g2.time };
    g2.say("A star came down near town. Go and pick it up!", "good");
    return;
  }
}
function skCatch(g2, st) {
  const e = g2.era + 1, r = g2.rand();
  st.star = null;
  st.stars++;
  if (st.stars % 5 === 0) {
    g2.legacy.embers += 1;
    g2.legacy.total += 1;
    g2.say("This one is still burning. You put it with the embers: +1 ember.", "great");
  } else if (r < 0.4) {
    const c = Math.round(20 * Math.pow(e, 1.8));
    g2.coins += c;
    g2.say(`Star iron. A smith pays ${c} coins for it.`, "good");
  } else if (r < 0.75) {
    g2.learn(Math.max(20, g2.kpRate * 1.5));
    g2.say("It is humming. The scholars will not stop talking about it.", "good");
  } else {
    g2.buff("Starlight", { happy: 10, prod: 0.1 }, 150);
    g2.say("Everybody made a wish. +10 happiness and all work +10% for a while.", "good");
  }
}
function skPrepare(g2, st) {
  const q = st.next, W2 = q && SK[q.id];
  if (!W2?.prep) return "There is nothing to get ready for.";
  if (!skHas(g2, "sk_vane")) return "Build a weathercock to know what is coming.";
  if (q.ready) return "Already done.";
  const cost = skCost(g2, q.id);
  if (!g2.pay(cost)) return "Not enough in store.";
  q.ready = 1;
  st.preps++;
  g2.say(W2.prep.said, "good");
  return null;
}
function skCost(g2, id) {
  const o = {}, n = 1 + Math.min(8, (g2.pop || 0) / 45);
  for (const k in SK[id].prep.cost) o[k] = Math.round(SK[id].prep.cost[k] * n);
  return o;
}
function skFx(g2, n) {
  const W2 = SK[n.id], out = [W2.good];
  if (W2.bad && !skCalm(g2, n.id, n.ready)) out.push(W2.bad);
  return out;
}
function skWords(fx) {
  const nm = { farm: "farms", forage: "foragers", speed: "carriers", know: "knowledge", happy: "happiness", prod: "all work", warm: "winter firewood", fish: "fishing" };
  return Object.keys(fx || {}).map((k) => `${nm[k]} ${fx[k] > 0 ? "+" : "−"}${k === "happy" ? Math.abs(fx[k]) : Math.round(Math.abs(fx[k]) * 100) + "%"}`).join(", ").replace(/^./, (c) => c.toUpperCase());
}
var SK, skies_default;
var init_skies = __esm({
  "../kindlemark-site-full/src/ext/skies.js"() {
    init_data();
    // odds: spring, summer, autumn, winter
    SK = {
      rain: { name: "Long rain", odds: [5, 2, 4, 0], last: 90, say: "Rain, the steady kind.", good: { farm: 0.3, forage: 0.15 }, bad: { speed: -0.15 }, prep: { name: "Lay planks over the mud", cost: { wood: 12 }, said: "Planks are down. Let it rain." } },
      heat: { name: "Heatwave", odds: [0, 5, 1, 0], last: 90, say: "It is too hot to argue.", good: { fish: 0.25 }, bad: { farm: -0.25, happy: -7 }, prep: { name: "Fill every jar", cost: { water: 20 }, said: "Every jar is full and in the shade." }, note: "A cistern with 20 water in it does the same." },
      storm: { name: "Thunderstorm", odds: [2, 3, 3, 0], last: 70, say: "Thunder over the hills. Watch for fires.", good: { farm: 0.15 }, bad: { prod: -0.1 }, prep: { name: "Tie everything down", cost: { wood: 15 }, said: "Shutters shut, ropes tight. Fires are less likely too." }, note: "Lightning can set a workplace alight. Touch the flame to put it out." },
      fog: { name: "Thick fog", odds: [2, 0, 4, 2], last: 80, say: "Fog so thick you could lose a cow in it.", good: { know: 0.2 }, bad: { speed: -0.25 }, prep: { name: "Hang lanterns on the paths", cost: { wood: 10, honey: 1 }, said: "A light at every corner." }, note: "Four street lamps do the same." },
      gale: { name: "Autumn gale", odds: [1, 0, 4, 2], last: 70, say: "Hold on to your hat.", good: { forage: 0.3 }, bad: { speed: -0.15, happy: -4 }, prep: { name: "Make kites of it", cost: { paper: 2, wood: 6 }, said: "Every child in town has a kite." } },
      snow: { name: "Blizzard", odds: [0, 0, 0, 5], last: 90, say: "Snow, sideways.", good: { know: 0.1 }, bad: { warm: 0.6, speed: -0.2 }, prep: { name: "Share out the woodpile", cost: { wood: 25 }, said: "No house is short tonight." } },
      aurora: { name: "Northern lights", odds: [0, 0, 1, 3], last: 80, say: "The sky has turned green. Everybody is outside.", good: { know: 0.35, happy: 8 } },
      stars: { name: "Falling stars", odds: [1, 3, 1, 2], last: 70, say: "The stars are falling. Some come down close by.", good: { happy: 5 }, note: "Touch a fallen star to pick it up. Every fifth one is an ember." },
      bow: { name: "Rainbow", odds: [0, 0, 0, 0], last: 50, say: "A rainbow, both ends of it.", good: { happy: 10 }, note: "Sometimes follows rain." }
    };
    skies_default = {
      id: "skies",
      name: "Skies",
      blurb: "Weather that matters: storms to prepare for, fires to put out, falling stars to catch.",
      content: {
        buildings: {
          sk_vane: { name: "Weathercock", cat: "town", w: 1, h: 1, cost: { wood: 10, clay: 6 }, time: 6, unique: true, desc: "Tells you what weather is coming and when, so you can get ready for it." },
          sk_cistern: { name: "Cistern", cat: "food", w: 1, h: 1, cost: { stone: 16, clay: 10 }, time: 8, cycle: 14, out: { water: 3 }, desc: "Gathers rain with nobody minding it: slowly in dry weather, four times as fast in rain. While it holds 20 water, heatwaves do no harm." },
          sk_bell: { name: "Fire bell", cat: "town", w: 1, h: 1, cost: { bronze: 6, planks: 8 }, time: 8, desc: "Puts out any fire within fourteen tiles by itself, in a few seconds." },
          sk_mast: { name: "Lightning mast", cat: "town", w: 1, h: 1, cost: { steel: 8, wire: 6 }, time: 12, unique: true, desc: "Every bolt strikes here and nowhere else, and each one teaches your scholars something." }
        },
        techs: {
          sk_vanes: { era: 1, name: "Weather lore", cost: 150, req: ["clayage"], unlock: ["sk_vane", "sk_cistern"], desc: "Skies: see weather coming, and keep the rain." },
          sk_bells: { era: 2, name: "Fire watch", cost: 1200, req: ["smelting", "sk_vanes"], unlock: ["sk_bell"] },
          sk_masts: { era: 5, name: "Lightning masts", cost: 6e4, req: ["sparkage", "sk_bells"], unlock: ["sk_mast"] }
        },
        goals: [
          { id: "sk_ready", text: "Get ready for a storm, or any bad weather", hint: "Learn Weather lore and put up a weathercock. Then open the Sky book (Q).", give: { coins: 40 }, test: (g2) => [Math.min(1, g2.x.skies.preps), 1], when: (g2) => !!g2.done.sk_vanes },
          { id: "sk_star", text: "Catch a fallen star", give: { coins: 40 }, test: (g2) => [Math.min(1, g2.x.skies.stars), 1], when: (g2) => !!g2.x.skies.seen.stars },
          { id: "sk_all", text: "See every kind of weather", give: { coins: 400 }, test: (g2) => [Object.keys(g2.x.skies.seen).length, 9], when: (g2) => Object.keys(g2.x.skies.seen).length >= 4 },
          { id: "sk_ten", text: "Catch 10 fallen stars", give: { coins: 600 }, test: (g2) => [g2.x.skies.stars, 10], when: (g2) => g2.x.skies.stars >= 3 }
        ]
      },
      init: () => ({ now: null, next: null, last: null, seen: {}, fires: [], star: null, stars: 0, doused: 0, caught: 0, preps: 0, flash: null }),
      loaded(g2, st) {
        st.fires = st.fires.filter((f) => g2.byId.has(f.id));
        st.flash = null;
        if (st.now && !SK[st.now.id]) st.now = null;
        if (st.next && !SK[st.next.id]) st.next = null;
      },
      on(g2, st, type, d) {
        if (type === "remove") st.fires = st.fires.filter((f) => f.id !== d.id);
      },
      mods(g2, st, add) {
        if (st.now) for (const fx of skFx(g2, st.now)) add(fx);
      },
      rate(g2, st, b, x) {
        if (b.type === "sk_cistern") {
          const n = st.now?.id;
          x(n === "rain" || n === "storm" ? 2 : 0.5, n === "rain" || n === "storm" ? "It is raining" : "Dry weather");
        }
        if (st.fires.some((f) => f.id === b.id)) x(0.02, "On fire");
      },
      second(g2, st) {
        if (g2.quiet || g2.still) {
          if (g2.quiet && st.next) st.next.at++;
          return;
        }
        for (const f of [...st.fires]) {
          const b = g2.byId.get(f.id);
          if (!b) {
            st.fires.splice(st.fires.indexOf(f), 1);
            continue;
          }
          const [x, y] = g2.center(b);
          if (g2.buildings.some((o) => o.type === "sk_bell" && o.build <= 0 && Math.hypot(g2.center(o)[0] - x, g2.center(o)[1] - y) <= 14) && ++f.bell >= 5) skDouse(g2, st, f.id, 1);
          else if (--f.left <= 0) {
            st.fires.splice(st.fires.indexOf(f), 1);
            b.build = 15;
            g2.touch(false);
            g2.say(`The ${BUILDINGS[b.type].name.toLowerCase()} burned until it stopped. It needs a little mending.`, "bad", b.id);
          }
        }
        if (st.star && --st.star.left <= 0) st.star = null;
        if (st.now) {
          if (st.now.id === "storm" && --st.now.bolt <= 0) {
            st.now.bolt = 22 + g2.rand() * 14;
            skBolt(g2, st);
          }
          if (st.now.id === "stars" && !st.star && st.now.left % 24 === 5) skStar(g2, st);
          // a lamp or a cistern finished mid-weather counts at once
          const calm = skCalm(g2, st.now.id, st.now.ready);
          if (calm !== st.now.calm) {
            st.now.calm = calm;
            g2.computeMods();
          }
          if (--st.now.left <= 0) skEnd(g2, st);
          return;
        }
        if (!st.next) {
          if ((g2.pop || 0) >= 14) skAhead(g2, st);
        } else if (g2.time >= st.next.at) {
          // the season may have turned since it was forecast
          if (!SK[st.next.id].odds[g2.season()]) st.next = { ...st.next, id: skPick(g2, st), ready: 0 };
          skBegin(g2, st);
        }
      },
      advice(g2, st, add) {
        for (const f of st.fires) add(3, `The ${BUILDINGS[g2.byId.get(f.id)?.type]?.name.toLowerCase()} is on fire`, f.id);
        const q = st.next;
        if (q && SK[q.id].prep && !q.ready && skHas(g2, "sk_vane") && q.at - g2.time < 90 && !skCalm(g2, q.id, 0)) add(2, `${SK[q.id].name} in ${Math.ceil(q.at - g2.time)} s. Get ready in the Sky book`);
      },
      explain(g2, st, b) {
        if (st.fires.some((f) => f.id === b.id)) return ["bad", "On fire! Put it out before it needs mending."];
        if (b.type === "sk_vane") {
          const q = st.next;
          return ["ok", st.now ? `${SK[st.now.id].name}, for another ${Math.ceil(st.now.left)} s.` : q ? `${SK[q.id].name} in about ${Math.max(1, Math.round((q.at - g2.time) / 60))} min.` : "Quiet skies."];
        }
        return null;
      },
      inspect(ui, g2, st, b) {
        if (st.fires.some((f) => f.id === b.id)) return `<section>${ui.kit.btn("x-skies", `douse:${b.id}`, "Put it out", "go wideb")}<p>${ui.cost({ water: 6 })}</p></section>`;
        return b.type === "sk_vane" ? `<section>${ui.kit.btn("open", "skies", "Open the Sky book", "wideb")}</section>` : "";
      },
      pick(app2, g2, st, at3) {
        if (st.star && Math.hypot(at3[2] - st.star.x - 0.5, at3[3] - st.star.y - 0.4) < 1) {
          skCatch(g2, st);
          play("goal");
          app2.ui.render();
          return true;
        }
        for (const f of st.fires) {
          const b = g2.byId.get(f.id);
          if (b && Math.abs(at3[2] - b.x - b.w / 2) < 0.8 && at3[3] > b.y - 1.1 && at3[3] < b.y + 0.6) {
            app2.try(skDouse(g2, st, f.id), "built");
            return true;
          }
        }
        return false;
      },
      // sits inside the season dial
      badge: (g2, st) => st.now ? skIcon(st.now.id) : "",
      seasonTip: (g2, st) => st.now ? `<b>${SK[st.now.id].name}</b>, ${Math.ceil(st.now.left)} s left<br>${skFx(g2, st.now).map(skWords).join(", ")}` : "",
      book: {
        label: "Sky",
        key: "Q",
        title: "Skies",
        show: (g2, st) => Object.keys(st.seen).length > 0 || !!g2.done.sk_vanes,
        dot: (g2, st) => !!(st.next && SK[st.next.id].prep && !st.next.ready && skHas(g2, "sk_vane") && st.next.at - g2.time < 120),
        side: (ui, g2, st) => `<span class="mute">${st.stars} star${st.stars === 1 ? "" : "s"} caught, ${st.doused} fire${st.doused === 1 ? "" : "s"} put out${st.caught ? `, ${st.caught} bolt${st.caught === 1 ? "" : "s"} in the mast` : ""}</span>`,
        html(ui, g2, st) {
          const { btn: btn2, bar: bar2, span: span3 } = ui.kit, n = st.now, q = st.next, vane = skHas(g2, "sk_vane");
          const fire = st.fires.map((f) => `<div class="slot"><div class="grow"><b class="bad">${BUILDINGS[g2.byId.get(f.id)?.type]?.name} on fire</b></div>${btn2("x-skies", `douse:${f.id}`, "Put it out", "go")}</div>`).join("");
          const now = n ? `<div class="row">${skIcon(n.id, 48)}<div class="grow"><h3>${SK[n.id].name}</h3><span class="mute">${span3(n.left)} left</span></div></div>${bar2(n.left / n.T, "s")}<span class="good">${skWords(SK[n.id].good)}</span>${SK[n.id].bad ? skCalm(g2, n.id, n.ready) ? `<span class="mute"><s>${skWords(SK[n.id].bad)}</s> dealt with</span>` : `<span class="bad">${skWords(SK[n.id].bad)}</span>` : ""}${SK[n.id].note ? `<span class="mute">${SK[n.id].note}</span>` : ""}` : `<div class="row">${skIcon("clear", 48)}<div><h3>Clear skies</h3><span class="mute">Nothing special going on up there.</span></div></div>`;
          let next2 = '<h3>Next</h3><span class="mute">Too early to say.</span>';
          if (q && !vane) next2 = `<h3>Next</h3><span>Something is on its way. ${g2.unlocked("sk_vane") ? "A weathercock (Town) would tell you what." : "Study Weather lore to put up a weathercock and find out what."}</span>`;
          else if (q) {
            const W2 = SK[q.id], cost = W2.prep && skCost(g2, q.id), calm = skCalm(g2, q.id, 0);
            next2 = `<div class="row">${skIcon(q.id, 48)}<div class="grow"><h3>${W2.name}</h3><span class="mute">in ${span3(q.at - g2.time)}</span></div></div><span class="good">${skWords(W2.good)}</span>${W2.bad ? `<span class="${q.ready || calm ? "mute" : "bad"}">${skWords(W2.bad)}</span>` : ""}${W2.prep ? q.ready ? '<span class="good">You are ready for it.</span>' : calm ? '<span class="good">What you have built already covers it.</span>' : `${btn2("x-skies", "prepare", W2.prep.name, "go", g2.canPay(cost) ? "" : "disabled")}<span>${ui.cost(cost)}</span>` : ""}${W2.note ? `<span class="mute">${W2.note}</span>` : ""}`;
          }
          const all = Object.keys(SK).map((k) => st.seen[k] ? `<div class="card"><div class="row">${skIcon(k, 40)}<div><b>${SK[k].name}</b><br><span class="mute">seen ${st.seen[k]} time${st.seen[k] > 1 ? "s" : ""}</span></div></div><span class="good">${skWords(SK[k].good)}</span>${SK[k].bad ? `<span class="bad">${skWords(SK[k].bad)}</span>` : ""}</div>` : `<div class="card" style="opacity:.6"><div class="row">${skIcon("none", 40)}<div><b>Not seen yet</b></div></div></div>`).join("");
          return `${fire}<div class="two" style="margin:4px 0 18px"><div class="card">${now}</div><div class="card">${next2}</div></div><h3>Weather you have seen</h3><p class="mute">The first of each teaches your scholars a little. Weather keeps still while you are away.</p><div class="cards" style="margin-top:8px">${all}</div>`;
        }
      },
      actions: {
        prepare: (app2, g2, st) => skPrepare(g2, st),
        douse: (app2, g2, st, id) => skDouse(g2, st, id)
      },
      demo(g2, st) {
        g2.done.sk_vanes = 1;
        g2.unlockCache = null;
        const h = g2.buildings.find((b) => b.type === "hearth");
        for (const type of ["sk_vane", "sk_cistern", "sk_bell", "sk_mast"]) out: for (let r = 2; r < 14; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r || g2.canPlace(type, h.x + dx, h.y + dy)) continue;
          const q = g2.place(type, h.x + dx, h.y + dy, 0, true);
          if (q.b) q.b.build = 0;
          break out;
        }
        st.seen = { rain: 3, heat: 1, storm: 1, fog: 2 };
        st.next = { id: "storm", at: g2.time + 80, ready: 0 };
        st.stars = 3;
      }
    };
  }
});

// ../kindlemark-site-full/src/ext/digs.js
function dgSets(g2) {
  return Object.keys(DG_SETS).filter((k) => DG_SETS[k].era <= g2.era);
}
function dgWhole(st, k) {
  return DG_SETS[k].pieces.every((p) => st.found[p[0]]);
}
function dgSpot(g2, st) {
  const h = g2.buildings.find((b) => b.type === "hearth");
  if (!h) return null;
  for (let i = 0; i < 300; i++) {
    const a = g2.rand() * 6.283, r = 7 + g2.rand() * 19, x = Math.round(h.x + Math.cos(a) * r), y = Math.round(h.y + Math.sin(a) * r), k = y * MAP + x;
    if (x < 3 || y < 3 || x > MAP - 4 || y > MAP - 4 || g2.occ[k] || g2.road[k] || ![T.GRASS, T.SAND, T.FERTILE].includes(g2.terrain[k])) continue;
    if (st.sites.some((q) => Math.hypot(q.x - x, q.y - y) < 5)) continue;
    return [x, y];
  }
  return null;
}
// a fresh piece most of the time, so sets do get finished
function dgPiece(g2, st, not) {
  const all = dgSets(g2).flatMap((k) => DG_SETS[k].pieces.map((p) => p[0])).filter((p) => !not.includes(p)), miss = all.filter((p) => !st.found[p]);
  const pool = miss.length && g2.rand() < 0.75 ? miss : all;
  return pool.length ? pool[g2.rand() * pool.length | 0] : null;
}
function dgNew(g2, st) {
  const at3 = dgSpot(g2, st);
  if (!at3) return false;
  const items = [], used = /* @__PURE__ */ new Set(), n = 2 + (g2.rand() < 0.45 ? 1 : 0);
  for (let i = 0; i < n; i++) {
    const p = dgPiece(g2, st, items.map((q) => q.p));
    if (!p) break;
    for (let t2 = 0; t2 < 80; t2++) {
      const [w, h] = DG_SHAPES[g2.rand() * DG_SHAPES.length | 0], x = g2.rand() * (DG_W - w + 1) | 0, y = g2.rand() * (DG_H - h + 1) | 0, cells = [];
      for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) cells.push((y + b) * DG_W + x + a);
      if (cells.some((c) => used.has(c))) continue;
      cells.forEach((c) => used.add(c));
      items.push({ p, x, y, w, h });
      break;
    }
  }
  if (!items.length) return false;
  const hard = Array.from({ length: DG_W * DG_H }, () => g2.rand() < 0.16 ? 2 : 1);
  st.sites.push({ id: ++st.seq, x: at3[0], y: at3[1], items, left: hard, n: 0 });
  return true;
}
function dgCells(q) {
  const o = [];
  for (let b = 0; b < q.h; b++) for (let a = 0; a < q.w; a++) o.push((q.y + b) * DG_W + q.x + a);
  return o;
}
function dgStaffed(g2) {
  return g2.buildings.some((b) => b.type === "dg_camp" && b.build <= 0 && b.staff > 0);
}
function dgStroke(g2, st, id, i) {
  const q = st.sites.find((s2) => s2.id === +id);
  i = +i;
  if (!q) return "That dig is closed.";
  if (!(q.left[i] > 0)) return null;
  if (!dgStaffed(g2)) return "The digging camp needs workers.";
  if (st.str < 1) return "The crew is resting. They get a stroke back every few seconds.";
  st.str -= 1;
  q.left[i]--;
  q.n++;
  for (const it of q.items) if (!it.got && dgCells(it).every((c) => q.left[c] <= 0)) {
    it.got = 1;
    const had = st.found[it.p] || 0, nm = DG_NAME[it.p];
    st.found[it.p] = had + 1;
    st.total++;
    if (had) {
      st.spare++;
      g2.say(`Another ${nm.toLowerCase()}. It goes with the spares.`, "good");
    } else {
      g2.say(`Found: ${nm}.`, "great");
      const k = Object.keys(DG_SETS).find((s2) => DG_SETS[s2].pieces.some((p) => p[0] === it.p));
      if (dgWhole(st, k)) {
        g2.say(`${DG_SETS[k].name} is complete.${dgMuseum(g2) ? ` ${DG_SETS[k].desc}.` : " Build a museum to put it on show."}`, "great");
        g2.computeMods();
      }
    }
    g2.emit("dug", it.p);
  }
  if (q.items.every((it) => it.got)) {
    st.sites.splice(st.sites.indexOf(q), 1);
    st.done++;
    st.next = Math.max(st.next, g2.time + 90);
    const c = Math.round(10 * Math.pow(g2.era + 1, 1.7));
    g2.coins += c;
    st.last = { items: q.items, id: q.id };
    g2.say(`Dig finished. +${c} coins.`, "good");
  }
  return null;
}
function dgMuseum(g2) {
  return g2.buildings.some((b) => b.type === "dg_museum" && b.build <= 0);
}
function dgBoard(ui, g2, st, q) {
  let h = "";
  for (let i = 0; i < DG_W * DG_H; i++) {
    const it = q.items.find((o) => dgCells(o).includes(i)), x = i % DG_W, y = i / DG_W | 0;
    if (q.left[i] > 0) {
      h += `<button class="dg ${q.left[i] > 1 ? "hard" : ""}" data-a="x-digs" data-v="dig:${q.id}:${i}" aria-label="Row ${y + 1}, column ${x + 1}, ${q.left[i] > 1 ? "stony" : "earth"}"></button>`;
      continue;
    }
    if (it) {
      const s2 = `background-image:url(${dgIcon(it.p, 1)});background-size:${it.w * 100}% ${it.h * 100}%;background-position:${it.w > 1 ? (x - it.x) / (it.w - 1) * 100 : 0}% ${it.h > 1 ? (y - it.y) / (it.h - 1) * 100 : 0}%`;
      h += `<span class="dg bit ${it.got ? "got" : ""}" style="${s2}"></span>`;
    } else {
      let n = 0;
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
        const X = x + a, Y = y + b;
        if (X >= 0 && Y >= 0 && X < DG_W && Y < DG_H && q.items.some((o) => dgCells(o).includes(Y * DG_W + X))) n++;
      }
      h += `<span class="dg open">${n || ""}</span>`;
    }
  }
  return `<div class="digbox">${h}</div>`;
}
var DG_W, DG_H, DG_SHAPES, DG_SETS, DG_NAME, digs_default;
var init_digs = __esm({
  "../kindlemark-site-full/src/ext/digs.js"() {
    init_data();
    DG_W = 7;
    DG_H = 5;
    DG_SHAPES = [[1, 2], [2, 1], [2, 2], [3, 1], [1, 3], [2, 2]];
    DG_SETS = {
      fire: { era: 1, name: "The First Fire", desc: "All work +5%", fx: { prod: 0.05 }, text: "Somebody camped here long before you did. They were cold, too.", pieces: [["flint", "Flint striker"], ["needle", "Bone needle"], ["pebble", "Painted pebble"], ["bowl", "Ash bowl"]] },
      river: { era: 1, name: "The River People", desc: "Fishing +20%, foragers +10%", fx: { fish: 0.2, forage: 0.1 }, text: "They named every bend of the water. None of the names were kept.", pieces: [["whistle", "Reed whistle"], ["hook", "Shell fish-hook"], ["boat", "Clay boat"], ["weight", "Net weight"]] },
      queen: { era: 2, name: "The Potter Queen", desc: "Happiness +4", fx: { happy: 4 }, text: "She ruled eleven streets, and signed the bottom of every cup.", pieces: [["cup", "Spiral cup"], ["comb", "Queen’s comb"], ["bead", "Blue bead"], ["crown", "Broken crown"]] },
      walkers: { era: 2, name: "The Bronze Walkers", desc: "Carriers 10% faster", fx: { speed: 0.1 }, text: "They crossed the whole world on foot, and stopped here for lunch.", pieces: [["mirror", "Bronze mirror"], ["bit", "Horse bit"], ["disc", "Star disc"], ["pin", "Cloak pin"]] },
      sleep: { era: 3, name: "The Long Sleep", desc: "Knowledge +12%", fx: { know: 0.12 }, text: "Before people there was a warm sea here, and it was very full.", pieces: [["fern", "Fern in stone"], ["shell", "Coiled shell"], ["tooth", "Great tooth"], ["wing", "Small wing"]] },
      sky: { era: 4, name: "Sky Metal", desc: "All work +8%, trade prices 10% better", fx: { prod: 0.08, trade: 0.1 }, text: "Nobody can say who made these, or when. They are still warm.", pieces: [["rings", "Dial of rings"], ["eye", "Glass eye"], ["hum", "Humming stone"], ["key", "Key with no lock"]] }
    };
    DG_NAME = Object.fromEntries(Object.values(DG_SETS).flatMap((q) => q.pieces));
    digs_default = {
      id: "digs",
      name: "Old Ground",
      blurb: "Mounds in the valley hide things from long ago. Dig them out piece by piece and fill a museum.",
      content: {
        buildings: {
          dg_camp: { name: "Digging camp", cat: "town", w: 2, h: 2, cost: { wood: 24, stone: 10 }, time: 10, workers: 2, unique: true, desc: "A crew with trowels and patience. While it has workers you can dig at any mound in the valley." },
          dg_museum: { name: "Museum", cat: "town", w: 3, h: 2, cost: { bricks: 24, planks: 20, stone: 24 }, time: 20, workers: 2, unique: true, aura: { r: 10, happy: 6 }, desc: "Puts finished sets on show, which is when they start to help the city. Visitors leave coins: more for every different piece." }
        },
        techs: {
          dg_digging: { era: 1, name: "Digging", cost: 200, req: ["clayage"], unlock: ["dg_camp"], desc: "Old Ground: find out what the mounds are hiding." },
          dg_museums: { era: 2, name: "Museums", cost: 1300, req: ["dg_digging", "brickmaking"], unlock: ["dg_museum"] }
        },
        goals: [
          { id: "dg_first", text: "Dig something out of the ground", hint: "Learn Digging and build a digging camp, then open a mound.", give: { coins: 40 }, test: (g2) => [Math.min(1, g2.x.digs.total), 1], when: (g2) => !!g2.done.dg_digging },
          { id: "dg_set", text: "Complete a set of finds", give: { coins: 200 }, test: (g2) => [Math.min(1, Object.keys(DG_SETS).filter((k) => dgWhole(g2.x.digs, k)).length), 1], when: (g2) => g2.x.digs.total >= 2 },
          { id: "dg_all", text: "Fill the museum: all 24 finds", give: { coins: 5e3 }, test: (g2) => [Object.keys(g2.x.digs.found).length, 24], when: (g2) => Object.keys(g2.x.digs.found).length >= 8 }
        ],
        events: [
          {
            id: "dg_kid",
            title: "Look what I found",
            text: "A small girl has a large bone and a dog who wants it back.",
            a: ["Ask where she got it", "Six more strokes for the digging crew"],
            b: ["Let the dog have it", "+8 happiness for 3 minutes"],
            when: (g2) => g2.buildings.some((b) => b.type === "dg_camp"),
            do: (g2, w) => {
              if (w === "a") g2.x.digs.str = Math.min(DG_MOST + 6, g2.x.digs.str + 6);
              else g2.buff("A very happy dog", { happy: 8 }, 180);
              return null;
            }
          }
        ]
      },
      init: () => ({ sites: [], found: {}, spare: 0, str: 12, total: 0, done: 0, seq: 0, next: 0, last: null }),
      on(g2, st, type, d) {
        // built over: the mound is lost, another turns up later
        if (type === "place" || type === "move") st.sites = st.sites.filter((q) => !(q.x >= d.x && q.x < d.x + d.w && q.y >= d.y && q.y < d.y + d.h));
      },
      mods(g2, st, add) {
        if (g2.buildings && dgMuseum(g2)) for (const k in DG_SETS) if (dgWhole(st, k)) add(DG_SETS[k].fx);
      },
      second(g2, st) {
        const mus = dgMuseum(g2);
        if (mus !== st.mus) {
          st.mus = mus;
          g2.computeMods();
        }
        if (mus && !g2.still) g2.coins += Object.keys(st.found).length * 0.02 * (g2.era + 1);
        if (dgStaffed(g2) && st.str < DG_MOST) st.str = Math.min(DG_MOST, st.str + 1 / 9);
        if (g2.quiet || g2.still || !g2.done.dg_digging) return;
        if (st.sites.length < 3 && g2.time >= st.next) {
          st.next = g2.time + (st.done || st.sites.length > 1 ? 150 : 5);
          if (dgNew(g2, st) && st.sites.length === 1) g2.say("There is an old mound out in the valley. Something is under it.", "info");
        }
      },
      advice(g2, st, add) {
        if (st.sites.length && st.str >= DG_MOST - 0.01 && dgStaffed(g2)) add(1, "The digging crew is rested and ready");
      },
      explain(g2, st, b) {
        if (b.type !== "dg_camp") return null;
        return b.staff ? ["ok", `${Math.floor(st.str)} of ${DG_MOST} strokes ready. ${st.sites.length} mound${st.sites.length === 1 ? "" : "s"} known.`] : ["bad", "The crew has no workers."];
      },
      inspect(ui, g2, st, b) {
        return b.type === "dg_camp" || b.type === "dg_museum" ? `<section>${ui.kit.btn("open", "digs", b.type === "dg_camp" ? "Go and dig" : "See the finds", "go wideb")}</section>` : "";
      },
      pick(app2, g2, st, at3) {
        const q = st.sites.find((s2) => Math.abs(at3[2] - s2.x - 0.5) < 0.9 && at3[3] > s2.y - 0.5 && at3[3] < s2.y + 1.1);
        if (!q) return false;
        app2.ui.open("digs", q.id);
        return true;
      },
      book: {
        label: "Digs",
        key: "E",
        title: "Old Ground",
        show: (g2) => !!g2.done.dg_digging,
        dot: (g2, st) => st.sites.length > 0 && st.str >= DG_MOST - 0.01 && dgStaffed(g2),
        side: (ui, g2, st) => `<span class="mute">${Object.keys(st.found).length} of 24 finds, ${st.done} dig${st.done === 1 ? "" : "s"} finished</span>`,
        html(ui, g2, st, arg) {
          const { btn: btn2, bar: bar2 } = ui.kit, camp = g2.buildings.some((b) => b.type === "dg_camp" && b.build <= 0), q = st.sites.find((s2) => s2.id === +(arg ?? st.at)) || st.sites[0];
          if (q) st.at = q.id;
          const pick2 = st.sites.length > 1 ? `<div class="seg" style="margin-bottom:9px">${st.sites.map((s2, i) => btn2("x-digs", `at:${s2.id}`, `Mound ${i + 1}`, s2 === q ? "on" : "")).join("")}</div>` : "";
          const strokes = `<div class="row"><b class="grow">Strokes</b><span>${Math.floor(st.str)} of ${DG_MOST}</span></div>${bar2(st.str / DG_MOST, "s")}`;
          const board = !camp ? `<p>${g2.unlocked("dg_camp") ? "Build a digging camp (Town) and the crew can start on the mounds." : "Study Digging first."}</p>` : !q ? "<p>No mounds known just now. The crew is out looking.</p>" : `${pick2}${dgBoard(ui, g2, st, q)}`;
          const info = camp && q ? `<div class="menu">${strokes}<p>${q.items.length} thing${q.items.length > 1 ? "s" : ""} buried here, ${q.items.filter((i) => i.got).length} found.</p><p class="mute">A number counts the squares around it that hide something. Stony squares take two strokes. A thing is yours when all of it is clear.</p>${btn2("x-digs", `see:${q.id}`, "Show it on the map")}</div>` : camp ? `<div class="menu">${strokes}</div>` : "";
          const miss = dgSets(g2).flatMap((k) => DG_SETS[k].pieces.map((p) => p[0])).filter((p) => !st.found[p]);
          const sets = Object.keys(DG_SETS).map((k) => {
            const S3 = DG_SETS[k], got = S3.pieces.filter((p) => st.found[p[0]]).length, open2 = S3.era <= g2.era;
            return `<div class="card" ${open2 || got ? "" : 'style="opacity:.6"'}><b>${open2 || got ? S3.name : "Something older"}</b><span class="mute">${open2 || got ? S3.text : `Turns up from the ${ERAS[S3.era].name}.`}</span><div class="finds">${S3.pieces.map(([p, n]) => `<span title="${n}">${st.found[p] ? `<img src="${dgIcon(p)}" alt="${n}">` : '<i>?</i>'}<small>${st.found[p] ? n : ""}</small></span>`).join("")}</div><span class="${got === 4 ? st.mus ? "good" : "warn" : "mute"}">${S3.desc}${got === 4 && !st.mus ? ", once it is in a museum" : ""}</span></div>`;
          }).join("");
          return `<div class="digs"><div>${board}</div>${info}</div><h3 style="margin:18px 0 4px">Finds</h3><p class="mute">${st.mus ? `On show in the museum. Visitors leave ${ui.kit.num(Object.keys(st.found).length * 1.2 * (g2.era + 1))} coins a minute.` : "Sets help the city once they stand in a museum (Age of Bronze)."}${st.spare ? ` You have ${st.spare} spare${st.spare > 1 ? "s" : ""}.` : ""}</p>${st.spare >= 3 && miss.length ? `<p style="margin-top:6px">${btn2("x-digs", "swap", "Trade 3 spares for a piece you are missing", "go")}</p>` : ""}<div class="cards" style="margin-top:8px">${sets}</div>`;
        }
      },
      actions: {
        dig(app2, g2, st, id, i) {
          const n = st.total, r = dgStroke(g2, st, id, i);
          if (!r) play(st.total > n ? "goal" : "road");
          return r;
        },
        at(app2, g2, st, id) {
          st.at = +id;
          app2.ui.modal.arg = void 0;
          return null;
        },
        see(app2, g2, st, id) {
          const q = st.sites.find((s2) => s2.id === +id);
          app2.ui.close();
          if (q) app2.view.focus(q);
          return null;
        },
        swap(app2, g2, st) {
          const miss = dgSets(g2).flatMap((k) => DG_SETS[k].pieces.map((p) => p[0])).filter((p) => !st.found[p]);
          if (st.spare < 3 || !miss.length) return "You need 3 spares.";
          const p = miss[g2.rand() * miss.length | 0];
          st.spare -= 3;
          st.found[p] = 1;
          g2.say(`A collector swapped you: ${DG_NAME[p]}.`, "great");
          g2.computeMods();
          return null;
        }
      },
      demo(g2, st) {
        g2.done.dg_digging = g2.done.dg_museums = 1;
        g2.unlockCache = null;
        const h = g2.buildings.find((b) => b.type === "hearth");
        for (const type of ["dg_camp", "dg_museum"]) out: for (let r = 2; r < 14; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r || g2.canPlace(type, h.x + dx, h.y + dy)) continue;
          const q = g2.place(type, h.x + dx, h.y + dy, 0, true);
          if (q.b) {
            q.b.build = 0;
            q.b.staff = 2;
          }
          break out;
        }
        for (const p of ["flint", "needle", "pebble", "bowl", "whistle", "boat", "cup"]) st.found[p] = 1;
        st.total = 7;
        st.spare = 3;
        st.str = 24;
        while (st.sites.length < 2 && dgNew(g2, st)) ;
      }
    };
  }
});
var DG_MOST = 24;

// ../kindlemark-site-full/src/ext/index.js
var EXTS, MODKEYS, own;
var init_ext = __esm({
  "../kindlemark-site-full/src/ext/index.js"() {
    init_data();
    init_rails();
    init_deep();
    init_neighbours();
    init_wild();
    init_works();
    init_folk();
    init_street();
    init_skies();
    init_digs();
    init_trials();
    EXTS = [rails_default, deep_default, neighbours_default, wild_default, works_default, folk_default, street_default, skies_default, digs_default, trials_default];
    MODKEYS = [];
    own = (kind, id, e) => {
      if (id in kind) throw new Error(`Expansion ${e.id}: "${id}" already exists`);
    };
    for (const e of EXTS) {
      const c = e.content || {};
      for (const [key, to] of [["goods", GOODS], ["buildings", BUILDINGS], ["techs", TECHS], ["relics", RELICS], ["keepers", KEEPERS], ["edicts", EDICTS], ["perks", PERKS], ["sites", SITES]]) for (const id in c[key] || {}) {
        own(to, id, e);
        to[id] = { ...c[key][id], ext: e.id };
        if (key === "goods") GOOD_IDS.push(id);
      }
      for (const id of c.foods || []) if (!FOODS.includes(id)) FOODS.push(id);
      for (const g2 of c.goals || []) GOALS.push({ ...g2, ext: e.id });
      for (const v of c.events || []) EVENTS.push({ ...v, ext: e.id });
      MODKEYS.push(...c.mods || []);
    }
  }
});

// ../kindlemark-site-full/src/sim.js
var N4, T5, TICK2, SEASON2, GOODS4, GOOD_IDS2, FOODS3, TOOLS2, BUILDINGS3, TECHS3, clamp2, HOME_TIER, TOOL_IDS, EXT_HAPPY, EXT_SPEED, FOOD_EVERY, COMFORT_EVERY, WARM_EVERY, Game;
var init_sim = __esm({
  "../kindlemark-site-full/src/sim.js"() {
    init_data();
    init_world();
    init_ext();
    ({ MAP: N4, T: T5, TICK: TICK2, SEASON: SEASON2, GOODS: GOODS4, GOOD_IDS: GOOD_IDS2, FOODS: FOODS3, TOOLS: TOOLS2, BUILDINGS: BUILDINGS3, TECHS: TECHS3 } = data_exports);
    clamp2 = (v, a, b) => v < a ? a : v > b ? b : v;
    HOME_TIER = { hearth: 0, tent: 0, cottage: 1, townhouse: 2, apartment: 3, dome: 4 };
    TOOL_IDS = TOOLS2.map((x) => x.id);
    EXT_HAPPY = 25;
    EXT_SPEED = 2.5;
    FOOD_EVERY = 45;
    COMFORT_EVERY = 260;
    WARM_EVERY = 110;
    Game = class _Game {
      constructor(o = {}) {
        this.v = 1;
        this.seed = o.seed ?? Math.random() * 1e9 | 0;
        this.land = o.land || "valley";
        this.name = o.name || "Kindlemark";
        this.legacy = o.legacy || { embers: 0, total: 0, perks: {}, cities: 0, moon: false };
        this.time = 0;
        this.era = 0;
        this.coins = 25;
        this.nextId = 1;
        this.won = false;
        this.ended = false;
        this.done = {};
        this.research = null;
        this.rp = 0;
        this.queue = [];
        this.kpTotal = 0;
        this.kpRate = 0;
        this.edicts = [];
        this.orders = {};
        this.prices = {};
        this.tradeEarned = 0;
        this.contracts = [];
        this.contractAt = 0;
        this.goalsDone = {};
        this.edictEver = false;
        this.made = {};
        this.hungry = false;
        this.wintersOk = 0;
        this.event = null;
        this.eventAt = 420;
        this.buffs = [];
        this.log = [];
        this.peakPop = 0;
        this.relics = [];
        this.relicPick = null;
        this.stats = {};
        this.voyages = [];
        this.sites = {};
        this.voyageCount = 0;
        this.keepers = {};
        this.keeperAt = [30, 70, 130, 210, 320];
        this.options = { events: true, autoResearch: true };
        this.immig = 0;
        this.rand = rng(this.seed ^ 119);
        this.off = o.off || {};
        this.initMap(o.edits);
        this.buildings = [];
        this.byId = /* @__PURE__ */ new Map();
        this.flow = { made: {}, used: {} };
        this.rates = { made: {}, used: {} };
        this.flowT = 0;
        this.listeners = [];
        this.undoStack = [];
        this.plans = [];
        this.hist = [];
        this.x = {};
        for (const e of this.exts()) this.x[e.id] = e.init?.(this, o) || {};
        this.computeMods();
        if (this.mods.maps) for (const k of ["paths", "stonework", "storage"]) this.done[k] = 1;
        this.unlockCache = null;
        for (const k of GOOD_IDS2) this.prices[k] = 0.9 + this.rand() * 0.25;
      }
      initMap(edits) {
        this.terrain = makeMap(this.seed, this.land);
        this.edits = edits || {};
        for (const k in this.edits) this.terrain[k] = this.edits[k];
        this.occ = new Int32Array(N4 * N4);
        this.road = new Uint8Array(N4 * N4);
        this.version = 1;
        this.mapVersion = 1;
        this.paths = /* @__PURE__ */ new Map();
      }
      exts() {
        return EXTS.filter((e) => !this.off[e.id]);
      }
      hook(name, ...a) {
        for (const e of EXTS) if (e[name] && !this.off[e.id] && this.x?.[e.id]) e[name](this, this.x[e.id], ...a);
      }
      ask1(name, ...a) {
        for (const e of EXTS) if (e[name] && !this.off[e.id] && this.x?.[e.id]) {
          const r = e[name](this, this.x[e.id], ...a);
          if (r !== void 0 && r !== null) return r;
        }
        return null;
      }
      on(f) {
        this.listeners.push(f);
      }
      emit(type, d) {
        this.hook("on", type, d);
        for (const f of this.listeners) f(type, d);
      }
      say(text, kind = "info", b) {
        if (this.quiet) {
          this.quietLog?.push({ text, kind });
          return;
        }
        this.log.unshift({ t: this.time, text, kind, b });
        if (this.log.length > 60) this.log.pop();
        this.emit("say", { text, kind, b });
      }
      touch(ground2 = true) {
        this.version++;
        if (ground2) this.paths.clear();
      }
      /* ---------- modifiers ---------- */
      computeMods() {
        const m = { prod: 0, forage: 0, wood: 0, farm: 0, winterfarm: 0, fish: 0, mine: 0, carry: 0, speed: 0, carriers: 0, slots: 0, happy: 0, eat: 0, tax: 0, immig: 0, warm: 0, trade: 0, know: 0, away: 0, chest: 0, maps: 0, ship: 0, stream: 0 };
        for (const k of MODKEYS) m[k] = 0;
        const add = (fx, n = 1) => {
          if (fx) for (const k in fx) m[k] += fx[k] * n;
        };
        for (const k in this.done) if (!this.off[TECHS3[k]?.ext]) add(TECHS3[k]?.fx);
        for (const k of this.edicts) add(EDICTS[k].fx);
        for (const k in this.legacy.perks) add(PERKS[k]?.fx, this.legacy.perks[k]);
        for (const k of this.relics) add(RELICS[k]?.fx);
        for (const b of this.buffs || []) add(b.fx);
        for (const k in this.sites) if (this.sites[k] && SITES[k]?.trade) m.trade += SITES[k].trade;
        add(LANDS[this.land].fx);
        const own2 = { ...m };
        if (this.off.trials || !this.x?.trials?.trial) {
          this.hook("mods", add);
          this.xm = {};
          for (const k in m) if (m[k] !== own2[k]) this.xm[k] = m[k] - own2[k];
        } else {
          this.hook("mods", add);
          this.xm = {};
        }
        m.eat = Math.max(-0.7, m.eat);
        m.warm = Math.max(-1, m.warm);
        this.mods = m;
        return m;
      }
      season() {
        return Math.floor(this.time / SEASON2) % 4;
      }
      seasonLeft() {
        return SEASON2 - this.time % SEASON2;
      }
      year() {
        return Math.floor(this.time / SEASON2 / 4) + 1;
      }
      seasonMul(kind) {
        const s2 = this.season(), m = this.mods;
        if (kind === "farm") return s2 === 3 ? Math.min(1, 0.12 + m.winterfarm) : [1.1, 1.25, 1.35][s2];
        if (kind === "forage") return [1, 1.15, 1.25, 0.55][s2];
        return 1;
      }
      unlocked(id) {
        if (!this.unlockCache) {
          const s2 = new Set(START);
          for (const k in this.done) if (!this.off[TECHS3[k]?.ext]) for (const u of TECHS3[k]?.unlock || []) s2.add(u);
          this.unlockCache = s2;
        }
        return this.unlockCache.has(id);
      }
      roadLevel() {
        return this.done.paving ? 2 : this.done.paths ? 1 : 0;
      }
      /* ---------- placement ---------- */
      size(def, rot) {
        return rot % 2 ? [def.h, def.w] : [def.w, def.h];
      }
      center(b) {
        return [b.x + b.w / 2, b.y + b.h / 2];
      }
      canPlace(type, x, y, rot = 0, ignore = 0) {
        const def = BUILDINGS3[type], [w, h] = this.size(def, rot);
        if (def.unique && !ignore && this.buildings.some((b) => b.type === type)) return "You can only have one.";
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
          const X = x + i, Y = y + j;
          if (X < 1 || Y < 1 || X >= N4 - 1 || Y >= N4 - 1) return "Off the edge of the map.";
          const k = Y * N4 + X;
          if (this.terrain[k] === T5.WATER) return "That is water.";
          if (!buildable(this.terrain[k])) return "Too rocky to build on.";
          if (this.occ[k] && this.occ[k] !== ignore) return "Something is already here.";
        }
        if (def.site && this.siteYield(type, x, y, rot) < 0.12) return "Nothing to work with nearby.";
        return this.ask1("canPlace", type, x, y, w, h, ignore);
      }
      siteYield(type, x, y, rot = 0) {
        const def = BUILDINGS3[type];
        if (!def.site) return 1;
        const [w, h] = this.size(def, rot), { t: t2, r, need } = def.site;
        let s2 = 0;
        const cx = x + w / 2, cy = y + h / 2, R = r + Math.max(w, h) / 2;
        for (let Y = Math.max(0, Math.floor(cy - R)); Y <= Math.min(N4 - 1, cy + R); Y++) for (let X = Math.max(0, Math.floor(cx - R)); X <= Math.min(N4 - 1, cx + R); X++) {
          if (Math.hypot(X + 0.5 - cx, Y + 0.5 - cy) > R) continue;
          const wgt = t2[this.terrain[Y * N4 + X]];
          if (!wgt) continue;
          const o = this.occ ? this.occ[Y * N4 + X] : 0;
          if (o && !(X >= x && X < x + w && Y >= y && Y < y + h) && this.terrain[Y * N4 + X] !== T5.WATER) continue;
          s2 += wgt;
        }
        return Math.min(1.3, s2 / need);
      }
      // total amount of a good the city can spend
      stock(good) {
        let s2 = 0;
        for (const b of this.buildings) if (this.gives(b, good)) s2 += b.s[good] || 0;
        return Math.floor(s2 + 1e-6);
      }
      gives(b, good) {
        const d = BUILDINGS3[b.type];
        return b.build <= 0 && (d.store || d.out && d.out[good]);
      }
      stocks() {
        const o = {};
        for (const b of this.buildings) {
          if (b.build > 0) continue;
          const d = BUILDINGS3[b.type];
          if (d.store) for (const k in b.s) o[k] = (o[k] || 0) + b.s[k];
          else if (d.out) for (const k in d.out) o[k] = (o[k] || 0) + (b.s[k] || 0);
        }
        return o;
      }
      canPay(cost) {
        for (const k in cost) if (k === "coins" ? this.coins < cost[k] : this.stock(k) < cost[k]) return false;
        return true;
      }
      missing(cost) {
        const o = [];
        for (const k in cost) {
          const have2 = k === "coins" ? Math.floor(this.coins) : this.stock(k);
          if (have2 < cost[k]) o.push([k, cost[k] - have2]);
        }
        return o;
      }
      pay(cost) {
        if (!this.canPay(cost)) return false;
        for (const k in cost) {
          if (k === "coins") {
            this.coins -= cost[k];
            continue;
          }
          let need = cost[k];
          const src = this.buildings.filter((b) => this.gives(b, k) && b.s[k] > 0).sort((a, b) => b.s[k] - a.s[k]);
          for (const b of src) {
            const n = Math.min(need, b.s[k]);
            b.s[k] -= n;
            need -= n;
            if (need <= 1e-6) break;
          }
          this.flow.used[k] = (this.flow.used[k] || 0) + cost[k];
        }
        return true;
      }
      give(goods) {
        for (const k in goods) {
          if (k === "coins") {
            this.coins += goods[k];
            continue;
          }
          let left2 = goods[k];
          const st = this.buildings.filter((b) => BUILDINGS3[b.type].store && b.build <= 0).sort((a, b) => (b.type === "hearth" ? 1 : 0) - (a.type === "hearth" ? 1 : 0));
          for (const b of st) {
            const room3 = Math.max(0, this.cap(b, k) - (b.s[k] || 0)), n = Math.min(room3, left2);
            b.s[k] = (b.s[k] || 0) + n;
            left2 -= n;
          }
          if (left2 > 0 && st[0]) st[0].s[k] += left2;
        }
      }
      cost(type) {
        return BUILDINGS3[type].cost;
      }
      place(type, x, y, rot = 0, free = false) {
        const err = this.canPlace(type, x, y, rot);
        if (err) return { err };
        if (!free && !this.pay(this.cost(type))) return { err: "Not enough materials." };
        const def = BUILDINGS3[type], [w, h] = this.size(def, rot);
        const b = { id: this.nextId++, type, x, y, w, h, rot, s: {}, build: this.buildings.length ? def.time : 0, lvl: 1, prio: def.prio || 2, staff: 0, p: 0, eff: 0, st: "new", agents: [], hap: 60, n: 0, sat: {} };
        if (def.store) b.deny = {};
        this.attach(b);
        this.undoStack.push({ k: "place", id: b.id });
        if (this.undoStack.length > 40) this.undoStack.shift();
        if (type === "hearth") {
          const c = 1 + this.mods.chest;
          b.n = 6;
          b.s = { wood: 60 + 80 * (c - 1), berries: 50 + 80 * (c - 1), water: 50, stone: 80 * (c - 1) };
        }
        this.emit("place", b);
        return { b };
      }
      /* ---------- plans: things to do as soon as the materials are in ---------- */
      planCost(q) {
        if (q.id) {
          const b = this.byId.get(q.id);
          return !b ? {} : q.k === "home" ? BUILDINGS3[BUILDINGS3[b.type].next]?.cost || {} : this.upCost(b);
        }
        return this.cost(q.type);
      }
      plan(q) {
        if (this.plans.length >= 40) return "Forty plans is plenty. Finish some first.";
        if (q.id) {
          if (this.plans.some((o) => o.id === q.id)) return "same";
        } else {
          const err = this.canPlace(q.type, q.x, q.y, q.rot);
          if (err) return err;
          const [w, h] = this.size(BUILDINGS3[q.type], q.rot);
          if (BUILDINGS3[q.type].unique && this.plans.some((o) => o.type === q.type)) return "That is already planned.";
          if (this.planAt(q.x, q.y, w, h)) return "Something is planned here already.";
        }
        this.plans.push(q);
        this.emit("plan", q);
        return null;
      }
      planAt(x, y, w = 1, h = 1) {
        return this.plans.find((o) => {
          if (o.id) return false;
          const [a, b] = this.size(BUILDINGS3[o.type], o.rot);
          return o.x < x + w && o.x + a > x && o.y < y + h && o.y + b > y;
        });
      }
      unplan(q) {
        const i = this.plans.indexOf(q);
        if (i >= 0) this.plans.splice(i, 1);
        this.emit("plan", q);
      }
      tickPlans() {
        for (const q of this.plans) {
          if (q.id) {
            const b = this.byId.get(q.id);
            if (!b || (q.k === "home" ? !BUILDINGS3[b.type].next || b.type !== q.from : !this.canUp(b) || b.lvl !== q.lvl)) return this.unplan(q);
            if (b.build > 0 || !this.canPay(this.planCost(q))) continue;
            this.unplan(q);
            if (q.k === "home") this.upgradeHome(q.id);
            else this.upgrade(q.id);
            return;
          }
          if (!this.canPay(this.cost(q.type))) continue;
          const r = this.place(q.type, q.x, q.y, q.rot);
          this.unplan(q);
          this.say(r.err ? `${BUILDINGS3[q.type].name} could not go where you planned it. ${r.err}` : `Started on the ${BUILDINGS3[q.type].name.toLowerCase()} you planned.`, r.err ? "bad" : "good", r.b?.id);
          return;
        }
      }
      attach(b) {
        this.buildings.push(b);
        this.byId.set(b.id, b);
        let cleared = false;
        for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) {
          const k = (b.y + j) * N4 + b.x + i;
          this.occ[k] = b.id;
          if (this.road[k]) this.road[k] = 0;
          if (this.terrain[k] === T5.FOREST) {
            this.setTerrain(k, T5.GRASS);
            cleared = true;
          }
        }
        if (cleared) this.mapVersion++;
        this.sites_();
        this.touch();
      }
      setTerrain(k, v) {
        this.terrain[k] = v;
        this.edits[k] = v;
      }
      detach(b) {
        this.buildings.splice(this.buildings.indexOf(b), 1);
        this.byId.delete(b.id);
        for (let i = 0; i < this.occ.length; i++) if (this.occ[i] === b.id) this.occ[i] = 0;
        this.sites_();
        this.touch();
      }
      sites_() {
        for (const b of this.buildings) if (BUILDINGS3[b.type].site) b.site = this.siteYield(b.type, b.x, b.y, b.rot);
      }
      spent(b) {
        const o = { ...this.cost(b.type) };
        let t2 = b.type;
        if (HOME_TIER[t2]) {
          const chain = ["tent", "cottage", "townhouse", "apartment", "dome"];
          for (const c of chain) {
            if (c === t2) break;
            if ((b.from || "tent") === c || chain.indexOf(c) >= chain.indexOf(b.from || "tent")) for (const k in BUILDINGS3[c].cost) o[k] = (o[k] || 0) + BUILDINGS3[c].cost[k];
          }
        }
        for (let l = 1; l < b.lvl; l++) {
          const c = this.upCost(b, l);
          for (const k in c) o[k] = (o[k] || 0) + c[k];
        }
        return o;
      }
      remove(id, undoable = true) {
        const b = this.byId.get(id);
        if (!b) return "Nothing there.";
        if (b.type === "hearth") return "The hearth stays where it is, but you can move it with M.";
        const refund = this.spent(b);
        this.detach(b);
        const back = { ...refund };
        for (const k in b.s) back[k] = (back[k] || 0) + Math.floor(b.s[k]);
        this.give(back);
        for (const k in this.keepers) if (this.keepers[k].at === id) this.keepers[k].at = 0;
        if (undoable) this.undoStack.push({ k: "remove", b, back });
        this.emit("remove", b);
        return null;
      }
      move(id, x, y, rot, undoable = true) {
        const b = this.byId.get(id);
        if (!b) return "Nothing there.";
        const err = this.canPlace(b.type, x, y, rot, id);
        if (err) return err;
        const was = [b.x, b.y, b.rot];
        this.detach(b);
        const [w, h] = this.size(BUILDINGS3[b.type], rot);
        Object.assign(b, { x, y, rot, w, h });
        for (const a of b.agents) if (a && a.phase === "back") b.s[a.good] = (b.s[a.good] || 0) + a.amt;
        b.agents = [];
        this.attach(b);
        if (undoable) this.undoStack.push({ k: "move", id, was });
        this.emit("move", b);
        return null;
      }
      setRoad(x, y, lvl) {
        const k = y * N4 + x;
        if (x < 1 || y < 1 || x >= N4 - 1 || y >= N4 - 1) return "Off the edge of the map.";
        if (this.occ[k]) return "Something is already here.";
        if (this.road[k] === lvl) return "same";
        if (lvl && SOLID.has(this.terrain[k])) return "Too rocky for a path.";
        if (lvl) {
          const c = this.roadCost(k, lvl);
          if (!this.pay(c)) return "Not enough materials.";
        }
        this.undoStack.push({ k: "road", i: k, was: this.road[k], lvl });
        if (this.undoStack.length > 80) this.undoStack.shift();
        this.road[k] = lvl;
        if (lvl && this.terrain[k] === T5.FOREST) {
          this.setTerrain(k, T5.GRASS);
          this.mapVersion++;
          this.sites_();
        }
        this.touch();
        this.emit("road");
        return null;
      }
      roadCost(k, lvl) {
        return this.terrain[k] === T5.WATER ? { wood: 6 } : lvl === 2 ? { stone: 2 } : { wood: 1 };
      }
      undo() {
        const u = this.undoStack.pop();
        if (!u) return "Nothing to undo.";
        if (u.k === "place") {
          this.remove(u.id, false);
          return null;
        }
        if (u.k === "road") {
          if (u.lvl) this.give(this.roadCost(u.i, u.lvl));
          this.road[u.i] = u.was;
          this.touch();
          this.emit("road");
          return null;
        }
        if (u.k === "move") return this.move(u.id, ...u.was, false);
        if (u.k === "remove") {
          if (this.canPlace(u.b.type, u.b.x, u.b.y, u.b.rot)) return "That spot is taken now.";
          if (!this.pay(u.back)) return "The refunded materials are already spent.";
          u.b.agents = [];
          this.attach(u.b);
          this.emit("place", u.b);
          return null;
        }
      }
      /* ---------- upgrades ---------- */
      upCost(b, l = b.lvl) {
        const def = BUILDINGS3[b.type], o = {}, f = 0.7 * Math.pow(1.45, l - 1);
        let worth = 0;
        for (const k in def.cost) {
          const n = Math.ceil(def.cost[k] * f);
          if (n) o[k] = n;
          worth += (GOODS4[k]?.price || 0) * def.cost[k];
        }
        o.coins = Math.round((8 + worth * 0.22) * Math.pow(2.05, l - 1));
        return o;
      }
      canUp(b) {
        const d = BUILDINGS3[b.type];
        return !!(d.cycle || d.store || d.trade) && b.lvl < LEVEL_MAX && !d.stages;
      }
      upgrade(id) {
        const b = this.byId.get(id);
        if (!b) return "Nothing there.";
        if (!this.canUp(b)) return "Already at its best.";
        if (!this.pay(this.upCost(b))) return "Not enough materials.";
        b.lvl++;
        this.touch(false);
        this.emit("up", b);
        return null;
      }
      upgradeHome(id) {
        const b = this.byId.get(id), to = b && BUILDINGS3[b.type].next;
        if (!to) return "Nothing better yet.";
        if (!this.unlocked(to)) return `Research ${BUILDINGS3[to].name} first.`;
        if (b.build > 0) return "Still being built.";
        if (!this.pay(BUILDINGS3[to].cost)) return "Not enough materials.";
        b.from = b.from || b.type;
        b.type = to;
        b.build = BUILDINGS3[to].time;
        b.keep = 1;
        this.touch(false);
        this.emit("retype", b);
        return null;
      }
      setSpec(id, spec2) {
        const b = this.byId.get(id);
        if (!b || b.lvl < 3) return "Needs level 3.";
        b.spec = spec2;
        this.specEver = true;
        this.touch(false);
        return null;
      }
      cap(b, good) {
        const d = BUILDINGS3[b.type], m = 1 + 0.35 * (b.lvl - 1);
        if (d.stages) {
          const st = d.stages[b.stage || 0];
          return st ? st[good] || 0 : 0;
        }
        if (d.store) return Math.round(d.store * m);
        if (d.house) return FOODS3.includes(good) ? 5 + d.house.cap * 1.1 : good === "water" ? 6 + d.house.cap * 1.6 : good === "wood" ? 4 + d.house.cap * 0.9 : 2 + d.house.cap * 0.45;
        if (d.out?.[good]) return Math.max(12, d.out[good] * 6) * m;
        if (d.in?.[good]) return Math.max(6, d.in[good] * 4) * m;
        return 0;
      }
      accepts(b, good) {
        const d = BUILDINGS3[b.type];
        if (!d.store) return false;
        if (b.deny?.[good]) return false;
        if (d.only) return d.only.includes(GOODS4[good].cat);
        return true;
      }
      /* ---------- paths ---------- */
      path(a, b) {
        const key = a.id < b.id ? a.id * 1e6 + b.id : b.id * 1e6 + a.id;
        let p = this.paths.get(key);
        if (p === void 0) {
          const [ax, ay] = this.center(a.id < b.id ? a : b), [bx, by] = this.center(a.id < b.id ? b : a);
          p = this.astar(Math.floor(ax), Math.floor(ay), Math.floor(bx), Math.floor(by), a.id, b.id);
          this.paths.set(key, p);
        }
        return p;
      }
      astar(sx, sy, ex, ey, ida, idb) {
        const g2 = _Game.G ||= new Float32Array(N4 * N4), from = _Game.F ||= new Int32Array(N4 * N4), mark = _Game.M ||= new Uint32Array(N4 * N4);
        const run = _Game.R = (_Game.R || 0) + 1;
        const heap3 = [], S3 = sy * N4 + sx, E = ey * N4 + ex;
        const push = (k, f) => {
          let i = heap3.length;
          heap3.push([f, k]);
          while (i) {
            const p = i - 1 >> 1;
            if (heap3[p][0] <= f) break;
            [heap3[p], heap3[i]] = [heap3[i], heap3[p]];
            i = p;
          }
        };
        const pop = () => {
          const top = heap3[0], l = heap3.pop();
          if (heap3.length) {
            heap3[0] = l;
            let i = 0;
            for (; ; ) {
              let c = 2 * i + 1;
              if (c >= heap3.length) break;
              if (c + 1 < heap3.length && heap3[c + 1][0] < heap3[c][0]) c++;
              if (heap3[c][0] >= heap3[i][0]) break;
              [heap3[c], heap3[i]] = [heap3[i], heap3[c]];
              i = c;
            }
          }
          return top;
        };
        const est = (x, y) => {
          const dx = Math.abs(x - ex), dy = Math.abs(y - ey);
          return (dx + dy - 0.586 * Math.min(dx, dy)) * 0.33;
        };
        g2[S3] = 0;
        mark[S3] = run;
        from[S3] = -1;
        push(S3, est(sx, sy));
        let guard = 0;
        while (heap3.length && guard++ < 9e3) {
          const [f, k] = pop();
          const x = k % N4, y = k / N4 | 0;
          if (k === E) {
            const tiles = [];
            let c = k;
            while (c >= 0) {
              tiles.push(c);
              c = from[c];
            }
            tiles.reverse();
            return { tiles, cost: g2[E] };
          }
          if (f > g2[k] + est(x, y) + 1e-3) continue;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            if (!dx && !dy) continue;
            const X = x + dx, Y = y + dy;
            if (X < 0 || Y < 0 || X >= N4 || Y >= N4) continue;
            const j = Y * N4 + X, c0 = this.stepCost(j, ida, idb);
            if (c0 < 0) continue;
            if (dx && dy && (this.stepCost(y * N4 + X, ida, idb) < 0 || this.stepCost(Y * N4 + x, ida, idb) < 0)) continue;
            const c = g2[k] + (this.stepCost(k, ida, idb) + c0) / 2 * (dx && dy ? 1.414 : 1);
            if (mark[j] !== run || c < g2[j] - 1e-6) {
              mark[j] = run;
              g2[j] = c;
              from[j] = k;
              push(j, c + est(X, Y));
            }
          }
        }
        return null;
      }
      stepCost(k, a, b) {
        const r = this.road[k];
        if (r) return r === 2 ? 0.33 : 0.5;
        const o = this.occ[k];
        if (o) return o === a || o === b ? 1 : BUILDINGS3[this.byId.get(o)?.type]?.cat === "decor" ? 1.6 : 3.5;
        const t2 = this.terrain[k];
        return t2 === T5.WATER ? -1 : t2 === T5.FOREST ? 1.4 : SOLID.has(t2) ? 2.4 : t2 === T5.SAND ? 1.2 : 1;
      }
      /* ---------- logistics ---------- */
      range(b) {
        return (BUILDINGS3[b.type].range || 13) + (b.spec === "haul" ? 6 : 0);
      }
      carriers(b) {
        const d = BUILDINGS3[b.type];
        return (d.carriers ?? 1) + (d.house ? 0 : this.mods.carriers) + (b.spec === "haul" ? 2 : 0) + (d.store && b.lvl > 1 ? Math.floor(b.lvl / 2) : 0);
      }
      carrySlots(b) {
        return 6 * (1 + this.mods.carry) * (BUILDINGS3[b.type].fly ? 2.5 : 1);
      }
      speed(b) {
        return BUILDINGS3[b.type].fly ? 7 : 1.7 * (1 + this.mods.speed);
      }
      sources(b) {
        if (b.srcV === this.version) return b.src;
        b.srcV = this.version;
        const out = [], R = this.range(b), [cx, cy] = this.center(b);
        for (const o of this.buildings) {
          if (o === b) continue;
          const d = BUILDINGS3[o.type];
          if (!d.store && !d.out) continue;
          const [x, y] = this.center(o), ds = Math.hypot(x - cx, y - cy);
          if (ds <= R) out.push([o, ds]);
        }
        b.src = out;
        return out;
      }
      incoming(b, good) {
        let s2 = 0;
        for (const a of b.agents) if (a && a.good === good) s2 += a.amt;
        return s2;
      }
      wants(b) {
        const d = BUILDINGS3[b.type], w = [];
        const add = (k, boost = 1) => {
          const c = this.cap(b, k), have2 = (b.s[k] || 0) + this.incoming(b, k);
          if (have2 < c * 0.86) w.push([k, c - have2, (1 - have2 / c) * boost]);
        };
        if (d.house) {
          add("water", 1.6);
          let food = 0;
          for (const f of FOODS3) food += (b.s[f] || 0) + this.incoming(b, f);
          const fc = this.cap(b, "berries");
          for (const f of FOODS3) {
            const have2 = (b.s[f] || 0) + this.incoming(b, f), each = fc * 0.5;
            if (have2 < each && food < fc * 1.6) w.push([f, each - have2, 1.5 * (1 - have2 / each)]);
          }
          if (this.season() >= 2) add("wood", this.season() === 3 ? 1.5 : 0.7);
          for (const k of d.house.needs) add(k, 0.8);
          if (HOME_TIER[b.type] >= 1 && !d.house.needs.includes("spices")) add("spices", 0.4);
          return w;
        }
        if (d.stages) {
          const st = d.stages[b.stage || 0];
          if (st) for (const k in st) {
            const have2 = (b.s[k] || 0) + this.incoming(b, k);
            if (have2 < st[k]) w.push([k, Math.ceil(st[k] - have2), 1 - 0.5 * have2 / st[k]]);
          }
          return w;
        }
        if (d.in) {
          for (const k in d.in) add(k);
          if (d.kp && d.in.berries && this.foodDays() < 40) return [];
        }
        if (d.tools && !b.toolIn) {
          const cur = b.tool ? b.tool.t : -1, low2 = !b.tool || b.tool.u < 6;
          for (let i = TOOLS2.length - 1; i >= 0; i--) {
            if (i < cur || i === cur && !low2) break;
            w.push([TOOL_IDS[i], 1, 1.1]);
          }
        }
        return w;
      }
      seek(b) {
        const d = BUILDINGS3[b.type], src = this.sources(b), room3 = this.carrySlots(b);
        let best2 = null, bs = 0;
        const consider = (o2, ds, k, want, urg, store2) => {
          const od = BUILDINGS3[o2.type];
          if (o2.build > 0) return;
          const have2 = o2.s[k] || 0;
          if (have2 < 1) return;
          if (od.house && !od.store) return;
          if (!od.store && !od.out?.[k]) return;
          if (store2 && od.store) {
            if (od.house && !o2.deny?.[k]) {
              if (have2 / this.cap(o2, k) < 0.5) return;
            } else {
              const mine = ((b.s[k] || 0) + this.incoming(b, k)) / this.cap(b, k), theirs = have2 / this.cap(o2, k);
              if (theirs - mine < (GOODS4[k].cat === "food" && mine < 0.2 ? 0.15 : 0.3)) return;
            }
          }
          const max = Math.max(1, Math.floor(room3 / GOODS4[k].slots)), amt2 = Math.floor(Math.min(have2, want, max));
          if (amt2 < 1) return;
          const full = amt2 / max, prod = !od.store ? 1 + 0.8 * (have2 / this.cap(o2, k)) : 1;
          const sc = (urg * urg + 0.05) * (0.25 + full) * prod / (ds + 5);
          if (sc > bs && this.route(b, o2)) {
            bs = sc;
            best2 = [o2, k, amt2];
          }
        };
        if (d.store) {
          for (const [o2, ds] of src) {
            const od = BUILDINGS3[o2.type];
            if (od.store && od.fly !== d.fly && d.type === "hearth") continue;
            for (const k in od.store ? o2.s : od.out) {
              if (!this.accepts(b, k)) continue;
              const c2 = this.cap(b, k), have2 = (b.s[k] || 0) + this.incoming(b, k);
              if (have2 >= c2 - 1) continue;
              consider(o2, ds, k, c2 - have2, (0.3 + 0.7 * (1 - have2 / c2)) * (GOODS4[k].cat === "food" && have2 < c2 * 0.25 ? 1.8 : 1), true);
            }
          }
        } else {
          const ws = this.wants(b);
          for (const [k, r, u] of ws) for (const [o2, ds] of src) consider(o2, ds, k, Math.max(1, r), u, false);
          if (best2 && TOOL_IDS.includes(best2[1])) best2[2] = 1;
        }
        if (!best2) return null;
        const [o, good, amt] = best2;
        o.s[good] -= amt;
        const c = this.route(b, o), t2 = c / this.speed(b) + 0.6;
        return { src: o.id, good, amt, phase: "go", t: 0, T: Math.max(1, t2) };
      }
      route(b, o) {
        if (BUILDINGS3[b.type].fly) {
          const [a, c] = this.center(b), [e, f] = this.center(o);
          return Math.hypot(a - e, c - f) + 0.1;
        }
        const p = this.path(b, o);
        return p ? p.cost + 0.1 : 0;
      }
      /* ---------- the step ---------- */
      step() {
        const dt = TICK2, before = this.season();
        this.time += dt;
        this.tickN = (this.tickN || 0) + 1;
        const now = this.season();
        if (now !== before) this.onSeason(now);
        if (this.tickN % 2 === 0) this.second();
        for (let i = 0; i < this.buildings.length; i++) this.tickB(this.buildings[i], dt);
        if (this.voyages.length) this.tickVoyages(dt);
        this.hook("step", dt);
      }
      onSeason(s2) {
        if (s2 === 3) {
          this.hungry = false;
          this.say("Winter. Farms sleep and homes burn wood.", "season");
        } else {
          if (s2 === 0) {
            if (!this.hungry && this.pop > 0) this.wintersOk++;
            this.say(`Spring, year ${this.year()}. Farms are growing again.`, "season");
          }
          if (s2 === 2) this.say("Autumn. Best harvest of the year; stock up before winter.", "season");
        }
        this.hook("season", s2);
        this.emit("season", s2);
      }
      tickB(b, dt) {
        const d = BUILDINGS3[b.type];
        if (b.build > 0) {
          b.build -= dt;
          if (b.build <= 0) {
            b.build = 0;
            this.touch(false);
            this.emit("built", b);
          }
          if (!b.keep) return;
        } else if (b.keep) b.keep = 0;
        const n = this.carriers(b);
        if (b.agents.length < n) while (b.agents.length < n) b.agents.push(null);
        if (!(d.workers && !b.staff && !d.house)) for (let i = 0; i < b.agents.length; i++) {
          const a = b.agents[i];
          if (!a) {
            if (i < n && (this.tickN + b.id + i) % 4 === 0 && b.prio !== 0 && this.tickN >= (b.rest || 0)) {
              const j = this.seek(b);
              if (j) {
                b.agents[i] = j;
                b.idleN = 0;
              } else {
                b.idleN = Math.min(5, (b.idleN || 0) + 1);
                b.rest = this.tickN + 4 * b.idleN;
                break;
              }
            }
            continue;
          }
          a.t += dt;
          if (a.t >= a.T) {
            if (a.phase === "go") {
              a.phase = "back";
              a.t -= a.T;
            } else {
              this.deliver(b, a);
              b.agents[i] = null;
            }
          }
        }
        if (d.house) this.tickHome(b, d, dt);
        if (d.cycle) this.tickWork(b, d, dt);
        else if (d.stages) this.tickStages(b, d);
      }
      deliver(b, a) {
        const ti = TOOL_IDS.indexOf(a.good);
        if (ti >= 0 && BUILDINGS3[b.type].tools) {
          b.tool = { t: ti, u: TOOLS2[ti].uses };
          this.use(a.good, 1);
          this.rate(b);
          return;
        }
        b.s[a.good] = (b.s[a.good] || 0) + a.amt;
      }
      use(k, n) {
        this.flow.used[k] = (this.flow.used[k] || 0) + n;
      }
      make(k, n) {
        this.flow.made[k] = (this.flow.made[k] || 0) + n;
        this.made[k] = (this.made[k] || 0) + n;
      }
      tickHome(b, d, dt) {
        if (!b.n) return;
        const eat2 = 1 + this.mods.eat;
        let need = b.n * dt * eat2 / FOOD_EVERY;
        const sat = b.sat, down = dt / 40;
        const w = Math.min(b.s.water || 0, need);
        if (w) {
          b.s.water -= w;
          this.use("water", w);
        }
        sat.water = clamp2((sat.water ?? 1) + (w >= need * 0.99 ? dt / 10 : -down), 0, 1);
        let kinds = 0, got = 0;
        for (const f of FOODS3) if ((b.s[f] || 0) > 0.5) kinds++;
        while (need > 1e-6) {
          let top = null;
          for (const f of FOODS3) if ((b.s[f] || 0) > 1e-6 && (!top || b.s[f] > b.s[top])) top = f;
          if (!top) break;
          const n = Math.min(need, b.s[top]);
          b.s[top] -= n;
          need -= n;
          got += n;
          this.use(top, n);
        }
        sat.food = clamp2((sat.food ?? 1) + (need < 1e-6 ? dt / 10 : -down), 0, 1);
        b.kinds = kinds;
        if (this.season() === 3) {
          const n = b.n * dt * Math.max(0, 1 + this.mods.warm) / WARM_EVERY, g2 = Math.min(b.s.wood || 0, n);
          if (g2) {
            b.s.wood -= g2;
            this.use("wood", g2);
          }
          sat.warm = clamp2((sat.warm ?? 1) + (g2 >= n * 0.99 ? dt / 10 : -down), 0, 1);
        } else sat.warm = 1;
        for (const k of d.house.needs) this.comfort(b, k, dt);
        if (HOME_TIER[b.type] >= 1 && !d.house.needs.includes("spices")) this.comfort(b, "spices", dt);
        if (sat.food < 0.3 || sat.water < 0.3) this.hungry = true;
      }
      comfort(b, k, dt) {
        const n = b.n * dt / COMFORT_EVERY, g2 = Math.min(b.s[k] || 0, n);
        if (g2) {
          b.s[k] -= g2;
          this.use(k, g2);
        }
        b.sat[k] = clamp2((b.sat[k] ?? 0) + (g2 >= n * 0.99 ? dt / 10 : -dt / 60), 0, 1);
      }
      tickWork(b, d, dt) {
        let on2 = false;
        if (b.prio === 0) b.st = "paused";
        else if (d.workers && !b.staff) b.st = "staff";
        else if (d.site && b.site < 0.05) b.st = "site";
        else {
          if (!b.busy) {
            const thrift = b.spec === "thrift" ? 0.7 : 1;
            let miss = null;
            if (d.in) {
              for (const k in d.in) if ((b.s[k] || 0) < d.in[k] * thrift - 1e-6) {
                miss = k;
                break;
              }
            }
            let full = !!d.out;
            if (d.out) {
              for (const k in d.out) if ((b.s[k] || 0) + d.out[k] * 0.5 <= this.cap(b, k)) full = false;
            }
            if (full) b.st = "full";
            else if (miss) {
              b.st = "input";
              b.miss = miss;
            } else {
              if (d.in) for (const k in d.in) {
                b.s[k] -= d.in[k] * thrift;
                this.use(k, d.in[k] * thrift);
              }
              b.busy = 1;
            }
          }
          if (b.busy) {
            on2 = true;
            b.st = "ok";
            b.p += dt * (b.r || 0) / d.cycle;
            while (b.p >= 1 && b.busy) {
              b.p -= 1;
              b.busy = 0;
              const mul = b.spec === "thrift" && !d.in ? 1.25 : 1;
              if (d.out) for (const k in d.out) {
                const n = d.out[k] * mul;
                b.s[k] = (b.s[k] || 0) + n;
                this.make(k, n);
              }
              if (d.kp) this.learn(d.kp * (1 + this.mods.know));
              if (d.plants) this.plant(b);
              if (b.tool && --b.tool.u <= 0) {
                b.tool = null;
                this.rate(b);
              }
              const kp = this.keeperOf(b);
              if (kp) {
                kp.xp = (kp.xp || 0) + 1;
                if (kp.lvl < 5 && kp.xp >= kp.lvl * 60) {
                  kp.xp = 0;
                  kp.lvl++;
                  this.say(`${KEEPERS[kp.id].name} reached rank ${kp.lvl}.`, "good", b.id);
                }
              }
              if (b.p >= 1) {
                b.p = Math.min(b.p, 3);
                let ok = true;
                if (d.in) {
                  for (const k in d.in) if ((b.s[k] || 0) < d.in[k]) ok = false;
                }
                if (d.out) {
                  for (const k in d.out) if ((b.s[k] || 0) >= this.cap(b, k)) ok = false;
                }
                if (!ok) b.p = 0;
                else {
                  if (d.in) for (const k in d.in) {
                    b.s[k] -= d.in[k];
                    this.use(k, d.in[k]);
                  }
                  b.busy = 1;
                }
              }
            }
            if (!b.busy) b.p = Math.min(b.p, 0.999);
          }
        }
        b.eff += ((on2 ? 1 : 0) - b.eff) * (dt / 45);
        b.on = on2;
      }
      tickStages(b, d) {
        const st = d.stages[b.stage || 0];
        if (!st || b.build > 0) {
          b.st = "done";
          return;
        }
        b.st = "gather";
        for (const k in st) if ((b.s[k] || 0) < st[k]) return;
        for (const k in st) {
          b.s[k] = 0;
          this.use(k, st[k]);
        }
        b.stage = (b.stage || 0) + 1;
        this.touch(false);
        this.emit("stage", b);
        if (b.type !== "skylantern") {
          if (b.stage >= d.stages.length) {
            b.st = "done";
            this.say(`${d.name} is finished.`, "great", b.id);
            this.emit("finished", b);
          } else this.say(`${d.name}: stage ${b.stage} of ${d.stages.length} complete.`, "good", b.id);
        } else if (b.stage >= d.stages.length) {
          this.won = true;
          this.say("The Skylantern rises. You can see it from every shore.", "great", b.id);
          this.emit("won", b);
        } else this.say(`Skylantern: stage ${b.stage} of 3 complete.`, "good", b.id);
      }
      plant(b) {
        const [cx, cy] = this.center(b), opts = [];
        for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) {
          const X = Math.floor(cx + x), Y = Math.floor(cy + y), k = Y * N4 + X;
          if (X < 1 || Y < 1 || X >= N4 - 1 || Y >= N4 - 1) continue;
          if (this.terrain[k] === T5.GRASS && !this.occ[k] && !this.road[k]) opts.push(k);
        }
        if (!opts.length) {
          b.st = "done";
          return;
        }
        this.setTerrain(opts[this.rand() * opts.length | 0], T5.FOREST);
        this.mapVersion++;
        this.sites_();
      }
      /* ---------- once a second ---------- */
      second() {
        const m = this.mods;
        let pop = 0, beds = 0, hs = 0;
        const homes = [];
        this.auras = this.auras || [];
        if (this.buffs.length) {
          const n = this.buffs.length;
          this.buffs = this.buffs.filter((x) => x.until > this.time);
          if (n !== this.buffs.length) this.computeMods();
        }
        const pow = [], happyA = [], noise2 = [];
        for (const b of this.buildings) {
          if (b.build > 0 && !b.keep) continue;
          const d = BUILDINGS3[b.type];
          if (d.power && b.on) pow.push([b, d.power]);
          if (d.aura && (!d.aura.active || b.on)) happyA.push([b, d.aura]);
          if (d.noise && b.on) noise2.push(b);
          if (d.house) {
            homes.push(b);
            beds += b.build > 0 ? b.n : d.house.cap;
            pop += b.n;
          }
        }
        this.pop = pop;
        this.beds = beds;
        if (pop > this.peakPop) this.peakPop = pop;
        let free = pop, jobs = 0;
        const work2 = [];
        for (const b of this.buildings) {
          b.staffNew = 0;
          const w = BUILDINGS3[b.type].workers;
          if (w && b.build <= 0) {
            if (b.prio) jobs += w;
            work2.push(b);
          }
        }
        for (let p = 3; p >= 1 && free > 0; p--) {
          let again = true;
          const g2 = work2.filter((b) => b.prio === p);
          while (again && free > 0) {
            again = false;
            for (const b of g2) if (free > 0 && b.staffNew < BUILDINGS3[b.type].workers) {
              b.staffNew++;
              free--;
              again = true;
            }
          }
        }
        this.jobs = jobs;
        this.idle = free;
        let taxes = 0;
        for (const b of this.buildings) b.staff = b.staffNew;
        for (const b of homes) {
          const d = BUILDINGS3[b.type].house, s2 = b.sat, why2 = [];
          let h = 36 - 6 * HOME_TIER[b.type];
          const put = (n, t2) => {
            if (Math.abs(n) >= 0.5) {
              h += n;
              why2.push([Math.round(n), t2]);
            }
          };
          if (b.n) {
            put(14 * (s2.food ?? 1) - (1 - (s2.food ?? 1)) * 30, (s2.food ?? 1) > 0.5 ? "Fed" : "Hungry");
            put(12 * (s2.water ?? 1) - (1 - (s2.water ?? 1)) * 30, (s2.water ?? 1) > 0.5 ? "Water" : "Thirsty");
            if ((s2.warm ?? 1) < 1) put(-26 * (1 - s2.warm), "Cold: no firewood");
            if (b.kinds > 1) put((b.kinds - 1) * 5, `${b.kinds} kinds of food`);
            for (const k of d.needs) {
              const v = s2[k] ?? 0;
              put(9 * v - 5 * (1 - v), v > 0.5 ? GOODS4[k].name : `No ${GOODS4[k].name.toLowerCase()}`);
            }
            if ((s2.spices ?? 0) > 0 && !d.needs.includes("spices")) put(8 * s2.spices, "Spices");
            let g2 = 0, tax = 0, nz = 0;
            const near = this.fresh(b);
            if (near) {
              const best3 = {};
              const [cx, cy] = this.center(b);
              for (const [o, a] of happyA) {
                const [x, y] = this.center(o);
                if (Math.hypot(x - cx, y - cy) > a.r + 0.5) continue;
                if (o.type === "garden") {
                  if (g2 < 3) {
                    g2++;
                  }
                } else best3[o.type] = a;
              }
              for (const o of noise2) {
                const [x, y] = this.center(o);
                if (Math.hypot(x - cx, y - cy) < 5) nz += BUILDINGS3[o.type].noise;
              }
              b.au = { g: g2, best: best3, nz };
            }
            ({ g: g2, nz } = b.au);
            const best2 = b.au.best;
            if (g2) put(g2 * 5, g2 > 1 ? `${g2} gardens` : "A garden");
            for (const k in best2) {
              put(best2[k].happy, BUILDINGS3[k].name);
              tax += best2[k].tax || 0;
            }
            if (nz) put(-Math.min(18, nz * 5), "Noisy workshops close by");
            const xh = this.xm.happy || 0;
            if (m.happy - xh) put(m.happy - xh, "Edicts, relics and mood");
            if (xh) put(xh, "Great works, towns and the wild");
            let more2 = xh;
            for (const k in best2) if (BUILDINGS3[k].ext) more2 += best2[k].happy;
            this.hook("home", b, (n, t2) => {
              more2 += n;
              put(n, t2);
            });
            if (more2 > EXT_HAPPY) put(EXT_HAPPY - more2, `Used to it: expansions add ${EXT_HAPPY} at most`);
            h = clamp2(h, 0, 100);
            b.hap += clamp2(h - b.hap, -0.5, 0.5);
            b.why = why2;
            b.goalHap = h;
            taxes += b.n * d.tax * (0.4 + b.hap / 100) * (1 + tax) / 60;
            if (b.hap < 18 && pop > 6 && !this.quiet && !this.still && this.tickN % 40 === 0) {
              b.n--;
              this.left = (this.left || 0) + 1;
              if (this.left % 5 === 1) this.say("A family left: an unhappy home.", "bad", b.id);
            }
          } else b.hap += (55 - b.hap) * 0.05;
          hs += b.hap * b.n;
        }
        this.happy = pop ? hs / pop : 60;
        this.taxRate = taxes * Math.max(0.1, 1 + m.tax) * 60;
        if (!this.still) this.coins += this.taxRate / 60;
        const vac = homes.filter((b) => b.build <= 0 && b.n < BUILDINGS3[b.type].house.cap && b.hap > 30);
        let why = null, every = 0;
        if (!homes.length) why = "Light the hearth to call people.";
        else if (!vac.length) why = beds > pop ? "The empty homes are too unhappy." : "Every bed is taken. Build homes.";
        else if (this.happy < 35) why = "Word is out that people are unhappy here.";
        else if (free > 6 + pop * 0.12) why = `${free} people have no job yet. Build workplaces.`;
        else {
          every = 9 / Math.max(0.2, (1 + m.immig) * (0.4 + this.happy / 90) * (1 + pop / 70));
          if (!this.still) this.immig += 1 / every;
          let guard = 0;
          while (this.immig >= 1 && guard++ < 6) {
            this.immig -= 1;
            vac.sort((a, b) => b.hap - a.hap);
            const v = vac.find((b) => b.n < BUILDINGS3[b.type].house.cap);
            if (v) {
              v.n++;
              this.emit("settler", v);
            }
          }
        }
        this.settle = { why, every };
        for (const b of work2) {
          const d = BUILDINGS3[b.type];
          let pw = 0;
          const [cx, cy] = this.center(b);
          for (const [o, p] of pow) {
            if (o === b) continue;
            const [x, y] = this.center(o);
            if (Math.hypot(x - cx, y - cy) <= p.r) pw = Math.max(pw, p.bonus * (1 + 0.1 * (o.lvl - 1)));
          }
          b.pw = pw;
          if (this.fresh(b)) {
            let hd = 99;
            for (const o of homes) {
              if (!o.n) continue;
              const [x, y] = this.center(o);
              hd = Math.min(hd, Math.hypot(x - cx, y - cy));
            }
            b.home = hd;
          }
          this.rate(b);
          if (d.trade) this.tickTrade(b, d);
        }
        this.streams();
        this.autoResearch();
        if (this.plans.length && !this.still) this.tickPlans();
        // one line a minute for the history charts; when it gets long, every other old line goes
        if (!this.still && this.pop && this.time - (this.hist.at(-1)?.[0] ?? -99) >= 60) {
          this.hist.push([Math.round(this.time), this.pop, Math.round(this.happy), Math.round(FOODS3.reduce((a, f) => a + this.stock(f), 0)), Math.round(this.coins), Math.round(this.kpRate)]);
          if (this.hist.length > 240) this.hist = this.hist.filter((_, i, l) => i % 2 || i > l.length - 60);
        }
        if (++this.flowT >= 10) {
          this.flowT = 0;
          for (const s2 of ["made", "used"]) {
            for (const k of GOOD_IDS2) {
              const v = (this.flow[s2][k] || 0) * 6, o = this.rates[s2][k] || 0;
              this.rates[s2][k] = o + (v - o) * 0.18;
              if (this.rates[s2][k] < 5e-3) this.rates[s2][k] = 0;
            }
            this.flow[s2] = {};
          }
          this.kpRate += ((this.kpBuf || 0) * 6 - this.kpRate) * 0.2;
          this.kpBuf = 0;
          for (const k of GOOD_IDS2) {
            const p = this.prices[k];
            this.prices[k] = clamp2(p + (this.rand() - 0.5) * 0.05 + (1 - p) * 0.025, 0.25, 2.5);
          }
        }
        if (this.still) return this.hook("second");
        this.tickContracts();
        this.tickEvents();
        this.tickKeepers();
        this.hook("second");
        this.checkGoal();
      }
      fresh(b) {
        if (b.nearV === this.version && (this.tickN >> 1) % 10 !== b.id % 10) return false;
        b.nearV = this.version;
        return true;
      }
      rate(b) {
        const d = BUILDINGS3[b.type], m = this.mods;
        if (!d.cycle) {
          b.r = d.workers ? b.staff / d.workers : 1;
          b.f = [];
          return;
        }
        const f = [];
        const x = (v, t2) => {
          if (Math.abs(v - 1) > 4e-3) f.push([v, t2]);
        };
        if (d.workers) x(b.staff / d.workers, `${b.staff} of ${d.workers} workers`);
        x(0.65 + 0.55 * (this.happy ?? 60) / 100, "City happiness");
        if (d.site) x(b.site, "Land around it");
        if (d.season) x(this.seasonMul(d.season), SEASONS[this.season()]);
        x(1 + 0.25 * (b.lvl - 1), `Level ${b.lvl}`);
        if (b.spec === "fast") x(1.35, "Quick hands");
        if (b.tool) x(1 + TOOLS2[b.tool.t].bonus, GOODS4[TOOL_IDS[b.tool.t]].name);
        if (b.pw) x(1 + b.pw, "Power nearby");
        if (b.home < 90) x(clamp2(1.12 - b.home * 0.018, 0.6, 1), "Walk from home");
        const [cx, cy] = this.center(b);
        if (d.likes && b.likeV !== this.version) {
          b.likeV = this.version;
          b.like = 0;
          for (const o of this.buildings) if (d.likes.includes(o.type)) {
            const [px, py] = this.center(o);
            if (Math.hypot(px - cx, py - cy) <= 5.5 && b.like < 2) b.like++;
          }
        }
        if (b.like) x(1 + 0.12 * b.like, `Good neighbours: ${d.likes.map((l) => BUILDINGS3[l].name.toLowerCase()).join(", ")}`);
        x(1 + m.prod, "Know-how, edicts and relics");
        const kind = b.type === "farm" ? "farm" : b.type === "forager" ? "forage" : b.type === "woodcutter" ? "wood" : b.type === "fishery" ? "fish" : /mine$|quarry|claypit/.test(b.type) ? "mine" : null;
        if (kind) x(Math.max(0.1, 1 + m[kind]), "Techniques and land");
        const k = this.keeperOf(b);
        if (k) x(1 + this.keeperBonus(k, b.type), KEEPERS[k.id].name);
        const nf = f.length;
        this.hook("rate", b, x);
        const xm = this.xm;
        let xs = (1 + m.prod) / Math.max(0.1, 1 + m.prod - (xm.prod || 0));
        if (kind) xs *= Math.max(0.1, 1 + m[kind]) / Math.max(0.1, 1 + m[kind] - (xm[kind] || 0));
        for (let i = nf; i < f.length; i++) xs *= f[i][0];
        if (xs > EXT_SPEED && !this.x.trials?.trial) x(EXT_SPEED / xs, `Expansions add ${Math.round((EXT_SPEED - 1) * 100)}% at most`);
        let r = 1;
        for (const [v] of f) r *= v;
        b.r = r;
        b.f = f;
      }
      /* ---------- knowledge ---------- */
      learn(n) {
        this.kpTotal += n;
        this.kpBuf = (this.kpBuf || 0) + n;
        if (!this.research) {
          this.rp = Math.min((this.rp || 0) + n, 60 + this.kpRate * 3);
          return;
        }
        this.rp += n;
        this.finishResearch();
      }
      finishResearch() {
        const t2 = TECHS3[this.research];
        if (!t2 || this.rp < t2.cost) return;
        const id = this.research;
        this.rp -= t2.cost;
        this.done[id] = 1;
        this.research = null;
        this.unlockCache = null;
        this.computeMods();
        if (t2.age) {
          this.era = t2.age;
          this.say(`Welcome to the ${ERAS[t2.age].name}.`, "great");
          this.emit("era", t2.age);
        } else this.say(`Learned: ${t2.name}.`, "good");
        this.touch(false);
        this.emit("tech", id);
        this.nextResearch();
      }
      techState(id) {
        const t2 = TECHS3[id];
        if (t2.ext && this.off[t2.ext]) return "off";
        if (this.done[id]) return "done";
        if (t2.req.some((r) => !this.done[r])) return "locked";
        if (t2.pop && this.peakPop < t2.pop) return "pop";
        if (t2.won && !this.won) return "won";
        return "open";
      }
      setResearch(id) {
        if (this.techState(id) !== "open") {
          this.enqueue(id);
          return;
        }
        this.research = id;
        this.queue = this.queue.filter((q) => q !== id);
        this.finishResearch();
      }
      enqueue(id) {
        const add = (t2) => {
          if (this.done[t2] || this.queue.includes(t2) || this.research === t2) return;
          for (const r of TECHS3[t2].req) add(r);
          this.queue.push(t2);
        };
        add(id);
        if (!this.research) this.nextResearch();
      }
      nextResearch() {
        for (const q of this.queue) if (this.techState(q) === "open") {
          this.setResearch(q);
          return;
        }
        this.autoResearch();
      }
      autoResearch() {
        if (this.research || !this.options.autoResearch || !this.kpTotal) return;
        for (const q of this.queue) if (this.techState(q) === "open") {
          this.setResearch(q);
          return;
        }
        let best2 = null;
        for (const id in TECHS3) if (this.techState(id) === "open" && (!best2 || TECHS3[id].cost < TECHS3[best2].cost)) best2 = id;
        if (best2) this.setResearch(best2);
      }
      slots() {
        return this.mods.slots;
      }
      setEdict(id) {
        const i = this.edicts.indexOf(id);
        if (i >= 0) this.edicts.splice(i, 1);
        else {
          if (this.edicts.length >= this.slots()) return "Every seat on the council is taken. Lift another edict first.";
          this.edicts.push(id);
          this.edictEver = true;
        }
        this.computeMods();
        return null;
      }
      /* ---------- trade ---------- */
      buyPrice(k) {
        return Math.max(GOODS4[k].price * this.prices[k] * 1.45 / (1 + this.mods.trade), this.sellPrice(k) * 1.15);
      }
      sellPrice(k) {
        return GOODS4[k].price * this.prices[k] * 0.75 * (1 + this.mods.trade);
      }
      setOrder(k, o) {
        if (!o) delete this.orders[k];
        else this.orders[k] = o;
      }
      tickTrade(b, d) {
        if (!b.staff || this.tickN % 4) {
          b.st = b.staff ? b.st : "staff";
          return;
        }
        let moves = Math.round(d.trade * (1 + 0.5 * (b.lvl - 1)) * b.staff / d.workers);
        b.st = "idle";
        for (const k in this.orders) {
          if (moves <= 0) break;
          const o = this.orders[k], have2 = this.stock(k);
          if (o.mode === "sell" && have2 > o.at) {
            const n = Math.min(moves, have2 - o.at);
            if (n > 0 && this.pay({ [k]: n })) {
              const c = n * this.sellPrice(k);
              this.coins += c;
              this.tradeEarned += c;
              this.prices[k] = Math.max(0.25, this.prices[k] - 35e-4 * n);
              moves -= n;
              b.st = "ok";
            }
          } else if (o.mode === "buy" && have2 < o.at) {
            const p = this.buyPrice(k), n = Math.min(moves, o.at - have2, Math.floor(this.coins / p));
            if (n > 0) {
              this.coins -= n * p;
              this.give({ [k]: n });
              this.prices[k] = Math.min(2.5, this.prices[k] + 35e-4 * n);
              moves -= n;
              b.st = "ok";
            }
          }
        }
      }
      tickContracts() {
        if (!this.done.trade || this.quiet) return;
        this.contracts = this.contracts.filter((c) => c.until > this.time);
        if (this.contracts.length >= 3 || this.time < this.contractAt) return;
        this.contractAt = this.time + 70;
        const can = GOOD_IDS2.filter((k2) => (this.rates.made[k2] || 0) > 0.8 && k2 !== "water" && !this.contracts.some((c) => c.good === k2));
        if (!can.length) return;
        const k = can[this.rand() * can.length | 0], amt = Math.max(5, Math.round(this.rates.made[k] * (2 + this.rand() * 3) / 5) * 5);
        const from = ["Riverford", "Saltmere", "Oxley", "Highport", "the monks", "Tarn", "the Queen’s cook", "Millbrook"][this.rand() * 8 | 0];
        this.contracts.push({ id: this.time, good: k, amt, coins: Math.round(amt * GOODS4[k].price * (1.5 + this.rand() * 0.9)), until: this.time + 420, from });
      }
      fulfil(id) {
        const c = this.contracts.find((x) => x.id === id);
        if (!c) return "That offer has gone.";
        if (!this.pay({ [c.good]: c.amt })) return "Not enough in store yet.";
        this.coins += c.coins;
        this.tradeEarned += c.coins;
        this.contracts = this.contracts.filter((x) => x !== c);
        this.say(`Delivered ${c.amt} ${GOODS4[c.good].name.toLowerCase()} to ${c.from} for ${c.coins} coins.`, "good");
        return null;
      }
      /* ---------- events ---------- */
      buff(name, fx, secs) {
        this.buffs.push({ name, fx, until: this.time + secs });
        this.computeMods();
      }
      tickEvents() {
        if (this.quiet || !this.options.events) return;
        if (this.event) {
          if (this.time > this.event.until) this.event = null;
          return;
        }
        if (this.time < this.eventAt || this.pop < 10) return;
        this.eventAt = this.time + 260 + this.rand() * 200;
        const pool = EVENTS.filter((v) => !(v.ext && this.off[v.ext]) && (!v.when || v.when(this))), e = pool[this.rand() * pool.length | 0];
        this.event = { id: e.id, until: this.time + 120 };
        this.emit("event", e);
      }
      answer(which) {
        if (!this.event) return;
        const ev = this.event, err = this.settleEvent(ev.id, which === "a");
        if (this.event === ev && !err) this.event = null;
        return err || null;
      }
      // a choice you cannot pay for leaves the card open until it runs out
      settleEvent(id, a) {
        const e = this.era + 1, custom = EVENTS.find((v) => v.id === id)?.do;
        if (custom) return custom(this, a ? "a" : "b") || null;
        if (id === "families") {
          if (a) {
            let n = 4;
            for (const b of this.buildings) {
              const h = BUILDINGS3[b.type].house;
              while (h && n && b.build <= 0 && b.n < h.cap) {
                b.n++;
                n--;
              }
            }
            this.say(n === 4 ? "No beds free. They move on." : `${4 - n} settlers joined.`, "good");
          } else if (this.pay({ berries: Math.min(10, this.stock("berries")) })) this.buff("Kindness", { happy: 8 }, 180);
        }
        if (id === "elder") {
          if (a) this.learn(Math.max(15, this.kpRate * 1.5));
          else this.buff("New stories", { happy: 10 }, 180);
        }
        if (id === "fair") {
          if (a) {
            const c = {};
            let n = 30;
            for (const f of FOODS3) {
              const x = Math.min(n, this.stock(f));
              if (x) {
                c[f] = x;
                n -= x;
              }
            }
            if (n) return "Not enough food for a festival.";
            this.pay(c);
            this.buff("Festival", { happy: 15 }, 240);
          } else this.buff("Heads down", { prod: 0.1 }, 180);
        }
        if (id === "caravan") {
          if (a) {
            if (!this.pay({ wood: 20 })) return "You do not have 20 wood.";
            this.coins += 160;
          } else this.buff("A good deed", { happy: 8 }, 240);
        }
        if (id === "rain") {
          if (a) this.buff("Soft rain", { farm: 0.5, forage: 0.5 }, 180);
          else this.buff("Dry paths", { speed: 0.3 }, 180);
        }
        if (id === "vein") {
          if (a) this.give({ stone: 40, ...this.era >= 2 ? { copper: 20, tin: 10 } : { clay: 20 }, ...this.era >= 3 ? { ironore: 30 } : {} });
          else this.coins += 50 * e * e;
        }
        return null;
      }
      /* ---------- Far Shores and Moonrise ---------- */
      ships(chart) {
        let n = 0;
        for (const b of this.buildings) if (BUILDINGS3[b.type].chart === chart && b.build <= 0) n++;
        return n - this.voyages.filter((v) => SITES[v.site].chart === chart).length;
      }
      siteState(id) {
        const s2 = SITES[id];
        if (this.sites[id]) return "done";
        if (this.voyages.some((v) => v.site === id)) return "away";
        return s2.req.every((r) => this.sites[r]) ? "open" : "hidden";
      }
      siteTime(id, rich) {
        return SITES[id].mins * 60 * (rich ? 0.6 : 1) / (1 + this.mods.ship);
      }
      siteCost(id, rich) {
        const o = {};
        for (const k in SITES[id].cost) o[k] = SITES[id].cost[k] * (rich ? 2 : 1);
        return o;
      }
      sail(id, rich) {
        const s2 = SITES[id];
        if (this.siteState(id) !== "open") return "Not on the chart yet.";
        if (this.ships(s2.chart) < 1) return s2.chart === "sea" ? "Every ship is at sea. Another harbour gives another ship." : "Every rocket is away.";
        if (!this.pay(this.siteCost(id, rich))) return "Not enough supplies.";
        const T_ = this.siteTime(id, rich);
        this.voyages.push({ site: id, t: 0, T: T_ });
        this.emit("sail", id);
        return null;
      }
      tickVoyages(dt) {
        for (const v of this.voyages) v.t += dt;
        for (const v of this.voyages.filter((x) => x.t >= x.T)) {
          this.voyages.splice(this.voyages.indexOf(v), 1);
          const s2 = SITES[v.site];
          this.sites[v.site] = 1;
          this.voyageCount++;
          this.computeMods();
          this.say(`Back from ${s2.name}.`, "great");
          if (s2.coins) this.coins += s2.coins;
          if (s2.kind === "keeper") this.joinKeeper(v.site === "quiet" ? "zeph" : "quillon");
          if (s2.kind === "ruin") {
            const pool = Object.keys(RELICS).filter((k) => !this.relics.includes(k) && !(this.relicPick || []).flat().includes(k)), pick = [];
            while (pick.length < 3 && pool.length) pick.push(pool.splice(this.rand() * pool.length | 0, 1)[0]);
            (this.relicPick ||= []).push(pick);
          }
          if (s2.kind === "final") {
            this.ended = true;
            this.legacy.moon = true;
            this.emit("ended");
          }
          this.emit("voyage", v.site);
        }
      }
      takeRelic(id) {
        if (!this.relicPick?.[0]?.includes(id)) return;
        this.relics.push(id);
        this.relicPick.shift();
        if (!this.relicPick.length) this.relicPick = null;
        this.computeMods();
        this.say(`Relic kept: ${RELICS[id].name}.`, "good");
      }
      streams() {
        for (const id in this.sites) {
          const s2 = SITES[id];
          if (!s2?.stream) continue;
          const docks = this.buildings.filter((b) => BUILDINGS3[b.type].chart === s2.chart && b.build <= 0 && b.staff);
          if (!docks.length) continue;
          for (const k in s2.stream) {
            const n = s2.stream[k] * (1 + this.mods.stream) / 60;
            docks.sort((a, b2) => (a.s[k] || 0) - (b2.s[k] || 0));
            const b = docks[0];
            if ((b.s[k] || 0) < this.cap(b, k)) {
              b.s[k] = (b.s[k] || 0) + n;
              this.make(k, n);
            }
          }
        }
      }
      /* ---------- The Keepers ---------- */
      joinKeeper(id) {
        if (!id) {
          const left2 = Object.keys(KEEPERS).filter((k) => !this.keepers[k] && k !== "zeph" && k !== "quillon");
          if (!left2.length) return;
          id = left2[this.rand() * left2.length | 0];
        }
        if (this.keepers[id]) return;
        this.keepers[id] = { id, at: 0, lvl: 1, xp: 0 };
        this.say(`${KEEPERS[id].name} joins you. Give them a workplace.`, "great");
        this.emit("keeper", id);
      }
      tickKeepers() {
        if (this.keeperAt.length && this.pop >= this.keeperAt[0]) {
          this.keeperAt.shift();
          this.joinKeeper();
        }
      }
      keeperOf(b) {
        for (const k in this.keepers) if (this.keepers[k].at === b.id) return this.keepers[k];
        return null;
      }
      keeperBonus(k, type) {
        const l = KEEPERS[k.id].likes;
        return (l === "*" || l.includes(type) ? 0.5 : 0.15) + 0.1 * (k.lvl - 1);
      }
      assignKeeper(id, bid) {
        for (const k in this.keepers) if (this.keepers[k].at === bid) this.keepers[k].at = 0;
        this.keepers[id].at = bid;
        const b = this.byId.get(bid);
        if (b) this.rate(b);
      }
      /* ---------- goals, legacy ---------- */
      goalProgress(g2) {
        if (!g2) return null;
        if (g2.test) return g2.test(this);
        const n = (f) => this.buildings.filter((b) => b.build <= 0 && f(b)).length;
        if (g2.has) {
          const k = Object.keys(g2.has)[0];
          return [n((b) => b.type === k || k === "tent" && HOME_TIER[b.type] >= 1), g2.has[k]];
        }
        if (g2.pop) return [this.pop || 0, g2.pop];
        if (g2.roads) {
          let r = 0;
          for (const x of this.road) if (x) r++;
          return [r, g2.roads];
        }
        if (g2.level) return [n((b) => b.lvl >= g2.level), 1];
        if (g2.era) return [this.era >= g2.era ? 1 : 0, 1];
        if (g2.winter) return [this.wintersOk, g2.winter];
        if (g2.made) {
          const k = Object.keys(g2.made)[0];
          return [Math.floor(this.made[k] || 0), g2.made[k]];
        }
        if (g2.homes) return [n((b) => (HOME_TIER[b.type] ?? -1) >= g2.homes.tier), g2.homes.n];
        if (g2.edict) return [this.edictEver ? 1 : 0, 1];
        if (g2.spec) return [this.specEver ? 1 : 0, 1];
        if (g2.trade) return [Math.floor(this.tradeEarned), g2.trade];
        if (g2.voyages) return [this.voyageCount, g2.voyages];
        if (g2.won) return [this.won ? 1 : 0, 1];
        if (g2.ended) return [this.ended ? 1 : 0, 1];
        return [0, 1];
      }
      // three goals from the main game, plus the next one from each expansion (the two closest to done are shown)
      goals(all) {
        const o = [], x = /* @__PURE__ */ new Map(), top = this.goalsDone.hearth ? 3 : 1;
        for (const g2 of GOALS) {
          if (this.goalsDone[g2.id] || g2.ext && (this.off[g2.ext] || top === 1 || x.has(g2.ext)) || !g2.ext && o.length === top || g2.when && !g2.when(this)) continue;
          if (g2.ext) x.set(g2.ext, g2);
          else o.push(g2);
        }
        const trial = x.get("trials"), near = (g2) => {
          const [a, b] = g2.test(this);
          return Math.min(1, a / b);
        };
        x.delete("trials");
        let l = [...x.values()];
        if (!all) l = l.map((g2) => [near(g2), g2]).sort((a, b) => b[0] - a[0]).slice(0, 2).map((q) => q[1]);
        return [...trial ? [trial] : [], ...o, ...l];
      }
      checkGoal() {
        for (const g2 of this.goals(true)) {
          const [a, b] = this.goalProgress(g2);
          if (a < b) continue;
          this.goalsDone[g2.id] = 1;
          this.give(g2.give);
          this.say(`Goal done: ${g2.text}.`, "goal");
          this.emit("goal", g2);
        }
      }
      embersNow() {
        if (this.era < 3) return 0;
        return Math.floor(this.era * 1.5 + Math.sqrt(this.peakPop) / 3 + (this.won ? 8 : 0) + (this.ended ? 15 : 0) + this.voyageCount / 3);
      }
      nextLegacy() {
        const e = this.embersNow();
        return { ...this.legacy, embers: this.legacy.embers + e, total: this.legacy.total + e, cities: this.legacy.cities + 1 };
      }
      buyPerk(id) {
        const p = PERKS[id], l = this.legacy.perks[id] || 0;
        if (l >= p.max) return "Fully learned.";
        const c = p.cost * (l + 1);
        if (this.legacy.embers < c) return "Not enough embers.";
        this.legacy.embers -= c;
        this.legacy.perks[id] = l + 1;
        this.computeMods();
        return null;
      }
      /* ---------- advice: the "why is this not working" engine ---------- */
      foodRate() {
        return this.pop * 60 * (1 + this.mods.eat) / FOOD_EVERY;
      }
      foodDays() {
        const n = this.foodRate();
        if (!n) return 999;
        if (this.fdT === this.tickN) return this.fd;
        let s2 = 0;
        for (const f of FOODS3) s2 += this.stock(f);
        this.fdT = this.tickN;
        this.fd = s2 / n * 60;
        return this.fd;
      }
      // seconds of food in store
      explain(b) {
        if (b.build <= 0) {
          const r = this.ask1("explain", b);
          if (r) return r;
        }
        const d = BUILDINGS3[b.type], good = (k) => GOODS4[k].name.toLowerCase();
        if (b.build > 0) return ["build", `Under construction: ${Math.ceil(b.build)} s left.`];
        if (d.house) {
          if (!b.n) return ["warn", "Empty. Settlers move in when homes are happy and there is work."];
          const s2 = b.sat;
          for (const [k, t2] of [["water", "water"], ["food", "food"]]) if ((s2[k] ?? 1) < 0.6) return ["bad", `Out of ${t2}. ${this.whyNo(b, k === "food" ? FOODS3 : ["water"])}`];
          if ((s2.warm ?? 1) < 0.6) return ["bad", `Cold. ${this.whyNo(b, ["wood"])}`];
          for (const k of d.house.needs) if ((s2[k] ?? 0) < 0.4) return ["warn", `Wants ${good(k)}. ${this.whyNo(b, [k])}`];
          return ["ok", b.goalHap > b.hap + 2 ? "Settling in; getting happier." : "Content."];
        }
        if (b.st === "paused") return ["warn", "Paused by you."];
        if (b.st === "staff" || d.workers && !b.staff) return ["bad", this.pop < this.jobs ? `No workers: the city is ${this.jobs - this.pop} people short. Build homes, or lower the priority of something else.` : "No workers yet."];
        if (b.st === "input") return ["bad", `Waiting for ${good(b.miss)}. ${this.whyNo(b, [b.miss])}`];
        if (b.st === "full") {
          const k = Object.keys(d.out)[0];
          const near = this.buildings.some((o) => BUILDINGS3[o.type].store && this.accepts(o, k) && o.build <= 0 && this.sources(o).some(([q]) => q === b));
          return ["warn", near ? `Full of ${good(k)}. Stores are full too: use more, sell some, or upgrade storage.` : `Full of ${good(k)}, and no store can reach it. Build a storehouse closer.`];
        }
        if (b.st === "gather") {
          const st = d.stages[b.stage || 0], m = Object.keys(st).find((k) => (b.s[k] || 0) < st[k]);
          return ["ok", `Stage ${(b.stage || 0) + 1} of ${d.stages.length}. Still needs ${Math.ceil(st[m] - (b.s[m] || 0))} ${good(m)}.`];
        }
        if (b.type === "skylantern") return ["ok", "Released. It is still up there."];
        if (d.stages) return ["ok", "Finished."];
        if (d.store) {
          const n = b.agents.filter(Boolean).length;
          return ["ok", `${n} of ${this.carriers(b)} carriers out.`];
        }
        if (d.trade) return ["ok", b.st === "ok" ? "Trading." : "No standing order to work on."];
        if (!d.cycle) return ["ok", "In use."];
        if (d.site && b.site < 0.5) return ["warn", `Poor spot: the land gives ${Math.round(b.site * 100)}%. Try moving it (M).`];
        if (b.eff < 0.6) return ["warn", `Working, but idle ${Math.round((1 - b.eff) * 100)}% of the time lately.`];
        return ["ok", "Working."];
      }
      whyNo(b, goods) {
        const src = this.sources(b).filter(([o]) => goods.some((k) => this.gives(o, k) && (BUILDINGS3[o.type].out?.[k] || (o.s[k] || 0) >= 1)));
        if (src.some(([o]) => goods.some((k) => (o.s[k] || 0) >= 1))) return src.some(([o]) => this.route(b, o)) ? "It is on its way." : "It cannot be reached on foot. Build a bridge (path over water).";
        const any = this.buildings.some((o) => BUILDINGS3[o.type].out && goods.some((k) => BUILDINGS3[o.type].out[k]));
        if (!any) {
          const mk = Object.keys(BUILDINGS3).find((t2) => goods.some((k) => BUILDINGS3[t2].out?.[k] || BUILDINGS3[t2].gives?.includes(k)) && this.unlocked(t2) && !(BUILDINGS3[t2].gives && this.buildings.some((b2) => b2.type === t2)));
          return mk ? `Nobody makes it. Build a ${BUILDINGS3[mk].name.toLowerCase()}.` : "Nobody can make it yet. Check research.";
        }
        return src.length ? "Not enough is being made." : `None within ${this.range(b)} tiles. Put a storehouse in between.`;
      }
      advice() {
        const out = [], add = (sev, text, b) => out.push({ sev, text, b });
        if (!this.pop) return out;
        const homes = this.buildings.filter((b) => BUILDINGS3[b.type].house && b.n);
        const thirsty = homes.filter((b) => (b.sat.water ?? 1) < 0.6), hungry = homes.filter((b) => (b.sat.food ?? 1) < 0.6), cold = homes.filter((b) => (b.sat.warm ?? 1) < 0.6);
        if (thirsty.length) add(3, `${thirsty.length} ${thirsty.length > 1 ? "homes are" : "home is"} out of water`, thirsty[0].id);
        if (hungry.length) add(3, `${hungry.length} ${hungry.length > 1 ? "homes are" : "home is"} out of food`, hungry[0].id);
        if (cold.length) add(3, `${cold.length} ${cold.length > 1 ? "homes are" : "home is"} cold`, cold[0].id);
        const made = FOODS3.reduce((s2, f) => s2 + (this.rates.made[f] || 0), 0), eat2 = this.foodRate();
        if (!hungry.length && made < eat2 * 0.93 && this.time > 90) add(2, `Eating ${eat2.toFixed(0)} food a minute, making ${made.toFixed(0)}`);
        const wn = this.rates.made.water || 0;
        if (!thirsty.length && wn < eat2 * 0.93 && this.time > 90) add(2, `Drinking ${eat2.toFixed(0)} water a minute, making ${wn.toFixed(0)}`);
        if (this.season() === 2 && this.stock("wood") < this.pop * 1.5 * (1 + this.mods.warm)) add(2, `Winter in ${Math.round(this.seasonLeft())} s: homes will want about ${Math.ceil(this.pop * 2.2 * (1 + this.mods.warm))} wood`);
        if (this.jobs > this.pop + 1) add(this.jobs > this.pop * 1.25 ? 2 : 1, `${this.jobs - this.pop} jobs have nobody to do them`);
        if (this.settle?.why && this.beds <= this.pop && this.idle <= 4) add(1, "Every bed is taken");
        if (this.idle > 4) add(1, `${this.idle} people have no job`);
        const g2 = {};
        for (const b of this.buildings) {
          if (b.build > 0 || !BUILDINGS3[b.type].cycle || b.eff > 0.45) continue;
          if (b.st === "full" || b.st === "input") {
            const k = b.st + b.type + (b.miss || "");
            (g2[k] ||= []).push(b);
          }
        }
        for (const k in g2) {
          const l = g2[k], b = l[0], n = BUILDINGS3[b.type].name;
          add(b.st === "input" ? 2 : 1, `${l.length > 1 ? `${l.length}× ` : ""}${n}: ${b.st === "full" ? "output is full" : `needs ${GOODS4[b.miss].name.toLowerCase()}`}`, b.id);
        }
        if (this.relicPick) add(1, "A relic is waiting for you to choose");
        const kp = Object.values(this.keepers).filter((k) => !k.at);
        if (kp.length) add(1, `${KEEPERS[kp[0].id].name} has no workplace`);
        if (this.edicts.length < this.slots()) add(1, "The council has a free seat for an edict");
        this.hook("advice", add);
        return out.sort((a, b) => b.sev - a.sev).slice(0, 6);
      }
      /* ---------- time away ---------- */
      awayCap() {
        return (8 + this.mods.away) * 3600;
      }
      startAway(secs) {
        const s2 = this.stocks();
        this.quiet = true;
        this.quietLog = [];
        this.awayInfo = { left: Math.min(secs, this.awayCap()), total: Math.min(secs, this.awayCap()), gone: secs, s: s2, pop: this.pop, coins: this.coins, tech: Object.keys(this.done).length };
      }
      runAway(ms) {
        const end = performance.now() + ms, a = this.awayInfo;
        let n = 0;
        while (a.left > 0 && (++n % 8 || performance.now() < end)) {
          this.step();
          a.left -= TICK2;
        }
        return 1 - a.left / a.total;
      }
      endAway() {
        const a = this.awayInfo, s2 = this.stocks(), d = [];
        this.quiet = false;
        for (const k of GOOD_IDS2) {
          const n = Math.round((s2[k] || 0) - (a.s[k] || 0));
          if (n) d.push([k, n]);
        }
        const seen2 = /* @__PURE__ */ new Set(), notes = this.quietLog.filter((x) => (x.kind === "good" || x.kind === "great" || x.kind === "goal") && !seen2.has(x.text) && seen2.add(x.text));
        this.quietLog = null;
        this.awayInfo = null;
        this.eventAt = Math.max(this.eventAt, this.time + 60);
        this.contractAt = this.time;
        return { goods: d.sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])), pop: this.pop - (a.pop || 0), coins: Math.round(this.coins - a.coins), notes, simmed: a.total - Math.max(0, a.left), gone: a.gone };
      }
      /* ---------- saving ---------- */
      toJSON() {
        const o = {};
        for (const k of ["v", "seed", "land", "name", "legacy", "time", "era", "coins", "nextId", "won", "ended", "done", "research", "rp", "queue", "kpTotal", "kpRate", "edicts", "orders", "prices", "tradeEarned", "contracts", "contractAt", "goalsDone", "edictEver", "specEver", "made", "hungry", "wintersOk", "eventAt", "buffs", "log", "peakPop", "relics", "relicPick", "voyages", "sites", "voyageCount", "keepers", "keeperAt", "options", "immig", "edits", "rates", "pop", "happy", "off", "x", "plans", "hist"]) o[k] = this[k];
        if (this.xOff) o.x = { ...this.xOff, ...this.x };
        const r = [];
        for (let i = 0; i < this.road.length; i++) if (this.road[i]) r.push(i, this.road[i]);
        o.roads = r;
        o.b = this.buildings.map((b) => {
          const c = {};
          for (const k of ["id", "type", "x", "y", "w", "h", "rot", "build", "lvl", "prio", "p", "busy", "eff", "hap", "n", "sat", "deny", "tool", "spec", "stage", "from", "keep"]) if (b[k] !== void 0) c[k] = b[k];
          c.s = {};
          for (const k in b.s) if (b.s[k] > 1e-4) c.s[k] = Math.round(b.s[k] * 1e3) / 1e3;
          for (const a of b.agents) if (a && !(TOOL_IDS.includes(a.good) && !BUILDINGS3[b.type].store)) c.s[a.good] = (c.s[a.good] || 0) + a.amt;
          return c;
        });
        return o;
      }
      static load(o) {
        if (typeof o === "string") o = JSON.parse(o);
        if (!o || !o.b || !o.seed) throw new Error("This is not a Kindlemark save.");
        const g2 = new _Game({ seed: o.seed, land: o.land, name: o.name, legacy: o.legacy, edits: o.edits, off: o.off });
        for (const k in o) if (!["b", "roads", "edits", "v", "x"].includes(k)) g2[k] = o[k];
        for (const k of GOOD_IDS2) if (!Number.isFinite(g2.prices[k])) g2.prices[k] = 1;
        for (const k in o.x || {}) if (g2.x[k]) Object.assign(g2.x[k], structuredClone(o.x[k]));
        else (g2.xOff ||= {})[k] = structuredClone(o.x[k]);
        g2.log ||= [];
        g2.plans ||= [];
        g2.hist ||= [];
        g2.plans = g2.plans.filter((q) => q.id || BUILDINGS3[q.type]);
        g2.unlockCache = null;
        g2.computeMods();
        for (let i = 0; i < o.roads.length; i += 2) g2.road[o.roads[i]] = o.roads[i + 1];
        for (const c of o.b) {
          if (!BUILDINGS3[c.type]) continue;
          const b = { staff: 0, st: "new", agents: [], ...c };
          g2.buildings.push(b);
          g2.byId.set(b.id, b);
          for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) g2.occ[(b.y + j) * N4 + b.x + i] = b.id;
        }
        g2.hook("loaded");
        g2.computeMods();
        g2.sites_();
        g2.touch();
        g2.tickN = 1;
        g2.still = true;
        g2.second();
        g2.still = false;
        return g2;
      }
    };
  }
});

// ../kindlemark-site-full/src/bot.js
var bot_exports = {};
__export(bot_exports, {
  makeBot: () => makeBot
});
function makeBot(g2) {
  const cnt = (t2) => g2.buildings.filter((b) => b.type === t2).length;
  const fail = {};
  const hubs = () => g2.buildings.filter((b) => B6[b.type].store);
  function best2(type, near) {
    const d = B6[type];
    let bst = null, bs = -1e9;
    const homes = g2.buildings.filter((b) => B6[b.type].house);
    for (const h of near ? [near] : hubs()) {
      const [cx, cy] = g2.center(h), R = d.site ? 15 : 10;
      for (let y = Math.floor(cy - R); y < cy + R; y++) for (let x = Math.floor(cx - R); x < cx + R; x++) {
        if ((x + y) % 2 && !d.site) continue;
        if (g2.canPlace(type, x, y)) continue;
        const ds = Math.hypot(x + d.w / 2 - cx, y + d.h / 2 - cy);
        if (ds > R) continue;
        let s2 = -ds * 0.05;
        if (d.site) s2 += Math.min(1.1, g2.siteYield(type, x, y)) * 2.4;
        else for (let j = -1; j <= d.h; j++) for (let i = -1; i <= d.w; i++) {
          const k = (y + j) * N10 + x + i;
          if (g2.occ[k]) s2 -= 0.03;
          if ([3, 5, 10].includes(g2.terrain[k])) s2 -= 0.05;
        }
        if (d.noise) {
          for (const o of homes) if (Math.hypot(o.x - x, o.y - y) < 5) s2 -= 0.3;
        }
        if (s2 > bs) {
          bs = s2;
          bst = [x, y];
        }
      }
    }
    return bst;
  }
  function road(a, b) {
    if (!g2.roadLevel()) return;
    const p = g2.path(a, b);
    if (!p || g2.stock("wood") < p.tiles.length + 15) return;
    for (const k of p.tiles) if (!g2.occ[k] && !g2.road[k] && g2.terrain[k] !== 0) g2.setRoad(k % N10, Math.floor(k / N10), 1);
  }
  function build(type, near) {
    if (!g2.unlocked(type) || (fail[type] || 0) > g2.time || !g2.canPay(g2.cost(type))) return false;
    const p = best2(type, near);
    if (!p) {
      fail[type] = g2.time + 300;
      return false;
    }
    const r = g2.place(type, ...p);
    if (r.err) return false;
    const dist = (h) => Math.hypot(h.x - r.b.x, h.y - r.b.y);
    const hs = hubs().filter((h) => h !== r.b).sort((a, b) => dist(a) - dist(b));
    if (hs[0]) road(hs[0], r.b);
    if (/mine$|claypit/.test(type) && g2.unlocked("storehouse") && hs[0] && dist(hs[0]) > 9) build("storehouse", r.b);
    return true;
  }
  g2.place("hearth", N10 / 2 - 1, N10 / 2 - 1, 0, true);
  const demand = () => {
    const o = {};
    const add = (k, n) => {
      o[k] = (o[k] || 0) + n;
    };
    for (const b of g2.buildings) {
      const d = B6[b.type];
      if (d.in && b.prio) for (const k in d.in) add(k, d.in[k] * 60 * (b.r || 0.5) / d.cycle);
      if (d.house) for (const k of d.house.needs) add(k, b.n * 60 / 260);
      if (d.stages) for (const k in d.stages[b.stage || 0] || {}) add(k, 8);
    }
    return o;
  };
  const MK = {};
  for (const t2 in B6) if (B6[t2].out) for (const k in B6[t2].out) (MK[k] ||= []).push(t2);
  const maker = (k) => {
    const l = (MK[k] || []).filter((t2) => g2.unlocked(t2) && !(fail[t2] > g2.time));
    if (k === "coal" && l.includes("coalmine")) return "coalmine";
    return l[0];
  };
  const base = { wood: 14, stone: 8, planks: 6, bricks: 6, clay: 5, steel: 5, glass: 5, iron: 4, bronze: 2, wire: 4, machines: 1.2, paper: 3, pottery: 3, clothes: 3, beer: 3, wool: 2, stonetools: 1, bronzetools: 1, irontools: 1, steeltools: 1, starglass: 2 };
  const cap = (t2, k) => g2.buildings.filter((b) => b.type === t2).reduce((a, b) => a + B6[t2].out[k] * 60 * Math.max(0.3, b.r || 0.5) / B6[t2].cycle, 0);
  const potential = (k) => (MK[k] || []).reduce((a, t2) => a + cap(t2, k), 0);
  return function act() {
    const pop = g2.pop || 0, s2 = g2.stocks(), dem = demand(), jobs = g2.jobs || 0;
    if (g2.relicPick) g2.takeRelic(g2.relicPick[0][0]);
    for (const id in g2.keepers) if (!g2.keepers[id].at) {
      const l = KEEPERS[id].likes, b = g2.buildings.find((q) => B6[q.type].cycle && !g2.keeperOf(q) && (l === "*" || l.includes(q.type)));
      if (b) g2.assignKeeper(id, b.id);
    }
    while (g2.edicts.length < g2.slots()) {
      const e = ["nights", "feast", "crews", "tables"].find((x) => !g2.edicts.includes(x));
      if (!e) break;
      g2.setEdict(e);
    }
    if (g2.event) g2.answer("a");
    for (const c of g2.contracts.slice()) if ((s2[c.good] || 0) > c.amt * 1.5) g2.fulfil(c.id);
    if (g2.buildings.filter((b) => b.build > 0 && !b.keep).length > 3) return;
    const eat2 = g2.foodRate(), rate = (k) => g2.rates.made[k] || 0;
    if (potential("water") < eat2 * 1.3 + (dem.water || 0) * 1.1 && (build("waterpost") || build("well"))) return;
    const f = FOODS5.reduce((a, k) => a + potential(k), 0);
    if (f < eat2 * 1.35 + 6 + (dem.berries || 0)) {
      const o = g2.unlocked("bakery") && cnt("farm") * 1.2 > cnt("bakery") ? ["bakery", "fishery", "forager"] : g2.unlocked("farm") && cnt("forager") > 5 ? ["fishery", "farm", "forager"] : cnt("fishery") < cnt("forager") / 2 ? ["fishery", "forager"] : ["forager", "fishery"];
      for (const t2 of o) if (build(t2)) return;
    }
    if (cnt("woodcutter") < 1 && build("woodcutter")) return;
    if (g2.beds <= pop + 2 && jobs > pop - 9) {
      for (const [t2, from] of [["dome", "apartment"], ["apartment", "townhouse"], ["townhouse", "cottage"], ["cottage", "tent"]]) {
        if (!g2.unlocked(t2)) continue;
        const ok = B6[t2].house.needs.every((k) => rate(k) > 0.3 || (s2[k] || 0) > 10);
        const b = ok && g2.buildings.find((q) => q.type === from && q.build <= 0);
        if (b && g2.canPay(B6[t2].cost)) {
          g2.upgradeHome(b.id);
          return;
        }
      }
      if (cnt("tent") < 30 + pop / 8 && build("tent")) return;
    }
    const lim = { storycircle: cnt("school") ? 0 : Math.min(4, 1 + pop / 14), school: cnt("library") > 1 ? 1 : Math.min(4, pop / 40), library: Math.min(4, pop / 70), university: Math.min(4, pop / 110), lab: Math.min(5, pop / 120), starhall: 2 };
    for (const t2 of Object.keys(lim).reverse()) if (cnt(t2) < Math.floor(lim[t2]) && jobs < pop * 1.15 && build(t2)) return;
    if (jobs < pop * 1.12) for (const k in GOODS6) {
      if (FOODS5.includes(k) || k === "water") continue;
      const t2 = maker(k);
      if (!t2) continue;
      const need = (dem[k] || 0) * (k === "wheat" ? 1.7 : 1.2) + (base[k] || 0) * Math.min(4, 0.6 + pop / 60);
      if (need > 0.2 && potential(k) < need && (s2[k] || 0) < 60 + pop * 1.5 && build(t2)) return;
    }
    for (const [t2, n2] of [["storehouse", 1 + g2.buildings.length / 22], ["market", pop / 90], ["garden", pop / 25], ["bathhouse", pop / 130], ["powerhouse", g2.buildings.length / 45], ["tradepost", 1], ["harbour", 1], ["dronehub", 1], ["skylantern", 1], ["stardock", 1], ["sunlamp", 1], ["forester", cnt("woodcutter") / 4]])
      if (g2.unlocked(t2) && cnt(t2) < Math.floor(n2) && build(t2)) return;
    if (g2.idle > 8 && Object.keys(TECHS6).some((k) => g2.techState(k) === "pop")) {
      const l = ["woodcutter", "farm", "claypit", "pasture", "weaver", "brewery", "coalmine", "coppermine", "papermill", "potter", "ironmine", "ironworks", "library"].filter((t2) => g2.unlocked(t2)).sort((x, y) => cnt(x) - cnt(y));
      for (const t2 of l.slice(0, 4)) if (build(t2)) return;
    }
    for (const id in SITES) if (g2.siteState(id) === "open" && g2.ships(SITES[id].chart) > 0 && g2.canPay(g2.siteCost(id))) {
      g2.sail(id);
      break;
    }
    if (g2.done.trade) for (const k of ["clothes", "beer", "planks", "pottery", "stone", "bricks", "clay", "bronzetools", "irontools"]) g2.setOrder(k, { mode: "sell", at: 90 });
    const ups = g2.buildings.filter((b) => g2.canUp(b) && b.eff > 0.55 && b.build <= 0).sort((a, b) => a.lvl - b.lvl || b.id - a.id);
    let n = 0;
    for (const b of ups) {
      const c = g2.upCost(b);
      if (c.coins < g2.coins * 0.5 && Object.keys(c).every((k) => k === "coins" || (s2[k] || 0) > c[k] * 1.8)) {
        g2.upgrade(b.id);
        if (b.lvl >= 3 && !b.spec) g2.setSpec(b.id, "fast");
        if (++n > 1) break;
      }
    }
  };
}
var B6, N10, GOODS6, TECHS6, FOODS5;
var init_bot = __esm({
  "../kindlemark-site-full/src/bot.js"() {
    init_data();
    init_sim();
    ({ BUILDINGS: B6, MAP: N10, GOODS: GOODS6, TECHS: TECHS6, FOODS: FOODS5 } = data_exports);
  }
});

// ../kindlemark-site-full/src/main.js
init_data();
init_sim();

// ../kindlemark-site-full/src/view.js
init_data();

// ../kindlemark-site-full/src/px.js
var TILE = 32;
var RAMP = {
  wood: ["2e1a14", "4a2a1c", "6e4026", "96602f", "bd8442", "dba860"],
  thatch: ["4f3415", "7d5420", "a9782b", "cf9f3c", "e8c25a", "f7e08c"],
  red: ["3d1220", "6b1d26", "9c2f2b", "c94a34", "e3714a", "f2a074"],
  teal: ["0f2836", "17424f", "1f6468", "2f8a80", "57b09a", "9ad6b8"],
  slate: ["1a2233", "2b3850", "43566f", "617a90", "8aa2b2", "bccbd0"],
  stone: ["2a2a36", "45454f", "66666b", "8c8a86", "b3aea2", "d8d2c0"],
  plaster: ["5c4638", "8a6f55", "b89c77", "dcc59a", "f0e0bc", "fcf4dc"],
  grass: ["1f4a24", "2f6a2a", "4a8c2e", "69a836", "86bd40", "b4d85c"],
  leaf: ["12332b", "1c5032", "2c6e36", "44903a", "6cb344", "a2d35c"],
  water: ["12324f", "184c70", "226c92", "3290b0", "54b4c6", "96dcd8"],
  soil: ["3a2418", "5a3a22", "7d5530", "a47742", "c69c5e", "e2c48a"],
  sand: ["8f6b3e", "b98f54", "d9b574", "ecd196", "f7e5b8", "fff6da"],
  metal: ["1e2430", "363f4e", "56616f", "7f8b96", "adb9bf", "e0e8e8"],
  gold: ["5a3210", "8f5a16", "c98a24", "f0b63a", "ffd966", "fff3b0"],
  fire: ["7a1b12", "c23616", "ee6c1f", "ffa02e", "ffd45e", "fff6c4"],
  brick: ["3b1a1c", "622a26", "8a3d30", "b0563f", "cb7555", "e39c78"],
  blue: ["141d44", "20346b", "2f5596", "4a80bd", "7badd6", "b7dcec"],
  green: ["17331c", "275426", "3f7a2e", "62a03c", "90c254", "c4e07e"],
  snow: ["7c93ad", "9fb6c8", "c0d3dc", "dae7ea", "eef5f4", "ffffff"],
  skin: ["5b3322", "8a5236", "b97a50", "dba274", "f0c49a", "fbdfc0"],
  pink: ["5c1f3a", "94345a", "c9557a", "e8839c", "f7b4bf", "ffdfe0"],
  coal: ["0e0f14", "1a1c23", "2a2d36", "3e424d", "5a5f6b", "7e8590"],
  rock: ["3a2c26", "5b4738", "7f6750", "a58c6c", "c7b08a", "e4d2ac"],
  autumn: ["4a1a16", "7f2d1a", "b84a1e", "de7527", "f0a13a", "f9cf6a"],
  ice: ["3f7f9e", "62a6bd", "8ccad6", "b5e3e6", "d9f4f1", "f8ffff"]
};
var num = (h) => (255 << 24 | parseInt(h.slice(4, 6), 16) << 16 | parseInt(h.slice(2, 4), 16) << 8 | parseInt(h.slice(0, 2), 16)) >>> 0;
var C = {};
for (const k in RAMP) C[k] = RAMP[k].map(num);
var INK = num("1c1420");
var hash = (x, y = 0, s2 = 0) => {
  let h = x * 374761393 + y * 668265263 + s2 * 1274126177 | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
};
var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
var make = (w, h) => typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(w, h) : Object.assign(document.createElement("canvas"), { width: w, height: h });
var Px = class _Px {
  // a small picture. y grows downward. Colours are numbers from C.<ramp>[0 dark .. 5 light]
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.d = new Uint32Array(w * h);
    this.g = null;
    this.smoke = [];
    this.seed = 1;
  }
  set(x, y, c) {
    x |= 0;
    y |= 0;
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) {
      const i = y * this.w + x;
      this.d[i] = c;
      if (this.fl) this.fl[i] = 0;
    }
    return this;
  }
  get(x, y) {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0;
  }
  // drawn on top at night. Whatever is painted over a glowing pixel afterwards hides its glow
  glow(x, y, w, h, c = C.fire[4]) {
    if (!this.g) {
      this.g = new Uint32Array(this.w * this.h);
      this.gd = new Uint32Array(this.w * this.h);
    }
    x |= 0;
    y |= 0;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (x + i >= 0 && y + j >= 0 && x + i < this.w && y + j < this.h) {
      const k = (y + j) * this.w + x + i;
      this.g[k] = c;
      this.gd[k] = this.d[k];
    }
    return this;
  }
  hideGlow() {
    if (this.g) {
      for (let i = 0; i < this.g.length; i++) if (this.gd[i] && this.gd[i] !== this.d[i]) this.g[i] = 0;
    }
    return this;
  }
  rect(x, y, w, h, c) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c);
    return this;
  }
  h_(x, y, w, c) {
    return this.rect(x, y, w, 1, c);
  }
  v_(x, y, h, c) {
    return this.rect(x, y, 1, h, c);
  }
  line(x0, y0, x1, y1, c) {
    x0 |= 0;
    y0 |= 0;
    x1 |= 0;
    y1 |= 0;
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let e = dx + dy;
    for (; ; ) {
      this.set(x0, y0, c);
      if (x0 === x1 && y0 === y1) break;
      const f = 2 * e;
      if (f >= dy) {
        e += dy;
        x0 += sx;
      }
      if (f <= dx) {
        e += dx;
        y0 += sy;
      }
    }
    return this;
  }
  oval(cx, cy, rx, ry, c) {
    for (let y = -Math.ceil(ry); y <= ry; y++) for (let x = -Math.ceil(rx); x <= rx; x++) if ((x / rx) ** 2 + (y / ry) ** 2 <= 1) this.set(cx + x, cy + y, typeof c === "function" ? c(x / rx, y / ry, cx + x, cy + y) : c);
    return this;
  }
  // shaded ball: light from the top left, dithered between ramp steps
  ball(cx, cy, rx, ry, r, lo = 1, hi = 5) {
    return this.oval(cx, cy, rx, ry, (u, v, x, y) => {
      const l = 0.62 - (u * 0.42 + v * 0.62) - (u * u + v * v) * 0.28, f = lo + Math.max(0, Math.min(1, l)) * (hi - lo), i = Math.floor(f);
      return r[Math.min(5, i + (f - i > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16 ? 1 : 0))];
    });
  }
  // string art: one character per pixel, '.' or ' ' is empty. key maps characters to colours
  stamp(x, y, rows, key, flip = false) {
    rows.forEach((r, j) => {
      for (let i = 0; i < r.length; i++) {
        const c = key[r[flip ? r.length - 1 - i : i]];
        if (c) this.set(x + i, y + j, c);
      }
    });
    return this;
  }
  put(s2, x, y) {
    for (let j = 0; j < s2.h; j++) for (let i = 0; i < s2.w; i++) {
      const c = s2.d[j * s2.w + i];
      if (c) this.set(x + i, y + j, c);
    }
    return this;
  }
  dither(x, y, w, h, a, b, f) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, f > (BAYER[(y + j & 3) * 4 + (x + i & 3)] + 0.5) / 16 ? b : a);
    return this;
  }
  // darken what is there by whole ramp steps (for shadows under eaves and trees); keeps the palette
  shade(x, y, w, h, n = 1) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const c = this.get(x + i, y + j);
      if (c) this.d[(y + j | 0) * this.w + (x + i | 0)] = step(c, -n);
    }
    return this;
  }
  floor() {
    this.fl = this.d.map((c) => c ? 1 : 0);
    return this;
  }
  // call after drawing ground (paths, soil, grass): flat things get no ink line
  outline(c = INK) {
    const s2 = this.d.slice(), W2 = this.w;
    if (this.fl) {
      for (let i = 0; i < s2.length; i++) if (this.fl[i]) s2[i] = 0;
    }
    for (let y = 1; y < this.h - 1; y++) for (let x = 1; x < W2 - 1; x++) {
      const i = y * W2 + x;
      if (s2[i] && !s2[i - 1] && !s2[i + 1] && !s2[i - W2] && !s2[i + W2]) s2[i] = 0;
    }
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W2; x++) if (!s2[y * W2 + x]) {
      const a = (i, j) => i >= 0 && j >= 0 && i < W2 && j < this.h ? s2[j * W2 + i] : 0;
      if (a(x - 1, y) || a(x + 1, y) || a(x, y - 1) || a(x, y + 1)) this.d[y * W2 + x] = c;
    }
    return this;
  }
  /* ---------- building parts. (x, y) is always the top left; light comes from the top left ---------- */
  wall(kind, x, y, w, h, r) {
    const S3 = this.seed * 7;
    if (kind === "plaster") {
      r ||= C.plaster;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const n = hash(x + i >> 1, y + j >> 1, S3);
        this.set(x + i, y + j, r[j > h - 3 ? 3 : n > 0.9 ? 3 : n < 0.06 ? 5 : 4]);
      }
      this.v_(x + w - 1, y, h, r[3]);
    }
    if (kind === "plank") {
      r ||= C.wood;
      for (let i = 0; i < w; i++) {
        const b = Math.floor(i / 4), t2 = hash(b, 1, S3);
        for (let j = 0; j < h; j++) this.set(x + i, y + j, r[i % 4 === 3 ? 1 : (t2 > 0.6 ? 4 : 3) - (hash(b, j >> 1, S3 + 2) > 0.82 ? 1 : 0) - (i % 4 === 2 ? 1 : 0)]);
      }
    }
    if (kind === "log") {
      r ||= C.wood;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, r[[4, 3, 3, 1][j % 4] - (hash(x + i >> 2, j >> 2, S3) > 0.8 && j % 4 === 1 ? 1 : 0)]);
      for (let j = 0; j < h; j += 4) this.set(x, y + j + 1, r[5]).set(x + w - 1, y + j + 1, r[5]);
    }
    if (kind === "stone") {
      r ||= C.stone;
      this.rect(x, y, w, h, r[1]);
      for (let j = 0; j < h; j += 4) {
        let i = -Math.floor(hash(j, 3, S3) * 5);
        while (i < w) {
          const l = 4 + Math.floor(hash(i + 50, j, S3) * 4), t2 = 2 + Math.floor(hash(i + 9, j, S3 + 1) * 2.4);
          for (let b = 0; b < 3; b++) for (let a = 0; a < l - 1; a++) if (i + a >= 0 && i + a < w && j + b < h) this.set(x + i + a, y + j + b, r[b === 0 ? Math.min(5, t2 + 1) : b === 2 || a === l - 2 ? t2 - (b === 2 ? 1 : 0) : t2]);
          i += l;
        }
      }
    }
    if (kind === "brick") {
      r ||= C.brick;
      this.rect(x, y, w, h, r[1]);
      for (let j = 0; j < h; j++) {
        if (j % 3 === 2) continue;
        const row = Math.floor(j / 3);
        for (let i = 0; i < w; i++) {
          const u = i + row % 2 * 3;
          if (u % 6 === 5) continue;
          const t2 = 2 + Math.floor(hash(Math.floor(u / 6), row, S3) * 2.3);
          this.set(x + i, y + j, r[j % 3 === 0 ? t2 + 1 : t2]);
        }
      }
    }
    if (kind === "timber") {
      this.wall("plaster", x, y, w, h, r);
      const d = C.wood;
      const bv = (i) => {
        this.v_(x + i, y, h, d[2]).v_(x + i + 1, y, h, d[1]);
      };
      this.h_(x, y, w, d[2]).h_(x, y + 1, w, d[1]).h_(x, y + h - 2, w, d[2]).h_(x, y + h - 1, w, d[1]);
      for (let i = 0; i < w - 1; i += Math.max(9, Math.round(w / Math.max(1, Math.round(w / 12))))) bv(i);
      bv(w - 2);
    }
    return this;
  }
  brace(x, y, w, h, dir = 1) {
    for (let i = 0; i < w; i++) {
      const j = Math.round(i / Math.max(1, w - 1) * (h - 1)), X = dir > 0 ? x + i : x + w - 1 - i;
      this.set(X, y + j, C.wood[2]).set(X, y + j + 1, C.wood[1]);
    }
    return this;
  }
  // roof seen from the front, ridge running left to right. style: tile | thatch | plank | slate
  roof(x, y, w, h, r = C.red, style = "tile", slant = 3) {
    const S3 = this.seed * 13;
    for (let j = 0; j < h; j++) {
      const in_ = Math.max(0, Math.round(slant * (1 - j / Math.max(1, h - 1)))), a = x + in_, b = x + w - in_;
      for (let X = a; X < b; X++) this.set(X, y + j, this.tex(r, style, X - x, j, S3, (X - a < 2 ? 1 : 0) - (b - X <= 3 ? 1 : 0) + (j < h * 0.25 ? 1 : 0) - (j > h * 0.8 ? 1 : 0)));
    }
    this.h_(x + slant, y, w - slant * 2, r[5]).h_(x + slant, y + 1, w - slant * 2, r[4]).h_(x + slant, y + 2, w - slant * 2, r[1]);
    if (style === "thatch") for (let X = x; X < x + w; X++) {
      const l = Math.floor(hash(X, 5, S3) * 3);
      for (let k = 0; k < l; k++) this.set(X, y + h + k, r[k === l - 1 ? 1 : 2]);
    }
    else this.h_(x, y + h - 1, w, r[1]);
    return this;
  }
  tex(r, style, i, j, S3, b = 0) {
    const c = (n) => r[Math.max(0, Math.min(5, n + b))];
    if (style === "thatch") {
      const n = hash(i, j + Math.floor(hash(i, 1, S3) * 4) >> 2, S3), row2 = (j + Math.floor(hash(i >> 1, 2, S3) * 2)) % 8;
      return c(row2 === 7 ? 1 : row2 === 0 ? 4 : n > 0.72 ? 4 : n < 0.22 ? 2 : 3);
    }
    if (style === "plank") return c(j % 5 === 4 ? 1 : hash(i + Math.floor(j / 5) * 7 >> 3, Math.floor(j / 5), S3) > 0.6 ? 3 : 2 + (j % 5 === 0 ? 1 : 0));
    const row = Math.floor(j / 4), k = j % 4, u = i + row % 2 * 3, t2 = hash(Math.floor(u / 6), row, S3), m = t2 > 0.8 ? 1 : t2 < 0.18 ? -1 : 0;
    if (style === "slate") return c(k === 3 ? 1 : u % 6 === 5 ? 1 : 2 + m + (k === 0 ? 1 : 0));
    return c(k === 3 ? u % 6 === 0 || u % 6 === 5 ? 0 : 1 : u % 6 === 5 ? 1 : (k === 0 ? 4 : 3) + (m < 0 ? -1 : m > 0 && k === 0 ? 1 : 0));
  }
  // gable end facing the player: two slopes meeting on a ridge that runs away from you. cx centre, y ridge top, hw half width, rise, depth
  gable(cx, y, hw, rise, depth, r = C.red, style = "tile") {
    const S3 = this.seed * 17;
    for (let i = -hw; i <= hw; i++) {
      const t2 = Math.round(Math.abs(i) / hw * rise);
      for (let j = 0; j < depth; j++) this.set(cx + i, y + t2 + j, this.tex(r, style, i + hw + 40, j, S3, i < 0 ? 0 : -1));
      for (const [k, q] of [[0, i < 0 ? 5 : 3], [depth, 2], [depth + 1, 0]]) this.set(cx + i, y + t2 + k, r[q]);
    }
    this.v_(cx, y, depth, r[5]).v_(cx + 1, y + 1, depth, r[1]);
    return this;
  }
  // the triangle of wall under a gable
  pediment(cx, y, hw, rise, kind = "plaster", r) {
    const t2 = new _Px(this.w, this.h);
    t2.seed = this.seed;
    t2.wall(kind, cx - hw, y, hw * 2 + 1, rise + 1, r);
    for (let i = -hw; i <= hw; i++) for (let j = Math.round(Math.abs(i) / hw * rise); j <= rise; j++) this.set(cx + i, y + j, t2.get(cx + i, y + j));
    return this;
  }
  eave(x, y, w, n = 2) {
    return this.shade(x, y, w, n, 2).shade(x, y + n, w, 1, 1);
  }
  // shadow a roof throws on the wall below
  door(x, y, w = 7, h = 11, r = C.wood) {
    this.rect(x - 1, y - 1, w + 2, h + 1, C.wood[0]);
    this.wall("plank", x, y, w, h, r);
    this.h_(x, y, w, r[1]).set(x + w - 2, y + (h >> 1), C.gold[4]);
    return this;
  }
  arch(x, y, w = 8, h = 11, inner = C.coal[0]) {
    for (let i = 0; i < w; i++) {
      const t2 = Math.round((1 - Math.sqrt(1 - ((i + 0.5 - w / 2) / (w / 2)) ** 2)) * w * 0.5);
      this.v_(x + i, y + t2, h - t2, inner);
      this.set(x + i, y + t2 - 1, C.stone[4]);
    }
    this.v_(x - 1, y + (w >> 1), h - (w >> 1), C.stone[4]).v_(x + w, y + (w >> 1), h - (w >> 1), C.stone[2]);
    return this;
  }
  window(x, y, w = 5, h = 6, o = {}) {
    this.rect(x - 1, y - 1, w + 2, h + 2, C.wood[1]).rect(x, y, w, h, C.blue[1]).set(x, y, C.blue[4]).set(x + 1, y, C.blue[3]).set(x, y + 1, C.blue[3]).glow(x, y, w, h, C.fire[4]).glow(x, y, w, 1, C.fire[3]);
    if (w > 3) {
      this.v_(x + (w >> 1), y, h, C.wood[2]);
      this.g && this.glow(x + (w >> 1), y, 1, h, C.fire[1]);
    }
    if (h > 4) this.h_(x, y + (h >> 1), w, C.wood[2]);
    this.h_(x - 1, y + h + 1, w + 2, C.wood[4]);
    if (o.shutters) for (const X of [x - 4, x + w + 1]) this.rect(X, y - 1, 3, h + 2, o.shutters[2]).v_(X, y - 1, h + 2, o.shutters[3]).h_(X, y + (h >> 1), 3, o.shutters[1]);
    if (o.flowers) for (let i = -1; i <= w; i++) this.set(x + i, y + h + 1, C.leaf[2 + (i & 1)]).set(x + i, y + h, hash(i, x, 3) > 0.5 ? [C.pink[3], C.red[3], C.gold[4]][(i + 9) % 3] : C.leaf[3]);
    return this;
  }
  chimney(x, y, w = 6, h = 12, r = C.brick) {
    this.wall(r === C.stone ? "stone" : "brick", x, y, w, h, r);
    this.v_(x, y, h, r[4]).v_(x + w - 1, y, h, r[1]).rect(x - 1, y - 2, w + 2, 2, r[4]).h_(x - 1, y, w + 2, r[1]).h_(x + 1, y - 2, w - 2, C.coal[0]);
    this.smoke.push([x + w / 2, y - 3]);
    return this;
  }
  patch(cx, cy, rx, ry, r = C.soil, a = 3) {
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) {
      const n = hash(cx + x >> 1, cy + y >> 1, this.seed), d = (x / rx) ** 2 + (y / ry) ** 2 + (n - 0.5) * 0.3;
      if (d < 1) this.set(cx + x, cy + y, r[d > 0.86 ? a - 1 : n > 0.86 ? a + 1 : n < 0.12 ? a - 1 : a]);
    }
    return this;
  }
  // worn ground
  cobble(x, y, w, h, r = C.stone) {
    for (let j = 0; j < h; j += 4) for (let i = -((j >> 2) % 2) * 3; i < w; i += 6) {
      const n = hash(i, j, this.seed);
      if ((i < 1 || i > w - 7 || j < 1 || j > h - 5) && n < 0.35) continue;
      const t2 = 3 + (n > 0.7 ? 1 : 0);
      for (let b = 0; b < 4; b++) for (let a = 0; a < 6; a++) if (i + a >= 0 && i + a < w && j + b < h) this.set(x + i + a, y + j + b, b === 3 || a === 5 ? r[1] : r[b === 0 ? t2 + 1 : t2]);
    }
    return this;
  }
  fence(x, y, w) {
    for (let i = 0; i < w; i += 6) this.v_(x + i, y, 7, C.wood[3]).v_(x + i + 1, y, 7, C.wood[1]).set(x + i, y - 1, C.wood[4]);
    return this.h_(x, y + 2, w, C.wood[4]).h_(x, y + 3, w, C.wood[1]).h_(x, y + 5, w, C.wood[3]);
  }
  // props, all standing on y (their bottom edge)
  barrel(x, y) {
    return this.stamp(x, y - 9, [".kmmk.", "kmnnlk", "khhhhk", "mnnmlk", "mnnmlk", "mnnmlk", "khhhhk", "kmnmlk", ".kkkk."], { k: C.wood[1], l: C.wood[2], m: C.wood[3], n: C.wood[4], h: C.metal[2] });
  }
  crate(x, y, s2 = 8) {
    this.rect(x, y - s2, s2, s2, C.wood[3]).h_(x, y - s2, s2, C.wood[5]).v_(x, y - s2, s2, C.wood[4]).h_(x, y - 1, s2, C.wood[1]).v_(x + s2 - 1, y - s2, s2, C.wood[1]);
    return this.line(x + 1, y - 2, x + s2 - 2, y - s2 + 1, C.wood[2]).line(x + 1, y - s2 + 1, x + s2 - 2, y - 2, C.wood[2]);
  }
  sack(x, y, r = C.sand) {
    return this.stamp(x, y - 7, ["..ab..", "..kk..", ".abbk.", "abbbkk", "abbbbk", "abbbkk", ".kkkk."], { a: r[4], b: r[3], k: r[1] });
  }
  logs(x, y, n = 3) {
    for (let r = 0; r < n; r++) for (let i = 0; i < n - r; i++) {
      const X = x + i * 5 + r * 2.5 | 0, Y = y - 5 - r * 4;
      this.stamp(X, Y, [".kkk.", "kaabk", "kabak", "kbabk", ".kkk."], { k: C.wood[1], a: C.wood[5], b: C.wood[4] });
    }
    return this;
  }
  bush(cx, cy, rx = 5, ry = 4, r = C.leaf, flower) {
    this.ball(cx, cy, rx, ry, r, 1, 4);
    for (let i = 0; i < rx * 2; i++) {
      const a = hash(i, cx, 4) * 6.28, d = hash(i, cy, 5);
      this.set(cx + Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry, flower && i % 3 === 0 ? flower : r[i % 2 ? 1 : 4]);
    }
    return this;
  }
  lantern(x, y) {
    this.v_(x, y - 10, 10, C.wood[1]).rect(x - 1, y - 14, 3, 4, C.fire[4]).h_(x - 1, y - 15, 3, C.metal[1]).set(x, y - 12, C.fire[5]);
    return this.glow(x - 1, y - 14, 3, 4, C.fire[4]).glow(x, y - 13, 1, 2, C.fire[5]);
  }
  sign(x, y, draw) {
    this.v_(x, y, 3, C.wood[1]).rect(x - 5, y + 3, 11, 8, C.wood[1]).rect(x - 4, y + 4, 9, 6, C.wood[4]);
    draw?.(this, x - 4, y + 4);
    return this;
  }
  flame(cx, y, s2 = 1, f = 0) {
    const w = Math.round(5 * s2), h = Math.round(13 * s2);
    for (let j = 0; j < h; j++) {
      const t2 = j / h, half = w * Math.sin(Math.PI * Math.min(1, 0.18 + (1 - t2) * 0.82)) * (0.75 + 0.3 * hash(j >> 1, f, 7)) * (t2 > 0.6 ? Math.pow((1 - t2) / 0.4, 0.6) : 1), o = Math.sin(j * 0.7 + f * 1.7) * t2 * 2;
      for (let i = -Math.ceil(half); i <= half; i++) {
        const q = Math.abs(i) / (half + 0.6) + t2 * 0.55;
        const X = Math.floor(cx + i + o);
        this.set(X, y - j, C.fire[q < 0.32 ? 5 : q < 0.6 ? 4 : q < 0.86 ? 3 : q < 1.1 ? 2 : 1]);
        this.glow(X, y - j, 1, 1, C.fire[q < 0.4 ? 5 : q < 0.75 ? 4 : 3]);
      }
    }
    return this;
  }
  canvas() {
    const c = make(this.w, this.h);
    c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(this.d.buffer), this.w, this.h), 0, 0);
    return c;
  }
  glowCanvas() {
    if (!this.g) return null;
    this.hideGlow();
    const c = make(this.w, this.h);
    c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(this.g.buffer), this.w, this.h), 0, 0);
    return c;
  }
};
var where2 = /* @__PURE__ */ new Map();
for (const k in C) C[k].forEach((c, i) => where2.set(c, [k, i]));
var step = (c, n) => {
  const w = where2.get(c);
  return w ? C[w[0]][Math.max(0, Math.min(5, w[1] + n))] : c;
};
var rampOf = (c) => where2.get(c);
function shadowOf(p, base) {
  const W2 = p.w + 14, s2 = new Uint32Array(W2 * p.h), c = (68 << 24 | 40 << 16 | 16 << 8 | 20) >>> 0;
  for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) {
    const i = y * p.w + x;
    if (!p.d[i] || p.fl && p.fl[i]) continue;
    const t2 = Math.max(0, base - y), X = x + 1 + Math.min(12, Math.round(t2 * 0.32)), Y = Math.min(p.h - 1, Math.round(base - t2 * 0.24));
    s2[Y * W2 + X] = c;
  }
  const o = new Px(W2, p.h);
  o.d = s2;
  return o.canvas();
}
function bake(def, w, h, o = {}, post4) {
  const out = [], n = def.frames || 1, up = def.up ?? 24;
  for (let f = 0; f < n; f++) {
    const p = new Px(w * TILE + 16, h * TILE + up + 4);
    p.up = up;
    p.seed = 1 + (o.v || 0) * 5;
    def.draw(p, f, o);
    if (def.outline !== false) p.outline();
    post4?.(p);
    out.push(p);
  }
  return { w: out[0].w, h: out[0].h, up, fps: def.fps || 6, c: out.map((p) => p.canvas()), glow: out.map((p) => p.glowCanvas()), smoke: out[0].smoke, px: out[0], sh: shadowOf(out[0], up + h * TILE - 1) };
}

// ../kindlemark-site-full/src/sprites/homes.js
function lit2(p, x, y, w, h, on2, c) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (on2.includes(p.get(x + i, y + j))) p.glow(x + i, y + j, 1, 1, c);
}
function person(p, x, y, shirt = C.blue, hat = C.thatch, flip = false) {
  p.stamp(x, y - 13, ["..hhh..", ".hhhhh.", "..sse..", "..sss..", ".aaaaA.", "saaaaAs", "s.aaA.s", "..bbb..", "..bbB..", "..b.B..", "..k.k.."].concat([".kk.kk."]), { h: hat[4], s: C.skin[4], e: C.wood[0], a: shirt[3], A: shirt[2], b: C.wood[3], B: C.wood[2], k: C.wood[1] }, flip);
}
function ripples(p, x, y, w, h, f, n = 4) {
  for (let j = 1; j < h - 1; j += 3) for (let i = 0; i < w - 5; i += 11) {
    const X = x + i + (j * 5 + f * 2 + Math.floor(hash(i, j, 3) * 6)) % 8;
    if (p.get(X, y + j) && p.get(X + 3, y + j)) p.h_(X, y + j, 3, C.water[4]).h_(X + 1, y + j + 1, 3, C.water[1]);
  }
}
function pot(p, x, y) {
  p.stamp(x, y - 8, [".kkk.", "..a..", ".abb.", "abbbc", "abbbc", "abbcc", ".bcc."], { k: C.brick[2], a: C.brick[5], b: C.brick[4], c: C.brick[2] });
}
function fish(p, x, y, r = C.metal) {
  p.stamp(x, y, ["k.k", "kbk", ".a.", "aab", "aab", "abb", ".b."], { k: r[2], a: r[5], b: r[3] });
}
function loaf(p, x, y) {
  p.stamp(x, y - 4, [".aaaa.", "abababb", "bbbbbbc", ".cccc."], { a: C.sand[3], b: C.autumn[4], c: C.autumn[2] });
}
function sheep(p, x, y, down, flip) {
  p.stamp(x, y - 13, ["....ww..ww....", "..wwwwwwwwww..", ".wwmwwwwwwwww.", "wwwwwwwmwwwwwm", "wwwwwwwwwwwwmm", "mwwmwwwwwmwmmd", ".mwwwwmwwwmmd.", "..mmmmmmmmdd..", "...dd.mm.dd...", "...k..k..k.k..", "...k..k..k.k..", "...k..k..k.k.."], { w: C.snow[5], m: C.plaster[4], d: C.plaster[2], k: C.coal[2] }, flip);
  const head2 = down ? ["..ww...", ".kwwk..", "kkkkk..", ".kekk..", ".kkk...", "kkk....", "nk....."] : ["..ww...", ".wwwwk.", "kkkkkkk", "kkekk..", "kkkk...", "nkk...."];
  p.stamp(flip ? x + 10 : x - 3, down ? y - 8 : y - 16, head2, { w: C.snow[4], k: C.coal[3], e: C.snow[5], n: C.pink[3] }, flip);
}
var more = {
  apartment: { up: 74, draw(p) {
    const b = 138;
    p.cobble(8, b - 14, 64, 17).floor();
    p.wall("brick", 10, b - 24, 38, 22).wall("plaster", 10, 62, 38, b - 86);
    for (const y of [62, 88, b - 26]) p.h_(9, y, 40, C.stone[5]).h_(9, y + 1, 40, C.stone[3]).shade(10, y + 2, 38, 2, 1);
    for (const x of [10, 46]) p.wall("brick", x, 64, 2, b - 88);
    for (const y of [69, 94]) for (const x of [15, 33]) {
      p.window(x, y, 9, 11);
      p.h_(x, y - 3, 9, C.teal[3]).h_(x - 1, y - 2, 11, C.teal[2]);
    }
    p.rect(12, 106, 17, 2, C.wood[4]);
    for (let x = 12; x < 29; x += 3) p.v_(x, 100, 6, C.metal[1]);
    p.h_(12, 100, 17, C.metal[3]).shade(13, 108, 16, 2, 1);
    p.bush(15, 103, 3, 2, C.leaf, C.red[3]).bush(25, 103, 3, 2, C.leaf, C.gold[4]);
    p.arch(23, b - 18, 11, 16, C.wood[2]);
    p.v_(28, b - 14, 12, C.wood[0]).set(26, b - 8, C.gold[4]).set(30, b - 8, C.gold[4]);
    p.window(13, b - 17, 6, 8).window(39, b - 17, 5, 8);
    const gy = 24, gb = 61;
    for (let y = gy; y < gb; y++) {
      const half = y < gy + 17 ? Math.round(5 + (y - gy) * 0.92) : 21;
      for (let x = 29 - half; x <= 29 + half; x++) p.set(x, y, C.ice[x < 29 - half + 9 ? 3 : x > 29 + half - 8 ? 1 : 2]);
    }
    p.bush(15, 54, 6, 7, C.leaf, C.red[3]).bush(27, 52, 5, 9, C.leaf, C.gold[4]).bush(42, 54, 7, 6, C.leaf, C.pink[3]);
    p.v_(36, 38, 20, C.wood[3]).bush(36, 40, 7, 6, C.green).bush(32, 45, 4, 3, C.green);
    p.rect(9, 57, 41, 4, C.wood[3]).h_(9, 57, 41, C.wood[5]).h_(9, 60, 41, C.wood[1]);
    for (const x of [8, 18, 29, 40, 50]) {
      const top = x === 29 ? gy : Math.max(gy, gy + Math.round((Math.abs(x - 29) - 5) / 0.92));
      p.v_(x, top, 57 - top, C.plaster[5]).v_(x + 1, top + 1, 56 - top, C.metal[2]);
    }
    p.line(24, gy, 8, gy + 17, C.plaster[5]).line(34, gy, 50, gy + 17, C.plaster[3]).line(24, gy + 1, 9, gy + 17, C.metal[2]).line(34, gy + 1, 49, gy + 17, C.metal[2]);
    p.h_(8, 41, 43, C.plaster[5]).h_(8, 42, 43, C.metal[2]);
    p.h_(23, gy - 1, 13, C.metal[4]).h_(23, gy, 13, C.metal[2]);
    for (const [x, y] of [[12, 45], [22, 30], [21, 45]]) p.line(x, y + 6, x + 4, y, C.ice[5]).line(x + 3, y + 6, x + 5, y + 3, C.ice[4]);
    p.v_(29, 15, 9, C.metal[2]).stamp(30, 15, ["rrrrr", "rrr..", "r...."], { r: C.red[3] });
    for (let y = 20; y < 56; y++) for (let x = 11; x < 49; x++) {
      const c = p.get(x, y), i = [...C.water, ...C.ice, ...C.blue].indexOf(c);
      if (i >= 0) {
        if (y > 44) p.glow(x, y, 1, 1, C.gold[y > 50 ? 4 : 3]);
      } else if (C.leaf.includes(c) || C.green.includes(c)) p.glow(x, y, 1, 1, C.green[y > 48 ? 3 : 2]);
    }
    p.wall("brick", 50, b - 24, 20, 22).wall("plaster", 50, 84, 20, b - 108, C.sand);
    p.h_(49, b - 26, 22, C.stone[5]).h_(49, b - 25, 22, C.stone[3]);
    p.window(56, 92, 8, 10, { flowers: 1, shutters: null });
    p.window(56, b - 18, 8, 9);
    p.stamp(52, b - 20, ["rrrrrrrrrrrrrrrr", "rrwwrrwwrrwwrrww", "RRwwRRwwRRwwRRww", "R.w.R.w.R.w.R.w."], { r: C.red[3], R: C.red[2], w: C.plaster[5] });
    p.roof(48, 68, 26, 17, C.red, "tile", 4).eave(50, 85, 20, 2);
    p.chimney(60, 60, 6, 11);
    p.line(49, 106, 72, 104, C.wood[1]);
    for (const [x, c] of [[52, C.blue], [58, C.plaster], [64, C.gold]]) p.rect(x, 106, 4, 6, c[4]).v_(x + 3, 107, 5, c[2]);
    p.barrel(61, b).bush(15, b - 1, 5, 4, C.leaf, C.pink[3]);
    pot(p, 42, b);
    p.lantern(70, b);
  } },
  dome: { up: 40, frames: 4, fps: 5, draw(p, f) {
    const b = 104, cx = 40, cy = 88, rx = 33, ry = 58;
    p.patch(40, 92, 34, 14, C.green, 3).floor();
    for (let y = cy - ry; y <= cy; y++) {
      const half = Math.round(rx * Math.sqrt(1 - ((y - cy) / ry) ** 2));
      for (let x = -half; x <= half; x++) {
        const t2 = x / (half + 1), u = (cy - y) / ry;
        p.set(cx + x, y, C.water[t2 > 0.72 ? 1 : t2 > 0.4 || u < 0.12 ? 2 : t2 < -0.62 || u > 0.82 ? 4 : 3]);
      }
    }
    p.oval(40, 86, 29, 5, C.green[2]);
    p.oval(36, 85, 20, 3, C.green[3]);
    p.wall("plaster", 29, 62, 24, 24);
    p.h_(29, 74, 24, C.wood[2]).h_(29, 75, 24, C.wood[1]);
    for (const x of [32, 45]) p.window(x, 65, 5, 6);
    p.window(32, 77, 5, 5);
    p.door(44, 75, 7, 11, C.teal);
    p.roof(25, 46, 32, 17, C.autumn, "tile", 9).eave(29, 63, 24, 2);
    p.window(39, 54, 4, 4);
    p.v_(17, 66, 20, C.wood[3]).v_(18, 66, 20, C.wood[1]).ball(17, 62, 9, 10, C.leaf, 1, 5);
    for (const [x, y] of [[13, 59], [20, 63], [16, 68], [22, 57]]) p.rect(x, y, 2, 2, C.autumn[4]);
    p.bush(61, 81, 6, 6, C.leaf, C.pink[3]).bush(25, 85, 4, 3, C.leaf, C.gold[4]).bush(57, 86, 4, 3, C.leaf, C.red[3]);
    p.lantern(64, 87);
    for (const k of [1, 0.66]) {
      let px = null;
      for (let i = 0; i <= 40; i++) {
        const a = i / 40 * 3.1416, x = Math.round(cx - Math.cos(a) * rx * k), y = Math.round(cy - Math.sin(a) * ry);
        if (px !== null) {
          p.line(px[0], px[1], x, y, C.plaster[k === 1 ? 5 : 4]);
          if (k === 1) p.line(px[0] + (x < cx ? 1 : -1), px[1] + 1, x + (x < cx ? 1 : -1), y + 1, C.metal[3]);
        }
        px = [x, y];
      }
    }
    for (const y of [48, 68]) {
      const half = Math.round(rx * Math.sqrt(1 - ((y - cy) / ry) ** 2));
      for (let x = -half; x <= half; x++) {
        const Y = y + Math.round(3 * (1 - (x / half) ** 2));
        if (y === 68 && x > -13 && x < 15) continue;
        p.set(cx + x, Y, C.plaster[x < 8 ? 5 : 3]);
      }
    }
    p.line(17, 56, 23, 43, C.ice[5]).line(18, 56, 24, 43, C.ice[5]).line(16, 64, 17, 60, C.ice[4]).line(27, 39, 31, 36, C.ice[5]);
    p.wall("stone", 6, 87, 69, 11);
    p.h_(6, 87, 69, C.stone[5]).h_(6, 88, 69, C.stone[4]);
    for (let x = 12; x < 70; x += 12) if (x < 26 || x > 48) p.rect(x, 91, 4, 3, C.gold[(x / 12 + f) % 4 < 1 ? 5 : 3]).glow(x, 91, 4, 3, C.fire[4]);
    p.pediment(40, 79, 12, 8, "plaster").gable(40, 73, 14, 8, 7, C.teal, "slate");
    p.wall("plaster", 29, 87, 23, 14);
    p.arch(35, 88, 11, 13, C.coal[1]);
    p.rect(37, 93, 7, 8, C.fire[3]).rect(38, 95, 5, 6, C.fire[4]).glow(37, 93, 7, 8);
    p.rect(33, 101, 15, 2, C.stone[4]).rect(31, 103, 19, 2, C.stone[3]);
    p.v_(40, 18, 13, C.metal[2]).v_(41, 18, 13, C.metal[4]).rect(38, 29, 6, 3, C.metal[3]);
    p.ball(40, 17, 3, 3, f < 2 ? C.fire : C.gold, 2, 5);
    p.glow(38, 15, 5, 5, C.fire[f < 2 ? 4 : 3]);
    p.v_(71, 58, 30, C.metal[2]).v_(72, 58, 30, C.metal[4]);
    const a0 = f * 0.524;
    for (let k = 0; k < 4; k++) {
      const a = a0 + k * 1.571;
      p.line(71, 57, 71 + Math.round(Math.cos(a) * 9), 57 + Math.round(Math.sin(a) * 9), C.plaster[5]);
      p.line(71, 58, 71 + Math.round(Math.cos(a + 0.12) * 9), 58 + Math.round(Math.sin(a + 0.12) * 9), C.plaster[4]);
      p.line(72, 57, 72 + Math.round(Math.cos(a + 0.2) * 7), 57 + Math.round(Math.sin(a + 0.2) * 7), C.plaster[3]);
    }
    p.rect(70, 56, 3, 3, C.red[3]);
    p.bush(10, 100, 6, 4, C.leaf, C.pink[3]).bush(20, 102, 4, 3, C.leaf, C.gold[4]).bush(64, 101, 6, 4, C.leaf, C.red[3]);
    pot(p, 52, 104);
    p.lantern(27, 103);
  } },
  waterpost: { up: 22, frames: 4, fps: 4, draw(p, f) {
    p.patch(24, 43, 21, 14, C.sand, 3);
    p.oval(33, 48, 13, 7, (u, v) => u * u + v * v > 0.68 ? C.stone[v < 0 ? 2 : 4] : C.water[v < -0.3 ? 2 : 3]);
    ripples(p, 21, 43, 26, 11, f);
    p.floor();
    for (const x of [6, 23]) p.v_(x, 20, 22, C.wood[3]).v_(x + 1, 20, 22, C.wood[1]);
    p.rect(8, 24, 15, 17, C.wood[1]);
    p.h_(8, 32, 15, C.wood[4]);
    pot(p, 9, 32);
    pot(p, 16, 32);
    pot(p, 8, 42);
    pot(p, 15, 43);
    p.roof(2, 10, 28, 14, C.thatch, "thatch", 5).eave(8, 24, 15, 1);
    const d = f === 1 || f === 2 ? 1 : 0;
    const X = 18, y = 54 + d;
    p.stamp(X - 4, y - 20, ["....hhhhh....", "..hhhhhhhhh..", "...ssessess..", "....sssss....", "yyyyaaaaayyyy", "s..saaaaAs..s", "s...aaaAA...s", "s...ccccc...s", "....aaaAA....", "....aaaAA....", "...aaaaAAA...", "...aaaaAAA...", "....s...s....", "....k...k....", "...kk...kk..."], { h: C.thatch[4], s: C.skin[4], e: C.wood[0], a: C.teal[3], A: C.teal[2], c: C.plaster[5], y: C.wood[5], k: C.wood[1] });
    for (const bx of [X - 7, X + 6]) p.stamp(bx, y - 12, ["wwwww", "mnnmk", "hhhhh", "mnnmk", ".kkk."], { w: C.water[5], m: C.wood[3], n: C.wood[4], k: C.wood[2], h: C.metal[3] });
    p.set(X + 10, 44 + f * 2, C.water[5]).set(X + 10, 45 + f * 2, C.water[4]);
    for (const [x, y2] of [[44, 50], [46, 47], [4, 50]]) p.v_(x, y2 - 5, 6, C.green[3]).set(x + 1, y2 - 2, C.green[4]).v_(x, y2 - 8, 3, C.wood[3]);
    pot(p, 33, 41);
    pot(p, 39, 43);
  } },
  well: { up: 30, frames: 4, fps: 4, draw(p, f) {
    const cx = 24;
    p.patch(24, 53, 21, 11, C.soil, 3);
    p.cobble(8, 52, 32, 11).floor();
    for (const x of [11, 34]) p.rect(x, 24, 3, 28, C.wood[3]).v_(x, 24, 28, C.wood[5]).v_(x + 2, 24, 28, C.wood[1]);
    p.pediment(cx, 22, 13, 9, "plank", C.wood);
    p.h_(13, 31, 23, C.wood[1]);
    p.rect(13, 34, 22, 3, C.wood[4]).h_(13, 36, 22, C.wood[2]).rect(20, 34, 8, 3, C.sand[3]);
    for (let x = 20; x < 28; x += 2) p.v_(x, 34, 3, C.sand[1]);
    p.h_(36, 35, 4, C.metal[2]);
    const hy = [[40, 31], [43, 35], [40, 39], [37, 35]][f];
    p.line(39, 35, hy[0], hy[1], C.metal[3]).rect(hy[0] - 1, hy[1] - 1, 3, 2, C.wood[4]);
    const by = [38, 40, 42, 40][f];
    p.v_(cx, 37, by - 37, C.sand[4]);
    p.line(cx, by, cx - 3, by + 3, C.metal[3]).line(cx, by, cx + 3, by + 3, C.metal[3]);
    p.rect(cx - 3, by + 3, 7, 5, C.wood[4]).v_(cx - 3, by + 3, 5, C.wood[5]).v_(cx + 3, by + 3, 5, C.wood[2]).h_(cx - 3, by + 3, 7, C.water[4]).h_(cx - 3, by + 5, 7, C.metal[2]);
    p.oval(cx, 49, 15, 5, C.stone[4]);
    p.oval(cx, 49, 12, 3, C.water[0]);
    p.h_(cx - 6 + f, 50, 5, C.water[3]);
    for (let x = -15; x <= 15; x++) {
      const e = Math.round(5 * Math.sqrt(1 - (x / 15) ** 2));
      for (let j = 1; j < 11; j++) {
        const row = Math.floor((j - 1) / 4), u = x + 30 + row * 3, l = x < -8 ? 4 : x < 4 ? 3 : x < 10 ? 2 : 1;
        p.set(cx + x, 49 + e + j, C.stone[(j - 1) % 4 === 3 || u % 7 === 0 ? 1 : l + ((j - 1) % 4 === 0 ? 1 : 0)]);
      }
      p.set(cx + x, 49 + e, C.stone[5]);
    }
    p.roof(6, 7, 37, 17, C.red, "tile", 8);
    p.h_(9, 24, 31, C.wood[1]);
    p.v_(cx, 3, 4, C.metal[2]).rect(cx - 1, 1, 3, 2, C.gold[4]);
    p.stamp(12, 56, [".gg..", "gGGg.", ".gg.."], { g: C.leaf[3], G: C.leaf[4] });
    p.bush(9, 61, 4, 3, C.leaf, C.gold[4]).bush(40, 62, 4, 3, C.leaf, C.pink[3]);
    pot(p, 34, 65);
  } },
  forager: { up: 22, draw(p) {
    p.patch(24, 42, 21, 15, C.green, 3);
    p.patch(26, 46, 14, 8, C.soil, 3).floor();
    p.rect(10, 26, 24, 18, C.wood[1]);
    p.wall("log", 10, 26, 24, 7);
    p.rect(13, 32, 17, 13, C.coal[1]);
    for (const x of [9, 32]) p.v_(x, 24, 22, C.wood[4]).v_(x + 1, 24, 22, C.wood[2]);
    p.h_(11, 33, 21, C.wood[3]);
    for (const [x, c] of [[14, C.green[3]], [18, C.autumn[3]], [22, C.green[4]], [26, C.pink[2]]]) p.v_(x + 1, 34, 2, C.sand[3]).rect(x, 36, 3, 4, c).set(x + 1, 40, c);
    p.pediment(21, 18, 14, 9, "plank", C.wood);
    p.roof(3, 8, 36, 19, C.green, "thatch", 10);
    for (let i = 0; i < 9; i++) {
      const x = 6 + i * 4, y = 11 + Math.floor(hash(i, 2) * 11);
      p.stamp(x, y, [".ab", "abc", "bc."], { a: C.leaf[5], b: C.leaf[4], c: C.leaf[1] });
    }
    p.v_(21, 3, 6, C.wood[3]).stamp(16, 2, ["a...a.....a", ".a..a....a.", "..aaa..aaa."], { a: C.wood[4] });
    const basket = (x, y, c) => {
      p.stamp(x, y - 8, ["..abab...", ".abababa.", "kkkkkkkkk", "mnmnmnmnk", "nmnmnmnmk", ".mnmnmnk.", "..kkkkk.."], { a: c[4], b: c[2], k: C.wood[2], m: C.sand[2], n: C.sand[3] });
    };
    basket(7, 50, C.red);
    basket(17, 53, C.blue);
    p.bush(37, 40, 8, 8, C.leaf);
    for (const [x, y] of [[33, 37], [39, 35], [42, 41], [36, 43], [31, 42]]) p.rect(x, y, 2, 2, C.red[3]).set(x, y, C.red[5]);
    const shroom = (x, y) => p.stamp(x, y - 6, [".rrr.", "rwrrr", "RRRwR", ".sS..", ".sS.."], { r: C.red[3], R: C.red[2], w: C.plaster[5], s: C.plaster[4], S: C.plaster[2] });
    shroom(30, 52);
    shroom(36, 50);
    shroom(4, 41);
    p.bush(8, 43, 3, 2, C.leaf, C.gold[4]);
  } },
  fishery: { up: 30, frames: 4, fps: 4, draw(p, f) {
    const sy = 46;
    p.patch(34, 45, 32, 12, C.sand, 3);
    for (let x = 6; x < 76; x++) {
      const top = sy + Math.round(Math.sin(x * 0.23) * 1.6), bot = 65 - Math.round(((x - 41) / 36) ** 4 * 9);
      for (let y = top; y <= bot; y++) p.set(x, y, C.water[y === top ? 5 : y === top + 1 ? 4 : y > bot - 2 ? 1 : y > top + 9 ? 2 : 3]);
    }
    ripples(p, 6, sy + 2, 70, 18, f);
    p.floor();
    for (const x of [10, 22, 33]) p.v_(x, 43, 12, C.wood[2]).v_(x + 1, 43, 12, C.wood[0]).h_(x - 1, 55, 4, C.water[5]);
    p.wall("plank", 9, 26, 27, 18, C.sand);
    p.v_(9, 26, 18, C.wood[4]).v_(35, 26, 18, C.wood[2]);
    p.door(14, 31, 7, 13, C.teal);
    p.window(25, 31, 6, 6, { shutters: null });
    p.rect(7, 44, 32, 3, C.wood[4]).h_(7, 46, 32, C.wood[1]);
    p.pediment(22, 14, 12, 10, "plank", C.sand).gable(22, 8, 16, 11, 11, C.teal, "plank");
    p.stamp(19, 20, ["..aa..a", "aaaaaaa", "aeaaa.a", "..aa..."], { a: C.gold[4], e: C.wood[0] });
    p.rect(37, 45, 33, 6, C.wood[3]);
    for (let x = 37; x < 70; x += 4) p.v_(x, 45, 6, C.wood[1]).set(x + 1, 45, C.wood[5]);
    p.h_(37, 45, 33, C.wood[4]).h_(37, 51, 33, C.wood[1]);
    for (const x of [46, 57, 68]) p.rect(x, 43, 2, 14, C.wood[2]).v_(x, 43, 14, C.wood[4]).h_(x - 1, 57, 4, C.water[5]);
    for (const x of [40, 67]) p.v_(x, 24, 22, C.wood[4]).v_(x + 1, 24, 22, C.wood[1]);
    p.h_(38, 26, 33, C.wood[3]).h_(38, 27, 33, C.wood[1]);
    for (const [x, r] of [[44, C.metal], [50, C.autumn], [56, C.metal], [62, C.autumn]]) {
      p.v_(x + 1, 28, 1, C.sand[4]);
      fish(p, x, 29, r);
      fish(p, x, 29, r);
    }
    for (let y = 0; y < 13; y++) for (let x = 0; x < 13 - (y >> 1); x++) if ((x + y) % 4 === 0 || (x - y + 40) % 4 === 0) p.set(68 + x - (y >> 2), 34 + y, C.sand[2]);
    p.h_(68, 34, 12, C.wood[3]);
    p.rect(72, 45, 2, 2, C.red[3]).rect(76, 42, 2, 2, C.red[3]);
    const d = f === 1 || f === 2 ? 1 : 0;
    p.stamp(46, 53 + d, ["kk.................kk", "kaakkkkkkkkkkkkkkkaak", "kaddddddddcddddddddak", ".kbbbbbbbbcbbbbbbbbk.", ".kaaaaaaaaaaaaaaaaak.", "..kbbbbbbbbbbbbbbbk..", "...kkkkkkkkkkkkkkk..."], { k: C.wood[1], a: C.red[3], b: C.red[2], c: C.wood[4], d: C.wood[2] });
    p.h_(48, 60 + d, 17, C.water[5]);
    p.line(52, 55 + d, 45, 51 + d, C.wood[5]);
    person(p, 62, 51, C.red, C.gold);
    p.line(68, 44, 74, 33 + d, C.wood[5]).line(74, 33 + d, 75, 57, C.snow[2]);
    p.rect(74, 56 + d, 3, 2, C.red[4]);
    p.barrel(34, 46).crate(2, 46, 7);
    fish(p, 3, 33);
    p.lantern(38, 45);
    for (const x of [9, 70]) p.v_(x, 56, 7, C.green[3]).v_(x + 3, 58, 5, C.green[4]).v_(x, 54, 3, C.wood[3]);
  } },
  bakery: { up: 34, frames: 4, fps: 6, draw(p, f) {
    const b = 98;
    p.patch(40, 88, 35, 13, C.soil, 3);
    p.cobble(9, 87, 62, 13).floor();
    p.wall("stone", 9, 84, 40, 9).wall("timber", 9, 60, 40, 25);
    p.pediment(27, 34, 12, 12, "timber");
    p.roof(5, 34, 49, 28, C.autumn, "tile", 6).eave(9, 62, 40, 2);
    p.pediment(24, 36, 12, 12, "plaster").gable(24, 24, 15, 12, 12, C.autumn, "tile");
    p.window(21, 41, 6, 6);
    p.door(13, 77, 9, 16, C.wood);
    p.rect(15, 79, 5, 5, C.fire[3]).glow(15, 79, 5, 5);
    p.v_(17, 79, 5, C.wood[2]);
    p.rect(27, 70, 20, 13, C.coal[2]).rect(28, 71, 18, 11, C.wood[1]);
    for (const [x, y] of [[29, 76], [37, 76]]) loaf(p, x, y);
    p.h_(28, 76, 18, C.wood[4]);
    for (const x of [28, 34, 40]) loaf(p, x, 83);
    lit2(p, 28, 71, 18, 11, [C.wood[1]], C.fire[3]);
    p.rect(26, 83, 22, 2, C.wood[5]).h_(26, 85, 22, C.wood[2]);
    for (let i = 0; i < 24; i++) {
      const c = (i >> 2) % 2 ? C.plaster : C.red;
      p.v_(25 + i, 64, 4, c[i % 4 === 0 ? 5 : 4]).set(25 + i, 68, c[2]);
      if (i % 4 === 1 || i % 4 === 2) p.set(25 + i, 69, c[2]);
    }
    p.shade(27, 70, 20, 2, 1);
    p.wall("brick", 49, 74, 25, 21);
    for (let y = 0; y < 18; y++) {
      const half = Math.round(13 * Math.sqrt(1 - ((17 - y) / 18) ** 2));
      for (let x = -half; x <= half; x++) {
        const row = Math.floor(y / 3), l = x < -half + 4 ? 4 : x > half - 4 ? 1 : 3;
        p.set(61 + x, 57 + y, C.brick[y % 3 === 2 || (x + 40 + row * 3) % 6 === 0 ? l - 1 : l]);
      }
    }
    p.h_(57, 58, 6, C.brick[5]);
    p.h_(48, 75, 27, C.stone[5]).h_(48, 76, 27, C.stone[3]);
    p.arch(54, 79, 15, 14, C.fire[0]);
    for (let x = 55; x < 68; x++) p.v_(x, 89 - Math.floor(hash(x, f) * 5), 1 + Math.floor(hash(x, f) * 5), C.fire[2]);
    p.flame(58, 91, 0.6, f).flame(64, 91, 0.7, f + 2);
    p.h_(54, 92, 15, C.fire[1]);
    lit2(p, 54, 79, 15, 14, [C.fire[0], C.fire[1], C.fire[2]], C.fire[2]);
    p.rect(52, 93, 19, 3, C.stone[4]).h_(52, 95, 19, C.stone[2]);
    p.chimney(58, 30, 8, 28);
    p.h_(48, 52, 9, C.wood[1]).v_(50, 53, 2, C.metal[2]).v_(55, 53, 2, C.metal[2]);
    p.rect(47, 55, 12, 9, C.wood[1]).rect(48, 56, 10, 7, C.wood[5]);
    p.stamp(49, 56, [".aaaaaa.", "abaabaab", "abaabaab", "bbbbbbbb", ".cccccc."], { a: C.autumn[4], b: C.autumn[3], c: C.autumn[2] });
    p.sack(5, 97, C.plaster).sack(10, 99, C.plaster);
    p.stamp(2, 78, ["a.a.a.a", "bababab", ".ababa.", "..bbb..", "..ccc..", "..bbb..", ".b.b.b."], { a: C.gold[4], b: C.gold[3], c: C.red[3] });
    person(p, 42, 98, C.plaster, C.snow);
    p.line(48, 92, 55, 87, C.wood[5]);
    loaf(p, 53, 87);
    p.barrel(69, 101);
    p.crate(20, 101, 8);
    loaf(p, 21, 93);
  } },
  pasture: { up: 20, frames: 4, fps: 3, draw(p, f) {
    p.patch(56, 66, 50, 50, C.green, 3);
    p.patch(44, 76, 14, 9, C.soil, 3);
    for (let i = 0; i < 90; i++) {
      const x = 12 + Math.floor(hash(i, 1) * 88), y = 30 + Math.floor(hash(i, 2) * 76);
      if (p.get(x, y)) p.stamp(x, y, i % 9 === 0 ? [".a.", "aba", ".a."] : ["a.a", ".a."], { a: i % 9 === 0 ? i % 2 ? C.plaster[5] : C.gold[4] : C.green[i % 2 ? 1 : 5], b: C.gold[3] });
    }
    p.floor();
    p.fence(9, 30, 96);
    p.rect(12, 26, 34, 22, C.wood[1]);
    p.wall("plank", 12, 26, 34, 8, C.red);
    p.rect(16, 34, 26, 14, C.coal[1]);
    for (const x of [12, 43]) p.rect(x, 30, 3, 19, C.wood[4]).v_(x + 2, 30, 19, C.wood[2]);
    p.ball(24, 46, 9, 6, C.thatch, 1, 5).ball(34, 47, 8, 5, C.thatch, 1, 5);
    p.roof(7, 9, 44, 21, C.thatch, "thatch", 6).eave(12, 30, 34, 2);
    p.pediment(29, 14, 9, 8, "plank", C.red).gable(29, 8, 11, 8, 7, C.red, "plank");
    p.window(27, 17, 4, 4);
    p.rect(88, 30, 4, 16, C.wood[2]).v_(88, 30, 16, C.wood[4]);
    p.ball(90, 24, 13, 11, C.leaf, 1, 5).ball(81, 30, 7, 6, C.leaf, 1, 4).ball(98, 31, 7, 6, C.leaf, 0, 4);
    for (const [x, y] of [[85, 20], [95, 24], [89, 29]]) p.rect(x, y, 2, 2, C.red[3]);
    p.rect(62, 40, 18, 7, C.wood[3]).h_(62, 40, 18, C.wood[5]).rect(63, 41, 16, 3, C.water[3]).h_(64 + f * 3, 42, 3, C.water[5]).h_(62, 46, 18, C.wood[1]).v_(63, 47, 3, C.wood[1]).v_(78, 47, 3, C.wood[1]);
    for (let y = 32; y < 104; y += 12) for (const x of [9, 101]) p.rect(x, y, 2, 9, C.wood[3]).v_(x, y, 9, C.wood[5]).v_(x + 1, y + 9, 3, C.wood[1]);
    p.v_(10, 34, 72, C.wood[2]).v_(101, 34, 72, C.wood[4]);
    sheep(p, 52, 57, f >= 2, false);
    sheep(p, 17, 68, f === 1 || f === 2, true);
    sheep(p, 78, 68, f !== 3, false);
    sheep(p, 36, 87, f < 2, false);
    sheep(p, 68, 92, f === 0 || f === 3, true);
    p.stamp(54, 72 - (f === 1 ? 2 : 0), [".kk......", "kkkwwww..", ".kwwwwww.", "..wwwwmm.", "..mmmmm..", "..k.k.k..", "..k.k.k.."], { w: C.snow[5], m: C.plaster[3], k: C.coal[3] });
    p.stamp(49, 92, [".........a.", ".aa......a.", "aaaa....aa.", "kwaaaaaaa..", "..wwaaaaa..", "..a.a..a.a.", "..w.w..w.w."], { a: C.autumn[2], w: C.plaster[5], k: C.coal[1] });
    p.v_(f % 2 ? 58 : 59, 92, 2, C.plaster[5]);
    p.rect(58, 56, 6, 4, C.wood[3]).h_(58, 56, 6, C.wood[5]).h_(59, 57, 4, C.wood[2]);
    person(p, 86, 95, C.blue, C.thatch);
    p.line(94, 80, 94, 95, C.wood[4]).h_(92, 80, 3, C.wood[4]).set(92, 81, C.wood[4]);
    p.fence(9, 101, 36);
    p.fence(63, 101, 42);
    for (const x of [44, 62]) p.rect(x, 96, 3, 13, C.wood[3]).v_(x, 96, 13, C.wood[5]).h_(x, 95, 3, C.wood[4]);
    p.line(46, 101, 54, 108, C.wood[4]).line(46, 105, 54, 112, C.wood[4]).line(46, 102, 54, 109, C.wood[1]).v_(54, 107, 7, C.wood[3]);
    p.bush(13, 108, 5, 4, C.leaf, C.pink[3]).bush(98, 109, 5, 4, C.leaf, C.gold[4]);
    p.sack(30, 110).sack(36, 111);
  } },
  brewery: { up: 46, frames: 4, fps: 5, draw(p, f) {
    const b = 110;
    p.patch(40, 100, 35, 13, C.soil, 3);
    p.cobble(9, 100, 62, 12).floor();
    for (let x = -13; x <= 13; x++) {
      const l = x < -8 ? 4 : x < 2 ? 3 : x < 9 ? 2 : 1;
      for (let y = 58; y < 102; y++) {
        const row = Math.floor(y / 3);
        p.set(21 + x, y, C.brick[y % 3 === 2 || (x + 40 + row % 2 * 3) % 6 === 0 ? l - 1 : l]);
      }
    }
    for (let y = 22; y < 60; y++) {
      const half = Math.round(3 + (y - 22) / 38 * 13);
      for (let x = -half; x <= half; x++) {
        const t2 = x / half, l = t2 < -0.5 ? 4 : t2 < 0.15 ? 3 : t2 < 0.65 ? 2 : 1;
        p.set(21 + x, y + Math.round((1 - t2 * t2) * 2), C.teal[y % 5 === 4 || (Math.round(t2 * 9) + Math.floor(y / 5)) % 4 === 0 ? l - 1 : l]);
      }
    }
    const lean = [0, 1, 2, 1][f];
    p.stamp(16 + lean, 11, ["...www....", "..wwwwm...", ".wwwwwmm..", ".wkkwwmmmm", ".wkkwwmm..", "..wwwmm..."], { w: C.snow[5], m: C.snow[2], k: C.coal[1] });
    p.rect(19, 17, 5, 6, C.snow[3]).v_(23, 17, 6, C.snow[1]).h_(17, 22, 9, C.wood[2]);
    p.smoke.push([23 + lean, 10]);
    p.window(17, 70, 6, 6);
    p.door(16, 90, 9, 12, C.wood);
    p.wall("stone", 34, 90, 38, 12).wall("timber", 34, 68, 38, 23);
    p.roof(31, 44, 45, 26, C.green, "plank", 6).eave(34, 70, 38, 2);
    p.chimney(62, 32, 7, 16, C.stone);
    p.window(62, 76, 6, 7, { flowers: 1 });
    p.rect(36, 73, 24, 28, C.coal[1]);
    p.h_(35, 72, 26, C.wood[4]).v_(35, 72, 29, C.wood[4]).v_(60, 72, 29, C.wood[2]);
    p.ball(48, 87, 10, 10, C.autumn, 0, 4);
    p.ball(48, 77, 6, 4, C.autumn, 1, 5);
    p.rect(46, 71, 4, 3, C.gold[3]).h_(46, 71, 4, C.gold[5]);
    p.h_(50, 72, 9, C.gold[4]).h_(50, 73, 9, C.gold[2]).v_(58, 73, 9, C.gold[3]);
    for (const y of [82, 92]) {
      p.h_(39, y, 19, C.gold[3]).h_(39, y + 1, 19, C.gold[1]);
      for (let x = 41; x < 57; x += 4) p.set(x, y, C.gold[5]);
    }
    p.v_(42, 84, 6, C.autumn[5]).set(43, 83, C.autumn[5]);
    for (let i = 0; i < 3; i++) {
      const h = (f + i * 2) % 4;
      p.rect(39 + i * 5 + (h & 1), 79 - h, 2, 2, C.snow[h < 2 ? 5 : 3]);
    }
    p.rect(40, 95, 17, 6, C.stone[1]);
    p.flame(45, 100, 0.45, f).flame(51, 100, 0.5, f + 2);
    p.rect(30, 56, 15, 14, C.wood[1]).rect(31, 57, 13, 12, C.wood[4]).h_(31, 57, 13, C.wood[5]);
    p.stamp(33, 58, [".ww.ww..", "wwwwwww.", "kaaaabk.", "kagaabkk", "kagaabk.k", "kagaabk.k", "kagaabkk", "kaaaabk.", "kkkkkkk."], { w: C.snow[5], a: C.gold[3], g: C.gold[5], b: C.gold[2], k: C.wood[0] });
    const cask = (x, y) => {
      p.oval(x, y, 6, 6, C.metal[2]).oval(x, y, 5, 5, C.wood[4]);
      for (const q of [-2, 2]) p.v_(x + q, y - 4, 9, C.wood[2]);
      p.h_(x - 3, y - 4, 6, C.wood[5]).rect(x - 1, y + 1, 2, 2, C.wood[0]).h_(x - 3, y - 6, 5, C.metal[4]);
    };
    cask(61, 105);
    cask(73, 105);
    cask(67, 95);
    p.v_(5, 70, 36, C.wood[3]).v_(12, 74, 32, C.wood[3]);
    for (let y = 72; y < 104; y += 4) {
      const x = 5 + (y >> 2) % 2 * 6;
      p.stamp(x - 2, y, [".ab..", "abbc.", ".bcde", "..cd."], { a: C.leaf[5], b: C.leaf[3], c: C.leaf[2], d: C.green[4], e: C.green[5] });
    }
    person(p, 29, 110, C.red, C.wood);
    p.stamp(35, 100, ["ww.", "aak", "aa."], { w: C.snow[5], a: C.gold[4], k: C.wood[1] });
    p.sack(10, 111).barrel(52, 113).lantern(60, 100);
  } }
};
var homes_default = {
  hearth: { up: 34, frames: 4, fps: 7, draw(p, f) {
    const u = 34, cx = 40, cy = u + 36;
    p.patch(cx, cy + 1, 32, 27, C.soil, 3);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 26 - r * 6; i++) {
      const a = (i + r * 0.5) / (26 - r * 6) * 6.283, x = Math.round(cx + Math.cos(a) * (29 - r * 6)), y = Math.round(cy + 1 + Math.sin(a) * (23 - r * 5));
      const t2 = 3 + (hash(i, r, 5) > 0.6 ? 1 : 0);
      p.oval(x, y + 1, 3, 2, C.rock[1]).oval(x, y, 3, 2, C.rock[t2]).h_(x - 1, y - 1, 2, C.rock[Math.min(5, t2 + 1)]);
    }
    p.floor();
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * 6.283, y = Math.round(cy + Math.sin(a) * 12);
      if (y > cy + 1) continue;
      p.ball(Math.round(cx + Math.cos(a) * 18), y, 4, 4, C.stone, 1, 4);
    }
    p.oval(cx, cy, 15, 9, C.coal[1]).oval(cx, cy + 1, 12, 6, C.fire[0]);
    for (const [a, b, c, d] of [[-13, 5, 8, -5], [13, 5, -8, -5], [-8, 8, 3, -6], [9, 8, -2, -6]]) for (let k = 0; k < 4; k++) p.line(cx + a, cy + b + k - 1, cx + c, cy + d + k - 1, C.wood[[5, 3, 2, 0][k]]);
    for (let i = 0; i < 11; i++) p.rect(cx - 10 + i * 2, cy + 4 + i % 3, 2, 1, C.fire[2 + (i + f) % 3]);
    p.flame(cx - 8, cy + 5, 1.2, f + 2).flame(cx + 8, cy + 5, 1.3, f + 1).flame(cx, cy + 5, 2.7, f).flame(cx + 3, cy + 7, 1.2, f + 3);
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * 6.283, y = Math.round(cy + Math.sin(a) * 12);
      if (y <= cy + 1) continue;
      p.ball(Math.round(cx + Math.cos(a) * 18), y, 4, 4, C.stone, 1, 5);
    }
    p.line(61, cy + 4, 67, cy - 20, C.wood[4]).line(73, cy + 5, 67, cy - 20, C.wood[2]).line(67, cy + 7, 67, cy - 21, C.wood[3]).v_(67, cy - 16, 9, C.metal[1]);
    p.oval(67, cy - 4, 6, 5, C.coal[1]).oval(66, cy - 5, 4, 3, C.coal[3]).h_(61, cy - 8, 13, C.metal[4]).h_(62, cy - 9, 11, C.autumn[3]).rect(64 + f % 2 * 3, cy - 10, 2, 1, C.autumn[5]);
    p.flame(67, cy + 7, 0.5, f + 1);
    p.logs(6, cy - 6, 3);
    person(p, 9, cy + 12, C.teal, C.wood);
    person(p, 63, cy + 22, C.red, C.thatch, true);
    p.rect(20, u + 58, 22, 3, C.wood[4]).h_(20, u + 58, 22, C.wood[5]).rect(20, u + 61, 22, 3, C.wood[2]).rect(40, u + 58, 3, 6, C.sand[3]).set(41, u + 60, C.wood[3]).set(41, u + 61, C.wood[3]);
    for (let i = 0; i < 6; i++) {
      const t2 = (f + i * 1.7) % 4;
      p.set(cx - 12 + Math.floor(hash(i, 3) * 25), cy - 26 - Math.floor(t2 * 4 + hash(i, 4) * 6), C.fire[4]);
    }
    p.smoke.push([cx, cy - 34]);
  } },
  tent: { up: 20, draw(p, f, o) {
    const tent = (cx, base, hw, h, r, open2) => {
      const top = base - h;
      p.line(cx - 4, top - 6, cx + 2, top + 5, C.wood[3]).line(cx + 4, top - 6, cx - 2, top + 5, C.wood[1]).line(cx, top - 7, cx, top + 4, C.wood[2]);
      for (let y = 0; y < h; y++) {
        const half = 2 + (hw - 2) * (y / h) + (y > h - 4 ? 1 : 0);
        for (let x = -Math.round(half); x <= half; x++) {
          const t2 = x / half, seam = Math.abs(t2 * 3 % 1) < 0.09;
          let i = t2 < -0.55 ? 4 : t2 < 0.1 ? 3 : t2 < 0.6 ? 2 : 1;
          if (seam) i = Math.max(0, i - 1);
          if (hash(cx + x >> 1, y >> 1, 5) > 0.92) i++;
          p.set(cx + x, top + y, C.skin[i]);
        }
      }
      for (const [q, col] of [[0.52, r], [0.6, r], [0.68, C.plaster]]) {
        const y = Math.round(h * q), half = 2 + (hw - 2) * q;
        for (let x = -Math.round(half); x <= half; x++) p.set(cx + x, top + y + ((x + 40) % 4 < 2 ? 0 : 1), col[x < 0 ? 4 : 2]);
      }
      for (let y = 0; y < h * 0.62; y++) {
        const half = y * 0.26;
        for (let x = -half; x <= half; x++) p.set(cx + open2 + x, base - Math.round(h * 0.62) + y, C.coal[x < -half + 1 ? 2 : 0]);
      }
      p.line(cx + open2, base - Math.round(h * 0.62), cx + open2 + Math.round(h * 0.17), base - 1, C.skin[5]);
    };
    p.patch(40, 56, 30, 25, C.soil, 3).floor();
    tent(26, 52, 17, 34, C.red, -2);
    tent(52, 76, 18, 36, C.teal, 2);
    p.crate(12, 74).sack(21, 77).barrel(64, 46);
    p.oval(35, 70, 5, 3, C.stone[2]).flame(35, 70, 0.55, 0);
    p.smoke.push([35, 60]);
    p.line(48, 30, 66, 32, C.wood[1]);
    for (let i = 0; i < 4; i++) p.rect(50 + i * 4, 31 + (i >> 1), 3, 5, [C.plaster, C.red, C.blue, C.gold][i][3]);
  } },
  cottage: { up: 26, draw(p, f, o) {
    const b = 88, v = (o.v || 0) % 3, R = [C.thatch, C.thatch, C.thatch][v], cx = 38;
    p.patch(40, 72, 32, 19, C.green, 3);
    for (let i = 0; i < 6; i++) p.oval(30 + i % 2 * 2, 86 - i, 3, 1, C.stone[4]);
    p.floor();
    p.wall("stone", 14, 74, 50, 5).wall("timber", 14, 55, 50, 20);
    p.brace(16, 58, 9, 13).brace(52, 58, 9, 13, -1);
    p.door(28, 63, 8, 14, v === 1 ? C.teal : C.red);
    p.window(43, 62, 7, 7, { shutters: v === 2 ? C.red : C.teal, flowers: 1 });
    p.roof(8, 22, 62, 32, R, "thatch", 6).eave(14, 57, 50, 2);
    p.chimney(54, 12, 8, 16, C.stone);
    p.pediment(24, 42, 11, 11, "plaster").gable(24, 32, 12, 10, 9, R, "thatch");
    p.window(22, 47, 5, 5);
    p.bush(12, 84, 5, 4, C.leaf, C.pink[3]).bush(67, 83, 6, 5, C.leaf, C.gold[4]).bush(58, 85, 4, 3, C.leaf, C.red[3]).barrel(64, 78);
    p.fence(44, 82, 16);
    p.lantern(24, 78);
  } },
  townhouse: { up: 58, draw(p, f, o) {
    const v = (o.v || 0) % 3, base = 118, house = (x, w, h, roof, wall, dk, peak) => {
      const y = base - h;
      p.wall("stone", x, base - 16, w, 16).wall("timber", x, y, w, h - 16, wall);
      p.h_(x, base - 17, w, C.wood[1]).h_(x, base - 32, w, C.wood[3]).h_(x, base - 31, w, C.wood[1]);
      p.pediment(x + (w >> 1), y - peak + 3, w >> 1, peak, "plaster", wall).gable(x + (w >> 1), y - peak - 16, (w >> 1) + 3, peak + 2, 17, roof);
      for (let i = 0; i < 2; i++) for (let k = 0; k < 2; k++) p.window(x + 5 + k * (w - 15), y + 4 + i * 15, 5, 7, { flowers: i === 1, shutters: null });
      p.window(x + (w >> 1) - 2, y - 4, 4, 5);
      p.brace(x + (w >> 1) - 4, y + 2, 9, 11, 1);
    };
    p.cobble(10, 106, 60, 15).floor();
    p.chimney(13, 24, 7, 30).chimney(60, 31, 6, 30);
    house(10, 31, 56, C.red, C.plaster, 0, 15);
    house(40, 30, 50, [C.teal, C.slate, C.gold][v], C.sand, 1, 13);
    p.door(20, 106, 8, 12, C.teal).door(51, 106, 8, 12, C.red);
    p.sign(33, 90, (q, x, y) => q.rect(x + 2, y + 2, 4, 3, C.gold[4]));
    p.barrel(62, 120).crate(33, 120).bush(12, 118, 4, 4, C.leaf, C.red[3]).lantern(46, 119);
  } },
  storehouse: { up: 34, draw(p) {
    p.patch(40, 78, 33, 20, C.soil, 3).floor();
    p.wall("stone", 11, 82, 58, 6).wall("plank", 11, 60, 58, 23);
    for (const x of [11, 26, 52, 67]) p.v_(x, 60, 27, C.wood[4]).v_(x + 1, 60, 27, C.wood[0]);
    p.rect(29, 64, 22, 24, C.coal[1]);
    p.wall("plank", 24, 65, 7, 23, C.wood).wall("plank", 49, 65, 7, 23, C.wood).line(24, 66, 30, 86, C.wood[1]).line(49, 66, 55, 86, C.wood[1]);
    p.crate(33, 86, 9).sack(43, 87);
    p.roof(6, 24, 68, 36, C.slate, "slate", 7).eave(11, 60, 58, 2);
    p.pediment(40, 42, 11, 11, "plank", C.wood).gable(40, 29, 13, 12, 11, C.slate, "slate");
    p.window(37, 47, 6, 6);
    p.v_(40, 53, 6, C.wood[1]).rect(38, 58, 5, 4, C.sand[3]);
    p.crate(8, 95, 10).crate(13, 86, 8).barrel(60, 97).barrel(67, 94).sack(52, 98).logs(18, 98, 3);
  } },
  farm: { up: 30, draw(p, _f, o) {
    const y0 = 30;
    p.patch(56, y0 + 50, 50, 48, C.soil, 2).floor();
    for (let r = 0; r < 11; r++) {
      const y = y0 + 14 + r * 7;
      p.h_(10, y + 1, 92, C.soil[1]);
      for (let x = 11; x < 100; x += 4) {
        if (x > 58 && y < y0 + 50) continue;
        const s2 = hash(x, r) > 0.5 ? 1 : 0;
        if (o?.winter) {
          p.v_(x + s2, y - 2, 3, C.gold[1]).set(x + s2, y - 3, C.gold[3]).h_(x - 1, y + 2, 4, C.snow[hash(x, r, 2) > 0.4 ? 4 : 3]).h_(x - 1, y + 3, 3, C.snow[5]);
          continue;
        }
        p.stamp(x, y - 8 + s2, [".a.", "aba", "bab", ".b.", ".c.", ".c.", "d.c", ".d."], { a: C.gold[4], b: C.gold[3], c: C.gold[2], d: C.gold[1] });
      }
    }
    p.wall("stone", 64, y0 + 42, 38, 4).wall("plank", 64, y0 + 18, 38, 25, C.red);
    for (const x of [64, 101]) p.v_(x, y0 + 18, 28, C.plaster[4]);
    p.rect(75, y0 + 27, 16, 19, C.plaster[4]);
    p.wall("plank", 76, y0 + 28, 14, 18, C.red).line(76, y0 + 28, 89, y0 + 45, C.plaster[4]).line(89, y0 + 28, 76, y0 + 45, C.plaster[4]);
    p.pediment(83, y0 - 2, 18, 20, "plank", C.red).gable(83, y0 - 26, 22, 21, 22, C.slate, "slate");
    p.window(80, y0 + 10, 6, 6);
    p.sack(66, y0 + 54).sack(72, y0 + 56).barrel(93, y0 + 55);
    p.stamp(28, y0 + 26, ["....tttt....", "..tttttttt..", "....ssss....", "....sess....", "rrrrrrrrrrrr", "s.rrRRrr...s", "...rRRr.....", "...rrRr.....", "....ww......", "....ww......", "....ww......"], { t: C.thatch[3], s: C.sand[3], e: C.wood[0], r: C.blue[3], R: C.blue[2], w: C.wood[2] });
    p.fence(9, y0 + 90, 94);
  } },
  ...more
};

// ../kindlemark-site-full/src/sprites/town.js
var HAIR = [C.wood[1], C.thatch[2], C.coal[2], C.autumn[2], C.stone[4]];
var person2 = (p, x, y, shirt, hair = 0, flip = false, o = {}) => {
  p.stamp(
    x,
    y - 13,
    ["..hhh..", ".hhhhh.", ".hsssh.", ".hsese.", "..sss..", ".abbbc.", "aabbbcc", "sabbbcs", ".abbbc.", ".ddddd.", ".pp.pp.", ".pp.pp.", ".kk.kk."],
    { h: HAIR[hair % 5], s: C.skin[4], e: C.wood[0], a: shirt[4], b: shirt[3], c: shirt[2], d: shirt[1], p: C.wood[2], k: C.coal[1] },
    flip
  );
  if (o.apron) p.rect(x + 2, y - 7, 3, 5, C.plaster[4]).v_(x + 4, y - 7, 5, C.plaster[3]);
  if (o.hat) p.rect(x + 1, y - 14, 5, 2, o.hat[3]).h_(x, y - 12, 7, o.hat[2]).h_(x + 2, y - 14, 2, o.hat[4]);
};
var kid = (p, x, y, shirt, hair = 1) => p.stamp(x, y - 9, [".hhh.", "hhhhh", "hsesh", ".sss.", "abbbc", "sbbbs", ".ccc.", ".p.p.", ".k.k."], { h: HAIR[hair % 5], s: C.skin[4], e: C.wood[0], a: shirt[4], b: shirt[3], c: shirt[2], p: C.wood[2], k: C.coal[1] });
var sitter = (p, x, y, shirt, hair = 0) => p.stamp(x, y - 9, ["..hhh..", ".hhhhh.", ".hsssh.", "..sss..", ".abbbc.", "aabbbcc", "abbbbbc", "dcccccd", ".kk.kk."], { h: HAIR[hair % 5], s: C.skin[4], a: shirt[4], b: shirt[3], c: shirt[2], d: shirt[1], k: C.wood[1] });
var awning = (p, x, y, w, h, a, b = C.plaster) => {
  for (let j = 0; j < h; j++) {
    const in_ = Math.round(3 * (1 - j / (h - 1)));
    for (let i = in_; i < w - in_; i++) {
      const r = Math.floor(i / 5) % 2 ? b : a;
      let t2 = j < 2 ? 5 : j < h * 0.55 ? 4 : 3;
      if (i % 5 === 4) t2--;
      p.set(x + i, y + j, r[t2]);
    }
  }
  for (let i = 0; i < w; i++) {
    const r = Math.floor(i / 5) % 2 ? b : a, k = i % 5, len = k === 2 ? 4 : k === 1 || k === 3 ? 3 : 1;
    p.set(x + i, y + h, r[1]);
    for (let j = 1; j <= len; j++) p.set(x + i, y + h + j, r[j === len ? 2 : 3]);
  }
  p.h_(x + 3, y, w - 6, a[5]);
};
var produce = (p, x, y, w, r, leaf = false) => {
  p.rect(x, y - 5, w, 5, C.wood[3]).h_(x, y - 5, w, C.wood[4]).h_(x, y - 3, w, C.wood[2]).h_(x, y - 1, w, C.wood[1]).v_(x, y - 5, 5, C.wood[5]).v_(x + w - 1, y - 5, 5, C.wood[1]);
  for (let row = 0; row < 2; row++) for (let i = 1 + row * 2; i < w - 2 - row; i += 3) {
    const X = x + i, Y = y - 7 - row * 2;
    p.rect(X, Y, 3, 3, r[3]).set(X, Y, r[4]).set(X + 1, Y, r[4]).set(X, Y + 1, r[5]).set(X + 2, Y + 2, r[1]).set(X + 1, Y + 2, r[2]);
    if (leaf) p.set(X + 1, Y - 1, C.leaf[4]);
  }
};
var flag = (p, x, y, len, r, f, pole2 = 12) => {
  p.v_(x, y, pole2, C.wood[2]).v_(x + 1, y + 1, pole2 - 1, C.wood[1]).rect(x, y - 2, 2, 2, C.gold[4]);
  for (let i = 0; i < len; i++) {
    const d = Math.round(Math.sin(i * 0.75 - f * 1.57) * (i > 1 ? 1.3 : 0)), h = Math.max(2, Math.round(7 - i * 5 / len));
    p.v_(x + 2 + i, y + d + Math.floor((7 - h) / 2), h, r[Math.sin(i * 0.75 - f * 1.57 + 1) > 0 ? 4 : 2]);
    p.set(x + 2 + i, y + d + Math.floor((7 - h) / 2), r[5]);
  }
};
var dome = (p, cx, by, rx, ry, r, ribs = 0, lo = 1) => {
  for (let j = 0; j <= ry; j++) {
    const half = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j / (ry + 0.6)) ** 2)));
    for (let i = -half; i <= half; i++) {
      const u = i / (half + 0.5), l = 0.62 - u * 0.5 + j / ry * 0.3 - u * u * 0.18, q = lo + Math.max(0, Math.min(0.999, l)) * (5 - lo);
      let t2 = Math.floor(q);
      if (q - t2 > 0.72 && i + j & 1) t2++;
      if (ribs) for (let k = 1; k < ribs; k++) {
        const at3 = Math.round(Math.cos(k / ribs * Math.PI) * half);
        if (i === at3) t2 = Math.max(0, t2 - 1);
        else if (i === at3 - 1) t2 = Math.min(5, t2 + 1);
      }
      p.set(cx + i, by - j, r[Math.min(5, t2)]);
    }
  }
  p.h_(cx - rx, by, rx * 2 + 1, r[1]);
};
var column = (p, x, y, h, r = C.plaster) => {
  p.rect(x, y, 4, h, r[4]).v_(x, y, h, r[5]).v_(x + 2, y, h, r[3]).v_(x + 3, y, h, r[2]).rect(x - 1, y, 6, 2, r[5]).h_(x - 1, y + 2, 6, r[2]).rect(x - 1, y + h - 2, 6, 2, r[4]).h_(x - 1, y + h - 1, 6, r[2]);
};
var archWin = (p, x, y, w, h, frame4 = C.stone[4]) => {
  for (let i = 0; i < w; i++) {
    const t2 = Math.round((1 - Math.sqrt(1 - ((i + 0.5 - w / 2) / (w / 2)) ** 2)) * w * 0.5);
    p.v_(x + i, y + t2, h - t2, C.blue[1]);
    p.glow(x + i, y + t2, 1, h - t2, C.fire[4]);
    p.set(x + i, y + t2 - 1, frame4);
  }
  p.v_(x - 1, y + (w >> 1) - 1, h - (w >> 1) + 1, frame4).v_(x + w, y + (w >> 1), h - (w >> 1), C.stone[2]).h_(x - 1, y + h, w + 2, C.stone[5]).v_(x + (w >> 1), y + 1, h - 1, C.wood[2]).h_(x, y + (h >> 1), w, C.wood[2]).set(x + 1, y + 2, C.blue[4]).set(x + 1, y + 3, C.blue[3]);
  p.glow(x + (w >> 1), y + 1, 1, h - 1, C.fire[2]);
};
var ink = (p) => {
  p.outline();
  p.outline = () => p;
};
var puff = (p, x, y, r) => {
  p.oval(x, y, r, r, C.snow[3]);
  p.oval(x - 1, y - 1, Math.max(1, r - 1), Math.max(1, r - 1), C.snow[4]);
  if (r > 2) p.rect(x - 2, y - 2, 2, 2, C.snow[5]);
};
var spark = (p, x, y, big) => {
  p.set(x, y, C.gold[5]);
  p.glow(x, y, 1, 1, C.gold[5]);
  if (big) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    p.set(x + a, y + b, C.gold[4]);
    p.glow(x + a, y + b, 1, 1, C.gold[4]);
  }
};
var lit3 = (p, x, y, w, h, keep2 = () => true) => {
  for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) {
    const c = p.get(i, j);
    if (c && keep2(c)) p.glow(i, j, 1, 1, c);
  }
};
var town_default = {
  /* ================= MARKET: three awnings, heaps of goods, people ================= */
  market: { up: 34, frames: 4, fps: 5, draw(p, f) {
    const U = 34;
    p.cobble(9, U + 18, 62, 46, C.rock).floor();
    p.v_(14, U + 4, 30, C.wood[2]).v_(15, U + 4, 30, C.wood[1]).v_(52, U + 4, 30, C.wood[2]).v_(53, U + 4, 30, C.wood[1]);
    p.rect(16, U + 12, 36, 14, C.wood[1]).h_(16, U + 17, 36, C.wood[3]);
    for (let i = 0; i < 6; i++) {
      const x = 18 + i * 6;
      p.stamp(x, U + 12, [".kk.", "kaak", "abbc", "abbc", ".cc."], { k: C.wood[3], a: [C.brick, C.teal, C.brick, C.gold, C.teal, C.brick][i][4], b: [C.brick, C.teal, C.brick, C.gold, C.teal, C.brick][i][3], c: C.wood[0] });
    }
    for (let i = 0; i < 4; i++) p.v_(20 + i * 3, U + 18, 2, C.wood[4]).rect(19 + i * 3, U + 20, 2, 4, C.red[2]).set(19 + i * 3, U + 20, C.red[4]);
    person2(p, 38, U + 31, C.green, 3, false, { apron: 1 });
    p.rect(14, U + 28, 40, 3, C.wood[4]).h_(14, U + 28, 40, C.wood[5]).wall("plank", 14, U + 31, 40, 6);
    produce(p, 15, U + 29, 11, C.red, true);
    produce(p, 27, U + 29, 10, C.gold);
    p.stamp(46, U + 23, [".aaaa.", "abbabc", "bbbbbc", ".cccc."], { a: C.thatch[5], b: C.thatch[3], c: C.thatch[2] });
    awning(p, 9, U - 12, 50, 17, C.red);
    for (const [x, y] of [[13, U + 10], [69, U + 39]]) {
      p.v_(x, y - 3, 3, C.wood[1]).rect(x - 1, y, 3, 4, C.gold[4]).set(x, y + 1, C.gold[5]).h_(x - 1, y - 1, 3, C.metal[2]).h_(x - 1, y + 4, 3, C.metal[2]);
      p.glow(x - 1, y, 3, 4, C.gold[4]);
    }
    flag(p, 62, U - 24, 12, C.gold, f, 56);
    p.v_(46, U + 30, 24, C.wood[3]).v_(47, U + 30, 24, C.wood[1]).v_(70, U + 30, 24, C.wood[3]).v_(71, U + 30, 24, C.wood[1]);
    person2(p, 57, U + 50, C.blue, 2, true, { hat: C.thatch });
    p.rect(46, U + 48, 26, 3, C.wood[4]).h_(46, U + 48, 26, C.wood[5]).wall("plank", 47, U + 51, 24, 6);
    produce(p, 47, U + 49, 10, C.green, true);
    produce(p, 62, U + 49, 9, C.autumn);
    awning(p, 43, U + 22, 31, 11, C.teal);
    person2(p, 25, U + 56 - (f === 1 ? 1 : 0), C.gold, 1, false);
    p.stamp(31, U + 47, [".kkk.", "k...k", "rrgrr", "abbbc", ".ccc."], { k: C.wood[2], r: C.red[3], g: C.leaf[4], a: C.thatch[4], b: C.thatch[3], c: C.thatch[2] });
    produce(p, 9, U + 52, 12, C.autumn, true);
    produce(p, 11, U + 63, 11, C.green, true);
    p.sack(36, U + 62).sack(43, U + 63, C.thatch).barrel(65, U + 63);
    p.stamp(22, U + 58, ["..k.....", ".aaa....", "aeaaa..b", ".aaaaab.", "..aaaa..", "..k..k.."], { a: C.autumn[3], b: C.autumn[4], e: C.coal[0], k: C.autumn[1] });
  } },
  /* ================= TRADING POST: warehouse, loaded cart and donkey ================= */
  tradepost: { up: 34, frames: 4, fps: 4, draw(p, f) {
    const U = 34;
    p.patch(40, U + 46, 33, 20, C.soil, 3);
    for (const y of [52, 59]) p.h_(10, U + y, 62, C.soil[2]);
    p.floor();
    p.wall("stone", 10, U + 30, 46, 7).wall("log", 10, U + 6, 46, 25);
    p.door(16, U + 20, 10, 16, C.teal);
    p.v_(21, U + 20, 16, C.wood[1]);
    p.window(33, U + 15, 7, 7, { shutters: C.red });
    p.roof(8, U - 22, 52, 30, C.autumn, "plank", 6).eave(10, U + 8, 46, 2);
    p.pediment(21, U - 7, 11, 11, "log", C.wood).gable(21, U - 19, 13, 12, 10, C.autumn, "plank");
    p.oval(21, U + 2, 6, 6, C.gold[1]).oval(21, U + 2, 5, 5, C.gold[3]).oval(20, U + 1, 4, 4, C.gold[4]).rect(19, U, 5, 5, C.gold[2]).rect(20, U + 1, 3, 3, C.gold[5]).set(17, U - 1, C.gold[5]).set(18, U - 2, C.gold[5]);
    p.chimney(46, U - 24, 7, 11, C.stone);
    p.rect(63, U + 9, 2, 36, C.wood[3]).v_(64, U + 9, 36, C.wood[1]).rect(61, U + 45, 6, 2, C.stone[3]);
    const t2 = f === 1 ? 1 : f === 3 ? -1 : 0;
    p.h_(56, U + 10, 8, C.wood[2]).v_(60, U + 11, 3, C.metal[2]).line(56, U + 14 - t2, 68, U + 14 + t2, C.gold[4]).line(56, U + 15 - t2, 68, U + 15 + t2, C.gold[2]);
    for (const [x, y] of [[56, U + 15 - t2], [68, U + 15 + t2]]) p.line(x, y, x - 3, y + 6, C.metal[3]).line(x, y, x + 3, y + 6, C.metal[3]).h_(x - 3, y + 7, 7, C.gold[4]).h_(x - 2, y + 8, 5, C.gold[2]).rect(x - 1, y + 5, 3, 2, x < 60 ? C.green[3] : C.red[3]);
    flag(p, 66, U - 18, 9, C.blue, f, 27);
    p.crate(8, U + 46, 9).crate(9, U + 37, 7).barrel(27, U + 41).sack(34, U + 40).sack(39, U + 42, C.thatch);
    p.rect(17, U + 45, 28, 10, C.wood[3]).h_(17, U + 45, 28, C.wood[5]).h_(17, U + 49, 28, C.wood[2]).h_(17, U + 54, 28, C.wood[1]);
    for (let x = 17; x < 45; x += 9) p.v_(x, U + 45, 10, C.wood[2]);
    p.crate(19, U + 45, 9).sack(29, U + 45).sack(34, U + 44, C.red).rect(39, U + 38, 5, 7, C.teal[3]).v_(39, U + 38, 7, C.teal[5]).h_(39, U + 40, 5, C.gold[3]);
    for (const x of [22, 39]) {
      p.oval(x, U + 57, 6, 6, C.wood[1]).oval(x, U + 57, 4, 4, C.wood[4]).oval(x, U + 57, 3, 3, C.wood[2]).h_(x - 4, U + 57, 9, C.wood[5]).v_(x, U + 53, 9, C.wood[5]).rect(x - 1, U + 56, 3, 3, C.metal[3]);
    }
    p.line(44, U + 52, 53, U + 50, C.wood[2]).line(44, U + 53, 53, U + 51, C.wood[1]);
    const n = f === 2 ? 1 : 0;
    p.stamp(49, U + 40 + n, ["................k.k.", "...............mkmk.", "...............mkmk.", "..............mmmmm.", ".............mmmemmm", ".............mmmmmnn", "............kmmm.nnn", "..mmmmmmmmmmkmm.....", ".mrrrrrrrmmmkm......", "tmryyyyyrmmmmm......", "tmrrrrrrrmmmmm......", "t.mmmmmmmmmmm......."], { m: C.stone[3], k: C.coal[2], e: C.coal[0], n: C.plaster[3], r: C.red[3], y: C.gold[4], t: C.coal[3] });
    for (const x of [51, 54, 59, 62]) p.rect(x, U + 52, 2, 9, C.stone[2]).v_(x, U + 52, 9, C.stone[3]).rect(x, U + 61, 2, 2, C.coal[1]);
  } },
  /* ================= HARBOUR: lighthouse, crane, jetty and a boat ================= */
  harbour: { up: 62, frames: 4, fps: 4, draw(p, f) {
    const U = 62;
    p.patch(40, U + 22, 32, 14, C.sand, 3);
    for (let y = U + 30; y < U + 64; y++) for (let x = 8; x < 72; x++) {
      const edge = y - (U + 33) - Math.round(Math.sin(x * 0.19) * 2);
      if (edge < 0 || x < 11 && y > U + 60 || x > 68 && y > U + 60) continue;
      p.set(x, y, edge < 2 ? C.water[5] : edge < 5 ? C.water[4] : y < U + 50 ? C.water[3] : C.water[2]);
    }
    for (let i = 0; i < 16; i++) {
      const x = 9 + Math.floor(hash(i, 2) * 56), y = U + 41 + Math.floor(hash(i, 5) * 21), w = 3 + i % 3;
      p.h_(x + (f + i) % 4, y, w, C.water[4]);
      if ((i + f) % 4 === 0) p.h_(x + 2, y, 2, C.water[5]);
    }
    p.floor();
    for (const [x, y, rx, ry] of [[15, 37, 7, 5], [33, 36, 6, 4], [24, 40, 10, 5], [10, 42, 4, 3]]) p.ball(x, U + y, rx, ry, C.rock, 1, 5);
    const top = U - 36, bot = U + 36;
    for (let y = top; y < bot; y++) {
      const t2 = (y - top) / (bot - top), half = Math.round(7 + t2 * 5), band2 = Math.floor((y - top) / 14) % 2 ? C.red : C.plaster;
      for (let i = -half; i <= half; i++) {
        const u = i / half;
        p.set(23 + i, y, band2[u < -0.65 ? 4 : u < -0.1 ? 5 : u < 0.4 ? 4 : u < 0.75 ? 3 : 2]);
      }
      if ((y - top) % 14 === 0) p.h_(23 - half, y, half * 2 + 1, C.stone[3]);
    }
    for (const y of [-27, -3]) p.window(21, U + y, 4, 5);
    p.arch(19, U + 26, 8, 11, C.wood[1]).v_(23, U + 28, 9, C.wood[3]).set(25, U + 31, C.gold[4]);
    p.rect(13, top - 3, 21, 3, C.stone[4]).h_(13, top - 3, 21, C.stone[5]).h_(14, top, 19, C.stone[1]);
    p.rect(17, top - 14, 13, 11, C.metal[1]).rect(18, top - 13, 11, 10, C.gold[3]);
    const lx = 20 + f % 4 * 2;
    p.rect(lx, top - 12, 4, 8, C.gold[5]);
    p.v_(21, top - 14, 11, C.metal[2]).v_(26, top - 14, 11, C.metal[2]);
    p.glow(18, top - 13, 11, 10, C.gold[4]).glow(lx, top - 12, 4, 8, C.gold[5]);
    for (let x = 13; x < 34; x += 4) p.v_(x, top - 8, 5, C.coal[3]);
    p.h_(13, top - 8, 21, C.coal[3]);
    dome(p, 23, top - 15, 9, 8, C.red, 4);
    p.v_(23, top - 27, 5, C.metal[2]).rect(22, top - 29, 3, 3, C.gold[4]);
    for (const x of [37, 50, 64]) for (const y of [41, 56]) p.rect(x, U + y, 3, 9, C.wood[2]).v_(x, U + y, 9, C.wood[3]).h_(x - 1, U + y + 9, 5, C.water[5]);
    for (let y = U + 37; y < U + 53; y++) for (let x = 34; x < 70; x++) p.set(x, y, C.wood[(x - 34) % 5 === 4 ? 1 : y === U + 37 ? 5 : hash((x - 34) / 5 | 0, 3) > 0.5 ? 4 : 3]);
    p.h_(34, U + 52, 36, C.wood[5]).rect(34, U + 53, 36, 3, C.wood[2]).h_(34, U + 55, 36, C.wood[1]);
    for (const x of [34, 67]) p.rect(x, U + 47, 3, 7, C.wood[2]).h_(x, U + 46, 3, C.wood[5]);
    p.rect(60, U + 2, 4, 40, C.wood[3]).v_(60, U + 2, 40, C.wood[5]).v_(63, U + 2, 40, C.wood[1]).rect(57, U + 40, 10, 4, C.stone[3]).h_(57, U + 40, 10, C.stone[5]);
    for (let k = 0; k < 3; k++) p.line(61, U + 5 + k, 40, U - 8 + k, C.wood[[4, 3, 1][k]]);
    p.line(62, U + 1, 41, U - 9, C.thatch[2]).line(62, U + 24, 51, U - 1, C.wood[2]).rect(39, U - 8, 4, 4, C.metal[3]).set(40, U - 7, C.coal[1]);
    const sw = [0, 1, 0, -1][f];
    p.line(40, U - 4, 40 + sw, U + 15, C.thatch[3]);
    p.line(40 + sw, U + 15, 36 + sw, U + 19, C.thatch[3]).line(40 + sw, U + 15, 44 + sw, U + 19, C.thatch[3]);
    p.crate(36 + sw, U + 28, 9);
    p.oval(61, U + 29, 4, 4, C.wood[1]).oval(61, U + 29, 2, 2, C.wood[4]).h_(61, U + 29, 6, C.metal[3]);
    p.barrel(46, U + 46).sack(54, U + 45);
    const b = f === 1 || f === 2 ? 1 : 0, by = U + 57 + b;
    p.v_(24, by - 24, 22, C.wood[2]);
    for (let j = 0; j < 17; j++) {
      const w = Math.round(j / 16 * 12);
      p.h_(25, by - 23 + j, w + 1, C.plaster[j > 8 && j < 12 ? 3 : 4]);
      if (j > 8 && j < 12) p.h_(25, by - 23 + j, w + 1, C.red[3]);
      p.set(25 + w, by - 23 + j, C.plaster[2]);
    }
    p.rect(21, by - 26, 4, 3, C.red[3]);
    for (let j = 0; j < 7; j++) p.h_(12 + j, by - 2 + j, 30 - j * 2, C.wood[[5, 4, 3, 1, 3, 2, 1][j]]);
    p.h_(13, by + 6, 30, C.water[5]).h_(9, by + 5, 5, C.water[4]).h_(40, by + 5, 6, C.water[4]);
    p.stamp(50 + b, U - 24, ["ww...ww", ".wwwww.", "..wwk..", "...y..."], { w: C.snow[4], k: C.coal[1], y: C.gold[4] });
  } },
  /* ================= DRONE HUB: hangar, mast, pads and hovering couriers ================= */
  dronehub: { up: 44, frames: 4, fps: 9, draw(p, f) {
    const U = 44;
    p.rect(10, U + 26, 60, 36, C.stone[3]);
    for (let y = U + 26; y < U + 62; y += 9) p.h_(10, y, 60, C.stone[2]);
    for (let x = 10; x < 70; x += 12) p.v_(x, U + 26, 36, C.stone[2]);
    p.h_(10, U + 62, 60, C.stone[1]);
    p.oval(53, U + 49, 15, 10, C.gold[3]).oval(53, U + 49, 12, 8, C.coal[3]).oval(53, U + 49, 5, 3, C.gold[4]).oval(53, U + 49, 3, 2, C.coal[3]);
    p.floor();
    p.wall("brick", 11, U + 10, 36, 28);
    dome(p, 29, U + 11, 20, 20, C.teal, 6);
    p.h_(9, U + 11, 41, C.metal[4]).h_(9, U + 12, 41, C.metal[2]);
    p.rect(17, U + 18, 24, 20, C.coal[1]);
    for (let y = U + 18; y < U + 24; y += 2) p.h_(17, y, 24, C.metal[3]).h_(17, y + 1, 24, C.metal[1]);
    for (const x of [15, 41]) p.v_(x, U + 17, 21, C.metal[4]).v_(x + 1, U + 17, 21, C.metal[2]);
    p.h_(15, U + 16, 28, C.metal[4]);
    p.rect(19, U + 24, 20, 2, C.gold[4]).glow(19, U + 24, 20, 2, C.gold[5]);
    p.crate(20, U + 37, 8).crate(29, U + 37, 7).rect(33, U + 27, 3, 2, C.blue[4]).rect(33, U + 29, 3, 3, C.red[3]);
    p.oval(29, U - 2, 5, 5, C.metal[1]).oval(29, U - 2, 3, 3, C.blue[3]).set(28, U - 3, C.blue[5]).glow(27, U - 4, 5, 5, C.fire[4]);
    for (let y = U - 30; y < U + 34; y++) {
      const half = 2 + Math.round((y - U + 30) / 64 * 4);
      p.set(61 - half, y, C.metal[4]).set(61 + half, y, C.metal[2]);
      const k = (y - U + 30) % 10;
      if (k === 0) p.h_(61 - half, y, half * 2 + 1, C.metal[3]);
      else p.set(61 - half + Math.round(k / 10 * half * 2), y, C.metal[3]);
    }
    p.v_(61, U - 40, 10, C.metal[3]).rect(60, U - 43, 3, 3, f % 2 ? C.red[4] : C.red[1]);
    if (f % 2) p.glow(59, U - 44, 5, 5, C.red[4]);
    p.oval(68, U - 16, 5, 7, C.plaster[3]).oval(67, U - 17, 3, 5, C.plaster[5]).line(67, U - 16, 62, U - 14, C.metal[2]).rect(65, U - 18, 2, 2, C.coal[2]);
    const drone = (x, y, body2, carry) => {
      const a = f % 2;
      for (const q of [-7, 7]) {
        p.h_(x + q - (a ? 4 : 2), y - 3, a ? 9 : 5, C.metal[5]);
        p.h_(x + q - (a ? 2 : 4), y - 2, a ? 5 : 9, C.metal[3]);
        p.v_(x + q, y - 1, 2, C.coal[2]);
      }
      p.h_(x - 7, y + 1, 15, C.coal[3]);
      p.rect(x - 4, y - 1, 9, 6, body2[3]).h_(x - 3, y - 2, 7, body2[4]).h_(x - 4, y - 1, 4, body2[5]).h_(x - 4, y + 4, 9, body2[1]).rect(x - 1, y + 1, 3, 2, C.blue[4]).glow(x - 1, y + 1, 3, 2, C.blue[4]);
      if (carry) p.v_(x - 2, y + 5, 3, C.thatch[2]).v_(x + 2, y + 5, 3, C.thatch[2]).crate(x - 3, y + 15, 7);
    };
    const h = [0, -1, -2, -1];
    drone(20, U - 25 + h[f], C.red, true);
    drone(47, U - 8 + h[(f + 2) % 4], C.gold, false);
    drone(53, U + 46, C.blue, false);
    person2(p, 26, U + 59, C.autumn, 2, false, { hat: C.gold });
    p.crate(10, U + 58, 10).crate(12, U + 48, 8).crate(34, U + 61, 8).sack(19, U + 62);
    for (const [x, y] of [[36, 41], [69, 41], [36, 61], [69, 61]]) {
      p.rect(x, U + y - 2, 2, 3, (x + y + f) % 2 ? C.fire[4] : C.fire[2]).h_(x, U + y + 1, 2, C.metal[1]);
      p.glow(x, U + y - 2, 2, 2, C.fire[4]);
    }
  } },
  /* ================= STAR DOCK: rocket, gantry, fuel tanks on a round pad ================= */
  stardock: { up: 90, frames: 4, fps: 6, draw(p, f) {
    const U = 90;
    p.oval(56, U + 58, 46, 36, C.stone[1]).oval(56, U + 56, 46, 35, C.stone[3]).oval(56, U + 56, 39, 29, C.stone[4]).oval(56, U + 56, 36, 26, C.stone[3]);
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * 6.283;
      p.oval(Math.round(56 + Math.cos(a) * 42.5), Math.round(U + 56 + Math.sin(a) * 32), 2, 2, i % 2 ? C.gold[3] : C.coal[2]);
    }
    p.oval(56, U + 68, 24, 12, C.coal[2]).oval(56, U + 68, 19, 9, C.coal[1]);
    p.floor();
    for (let y = U - 70; y < U + 64; y++) {
      const k = (y + 200) % 12;
      p.rect(80, y, 2, 1, C.red[4]).rect(91, y, 2, 1, C.red[2]);
      if (k === 0) p.h_(80, y, 13, C.red[3]).h_(80, y + 1, 13, C.red[1]);
      else {
        p.set(82 + Math.round(k / 12 * 8), y, C.red[3]).set(90 - Math.round(k / 12 * 8), y, C.red[2]);
      }
    }
    p.rect(77, U - 74, 19, 4, C.metal[3]).h_(77, U - 74, 19, C.metal[5]);
    p.v_(86, U - 85, 11, C.metal[3]).rect(85, U - 88, 3, 3, f < 2 ? C.red[4] : C.red[1]);
    if (f < 2) p.glow(84, U - 89, 5, 5, C.red[4]);
    for (const y of [-44, -8]) {
      p.rect(68, U + y, 14, 4, C.metal[3]).h_(68, U + y, 14, C.metal[5]).h_(68, U + y + 3, 14, C.metal[1]);
      p.line(80, U + y + 12, 70, U + y + 4, C.red[2]);
    }
    p.line(68, U + 2, 76, U + 18, C.coal[2]).line(76, U + 18, 81, U + 16, C.coal[2]).line(68, U + 3, 75, U + 19, C.coal[3]);
    const hull = (y) => {
      const t2 = y - (U - 66);
      return t2 < 30 ? Math.round(14 * Math.sin(Math.min(1, (t2 + 2) / 32) * Math.PI / 2)) : y > U + 40 ? 14 - Math.round((y - U - 40) / 3) : 14;
    };
    for (let y = U - 66; y < U + 53; y++) {
      const half = hull(y), nose = y < U - 44, r = nose || y > U + 20 && y < U + 27 ? C.red : C.plaster;
      for (let i = -half; i <= half; i++) {
        const u = i / (half + 0.5);
        p.set(54 + i, y, r[u < -0.72 ? 3 : u < -0.45 ? 4 : u < -0.1 ? 5 : u < 0.35 ? 4 : u < 0.68 ? 3 : 2]);
      }
    }
    for (const y of [-44, -16, 6, 40]) {
      const h = hull(U + y);
      p.h_(54 - h, U + y, h * 2 + 1, C.metal[3]);
      for (let i = -h + 2; i < h; i += 4) p.set(54 + i, U + y + 1, C.metal[2]);
    }
    p.v_(54, U - 76, 10, C.metal[4]).rect(53, U - 78, 3, 3, C.gold[4]);
    for (const [y, r] of [[-32, 6], [-4, 5]]) {
      p.oval(52, U + y, r, r, C.metal[2]).oval(52, U + y, r - 1, r - 1, C.metal[4]).oval(52, U + y, r - 2, r - 2, C.blue[2]).rect(50, U + y - 2, 2, 2, C.blue[5]).glow(50, U + y - 2, 5, 5, C.fire[4]);
    }
    p.arch(48, U + 8, 9, 12, C.metal[2]).set(55, U + 14, C.gold[4]);
    p.oval(52, U + 33, 4, 4, C.gold[4]).oval(54, U + 32, 3, 3, C.plaster[5]);
    for (let j = 0; j < 30; j++) {
      const w = Math.round(j / 29 * 13);
      p.h_(40 - w, U + 30 + j, w + 1, C.red[3]).set(40 - w, U + 30 + j, C.red[5]);
      p.h_(68, U + 30 + j, w + 1, C.red[2]).set(68 + w, U + 30 + j, C.red[1]);
    }
    p.rect(27, U + 60, 6, 5, C.metal[2]).rect(76, U + 60, 6, 5, C.metal[2]);
    for (let j = 0; j < 7; j++) p.h_(47 - j, U + 53 + j, 14 + j * 2, C.metal[[4, 3, 3, 2, 2, 1, 4][j]]);
    p.rect(52, U + 44, 5, 20, C.red[3]).v_(52, U + 44, 20, C.red[5]).v_(56, U + 44, 20, C.red[1]);
    for (const [x, y] of [[17, 40], [28, 48]]) {
      p.rect(x - 6, U + y - 24, 13, 24, C.plaster[4]).v_(x - 6, U + y - 24, 24, C.plaster[3]).v_(x - 4, U + y - 24, 24, C.plaster[5]).rect(x + 3, U + y - 24, 4, 24, C.plaster[2]);
      dome(p, x, U + y - 24, 6, 6, C.plaster, 0, 2);
      for (const q of [-17, -7]) p.h_(x - 6, U + y + q, 13, C.teal[3]).h_(x - 6, U + y + q + 1, 13, C.teal[2]);
      p.h_(x - 6, U + y, 13, C.metal[2]);
    }
    p.line(23, U + 44, 40, U + 46, C.metal[4]).line(23, U + 45, 40, U + 47, C.metal[2]);
    p.wall("brick", 10, U + 68, 24, 14);
    p.roof(8, U + 57, 28, 13, C.slate, "slate", 3).eave(10, U + 70, 24, 1);
    p.window(14, U + 73, 7, 5);
    p.door(26, U + 72, 6, 10, C.teal);
    p.v_(99, U + 46, 34, C.metal[3]).v_(100, U + 46, 34, C.metal[1]).rect(95, U + 41, 8, 6, C.metal[2]).rect(96, U + 42, 6, 4, C.gold[5]).glow(96, U + 42, 6, 4, C.gold[5]);
    person2(p, 66, U + 86, C.gold, 2, false, { hat: C.plaster });
    person2(p, 39, U + 88, C.blue, 0, false, { hat: C.plaster });
    p.crate(77, U + 84, 10).crate(88, U + 82, 8).barrel(95, U + 78).barrel(48, U + 92);
    ink(p);
    for (let i = 0; i < 9; i++) {
      const side = i % 2 ? 1 : -1, t2 = (i + f * 2.25) % 9;
      puff(p, Math.round(54 + side * (8 + t2 * 2.4)), Math.round(U + 66 - t2 * 0.7 + i % 3), 4 - Math.floor(t2 / 3));
    }
  } },
  /* ================= STORY CIRCLE: elder, fire, listeners ================= */
  storycircle: { up: 30, frames: 4, fps: 6, draw(p, f) {
    const U = 30;
    p.patch(24, U + 18, 19, 16, C.soil, 3).floor();
    for (let j = 0; j < 30; j++) {
      const half = j < 8 ? 3 + Math.round(j * 0.55) : 8;
      p.h_(31 - half, U - 22 + j, half * 2, C.stone[3]);
      p.h_(31 - half, U - 22 + j, 3, C.stone[4]);
      p.h_(31 + half - 2, U - 22 + j, 2, C.stone[2]);
    }
    p.stamp(27, U - 17, ["...rr...", "..rrr...", "..royr..", ".rroyrr.", ".royyor.", "..rooor.", "........", "w.ww.w.w", "........", ".w.ww.ww"], { r: C.red[3], o: C.fire[3], y: C.gold[5], w: C.plaster[5] });
    p.v_(44, U - 16, 26, C.wood[2]);
    p.line(39, U - 17, 44, U - 14, C.thatch[2]);
    for (let k = 0; k < 3; k++) p.rect(38 + k * 2, U - 14 + k * 3 + (f + k) % 2, 2, 3, [C.red, C.gold, C.teal][k][3]);
    p.v_(6, U - 11, 24, C.wood[3]).rect(5, U - 14, 3, 3, C.gold[4]).glow(5, U - 14, 3, 3, C.gold[4]);
    p.stamp(8, U - 5, ["..ggggg..", ".ggggggg.", ".gsssssg.", ".gsesseg.", ".ggsssgg.", ".wwwwwww.", "aawwwwwcc", "abbwwwbbc", "abbbwbbbc", "abbbybbbc", "abbbybbbc", "abbbybbbc", "abbbybbbc", "aaabybccc", ".kk...kk."], { g: C.stone[5], s: C.skin[3], e: C.wood[0], w: C.snow[3], a: C.teal[4], b: C.teal[3], c: C.teal[2], y: C.gold[3], k: C.wood[1] });
    if (f === 1 || f === 2) p.line(16, U + 2, 20, U - 3, C.teal[3]).rect(20, U - 5, 2, 2, C.skin[4]);
    else p.line(16, U + 3, 21, U + 2, C.teal[3]).rect(22, U + 1, 2, 2, C.skin[4]);
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * 6.283;
      p.ball(Math.round(24 + Math.cos(a) * 7), Math.round(U + 21 + Math.sin(a) * 4), 2, 2, C.stone, 1, 5);
    }
    p.line(19, U + 23, 29, U + 19, C.wood[2]).line(19, U + 19, 29, U + 23, C.wood[3]);
    p.flame(24, U + 22, 0.75, f);
    const log = (x, y, w) => {
      p.rect(x, y - 4, w, 4, C.wood[3]).h_(x, y - 4, w, C.wood[5]).h_(x, y - 1, w, C.wood[1]).rect(x + w - 3, y - 4, 3, 4, C.wood[5]).set(x + w - 2, y - 2, C.wood[2]);
    };
    log(33, U + 20, 11);
    sitter(p, 35, U + 18 - (f === 2 ? 1 : 0), C.red, 1);
    log(4, U + 33, 12);
    sitter(p, 6, U + 31, C.gold, 3);
    log(32, U + 34, 12);
    sitter(p, 34, U + 32, C.blue, 2);
    p.stamp(21, U + 30, [".kk..", "rbrbr", "abbbc", ".ccc."], { k: C.leaf[4], r: C.red[4], b: C.red[2], a: C.thatch[4], b2: 0, c: C.thatch[2] });
    ink(p);
    for (let i = 0; i < 3; i++) spark(p, 20 + (i * 3 + f) % 9, U + 9 - (i * 4 + f * 3) % 12, false);
  } },
  /* ================= SCHOOL: brick schoolhouse with a bell cote, children in the yard ================= */
  school: { up: 56, frames: 4, fps: 4, draw(p, f) {
    const U = 56;
    p.patch(40, U + 52, 33, 13, C.sand, 3);
    for (let i = 0; i < 4; i++) p.rect(46 + i * 6, U + 55, 5, 5, C.plaster[5]).rect(47 + i * 6, U + 56, 3, 3, C.sand[3]);
    p.floor();
    p.wall("stone", 11, U + 36, 58, 9).wall("brick", 11, U + 8, 58, 29);
    for (const x of [11, 66]) for (let y = U + 9; y < U + 44; y += 6) p.rect(x, y, 3, 3, C.plaster[4]).h_(x, y + 2, 3, C.plaster[2]);
    archWin(p, 17, U + 16, 8, 16);
    archWin(p, 55, U + 16, 8, 16);
    p.roof(8, U - 20, 64, 30, C.green, "slate", 6).eave(11, U + 10, 58, 2);
    p.pediment(40, U - 8, 17, 20, "brick", C.brick).wall("brick", 23, U + 12, 35, 26).gable(40, U - 16, 19, 22, 7, C.green, "slate");
    p.oval(40, U + 6, 7, 7, C.wood[1]).oval(40, U + 6, 6, 6, C.plaster[5]).v_(40, U + 2, 5, C.coal[1]).line(40, U + 6, 43 - f % 2, U + 8, C.coal[1]).set(40, U + 1, C.wood[2]).set(45, U + 6, C.wood[2]).set(35, U + 6, C.wood[2]).set(40, U + 11, C.wood[2]);
    p.rect(31, U - 34, 3, 18, C.plaster[4]).rect(47, U - 34, 3, 18, C.plaster[2]).rect(30, U - 18, 21, 4, C.plaster[3]).h_(30, U - 18, 21, C.plaster[5]).rect(34, U - 33, 13, 15, C.coal[2]);
    const s2 = [0, 2, 0, -2][f];
    p.v_(40, U - 33, 3, C.wood[3]).stamp(36 + (s2 >> 1), U - 30, ["...yy...", "..yyyg..", "..yyyg..", ".yyyyyg.", "yyyyyygg"], { y: C.gold[4], g: C.gold[2] }).rect(39 + s2, U - 25, 2, 3, C.gold[1]);
    p.gable(40, U - 46, 14, 11, 4, C.red, "tile");
    p.v_(40, U - 52, 6, C.metal[3]).rect(39, U - 54, 3, 3, C.gold[4]);
    p.arch(34, U + 22, 13, 20, C.wood[1]);
    p.wall("plank", 35, U + 28, 11, 14, C.teal).v_(40, U + 26, 16, C.wood[0]).set(38, U + 35, C.gold[4]).set(42, U + 35, C.gold[4]);
    p.rect(32, U + 42, 17, 3, C.stone[4]).h_(32, U + 42, 17, C.stone[5]).rect(29, U + 45, 23, 3, C.stone[3]).h_(29, U + 45, 23, C.stone[4]);
    p.line(10, U + 63, 13, U + 46, C.wood[3]).line(27, U + 63, 24, U + 46, C.wood[1]);
    p.rect(9, U + 45, 19, 13, C.wood[4]).rect(10, U + 46, 17, 11, C.coal[2]);
    p.stamp(12, U + 47, [".w....www..", "w.w...w.w..", "www...www..", "w.w........", "...........", ".wwww.ww.w.", "...........", "..wwwww...."], { w: C.snow[4] });
    p.h_(9, U + 58, 19, C.wood[5]).set(14, U + 57, C.plaster[5]);
    person2(p, 29, U + 61, C.blue, 4, false, { apron: 0 });
    kid(p, 48, U + 56 - (f === 1 ? 3 : f === 2 ? 1 : 0), C.red, 1);
    kid(p, 61, U + 61, C.gold, 3);
    kid(p, 68, U + 49, C.teal, 0);
    p.stamp(55, U + 60, [".rr.", "rrwr", "rrrr", ".rr."], { r: C.red[3], w: C.red[5] });
    p.bush(12, U + 41, 4, 4, C.leaf, C.gold[4]).bush(67, U + 40, 5, 4, C.leaf, C.pink[3]);
  } },
  /* ================= LIBRARY: columns, a copper dome and an open book over the door ================= */
  library: { up: 58, frames: 2, fps: 2, draw(p, f) {
    const U = 58;
    p.cobble(9, U + 50, 62, 15, C.rock).floor();
    p.wall("stone", 24, U - 26, 33, 12, C.stone);
    for (const x of [28, 38, 48]) p.window(x, U - 23, 4, 6);
    dome(p, 40, U - 26, 19, 18, C.teal, 8);
    p.h_(22, U - 25, 37, C.stone[5]);
    p.rect(36, U - 50, 9, 6, C.stone[4]).v_(36, U - 50, 6, C.stone[5]).rect(38, U - 49, 2, 4, C.gold[4]).rect(42, U - 49, 2, 4, C.gold[3]).glow(38, U - 49, 6, 4, C.fire[4]);
    dome(p, 40, U - 51, 6, 4, C.gold);
    p.v_(40, U - 58, 3, C.gold[3]);
    p.wall("stone", 10, U + 2, 60, 44, C.stone);
    p.roof(8, U - 16, 64, 20, C.brick, "tile", 5).eave(10, U + 4, 60, 2);
    for (const x of [12, 59]) {
      archWin(p, x, U + 12, 9, 25);
      for (let j = 0; j < 3; j++) {
        const y = U + 18 + j * 7;
        for (let i = 0; i < 9; i++) {
          const c = [C.red, C.gold, C.green, C.blue, C.autumn][Math.floor(hash(i, j, x) * 5)], h = 4 + (hash(i, j, 3) > 0.6 ? 0 : 1);
          p.v_(x + i, y + 5 - h, h, c[i % 2 ? 3 : 4]);
        }
        p.h_(x, y + 5, 9, C.wood[4]).h_(x, y + 6, 9, C.wood[1]);
      }
    }
    p.rect(22, U + 8, 37, 38, C.stone[1]);
    p.arch(35, U + 21, 11, 24, C.wood[1]);
    p.rect(36, U + 27, 9, 18, C.wood[3]).v_(40, U + 24, 21, C.wood[0]).v_(36, U + 27, 18, C.wood[4]).set(38, U + 36, C.gold[4]).set(42, U + 36, C.gold[4]);
    p.rect(37, U + 24, 7, 3, C.fire[3]).glow(37, U + 24, 7, 3, C.fire[4]);
    for (const x of [23, 30, 47, 54]) column(p, x, U + 14, 32);
    p.rect(20, U + 8, 41, 6, C.plaster[4]).h_(20, U + 8, 41, C.plaster[5]).h_(20, U + 13, 41, C.plaster[2]);
    for (let x = 23; x < 59; x += 4) p.rect(x, U + 10, 2, 2, C.plaster[2]);
    for (let j = 0; j <= 18; j++) {
      const half = Math.round(j / 18 * 22);
      p.h_(40 - half, U - 11 + j, half * 2 + 1, C.plaster[3]);
      p.rect(40 - half, U - 11 + j, 2, 1, C.plaster[5]);
      p.rect(40 + half - 1, U - 11 + j, 2, 1, C.plaster[2]);
    }
    p.h_(18, U + 7, 45, C.plaster[5]);
    p.stamp(31, U - 3, [".rrrrrr..rrrrrr.", "rwwwwwwrrwwwwwwr", "rwkkkwwrrwwkkkwr", "rwwwwwwrrwwwwwwr", "rwkkkkwrrwkkkkwr", "rwwwwwwrrwwwwwwr", "rrrrrrwrrwrrrrrr", ".......gg......."], { r: C.red[2], w: C.snow[5], k: C.stone[3], g: C.gold[4] });
    for (let k = 0; k < 3; k++) p.rect(21 - k * 3, U + 46 + k * 3, 39 + k * 6, 3, C.stone[3]).h_(21 - k * 3, U + 46 + k * 3, 39 + k * 6, C.stone[5]);
    p.rect(9, U + 58, 17, 3, C.wood[4]).h_(9, U + 58, 17, C.wood[5]).v_(11, U + 61, 3, C.wood[1]).v_(23, U + 61, 3, C.wood[1]);
    sitter(p, 13, U + 59, C.green, 1);
    p.rect(14, U + 55, 6, 3, C.plaster[5]).v_(16 + f, U + 55, 3, C.red[3]);
    p.rect(55, U + 55, 16, 6, C.wood[3]).h_(55, U + 55, 16, C.wood[5]);
    for (let i = 0; i < 14; i++) {
      const c = [C.red, C.teal, C.gold, C.blue][i % 4];
      p.v_(56 + i, U + 50 + (i % 3 === 0 ? 1 : 0), 5 - (i % 3 === 0 ? 1 : 0), c[3 + (i & 1)]);
    }
    p.oval(58, U + 62, 2, 2, C.coal[2]).oval(68, U + 62, 2, 2, C.coal[2]);
    p.lantern(30, U + 61).lantern(52, U + 61);
  } },
  /* ================= UNIVERSITY: clock tower, two wings, a quad with a fountain ================= */
  university: { up: 80, frames: 4, fps: 5, draw(p, f) {
    const U = 80;
    p.patch(56, U + 72, 46, 24, C.green, 3);
    p.cobble(46, U + 56, 20, 40, C.rock);
    p.cobble(14, U + 66, 84, 13, C.rock);
    p.oval(56, U + 75, 22, 14, C.stone[3]).oval(56, U + 75, 20, 12, C.stone[4]);
    p.floor();
    for (const x of [9, 71]) {
      p.wall("stone", x, U + 48, 32, 10).wall("brick", x, U + 12, 32, 37);
      for (const k of [3, 13, 23]) {
        archWin(p, x + k, U + 18, 6, 12);
        p.window(x + k, U + 37, 6, 8);
      }
      p.h_(x, U + 33, 32, C.plaster[4]).h_(x, U + 34, 32, C.plaster[2]);
      p.roof(x - 1, U - 16, 34, 30, C.red, "tile", 4).eave(x, U + 14, 32, 2);
      p.pediment(x + 16, U - 4, 9, 10, "brick", C.brick).gable(x + 16, U - 13, 11, 11, 8, C.red);
      p.oval(x + 16, U + 2, 3, 3, C.plaster[4]).oval(x + 16, U + 2, 2, 2, C.blue[2]).glow(x + 15, U + 1, 3, 3, C.fire[4]);
    }
    p.chimney(13, U - 18, 6, 12).chimney(93, U - 18, 6, 12);
    p.wall("stone", 38, U - 36, 37, 96, C.stone);
    for (const x of [38, 71]) for (let y = U - 34; y < U + 58; y += 7) p.rect(x, y, 4, 4, C.plaster[4]).h_(x, y + 3, 4, C.plaster[2]);
    for (const y of [-12, 16]) p.rect(36, U + y, 41, 3, C.plaster[4]).h_(36, U + y, 41, C.plaster[5]).h_(36, U + y + 2, 41, C.plaster[2]);
    p.oval(56, U - 24, 10, 10, C.gold[2]).oval(56, U - 24, 9, 9, C.gold[4]).oval(56, U - 24, 7, 7, C.plaster[5]);
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * 6.283;
      p.set(Math.round(56 + Math.cos(a) * 6), Math.round(U - 24 + Math.sin(a) * 6), C.wood[1]);
    }
    p.v_(56, U - 29, 6, C.coal[1]).h_(56, U - 24, 4, C.coal[1]);
    for (const x of [44, 53, 62]) archWin(p, x, U - 5, 6, 18);
    for (let j = 0; j < 32; j++) {
      const half = Math.round(1 + j / 31 * 21);
      for (let i = -half; i <= half; i++) p.set(56 + i, U - 68 + j, p.tex(C.slate, "slate", i + 40, j, 5, i < -half + 2 ? 2 : i < 0 ? 1 : i > half - 3 ? -1 : 0));
    }
    p.h_(34, U - 36, 45, C.slate[5]).h_(34, U - 35, 45, C.slate[1]);
    for (const x of [35, 74]) {
      p.rect(x, U - 44, 4, 10, C.plaster[3]).v_(x, U - 44, 10, C.plaster[5]);
      for (let j = 0; j < 7; j++) p.h_(x + 2 - (j >> 1) - 1, U - 51 + j, (j >> 1) * 2 + 2, C.slate[3]);
      p.set(x + 1, U - 52, C.gold[4]);
    }
    flag(p, 56, U - 79, 12, C.blue, f, 12);
    p.arch(47, U + 30, 19, 28, C.wood[1]);
    p.wall("plank", 48, U + 40, 17, 18, C.wood).v_(56, U + 34, 24, C.wood[0]).set(54, U + 48, C.gold[4]).set(58, U + 48, C.gold[4]);
    p.rect(49, U + 35, 15, 4, C.fire[3]).glow(49, U + 35, 15, 4, C.fire[4]);
    for (let k = -1; k <= 1; k++) p.v_(56 + k * 5, U + 33, 6, C.wood[1]);
    for (const x of [40, 68]) {
      p.h_(x - 1, U + 22, 7, C.gold[3]);
      p.rect(x, U + 23, 5, 18, C.blue[3]).v_(x, U + 23, 18, C.blue[4]).v_(x + 4, U + 23, 18, C.blue[2]).set(x + 2, U + 41, C.blue[3]).set(x, U + 41, C.blue[3]).set(x + 4, U + 41, C.blue[2]);
      p.oval(x + 2, U + 29, 2, 2, C.gold[4]).rect(x + 1, U + 34, 3, 3, C.gold[3]);
    }
    p.rect(44, U + 58, 25, 3, C.stone[4]).h_(44, U + 58, 25, C.stone[5]).rect(41, U + 61, 31, 3, C.stone[3]).h_(41, U + 61, 31, C.stone[4]);
    p.oval(56, U + 81, 17, 9, C.stone[2]).oval(56, U + 79, 17, 9, C.stone[5]).oval(56, U + 79, 14, 7, C.water[3]).oval(56, U + 78, 12, 5, C.water[4]);
    p.rect(54, U + 68, 5, 12, C.stone[4]).v_(54, U + 68, 12, C.stone[5]).v_(58, U + 68, 12, C.stone[2]).oval(56, U + 68, 7, 3, C.stone[4]).oval(56, U + 67, 5, 2, C.water[4]);
    person2(p, 22, U + 78, C.blue, 0, false, {});
    person2(p, 31, U + 79, C.red, 3, true, {});
    person2(p, 82, U + 82, C.green, 2, false, {});
    p.rect(28, U + 72, 4, 3, C.plaster[5]).rect(88, U + 76, 4, 3, C.red[3]);
    p.rect(78, U + 92, 16, 3, C.wood[4]).h_(78, U + 92, 16, C.wood[5]);
    sitter(p, 82, U + 93, C.gold, 1);
    for (const x of [13, 99]) {
      p.rect(x - 1, U + 57, 3, 8, C.wood[2]);
      p.ball(x, U + 50, 6, 10, C.leaf, 1, 5);
    }
    for (const x of [19, 26, 33, 80, 87, 94]) p.bush(x, U + 60, 4, 3, C.leaf, x % 2 ? C.gold[4] : C.pink[3]);
    for (const x of [14, 22, 30]) p.bush(x, U + 90, 5, 4, C.leaf, C.red[3]);
    p.lantern(40, U + 76).lantern(72, U + 76);
    ink(p);
    p.v_(56, U + 61, 6, C.water[5]).set(56, U + 60 - f % 2, C.snow[5]);
    for (const s2 of [-1, 1]) for (let i = 1; i <= 9; i++) {
      if ((i + f) % 4 === 3) continue;
      p.set(56 + s2 * i, Math.round(U + 62 + 0.22 * (i - 2) ** 2), i % 2 ? C.water[5] : C.snow[5]);
    }
  } },
  /* ================= OBSERVATORY: stone drum, open dome, brass telescope ================= */
  lab: { up: 56, frames: 4, fps: 3, draw(p, f) {
    const U = 56;
    p.patch(40, U + 52, 32, 13, C.green, 3).floor();
    for (let y = U + 4; y < U + 52; y++) for (let i = -24; i <= 24; i++) {
      const u = i / 24.5, course = Math.floor((y - U) / 6), edge = (y - U) % 6 === 5 || (i + 24 + course * 5) % 11 === 10;
      let t2 = u < -0.75 ? 3 : u < -0.2 ? 4 : u < 0.35 ? 3 : u < 0.75 ? 2 : 1;
      if (edge) t2--;
      else if ((y - U) % 6 === 0) t2++;
      if (y < U + 52 - Math.round(Math.sqrt(1 - u * u) * 0)) p.set(33 + i, y, C.stone[Math.max(0, Math.min(5, t2))]);
    }
    for (const x of [14, 47]) p.window(x, U + 20, 4, 9);
    p.arch(27, U + 30, 13, 22, C.wood[1]);
    p.wall("plank", 28, U + 37, 11, 15, C.red).v_(33, U + 34, 18, C.wood[0]).set(31, U + 44, C.gold[4]);
    p.rect(29, U + 33, 9, 3, C.fire[3]).glow(29, U + 33, 9, 3, C.fire[4]);
    p.rect(6, U + 2, 55, 5, C.stone[4]).h_(6, U + 2, 55, C.stone[5]).h_(7, U + 7, 53, C.stone[1]);
    dome(p, 33, U - 1, 25, 29, C.slate, 7);
    for (let j = 0; j < 28; j++) {
      const x = 35 + Math.round(j * 0.28);
      p.h_(x, U - 1 - j, 9 - Math.floor(j / 7), C.coal[1]);
      p.set(x - 1, U - 1 - j, C.metal[5]);
      p.set(x + 9 - Math.floor(j / 7), U - 1 - j, C.metal[2]);
    }
    p.glow(37, U - 14, 5, 10, C.fire[3]);
    for (let k = 0; k < 7; k++) p.line(38, U - 11 + k, 60 + (k > 4 ? 0 : 1), U - 38 + k, C.gold[[2, 4, 5, 4, 3, 2, 1][k]]);
    for (const [x, y] of [[46, -21], [54, -31]]) p.line(x - 1, U + y - 1, x + 4, U + y + 5, C.wood[2]).line(x, U + y - 1, x + 5, U + y + 5, C.wood[1]);
    p.oval(63, U - 36, 3, 5, C.gold[3]).oval(63, U - 36, 2, 3, C.blue[4]).set(62, U - 38, C.snow[5]);
    for (let x = 8; x < 60; x += 6) p.v_(x, U - 3, 5, C.metal[3]);
    p.h_(7, U - 3, 53, C.metal[4]);
    p.wall("brick", 55, U + 30, 16, 22);
    p.roof(52, U + 19, 21, 13, C.red, "tile", 3).eave(55, U + 32, 16, 1);
    p.window(60, U + 37, 6, 7);
    p.rect(9, U + 42, 15, 17, C.wood[4]).rect(10, U + 43, 13, 15, C.blue[0]);
    p.stamp(11, U + 44, ["...w.......", "....y......", "w...ww..w..", "......ww...", "..y.....y..", "...........", ".wwww......", "....ww..w..", "......ww...", "w.......y..", "....w......", "..w.....w.."], { w: C.snow[3], y: C.gold[4] });
    p.v_(11, U + 59, 5, C.wood[2]).v_(21, U + 59, 5, C.wood[2]);
    person2(p, 46, U + 62, C.teal, 4, false, { hat: C.blue });
    p.line(52, U + 52, 62, U + 45, C.gold[4]).line(52, U + 53, 62, U + 46, C.gold[2]).line(58, U + 49, 54, U + 63, C.wood[2]).line(58, U + 49, 62, U + 63, C.wood[3]);
    p.oval(68, U + 58, 4, 4, C.blue[3]).oval(67, U + 57, 2, 2, C.green[3]).h_(63, U + 58, 11, C.gold[4]).v_(68, U + 62, 2, C.wood[2]);
    p.bush(8, U + 60, 4, 3).lantern(25, U + 56);
    ink(p);
    const S3 = [[8, -34], [14, -44], [50, -48], [68, -20], [30, -52], [70, -46]];
    S3.forEach(([x, y], i) => {
      const k = (i + f) % 4;
      if (k < 3) spark(p, x, U + y, k === 1);
    });
  } },
  /* ================= GARDEN: rose arch, lily pond, flower beds ================= */
  garden: { up: 26, frames: 4, fps: 4, draw(p, f) {
    const U = 26, b = U + 32;
    p.patch(24, b - 13, 17, 13, C.green, 2);
    for (let i = 0; i < 7; i++) p.rect(21 + (i & 1), b - 2 - i * 3, 6, 2, C.sand[i & 1 ? 3 : 4]);
    p.floor();
    for (const x of [9, 39]) {
      p.rect(x - 1, b - 23, 3, 6, C.wood[1]);
      p.ball(x, b - 28, 6, 6, C.leaf, 1, 5);
      p.ball(x, b - 37, 4, 4, C.leaf, 1, 5);
      p.rect(x - 1, b - 33, 2, 2, C.wood[2]);
    }
    p.rect(5, b - 20, 38, 6, C.leaf[2]).h_(5, b - 20, 38, C.leaf[4]).h_(5, b - 15, 38, C.leaf[0]);
    for (let x = 6; x < 42; x += 4) p.rect(x, b - 18 + x % 3, 2, 1, C.leaf[3]);
    p.rect(18, b - 21, 13, 8, C.leaf[0]);
    for (const x of [14, 31]) {
      p.v_(x, b - 34, 26, C.plaster[5]).v_(x + 3, b - 34, 26, C.plaster[3]);
      for (let y = b - 32; y < b - 9; y += 4) p.h_(x, y, 4, C.plaster[4]);
    }
    for (let q = 0; q < 4; q++) for (let x = -10; x <= 10; x++) {
      const y = b - 34 - Math.round(Math.sqrt(1 - (x / 10.6) ** 2) * (10 - q));
      if (q === 0 || q === 3 || (x + 30) % 3 === 0) p.set(24 + x, y + q, C.plaster[q ? 3 : 5]);
    }
    const roses = [[14, 12], [16, 17], [14, 22], [15, 28], [13, 33], [16, 38], [20, 42], [24, 44], [28, 42], [32, 38], [34, 33], [32, 27], [34, 22], [32, 16], [33, 11]];
    for (const [x, y] of roses) p.ball(x, b - y, 3, 2, C.leaf, 1, 4);
    roses.forEach(([x, y], i) => {
      const r = i % 3 === 1 ? C.pink : C.red;
      p.stamp(x - 1 + i % 2, b - y - 2, ["ab.", "abc", ".c."], { a: r[5], b: r[4], c: r[2] });
    });
    for (const [x0, rows] of [[4, [C.gold, C.pink]], [29, [C.red, C.snow]]]) {
      p.rect(x0, b - 10, 15, 11, C.soil[1]).h_(x0, b, 15, C.stone[2]).h_(x0, b - 1, 15, C.stone[4]);
      rows.forEach((r, k) => {
        for (let i = 0; i < 4; i++) {
          const x = x0 + 1 + i * 4 - k, y = b - 12 + k * 5 + (i & 1), w = (f + i) % 4 === 0 ? 1 : 0;
          if (x < x0) continue;
          p.v_(x + 1, y + 2, 4, C.leaf[4]).set(x, y + 4, C.leaf[3]).stamp(x + w, y, ["a.b", "abc", "bbc"], { a: r[5], b: r[4], c: r[2] });
        }
      });
    }
    ink(p);
    const [bx, by] = [[20, 26], [23, 29], [27, 25], [23, 22]][f];
    p.rect(bx, b - by, 2, f % 2 ? 1 : 3, C.gold[4]).rect(bx + 3, b - by, 2, f % 2 ? 1 : 3, C.autumn[3]).v_(bx + 2, b - by, 3, C.coal[1]);
  } },
  /* ================= BATHHOUSE: curved roof, red curtain, steaming pool ================= */
  bathhouse: { up: 46, frames: 6, fps: 6, draw(p, f) {
    const U = 46;
    p.patch(40, U + 46, 33, 19, C.rock, 3).floor();
    p.wall("stone", 13, U + 29, 54, 6).wall("timber", 13, U + 6, 54, 24, C.sand);
    for (const x of [17, 54]) {
      p.window(x, U + 14, 9, 9);
      for (let k = 2; k < 9; k += 3) p.v_(x + k, U + 14, 9, C.wood[2]);
    }
    p.rect(30, U + 12, 21, 22, C.coal[1]).glow(31, U + 27, 19, 7, C.fire[2]);
    p.h_(29, U + 12, 23, C.wood[4]);
    for (let k = 0; k < 3; k++) {
      const x = 30 + k * 7, l = 12 + (k + (f >> 1)) % 2;
      p.rect(x, U + 13, 6, l, C.red[3]).v_(x, U + 13, l, C.red[4]).v_(x + 5, U + 13, l, C.red[2]).h_(x, U + 13 + l - 1, 6, C.red[1]);
    }
    p.stamp(37, U + 14, [".w.w.w.", "w.w.w..", ".w.w.w.", ".......", "wwwwwww", ".wwwww."], { w: C.plaster[5] });
    for (let j = 0; j < 30; j++) {
      const t2 = j / 29, half = Math.round(17 + t2 * t2 * 20);
      for (let i = -half; i <= half; i++) p.set(40 + i, U - 20 + j, p.tex(C.teal, "tile", i + 48, j, 3, i < -half + 3 ? 1 : i > half - 4 ? -1 : 0));
    }
    p.rect(21, U - 23, 39, 4, C.teal[4]).h_(21, U - 23, 39, C.teal[5]).h_(21, U - 20, 39, C.teal[1]);
    for (const x of [20, 58]) p.rect(x, U - 27, 3, 5, C.gold[3]).set(x, U - 27, C.gold[5]);
    p.h_(4, U + 9, 73, C.teal[4]).h_(4, U + 10, 73, C.wood[1]);
    for (const [x, s2] of [[3, -1], [77, 1]]) p.rect(x - 1, U + 6, 3, 4, C.teal[4]).rect(x + s2, U + 4, 2, 3, C.gold[4]);
    p.eave(13, U + 11, 54, 2);
    for (const x of [27, 52]) {
      p.v_(x + 1, U + 11, 3, C.wood[1]).oval(x + 1, U + 17, 3, 4, C.red[3]).v_(x, U + 14, 7, C.red[4]).h_(x - 1, U + 13, 5, C.gold[3]).h_(x - 1, U + 21, 5, C.gold[3]).glow(x - 1, U + 14, 5, 7, C.fire[3]);
    }
    p.chimney(58, U - 28, 7, 15, C.stone);
    p.oval(36, U + 50, 26, 13, C.stone[2]).oval(36, U + 50, 22, 10, C.water[3]).oval(36, U + 48, 20, 7, C.water[4]).h_(19 + f % 3, U + 53, 8, C.water[5]).h_(44 - f % 3, U + 55, 9, C.water[5]);
    for (let i = 0; i < 17; i++) {
      const a = i / 17 * 6.283;
      p.ball(Math.round(36 + Math.cos(a) * 24), Math.round(U + 50 + Math.sin(a) * 11.5), 4 + i % 2, 3, C.stone, 1, 5);
    }
    const bather = (x, y, h, towel) => {
      p.stamp(x, y - 8, [".hhhhh.", "hhhhhhh", "hsssssh", ".seses.", ".sssss.", "..sss..", "sssssss", "sssssss"], { h: HAIR[h], s: C.skin[4], e: C.wood[0] });
      if (towel) p.rect(x + 1, y - 9, 5, 2, C.snow[5]).h_(x + 1, y - 7, 5, C.snow[3]);
      p.h_(x - 2, y, 11, C.water[5]).h_(x - 1, y + 1, 9, C.water[2]);
    };
    bather(25, U + 49 + (f >> 1) % 2, 2, true);
    bather(42, U + 53 - (f >> 1) % 2, 3, false);
    for (const [x, y] of [[64, 61], [68, 54]]) p.rect(x, U + y - 6, 8, 6, C.wood[3]).h_(x, U + y - 6, 8, C.wood[5]).h_(x, U + y - 3, 8, C.metal[2]).v_(x, U + y - 6, 6, C.wood[4]).v_(x + 7, U + y - 6, 6, C.wood[1]);
    p.v_(63, U + 30, 15, C.wood[2]).v_(74, U + 30, 15, C.wood[2]).h_(63, U + 31, 12, C.wood[4]).rect(65, U + 32, 4, 9, C.snow[4]).h_(65, U + 38, 4, C.blue[3]).rect(70, U + 32, 3, 7, C.pink[3]);
    p.bush(9, U + 40, 4, 8, C.leaf, C.green[4]).barrel(8, U + 62);
    ink(p);
    for (let i = 0; i < 5; i++) {
      const t2 = (f + i * 2.4) % 6, x = 18 + i * 9 + i % 2 * 2, y = U + 45 - Math.round(t2 * 5) - i % 3 * 3;
      const rows = t2 < 2 ? ["..aaa..", ".abbba.", "..abbba", "..abba.", ".abba..", ".aba...", "..aa..."] : t2 < 4 ? [".aaa..", "abbba.", "..abba", ".abba.", "abba..", ".aa..."] : [".aa..", ".abb.", "...ba", "..aa."];
      p.stamp(x, y - 6, rows, { a: C.snow[3], b: C.snow[5] }, i % 2 === 1);
    }
  } },
  /* ================= SKYLANTERN: a great paper lantern built in its cradle ================= */
  skylantern: { up: 90, frames: 4, fps: 5, draw(p, f, o) {
    const U = 90, st = Math.max(0, Math.min(3, o.stage || 0)), cx = 56;
    p.oval(cx, U + 63, 47, 31, C.stone[1]).oval(cx, U + 61, 47, 30, C.rock[3]).oval(cx, U + 61, 41, 25, C.rock[4]).oval(cx, U + 61, 30, 18, C.rock[3]);
    for (let i = 0; i < 20; i++) {
      const a = i / 20 * 6.283;
      p.line(Math.round(cx + Math.cos(a) * 31), Math.round(U + 61 + Math.sin(a) * 19), Math.round(cx + Math.cos(a) * 40), Math.round(U + 61 + Math.sin(a) * 24), C.rock[2]);
    }
    if (st === 3) {
      p.oval(cx, U + 62, 24, 13, C.rock[2]).oval(cx, U + 62, 17, 9, C.coal[3]).oval(cx, U + 62, 9, 5, C.coal[2]);
      for (let i = 0; i < 40; i++) {
        const x = 16 + Math.floor(hash(i, 4) * 80), y = U + 44 + Math.floor(hash(i, 9) * 42);
        p.rect(x, y, 2, 1, [C.red[4], C.gold[4], C.pink[3], C.plaster[5]][i % 4]);
      }
    }
    p.floor();
    const mast = (x, y, h) => {
      p.rect(x - 1, y - h, 4, h, C.wood[3]).v_(x - 1, y - h, h, C.wood[5]).v_(x + 2, y - h, h, C.wood[1]);
      for (let j = 8; j < h - 4; j += 14) p.h_(x - 2, y - j, 6, C.red[3]).h_(x - 2, y - j + 1, 6, C.red[1]);
      p.rect(x - 3, y, 8, 3, C.stone[2]).h_(x - 3, y, 8, C.stone[4]);
      p.rect(x - 2, y - h - 2, 6, 3, C.gold[3]).h_(x - 2, y - h - 2, 6, C.gold[5]);
    };
    mast(20, U + 46, 62);
    mast(90, U + 46, 62);
    flag(p, 20, U - 30, 10, C.red, f, 13);
    flag(p, 90, U - 30, 10, C.gold, (f + 2) % 4, 13);
    const R = 34, Y = U - 8, H = 45;
    const half = (y) => Math.round(R * Math.sqrt(Math.max(0, 1 - Math.abs((y - Y) / (H + 3)) ** 2.3)));
    const rib = (y, k) => Math.round(cx + Math.sin(k * Math.PI / 8) * half(y));
    if (st === 2) {
      for (let y = Y - H; y <= Y + H - 5; y++) {
        const h = half(y);
        for (let i = -h; i <= h; i++) {
          const u = i / (h + 0.5), v = (y - Y - 10) / H, d = Math.sqrt(u * u + v * v * 0.8);
          const q = 5.2 - d * 3.3 + (f % 2 ? 0.12 : -0.05), t2 = Math.floor(q) + (q % 1 > 0.66 && i + y & 1 ? 1 : 0);
          p.set(cx + i, y, C.fire[Math.max(1, Math.min(5, t2))]);
        }
      }
      for (let y = Y - H + 2; y <= Y + H - 6; y++) for (const k of [-3, -2, -1, 0, 1, 2, 3]) p.set(rib(y, k), y, C[Math.abs(k) > 1 ? "red" : "fire"][Math.abs(k) > 1 ? 3 : 2]);
      for (const y of [Y - 26, Y + 24]) {
        const h = half(y);
        p.h_(cx - h, y, h * 2 + 1, C.red[3]).h_(cx - h, y + 1, h * 2 + 1, C.red[2]);
        for (let i = -h + 3; i < h - 2; i += 7) p.rect(cx + i, y, 3, 2, C.gold[4]);
      }
      p.stamp(cx - 9, Y - 13, [".........k.........", "........kk.........", "........krk........", ".......krrk.k......", "......krrrkkk......", ".....krrrrrrk......", "....krrryrrrrk.....", "...krrryyyrrrrk....", "...krryyoyyrrrk....", "..krryyooooyrrrk...", "..krryooooooyrrk...", "..krryooooooyrrk...", "...krryooooyrrk....", "....krrrooyrrk.....", ".....kkrrrrkk......", ".......kkkk........"], { k: C.red[1], r: C.red[3], y: C.gold[4], o: C.gold[5] });
      lit3(p, cx - R, Y - H, R * 2 + 1, H * 2 - 4);
      for (let y = Y - H; y <= Y + H - 5; y += 1) {
        const h = half(y);
        p.set(cx - h, y, C.red[3]).set(cx + h, y, C.red[1]);
      }
      p.rect(cx - 13, Y - H - 3, 27, 5, C.gold[3]).h_(cx - 13, Y - H - 3, 27, C.gold[5]).h_(cx - 13, Y - H + 1, 27, C.gold[1]);
      p.v_(cx, Y - H - 9, 6, C.gold[3]).rect(cx - 1, Y - H - 11, 3, 3, C.gold[5]);
    } else if (st === 1) {
      for (let y = Y - H; y <= Y + H - 5; y++) for (const k of [-4, -3, -2, -1, 0, 1, 2, 3, 4]) p.set(rib(y, k), y, C.thatch[k < 0 ? 4 : k === 0 ? 3 : 2]).set(rib(y, k) + 1, y, C.thatch[1]);
      for (const y of [Y - H, Y - 30, Y - 12, Y + 6, Y + 22]) {
        const h = half(y);
        p.h_(cx - h, y, h * 2 + 1, C.thatch[3]).h_(cx - h, y + 1, h * 2 + 1, C.thatch[1]);
      }
      const tops = [20, 12, 2, -4, 6, 14, 24, 30];
      for (let y = Y - 8; y <= Y + H - 5; y++) for (let k = -4; k < 4; k++) {
        if (y < Y + tops[k + 4]) continue;
        const a = rib(y, k), b = rib(y, k + 1);
        for (let X = a; X <= b; X++) {
          const edge = X === a || X === b, u = (X - cx) / R;
          let t2 = u < -0.55 ? 4 : u < 0.1 ? 5 : u < 0.6 ? 4 : 3;
          if (edge) t2 -= 2;
          else if (X === a + 1 && t2 < 5) t2++;
          if (y === Y + tops[k + 4]) t2 = 2;
          p.set(X, y, C.plaster[t2]);
        }
      }
      for (const y of [Y + 22, Y + 34]) {
        const h = half(y);
        for (let i = -h; i <= h; i++) if (p.get(cx + i, y) === C.plaster[5] || p.get(cx + i, y) === C.plaster[4]) p.set(cx + i, y, C.red[3]).set(cx + i, y + 1, C.red[2]);
      }
      p.rect(cx - 13, Y - H - 2, 27, 4, C.gold[3]).h_(cx - 13, Y - H - 2, 27, C.gold[5]);
      p.v_(cx + 30, Y + 8, 58, C.wood[4]).v_(cx + 37, Y + 8, 58, C.wood[2]);
      for (let y = Y + 12; y < Y + 66; y += 5) p.h_(cx + 30, y, 8, C.wood[3]);
      person2(p, cx + 30, Y + 32 + f % 2, C.blue, 2, true);
      p.line(cx + 26, Y + 25 + f % 2, cx + 30, Y + 27 + f % 2, C.wood[5]).rect(cx + 24, Y + 23 + f % 2, 3, 3, C.red[3]);
    } else if (st === 0) {
      for (let y = Y + 4; y <= Y + H - 5; y++) for (const k of [-4, -3, -2, -1, 1, 2, 3, 4]) {
        if (y < Y + 4 + [0, 22, 6, 14, 0, 2, 18, 9, 26][k + 4]) continue;
        p.set(rib(y, k), y, C.thatch[k < 0 ? 4 : 2]).set(rib(y, k) + 1, y, C.thatch[1]);
      }
      const h = half(Y + 24);
      p.h_(cx - h, Y + 24, h * 2 + 1, C.thatch[3]).h_(cx - h, Y + 25, h * 2 + 1, C.thatch[1]);
    }
    const by = U + 36;
    if (st < 3) {
      p.rect(cx - 17, by, 35, 7, C.wood[3]).h_(cx - 17, by, 35, C.wood[5]).h_(cx - 17, by + 6, 35, C.wood[1]);
      for (let x = cx - 14; x < cx + 17; x += 7) p.v_(x, by + 1, 5, C.gold[3]);
      for (let j = 0; j < 9; j++) p.h_(cx - 11 + (j >> 1), by + 7 + j, 23 - (j >> 1) * 2, C.gold[[5, 4, 4, 3, 3, 3, 2, 2, 1][j]]);
      if (st === 2) p.flame(cx, by + 1, 1.05, f);
      else p.oval(cx, by + 1, 8, 2, C.coal[2]).set(cx - 2, by + 1, C.fire[2]).set(cx + 3, by, C.fire[3]);
      p.rect(cx - 2, by + 16, 5, 9, C.stone[3]).v_(cx - 2, by + 16, 9, C.stone[5]).rect(cx - 9, by + 24, 19, 5, C.stone[3]).h_(cx - 9, by + 24, 19, C.stone[5]).h_(cx - 9, by + 28, 19, C.stone[1]);
    }
    mast(12, U + 76, st === 0 ? 40 : 50);
    mast(98, U + 76, st === 0 ? 40 : 50);
    if (st < 3) for (const [x0, x1] of [[12, cx - 16], [99, cx + 16]]) {
      const top = U + 76 - (st === 0 ? 40 : 50);
      p.line(x0, top, x1, by + 3, C.thatch[3]);
      p.line(x0, top + 1, x1, by + 4, C.thatch[1]);
      for (const q of [0.35, 0.65]) {
        const x = Math.round(x0 + (x1 - x0) * q), y = Math.round(top + (by + 3 - top) * q);
        p.rect(x - 1, y + 2, 4, 5, q < 0.5 ? C.red[3] : C.gold[4]).h_(x - 1, y + 6, 4, q < 0.5 ? C.red[1] : C.gold[2]);
      }
    }
    else for (const [x0, s2] of [[12, 1], [99, -1], [21, 1], [91, -1]]) {
      const top = x0 === 12 || x0 === 99 ? U + 26 : U - 16, sw = f === 1 ? 1 : f === 3 ? -1 : 0;
      p.line(x0, top, x0 + s2 * 5 + sw, top + 14, C.thatch[3]).line(x0 + s2 * 5 + sw, top + 14, x0 + s2 * 3 + sw * 2, top + 26, C.thatch[3]).set(x0 + s2 * 3 + sw * 2, top + 27, C.thatch[5]);
    }
    if (st === 0) {
      p.logs(14, U + 92, 4).crate(78, U + 90, 10).crate(89, U + 88, 8);
      for (let k = 0; k < 4; k++) p.h_(70, U + 93 - k * 2, 26, C.metal[4 - k % 2 * 2]).h_(70, U + 94 - k * 2, 26, C.metal[1]);
      person2(p, 40, U + 92, C.autumn, 0, false, { hat: C.thatch });
      person2(p, 62, U + 84 - f % 2, C.teal, 3);
    } else if (st === 1) {
      p.rect(18, U + 82, 14, 10, C.plaster[4]).h_(18, U + 82, 14, C.plaster[5]).h_(18, U + 87, 14, C.plaster[2]).oval(34, U + 87, 3, 5, C.plaster[3]).barrel(80, U + 91).barrel(88, U + 87);
      person2(p, 40, U + 92, C.red, 1);
      person2(p, 68, U + 90, C.gold, 3, true);
      p.rect(46, U + 86, 16, 4, C.plaster[5]).h_(46, U + 89, 16, C.plaster[2]);
    } else if (st === 2) {
      [[24, C.red, 1], [34, C.blue, 0], [70, C.teal, 3], [82, C.gold, 2]].forEach(([x, r, h], i) => person2(p, x, U + 91 - i % 2 * 3 - (f + i) % 2, r, h, i > 1));
      kid(p, 45, U + 93 - f % 2 * 2, C.green, 1);
      kid(p, 62, U + 94 - (f + 1) % 2 * 2, C.pink, 3);
      p.lantern(17, U + 90).lantern(93, U + 90);
    } else {
      p.lantern(30, U + 82).lantern(82, U + 82).lantern(cx, U + 92);
      [[38, C.red, 1], [70, C.blue, 2]].forEach(([x, r, h]) => {
        person2(p, x, U + 80, r, h);
        p.line(x + 3, U + 68, x + 1, U + 71, C.skin[4]).set(x + 3, U + 67, C.skin[4]);
      });
      kid(p, 52, U + 76, C.gold, 0);
    }
    ink(p);
    if (st === 2) for (let i = 0; i < 8; i++) spark(p, 14 + i * 37 % 86, Math.round(U + 40 - (i * 23 + f * 9) % 90), (i + f) % 4 === 0);
    if (st === 3) {
      for (let i = 0; i < 6; i++) spark(p, 34 + i * 17 % 46, U + 20 - (i * 31 + f * 6) % 96, (i + f) % 3 === 0);
      const y = U - 76 + f % 2;
      p.oval(70, y, 4, 5, C.fire[3]).oval(69, y - 1, 2, 3, C.fire[5]).h_(68, y + 5, 5, C.gold[2]).glow(66, y - 5, 9, 11, C.fire[4]);
    }
  } },
  /* ================= STAR HALL: a starred dome, moon rock and a turning orrery ================= */
  starhall: { up: 82, frames: 8, fps: 6, draw(p, f) {
    const U = 82, cx = 56;
    p.cobble(9, U + 70, 94, 26, C.rock);
    p.oval(cx, U + 82, 22, 11, C.blue[2]).oval(cx, U + 82, 19, 9, C.stone[4]);
    p.floor();
    p.wall("stone", 22, U - 6, 69, 22, C.stone);
    for (const x of [28, 39, 68, 79]) archWin(p, x, U - 1, 6, 11, C.gold[3]);
    dome(p, cx, U - 7, 37, 36, C.blue, 8);
    p.h_(19, U - 7, 75, C.gold[4]).h_(19, U - 6, 75, C.gold[2]);
    [[30, -20], [38, -33], [49, -26], [64, -37], [73, -22], [82, -15], [55, -15], [26, -12], [70, -11], [45, -40]].forEach(([x, y], i) => {
      const big = (i + f) % 5 === 0;
      p.set(x, U + y, C.gold[5]).set(x + 1, U + y, C.gold[4]).set(x - 1, U + y, C.gold[4]).set(x, U + y - 1, C.gold[4]).set(x, U + y + 1, C.gold[3]);
      if (big) p.set(x, U + y - 2, C.gold[4]).set(x + 2, U + y, C.gold[3]);
      p.glow(x - 1, U + y - 1, 3, 3, C.gold[4]);
    });
    p.rect(cx - 6, U - 46, 13, 4, C.gold[2]).h_(cx - 6, U - 46, 13, C.gold[5]).rect(cx - 1, U - 62, 3, 16, C.gold[3]);
    for (let i = 0; i < 90; i++) {
      const a = i / 90 * 6.283;
      p.set(Math.round(cx + Math.cos(a) * 22), Math.round(U - 62 + Math.sin(a) * 8), C.gold[Math.sin(a) > 0 ? 4 : 2]);
    }
    const planet = (k, rx, ry, r, s2) => {
      const a = (f / 8 * k + s2) * 6.283;
      p.ball(Math.round(cx + Math.cos(a) * rx), Math.round(U - 62 + Math.sin(a) * ry), r, r, k > 1 ? C.ice : C.red, 1, 5);
    };
    p.ball(cx, U - 65, 8, 8, C.gold, 1, 5);
    lit3(p, cx - 8, U - 73, 17, 17, (c) => c === C.gold[3] || c === C.gold[4] || c === C.gold[5]);
    planet(1, 22, 8, 4, 0.1);
    planet(2, 14, 5, 2, 0.6);
    for (const x of [8, 76]) {
      p.wall("stone", x, U + 62, 28, 7).wall("plaster", x, U + 28, 28, 35);
      for (const k of [4, 17]) archWin(p, x + k, U + 37, 7, 19);
      p.roof(x - 1, U + 7, 30, 23, C.slate, "slate", 4).eave(x, U + 30, 28, 2);
      p.rect(x + 12, U + 1, 5, 6, C.gold[3]).h_(x + 11, U + 1, 7, C.gold[5]).v_(x + 14, U - 5, 6, C.gold[3]);
    }
    p.rect(30, U + 20, 53, 49, C.stone[1]);
    p.wall("stone", 34, U + 20, 45, 49, C.stone);
    p.arch(47, U + 36, 19, 33, C.blue[0]);
    p.rect(48, U + 46, 17, 23, C.blue[2]).v_(56, U + 40, 29, C.blue[0]).v_(48, U + 46, 23, C.blue[3]);
    for (const [x, y] of [[51, 50], [61, 48], [52, 62], [60, 58], [62, 65]]) p.set(x, U + y, C.gold[4]);
    p.rect(52, U + 56, 2, 3, C.gold[4]).rect(59, U + 56, 2, 3, C.gold[4]);
    p.glow(50, U + 41, 13, 5, C.fire[4]);
    for (const x of [33, 41, 68, 76]) column(p, x, U + 28, 41);
    p.rect(29, U + 21, 55, 7, C.plaster[4]).h_(29, U + 21, 55, C.plaster[5]).h_(29, U + 27, 55, C.plaster[2]).h_(31, U + 24, 51, C.gold[3]);
    for (let j = 0; j <= 19; j++) {
      const h = Math.round(j / 19 * 29);
      p.h_(cx - h, U + 2 + j, h * 2 + 1, C.blue[2]);
      p.rect(cx - h, U + 2 + j, 3, 1, C.plaster[5]);
      p.rect(cx + h - 2, U + 2 + j, 3, 1, C.plaster[3]);
    }
    p.h_(26, U + 20, 61, C.plaster[5]);
    p.oval(cx, U + 13, 6, 6, C.snow[4]).oval(cx + 3, U + 11, 5, 5, C.blue[2]);
    for (const [x, y] of [[62, 15], [46, 17], [59, 7]]) p.set(x, U + y, C.gold[4]).set(x + 1, U + y, C.gold[5]);
    for (let k = 0; k < 3; k++) p.rect(31 - k * 3, U + 69 + k * 3, 51 + k * 6, 3, C.stone[3]).h_(31 - k * 3, U + 69 + k * 3, 51 + k * 6, C.stone[5]);
    for (const x of [21, 87]) {
      p.h_(x - 1, U + 33, 7, C.gold[4]);
      p.rect(x, U + 34, 5, 22, C.blue[3]).v_(x, U + 34, 22, C.blue[4]).v_(x + 4, U + 34, 22, C.blue[2]).set(x, U + 56, C.blue[3]).set(x + 4, U + 56, C.blue[2]);
      p.oval(x + 2, U + 41, 2, 2, C.snow[4]).set(x + 3, U + 40, C.blue[3]).rect(x + 1, U + 48, 3, 3, C.gold[4]);
    }
    p.rect(12, U + 83, 17, 9, C.plaster[3]).h_(12, U + 83, 17, C.plaster[5]).h_(12, U + 91, 17, C.plaster[1]);
    p.ball(20, U + 77, 9, 7, C.ice, 1, 5);
    p.oval(17, U + 76, 2, 1, C.ice[2]).oval(23, U + 80, 2, 1, C.ice[1]).rect(21, U + 73, 2, 2, C.ice[1]);
    lit3(p, 11, U + 70, 19, 15, (c) => c === C.ice[3] || c === C.ice[4] || c === C.ice[5]);
    for (let k = 0; k < 4; k++) p.line(86, U + 82 + k, 102, U + 68 + k, C.gold[[5, 4, 3, 1][k]]);
    p.oval(102, U + 70, 2, 3, C.gold[2]).line(93, U + 79, 87, U + 94, C.wood[3]).line(93, U + 79, 93, U + 95, C.wood[2]).line(93, U + 79, 99, U + 94, C.wood[1]);
    person2(p, 76, U + 93, C.teal, 4, false, { hat: C.blue });
    person2(p, 36, U + 90 - (f < 4 ? 0 : 1), C.red, 2, false);
    person2(p, 68, U + 88 - (f < 4 ? 1 : 0), C.gold, 0, true);
    p.rect(42, U + 80, 4, 3, C.plaster[5]);
    p.lantern(30, U + 84).lantern(82, U + 84);
  } }
};

// ../kindlemark-site-full/src/sprites/raw.js
function worker(p, x, y, shirt, cap, pose2, tool, flip = false) {
  const d = flip ? -1 : 1, X = (i) => x + d * i;
  p.stamp(x - 3, y - 14, ["..hhh..", ".hhhhh.", ".hssSs.", "..sss..", ".tttTT.", "ttttTTT", "stttTTs", ".bbbbb.", ".ll.LL.", ".ll.LL.", ".oo.oo."].slice(0), { h: cap[3], s: C.skin[4], S: C.skin[2], t: shirt[3], T: shirt[2], b: C.wood[1], l: C.blue[2], L: C.blue[1], o: C.wood[0] }, flip);
  p.h_(x - 2, y - 15, 5, cap[4]);
  const hand = [[5, -13], [6, -8], [6, -4]][pose2], tip = [[2, -18], [10, -10], [9, -1]][pose2];
  p.line(X(2), y - 9, X(hand[0]), y + hand[1], shirt[3]).set(X(hand[0]), y + hand[1], C.skin[4]);
  if (tool === "can") {
    p.rect(Math.min(X(5), X(9)), y - 8, 5, 4, C.metal[3]).h_(Math.min(X(5), X(9)), y - 8, 5, C.metal[5]).line(X(9), y - 6, X(12), y - 8, C.metal[4]);
    return;
  }
  p.line(X(hand[0]), y + hand[1], X(tip[0]), y + tip[1], C.wood[4]);
  const hx = X(tip[0]), hy = y + tip[1], m = C.metal;
  if (tool === "axe") p.rect(hx - 1, hy - 1, 3, 3, m[4]).v_(hx + d * 2, hy - 1, 3, m[5]);
  if (tool === "pick") p.line(hx - 3, hy + 1, hx, hy - 1, m[4]).line(hx, hy - 1, hx + 3, hy + 1, m[3]);
  if (tool === "hammer") p.rect(hx - 2, hy - 1, 4, 3, m[2]).h_(hx - 2, hy - 1, 4, m[4]);
  if (tool === "spade") p.rect(hx - 1, hy, 3, 4, m[3]).v_(hx - 1, hy, 3, m[5]);
}
function crag(p, prof, base, r, seed = 1) {
  const top = (x) => {
    for (let i = 1; i < prof.length; i++) if (x <= prof[i][0]) {
      const [a, b] = prof[i - 1], [c, d] = prof[i];
      return b + (d - b) * (x - a) / Math.max(1, c - a);
    }
    return base;
  };
  const pt = (i, j) => [i * 10 + hash(i, j, seed) * 7 + (j & 1) * 5, j * 9 + hash(i, j, seed + 1) * 6];
  const cell = (x, y) => {
    let best2 = 1e9, id = 0, px = 0, py = 0;
    const gi = Math.floor(x / 10), gj = Math.floor(y / 9);
    for (let j = gj - 1; j <= gj + 1; j++) for (let i = gi - 2; i <= gi + 1; i++) {
      const [a, b] = pt(i, j), q = Math.abs(x - a) * 0.85 + Math.abs(y - b) + Math.max(Math.abs(x - a), Math.abs(y - b)) * 0.5;
      if (q < best2) {
        best2 = q;
        id = i * 97 + j;
        px = a;
        py = b;
      }
    }
    return [id, x - px, y - py];
  };
  for (let x = prof[0][0]; x <= prof[prof.length - 1][0]; x++) {
    const t2 = Math.round(top(x) + (hash(x >> 2, 3, seed) - 0.5) * 2.4);
    for (let y = t2; y < base; y++) {
      const [id, u, v] = cell(x, y), lit4 = u * 0.5 + v, tone = hash(id, 4, seed) > 0.6 ? 1 : 0;
      let i = lit4 < -3 ? 4 : lit4 < 2 ? 3 : 2;
      i += tone - (hash(id, 7, seed) < 0.2 ? 1 : 0);
      if (cell(x + 1, y)[0] !== id || cell(x, y + 1)[0] !== id) i = 1;
      if (y - t2 < 2) i = 5 - (y - t2) - (x > (prof[0][0] + prof[prof.length - 1][0]) / 2 ? 1 : 0);
      if (y > base - 4) i = Math.max(1, i - 1);
      p.set(x, y, r[Math.max(0, Math.min(5, i))]);
    }
  }
  return top;
}
function moss(p, top, x0, x1, seed) {
  for (let x = x0; x < x1; x++) {
    if (hash(x >> 3, 9, seed) < 0.35) continue;
    const t2 = Math.round(top(x)), l = 2 + (hash(x >> 1, 2, seed) * 3 | 0);
    p.v_(x, t2 - 1, l, C.leaf[2]).set(x, t2 - 1, C.leaf[3]).set(x, t2 - 1 + l, C.leaf[1]);
    if (hash(x >> 1, 5, seed) > 0.85) p.v_(x, t2 - 2, 2, C.leaf[3]);
  }
}
function heap(p, cx, y, hw, h, r, seed = 3) {
  for (let j = 0; j < h; j++) {
    const half = Math.round(2 + (hw - 2) * Math.pow(j / Math.max(1, h - 1), 0.8));
    for (let i = -half; i <= half; i++) p.set(cx + i, y - h + j, r[i < -half / 3 ? 3 : i < half / 2 ? 2 : 1]);
  }
  for (let j = 0; j < h - 1; j += 3) {
    const half = 1 + (hw - 3) * (j / h);
    for (let i = -half; i <= half - 1; i += 4) {
      const X = Math.round(cx + i + hash(i | 0, j, seed) * 2), Y = y - h + j + (hash(j, i | 0, seed) * 2 | 0), lit4 = i < 0 ? 1 : 0;
      p.stamp(X, Y, ["ab.", "bbc", ".cd"], { a: r[5], b: r[3 + lit4], c: r[2 + lit4], d: r[1] });
    }
  }
}
function cart(p, x, y, ore2) {
  p.stamp(x, y - 14, ["....a.......", "..aabb.ab...", ".abbbcaabbc.", "abccbbbbcccd"], { a: ore2[5], b: ore2[4], c: ore2[3], d: ore2[1] });
  p.stamp(x - 1, y - 10, ["mmmmmmmmmmmmmm", "nkkkkkkkkkkkkn", ".wWWWmWWWmWWw.", ".wxxxmxxxmxxw.", "..wxxmxxxmxw..", "..nnnnnnnnnn.."], { m: C.metal[4], n: C.metal[2], k: C.metal[0], w: C.wood[1], W: C.wood[4], x: C.wood[3] });
  for (const X of [x + 1, x + 8]) p.stamp(X, y - 4, [".nn.", "nmmn", "nmkn", ".nn."], { n: C.metal[1], m: C.metal[4], k: C.metal[0] });
}
function rails(p, x, y0, y1) {
  for (let y = y0; y < y1; y += 4) p.h_(x - 7, y, 16, C.wood[3]).h_(x - 7, y + 1, 16, C.wood[1]);
  for (const X of [x - 5, x + 5]) p.v_(X, y0, y1 - y0, C.metal[4]).v_(X + 1, y0, y1 - y0, C.metal[1]);
}
function adit(p, cx, y, hw = 11, h = 24) {
  p.rect(cx - hw, y - h, hw * 2 + 1, h, C.coal[1]).rect(cx - hw + 4, y - h + 5, hw * 2 - 7, h - 5, C.coal[0]);
  p.v_(cx - hw + 4, y - h + 5, h - 5, C.wood[1]).v_(cx + hw - 4, y - h + 5, h - 5, C.wood[0]).h_(cx - hw + 4, y - h + 5, hw * 2 - 7, C.wood[1]);
  for (const [X, a, b, c] of [[cx - hw - 2, 5, 3, 1], [cx + hw - 1, 4, 2, 0]]) p.rect(X, y - h, 4, h, C.wood[b]).v_(X, y - h, h, C.wood[a]).v_(X + 3, y - h, h, C.wood[c]).v_(X + 1, y - h + 8, 7, C.wood[c + 1]);
  p.rect(cx - hw - 4, y - h - 5, hw * 2 + 9, 5, C.wood[3]).h_(cx - hw - 4, y - h - 5, hw * 2 + 9, C.wood[5]).h_(cx - hw - 4, y - h - 1, hw * 2 + 9, C.wood[1]);
  for (const X of [cx - hw - 4, cx + hw + 2]) p.rect(X, y - h - 4, 3, 3, C.wood[4]).set(X + 1, y - h - 3, C.wood[2]);
  p.line(cx - hw + 2, y - h + 6, cx - hw + 7, y - h, C.wood[2]).line(cx + hw - 2, y - h + 6, cx + hw - 7, y - h, C.wood[1]);
}
function stoneAdit(p, cx, y) {
  for (let i = -15; i <= 15; i++) for (let j = 0; j < 27; j++) {
    const d = Math.hypot(i, Math.max(0, 15 - j));
    if (d > 15.4) continue;
    const X = cx + i, Y = y - 27 + j;
    if (d > 9.5) {
      const k = j < 15 ? Math.floor(Math.atan2(15 - j, i) / Math.PI * 9) : 20 + (j / 5 | 0);
      const edge = j < 15 ? Math.floor(Math.atan2(15 - j, i + 1) / Math.PI * 9) !== k : j % 5 === 4;
      p.set(X, Y, C.stone[edge ? 1 : (i < 0 ? 4 : 3) + (k & 1 && i < 0 ? 1 : 0) - (k & 1 && i >= 0 ? 1 : 0)]);
    } else p.set(X, Y, C.coal[d > 6.5 ? 1 : 0]);
  }
  p.rect(cx - 2, y - 28, 5, 7, C.stone[5]).h_(cx - 2, y - 22, 5, C.stone[2]);
}
function lamp(p, x, y, f) {
  p.v_(x, y, 3, C.metal[1]).rect(x - 1, y + 3, 3, 4, f % 2 ? C.fire[4] : C.fire[3]).set(x, y + 4, C.fire[5]).h_(x - 1, y + 2, 3, C.metal[3]).h_(x - 1, y + 7, 3, C.metal[1]);
  p.glow(x - 1, y + 3, 3, 4, C.fire[4]);
}
function wheel(p, cx, cy, r, a, c = C.wood) {
  for (let i = 0; i < 4; i++) {
    const t2 = a + i * Math.PI / 4, x = Math.round(Math.cos(t2) * (r - 1)), y = Math.round(Math.sin(t2) * (r - 1));
    p.line(cx - x, cy - y, cx + x, cy + y, C.metal[3]);
  }
  for (let i = 0; i < 90; i++) {
    const t2 = i / 90 * 6.283, x = Math.cos(t2), y = Math.sin(t2);
    p.set(Math.round(cx + x * r), Math.round(cy + y * r), c[x + y < 0 ? 5 : 2]).set(Math.round(cx + x * (r - 1)), Math.round(cy + y * (r - 1)), c[x + y < 0 ? 3 : 1]);
  }
  p.rect(cx - 1, cy - 1, 3, 3, C.metal[1]).set(cx, cy, C.metal[5]);
}
function headframe(p, cx, base, h, hw, a) {
  const t2 = base - h;
  for (const [s2, c] of [[-1, 4], [1, 2]]) {
    p.line(cx + s2 * 4, t2, cx + s2 * hw, base, C.wood[c]).line(cx + s2 * 4 + 1, t2, cx + s2 * hw + 1, base, C.wood[c]).line(cx + s2 * 4 + 2, t2, cx + s2 * hw + 2, base, C.wood[1]);
  }
  for (const q of [0.32, 0.66]) {
    const y = Math.round(t2 + h * q), w = Math.round(4 + (hw - 4) * q);
    p.h_(cx - w, y, w * 2 + 2, C.wood[4]).h_(cx - w, y + 1, w * 2 + 2, C.wood[1]);
    const y2 = Math.round(t2 + h * (q - 0.3)), w2 = Math.round(4 + (hw - 4) * (q - 0.3));
    p.line(cx - w2, y2, cx + w, y, C.wood[2]).line(cx + w2, y2, cx - w, y, C.wood[2]);
  }
  wheel(p, cx + 1, t2 - 3, 7, a);
  p.rect(cx - 7, t2 + 4, 17, 3, C.wood[3]).h_(cx - 7, t2 + 4, 17, C.wood[5]).h_(cx - 7, t2 + 6, 17, C.wood[1]);
}
var MH = 34;
var G2 = MH + 64;
var yard = (p, r, a = 3) => {
  p.patch(40, G2 - 17, 34, 16, r, a).floor();
};
var raw_default = {
  woodcutter: { up: 28, frames: 6, fps: 6, draw(p, f) {
    const g2 = 28 + 32;
    p.patch(24, g2 - 9, 18, 9, C.soil, 3).floor();
    p.wall("log", 4, g2 - 27, 23, 16);
    p.door(9, g2 - 22, 7, 11);
    p.window(20, g2 - 23, 4, 5);
    p.chimney(20, 9, 5, 12, C.stone);
    p.roof(1, g2 - 44, 29, 19, C.green, "plank", 7).eave(4, g2 - 25, 23, 2);
    p.pediment(12, g2 - 36, 8, 8, "log").gable(12, g2 - 45, 10, 9, 7, C.green, "plank");
    p.set(12, g2 - 32, C.wood[0]).rect(11, g2 - 31, 3, 3, C.wood[0]).set(12, g2 - 30, C.fire[3]);
    for (const [x, y] of [[29, 0], [35, 0], [41, 0], [32, 5], [38, 5], [35, 10]]) p.stamp(x, g2 - 20 - y, [".kkkk.", "kaaaak", "kabbak", "kabcak", "kaaaak", ".kkkk."], { k: C.wood[1], a: C.wood[5], b: C.wood[3], c: C.wood[2] });
    p.v_(28, g2 - 20, 7, C.wood[2]).v_(47, g2 - 20, 6, C.wood[2]);
    p.rect(30, g2 - 7, 10, 5, C.wood[2]).v_(30, g2 - 7, 5, C.wood[3]).v_(39, g2 - 7, 5, C.wood[1]).oval(34.5, g2 - 7, 5, 2, C.wood[5]).h_(33, g2 - 7, 3, C.wood[3]);
    const pose2 = [0, 0, 0, 1, 2, 2][f];
    if (pose2 < 2) p.rect(33, g2 - 13, 5, 5, C.wood[4]).h_(33, g2 - 13, 5, C.sand[4]).v_(35, g2 - 12, 4, C.wood[2]);
    else p.rect(31, g2 - 11, 3, 4, C.sand[3]).v_(31, g2 - 11, 4, C.wood[2]).rect(38, g2 - 11, 3, 4, C.sand[2]).v_(40, g2 - 11, 4, C.wood[2]);
    worker(p, 23, g2 - 2, C.red, C.wood, pose2, "axe");
    if (f === 4) p.set(35, g2 - 16, C.sand[4]).set(40, g2 - 14, C.sand[3]).set(30, g2 - 15, C.sand[4]);
    for (const [x, y] of [[10, g2 - 4], [14, g2 - 2], [41, g2 - 4], [27, g2 - 1], [44, g2 - 2]]) p.h_(x, y, 2, C.sand[3]);
    p.bush(5, g2 - 5, 4, 4, C.leaf, C.red[3]);
  } },
  forester: { up: 30, frames: 4, fps: 3, draw(p, f) {
    const g2 = 30 + 32;
    p.patch(24, g2 - 10, 20, 10, C.grass, 2).floor();
    p.rect(37, g2 - 22, 3, 9, C.wood[2]).v_(37, g2 - 22, 9, C.wood[3]);
    for (let k = 0; k < 4; k++) {
      const b = g2 - 20 - k * 8, hw = 9 - k * 2;
      for (let y = 0; y < 12; y++) {
        const half = Math.round(y / 11 * hw);
        for (let x = -half; x <= half; x++) p.set(38 + x, b - 11 + y, C.leaf[y > 9 ? 1 : x < -half / 3 ? 4 : x < half / 3 ? 3 : 2]);
      }
    }
    p.wall("plank", 7, g2 - 27, 21, 13);
    p.pediment(17, g2 - 37, 12, 11, "plank", C.wood);
    p.door(14, g2 - 24, 7, 10, C.teal);
    p.window(16, g2 - 35, 3, 4);
    for (let i = -15; i <= 15; i++) {
      const t2 = Math.round(Math.abs(i) / 15 * 17), y = g2 - 46 + t2;
      for (let j = 0; j < 7; j++) p.set(17 + i, y + j, C.thatch[j === 0 ? 5 : j === 6 ? 1 : (i < 0 ? 4 : 3) - (hash(i >> 1, j >> 1, 4) > 0.7 ? 1 : 0)]);
      if (hash(i >> 1, 7, 2) > 0.5) p.v_(17 + i, y, 2 + (hash(i, 3, 1) * 2 | 0), C.grass[i < 0 ? 4 : 2]);
    }
    p.line(14, g2 - 49, 19, g2 - 44, C.wood[3]).line(20, g2 - 49, 15, g2 - 44, C.wood[2]);
    p.rect(3, g2 - 11, 27, 11, C.wood[1]).h_(3, g2 - 11, 27, C.wood[4]).rect(4, g2 - 10, 25, 9, C.soil[1]);
    for (const y of [g2 - 7, g2 - 3]) p.h_(4, y, 25, C.soil[2]);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) p.stamp(5 + i * 6 + r, g2 - 14 + r * 5, r ? ["..a..", ".aab.", "..b..", "aabbc", "..w.."] : ["..a..", ".abb.", "..b..", "..w..", "....."], { a: C.leaf[5], b: C.leaf[3], c: C.leaf[2], w: C.wood[3] });
    worker(p, 36, g2 - 2, C.green, C.autumn, f % 2 ? 1 : 0, "can", true);
    for (let i = 0; i < 3; i++) {
      const t2 = (f + i * 1.4) % 4;
      p.v_(23 - i, g2 - 7 + Math.round(t2), 2, C.water[4]);
    }
    p.stamp(41, g2 - 5, [".a.", "aba", ".w.", "kkk", ".k."], { a: C.leaf[4], b: C.leaf[2], w: C.wood[3], k: C.brick[3] });
  } },
  quarry: { up: 28, frames: 6, fps: 5, draw(p, f) {
    const g2 = 28 + 32;
    p.patch(24, g2 - 8, 20, 9, C.sand, 1).floor();
    const top = crag(p, [[1, g2 - 22], [5, g2 - 34], [13, g2 - 42], [19, g2 - 37], [25, g2 - 36], [28, g2 - 22], [30, g2 - 14]], g2 - 9, C.rock, 5);
    moss(p, top, 3, 25, 3);
    for (const [x, y, w, h] of [[10, g2 - 22, 16, 8], [5, g2 - 15, 13, 7]]) {
      p.rect(x, y, w, h, C.stone[3]).h_(x, y, w, C.stone[5]).h_(x, y + 1, w, C.stone[4]).h_(x, y + h - 1, w, C.stone[1]);
      for (let i = x + 6; i < x + w; i += 6) p.v_(i, y + 2, h - 3, C.stone[1]);
    }
    p.rect(39, g2 - 42, 3, 34, C.wood[3]).v_(39, g2 - 42, 34, C.wood[4]).v_(41, g2 - 42, 34, C.wood[1]);
    p.line(39, g2 - 41, 21, g2 - 46, C.wood[4]).line(39, g2 - 40, 21, g2 - 45, C.wood[2]).line(41, g2 - 29, 30, g2 - 43, C.wood[2]).line(41, g2 - 46, 22, g2 - 46, C.sand[3]).line(40, g2 - 47, 41, g2 - 42, C.wood[2]);
    const sw = [0, 1, 1, 0, -1, -1][f], bx = 22 + sw, by = g2 - 33;
    p.line(22, g2 - 45, bx, by, C.sand[4]).line(bx, by, bx - 4, by + 4, C.sand[2]).line(bx, by, bx + 4, by + 4, C.sand[2]);
    p.rect(bx - 5, by + 4, 11, 8, C.stone[3]).h_(bx - 5, by + 4, 11, C.stone[5]).v_(bx - 5, by + 4, 8, C.stone[4]).h_(bx - 5, by + 11, 11, C.stone[1]).v_(bx + 5, by + 4, 8, C.stone[2]);
    const block = (x, y, w, h) => p.rect(x, y - h, w, h, C.stone[3]).h_(x, y - h, w, C.stone[5]).h_(x, y - h + 1, w, C.stone[4]).v_(x + w - 1, y - h, h, C.stone[1]).h_(x, y - 1, w, C.stone[1]);
    block(34, g2 - 1, 12, 7);
    block(36, g2 - 8, 9, 6);
    block(3, g2 - 1, 9, 6);
    block(15, g2 - 2, 10, 7);
    const pose2 = [0, 0, 1, 2, 2, 1][f];
    worker(p, 28, g2 - 1, C.gold, C.brick, pose2, "hammer", true);
    if (pose2 === 2) p.set(20, g2 - 11, C.fire[5]).set(17, g2 - 12, C.stone[5]).set(23, g2 - 13, C.fire[4]);
  } },
  claypit: { up: 24, frames: 4, fps: 4, draw(p, f) {
    const g2 = 24 + 32;
    p.patch(24, g2 - 14, 22, 15, C.soil, 3);
    for (const [rx, ry, dy, c] of [[20, 12, 0, 4], [19, 10, 2, 2], [15, 8, 3, 3], [13, 6, 5, 1], [10, 5, 6, 2]]) p.oval(22, g2 - 14 + dy, rx, ry, C.brick[c]);
    for (let i = 0; i < 30; i++) {
      const x = 4 + hash(i, 1, 6) * 36 | 0, y = g2 - 24 + hash(i, 2, 6) * 20 | 0;
      if (C.brick.includes(p.get(x, y))) p.h_(x, y, 2, C.brick[4]).h_(x, y + 1, 2, C.brick[1]);
    }
    p.oval(17, g2 - 7, 6, 2, C.water[2]).h_(13 + f % 2 * 2, g2 - 8, 4, C.water[4]).h_(19 - f % 2 * 2, g2 - 6, 3, C.water[3]);
    p.floor();
    for (const x of [3, 19]) p.v_(x, g2 - 37, 18, C.wood[3]).v_(x + 1, g2 - 37, 18, C.wood[1]);
    for (let i = 0; i < 22; i++) {
      const s2 = (i >> 2) % 2;
      p.v_(1 + i, g2 - 42 + (i >> 4), 6, s2 ? C.plaster[4] : C.red[3]).set(1 + i, g2 - 42 + (i >> 4), s2 ? C.plaster[5] : C.red[4]).v_(1 + i, g2 - 36 + (i >> 4), i % 4 === 1 || i % 4 === 2 ? 2 : 1, s2 ? C.plaster[2] : C.red[1]);
    }
    p.h_(3, g2 - 26, 17, C.wood[2]);
    for (let i = 0; i < 3; i++) p.stamp(4 + i * 5, g2 - 32, [".kk.", ".ab.", "aabb", "abbc", "abbc", ".cc."], { a: C.brick[5], b: C.brick[4], c: C.brick[2], k: C.coal[1] });
    for (const x of [28, 33]) p.line(x + 3, g2 - 30, x, g2 - 12, C.wood[4]).line(x + 4, g2 - 30, x + 1, g2 - 12, C.wood[2]);
    for (let j = 0; j < 5; j++) p.h_(29 + Math.round((4 - j) * 0.6), g2 - 27 + j * 3, 5, C.wood[3]);
    worker(p, 19, g2 - 9, C.blue, C.thatch, [0, 1, 2, 2][f], "spade");
    heap(p, 39, g2 - 12, 8, 11, C.brick, 8);
    p.stamp(31, g2 - 11, ["...aabb.....", "..abbbbc....", "wwwwwwwwwwk.", ".kxxxxxxk...", "..kxxxxk....", "...nn..k....", "..nmmn..k...", "...nn......."], { a: C.brick[5], b: C.brick[4], c: C.brick[2], w: C.wood[5], x: C.wood[3], k: C.wood[1], n: C.metal[1], m: C.metal[4] });
  } },
  // warm sandstone, green stains, orange ore; a hand windlass over a shaft
  coppermine: { up: MH, frames: 8, fps: 6, draw(p, f) {
    yard(p, C.soil);
    const top = crag(p, [[2, G2 - 24], [8, G2 - 50], [20, G2 - 76], [30, G2 - 68], [40, G2 - 78], [50, G2 - 56], [60, G2 - 44], [66, G2 - 24]], G2 - 18, C.rock, 11);
    moss(p, top, 6, 62, 4);
    for (const [x, y] of [[8, G2 - 40], [39, G2 - 64], [13, G2 - 54], [46, G2 - 46]]) p.stamp(x, y, [".aa....", "abbaa..", ".cbbbaa", "...ccbb", ".....cc"], { a: C.teal[4], b: C.teal[3], c: C.teal[2] });
    for (const [x, y] of [[36, G2 - 56], [6, G2 - 30], [23, G2 - 68], [52, G2 - 38]]) p.stamp(x, y, [".ab.", "abbc", ".cc."], { a: C.autumn[5], b: C.autumn[3], c: C.autumn[1] });
    adit(p, 26, G2 - 18);
    rails(p, 26, G2 - 18, G2 - 1);
    lamp(p, 43, G2 - 42, f >> 1);
    for (const x of [53, 71]) p.rect(x, G2 - 40, 3, 26, C.wood[3]).v_(x, G2 - 40, 26, C.wood[4]).v_(x + 2, G2 - 40, 26, C.wood[1]);
    p.pediment(62, G2 - 49, 12, 10, "plank", C.wood).gable(62, G2 - 58, 16, 11, 7, C.teal, "tile");
    p.rect(56, G2 - 36, 15, 5, C.wood[4]).h_(56, G2 - 36, 15, C.wood[5]).h_(56, G2 - 32, 15, C.wood[1]);
    for (let i = 0; i < 4; i++) p.v_(59 + (i * 3 + f) % 11, G2 - 36, 5, C.sand[2]);
    wheel(p, 73, G2 - 34, 5, f * 0.39);
    const by = G2 - 27 + [0, 1, 2, 3, 4, 3, 2, 1][f];
    p.v_(63, G2 - 31, by - G2 + 31, C.sand[3]).stamp(59, by, [".abbab...", "kkkkkkkkk", "kwwxwwxwk", ".mmmmmmm.", ".kwxwwxk.", "..kkkkk.."], { a: C.autumn[5], b: C.autumn[3], k: C.wood[1], w: C.wood[4], x: C.wood[2], m: C.metal[3] });
    p.rect(52, G2 - 17, 23, 5, C.stone[3]).h_(52, G2 - 17, 23, C.stone[5]).h_(52, G2 - 13, 23, C.stone[1]).rect(56, G2 - 16, 15, 2, C.coal[0]);
    for (const x of [59, 67]) p.v_(x, G2 - 15, 3, C.stone[1]);
    heap(p, 66, G2 - 1, 10, 11, C.autumn, 2);
    cart(p, 21, G2 - 3, C.autumn);
    heap(p, 8, G2 - 3, 9, 10, C.autumn, 9);
    p.stamp(3, G2 - 22, ["m.....m", ".mmmmm.", "...w...", "...w...", "...w...", "...w...", "...w..."], { m: C.metal[4], w: C.wood[4] });
    p.bush(47, G2 - 4, 5, 4, C.green, C.gold[4]);
  } },
  // pale granite, silver ore washed down a sluice that turns a small wheel
  tinmine: { up: MH, frames: 8, fps: 8, draw(p, f) {
    yard(p, C.rock, 3);
    const top = crag(p, [[12, G2 - 30], [18, G2 - 56], [30, G2 - 62], [40, G2 - 82], [50, G2 - 70], [60, G2 - 76], [72, G2 - 46], [78, G2 - 24]], G2 - 18, C.slate, 23);
    moss(p, top, 16, 74, 8);
    for (const [x, y] of [[24, G2 - 52], [63, G2 - 64], [68, G2 - 38], [34, G2 - 66]]) p.stamp(x, y, ["..a..", ".aab.", "aabbc", ".bcc."], { a: C.snow[5], b: C.snow[3], c: C.snow[1] });
    stoneAdit(p, 54, G2 - 18);
    rails(p, 54, G2 - 18, G2 - 1);
    lamp(p, 35, G2 - 44, f >> 1);
    cart(p, 49, G2 - 4, C.snow);
    for (let i = 0; i < 34; i++) {
      const x = 2 + i, y = G2 - 44 + (i >> 1);
      p.set(x, y, C.wood[5]).v_(x, y + 1, 4, C.water[2]).set(x, y + 1 + ((i + 40 - f) % 8 < 3 ? 0 : 1), C.water[5]).set(x, y + 3, C.water[(i + 40 - f) % 8 > 4 ? 4 : 2]).v_(x, y + 5, 2, C.wood[3]).set(x, y + 7, C.wood[1]);
    }
    for (const x of [5, 19]) {
      const y = G2 - 38 + (x - 2 >> 1);
      p.rect(x, y, 2, G2 - 12 - y, C.wood[3]).v_(x + 1, y, G2 - 12 - y, C.wood[1]).line(x, y + 2, x + 8, G2 - 14, C.wood[2]);
    }
    p.oval(36, G2 - 17, 11, 11, (u, v) => u * u + v * v > 0.62 ? C.wood[u + v < -0.3 ? 4 : u + v > 0.6 ? 1 : 3] : C.wood[0]);
    wheel(p, 36, G2 - 17, 9, f * 0.196);
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785 + f * 0.196;
      p.rect(Math.round(35 + Math.cos(a) * 11), Math.round(G2 - 18 + Math.sin(a) * 11), 3, 3, C.wood[3]).set(Math.round(35 + Math.cos(a) * 11), Math.round(G2 - 18 + Math.sin(a) * 11), C.wood[5]);
    }
    p.v_(35, G2 - 31, 6, C.water[4]).v_(36, G2 - 29, 4, C.water[5]);
    p.rect(2, G2 - 12, 42, 10, C.wood[2]).h_(2, G2 - 12, 42, C.wood[5]).rect(4, G2 - 10, 38, 6, C.water[2]);
    for (let i = 0; i < 6; i++) p.h_(5 + (i * 7 + f) % 34, G2 - 9 + i % 3 * 2, 3, C.water[i % 2 ? 4 : 5]);
    p.h_(2, G2 - 3, 42, C.wood[1]);
    for (const x of [2, 22, 43]) p.v_(x, G2 - 12, 11, C.wood[1]);
    heap(p, 70, G2 - 2, 9, 12, C.snow, 5);
    p.sack(62, G2 - 2, C.sand).stamp(64, G2 - 12, [".aab.", "abbbc"], { a: C.snow[5], b: C.snow[3], c: C.snow[1] });
  } },
  // red rock, a tall timber headframe with a great turning wheel, rust ore
  ironmine: { up: MH + 8, frames: 8, fps: 8, draw(p, f) {
    const g2 = MH + 8 + 64;
    p.patch(40, g2 - 17, 34, 16, C.soil, 2).floor();
    const top = crag(p, [[1, g2 - 22], [5, g2 - 50], [11, g2 - 56], [18, g2 - 38], [32, g2 - 34], [44, g2 - 46], [60, g2 - 66], [70, g2 - 54], [78, g2 - 22]], g2 - 17, C.brick, 31);
    moss(p, top, 4, 76, 12);
    for (const [y0, x0, x1] of [[g2 - 38, 4, 30], [g2 - 30, 50, 76]]) for (let x = x0; x < x1; x++) {
      const y = y0 + Math.round(Math.sin(x * 0.3) * 2 + x * 0.12);
      p.set(x, y, C.autumn[4]).set(x, y + 1, C.autumn[2]);
    }
    p.wall("plank", 50, g2 - 36, 26, 20);
    p.door(58, g2 - 29, 9, 13, C.wood);
    p.window(69, g2 - 30, 4, 5);
    p.roof(47, g2 - 52, 32, 18, C.slate, "slate", 6).eave(50, g2 - 34, 26, 2);
    adit(p, 24, g2 - 17, 11, 22);
    rails(p, 24, g2 - 17, g2 - 1);
    headframe(p, 24, g2 - 39, 32, 13, f * 0.098);
    p.line(31, g2 - 74, 62, g2 - 46, C.metal[1]).v_(19, g2 - 71, 32, C.metal[1]);
    lamp(p, 43, g2 - 36, f >> 1);
    cart(p, 19, g2 - 3 - [0, 0, 1, 2, 3, 2, 1, 0][f], C.brick);
    heap(p, 65, g2 - 1, 12, 14, C.brick, 12);
    heap(p, 49, g2 - 2, 6, 7, C.brick, 4);
    p.crate(3, g2 - 2, 9).barrel(5, g2 - 11);
    p.stamp(72, g2 - 17, [".mm.", "mmmm", ".w..", ".w..", ".w..", ".w..", ".w.."], { m: C.metal[3], w: C.wood[4] });
  } },
  // black seams in grey shale, a brick engine house with a smoking stack and a beam that nods
  coalmine: { up: MH + 6, frames: 8, fps: 6, draw(p, f) {
    const g2 = MH + 6 + 64;
    p.patch(40, g2 - 17, 34, 16, C.soil, 1).floor();
    const top = crag(p, [[1, g2 - 24], [6, g2 - 56], [14, g2 - 70], [22, g2 - 62], [32, g2 - 46], [46, g2 - 50], [60, g2 - 30]], g2 - 18, C.stone, 41);
    moss(p, top, 6, 52, 15);
    for (const [y0, x0, x1, th] of [[g2 - 52, 5, 36, 4], [g2 - 34, 3, 52, 3]]) for (let x = x0; x < x1; x++) {
      const y = y0 + Math.round(Math.sin(x * 0.21) * 2 + (x - x0) * 0.1);
      p.v_(x, y, th, C.coal[1]).set(x, y, C.coal[3]).set(x, y + 1, x % 7 < 2 ? C.coal[5] : C.coal[1]);
    }
    p.wall("brick", 49, g2 - 46, 27, 30);
    p.arch(58, g2 - 30, 9, 14, C.coal[0]);
    p.window(53, g2 - 40, 5, 6).window(67, g2 - 40, 5, 6);
    p.chimney(68, 14, 7, g2 - 68);
    p.gable(62, g2 - 62, 16, 13, 5, C.slate, "slate");
    p.pediment(62, g2 - 57, 13, 11, "brick");
    p.oval(62, g2 - 51, 3, 3, C.stone[5]).oval(62, g2 - 51, 2, 2, C.coal[1]).set(62, g2 - 51, C.fire[4]).glow(61, g2 - 52, 3, 3, C.fire[4]);
    adit(p, 24, g2 - 18);
    rails(p, 24, g2 - 18, g2 - 1);
    const b = [-3, -2, 0, 2, 3, 2, 0, -2][f];
    p.rect(44, g2 - 58, 4, 42, C.wood[2]).v_(44, g2 - 58, 42, C.wood[4]).v_(47, g2 - 58, 42, C.wood[0]);
    for (let k = 0; k < 6; k++) p.line(34, g2 - 60 + b + k, 56, g2 - 60 - b + k, C.wood[[5, 4, 3, 3, 2, 1][k]]);
    p.stamp(31, g2 - 62 + b, ["..mmm", ".mMMm", "mMMnn", "mMnnn", "mMnnn", ".nnnn", ".nnnn", "..nnn"], { m: C.metal[4], M: C.metal[3], n: C.metal[2] }).rect(54, g2 - 61 - b, 4, 8, C.metal[2]).h_(54, g2 - 61 - b, 4, C.metal[4]);
    p.rect(44, g2 - 59, 4, 3, C.metal[1]).set(45, g2 - 58, C.metal[5]).v_(33, g2 - 54 + b, 15 - b, C.metal[4]).v_(34, g2 - 54 + b, 15 - b, C.metal[2]).rect(31, g2 - 40, 6, 5, C.metal[2]).h_(31, g2 - 40, 6, C.metal[4]);
    lamp(p, 9, g2 - 44, f >> 1);
    heap(p, 66, g2 - 1, 12, 13, C.coal, 7);
    heap(p, 49, g2 - 2, 8, 9, C.coal, 14);
    cart(p, 19, g2 - 3, C.coal);
    p.sack(5, g2 - 3, C.stone).sack(12, g2 - 2, C.stone);
    p.stamp(73, g2 - 12, [".m..", "mmm.", ".w..", ".w..", ".w.."], { m: C.metal[4], w: C.wood[4] });
  } }
};

// ../kindlemark-site-full/src/sprites/make.js
var W = C.wood;
var S = C.stone;
var M = C.metal;
var F2 = C.fire;
var shop = (up, frames, fps, paint) => ({ up, frames, fps, outline: false, draw(p, f, o) {
  const fx = [];
  paint(p, f, (g2) => fx.push(g2), o);
  p.outline();
  for (const g2 of fx) g2();
} });
function tower(p, cx, base, h, half, r, course = 4) {
  for (let j = 0; j < h; j++) {
    const w = Math.round(half(j / Math.max(1, h - 1))), y = base - j, row = Math.floor(j / course);
    for (let x = -w; x <= w; x++) {
      const u = x / (w + 0.5);
      let t2 = u < -0.78 ? 2 : u < -0.5 ? 4 : u < -0.22 ? 5 : u < 0.2 ? 3 : u < 0.62 ? 2 : 1;
      if (course > 1) {
        if (j % course === course - 1) t2 -= 1;
        else if ((x + row * 3 + 60) % 7 === 0) t2 -= 1;
        else if (hash((x + row * 3 + 60) / 7 | 0, row, p.seed) > 0.8) t2 += u > 0.2 ? 1 : -1;
      }
      p.set(cx + x, y, r[Math.max(0, Math.min(5, t2))]);
    }
  }
}
var band = (p, cx, y, w, r) => {
  for (let x = -w; x <= w; x++) {
    const u = x / (w + 0.5), t2 = u < -0.55 ? 4 : u < -0.15 ? 5 : u < 0.35 ? 3 : 1, d = Math.round((1 - u * u) * 1.2);
    p.set(cx + x, y + d, r[t2]).set(cx + x, y + 1 + d, r[Math.max(0, t2 - 1)]);
  }
};
var post = (p, x, y, h) => p.v_(x, y, h, W[4]).v_(x + 1, y, h, W[3]).v_(x + 2, y, h, W[1]);
var beam = (p, x, y, w) => p.h_(x, y, w, W[4]).h_(x, y + 1, w, W[2]).h_(x, y + 2, w, W[0]);
function mouth(p, x, y, w, h, f) {
  p.arch(x, y, w, h, F2[0]);
  for (let i = 0; i < w; i++) {
    const e = Math.min(i, w - 1 - i), t2 = Math.min(h - 1, 2 + Math.floor(hash(i >> 1, f, 11) * (h * 0.55)) + Math.min(3, e));
    for (let j = 0; j < t2; j++) {
      const q = j / h + (e < 2 ? 0.3 : 0);
      const c = F2[q < 0.18 ? 5 : q < 0.34 ? 4 : q < 0.52 ? 3 : q < 0.72 ? 2 : 1];
      p.set(x + i, y + h - 1 - j, c);
      p.glow(x + i, y + h - 1 - j, 1, 1, c);
    }
  }
}
function sparks(p, x, y, f, spread = 9, n = 7) {
  for (let i = 0; i < n; i++) {
    const a = -0.3 - hash(i, f, 3) * 2.5, d = 2 + hash(i, f, 4) * spread, X = x + Math.cos(a) * d | 0, Y = y + Math.sin(a) * d * 0.8 | 0, c = F2[i % 3 === 0 ? 5 : 4];
    p.set(X, Y, c).set(X - Math.sign(X - x), Y + 1, F2[2]);
    p.glow(X, Y, 1, 1, c);
  }
}
function heap2(p, cx, y, rx, h, r, lo = 1) {
  for (let j = 0; j < h; j++) {
    const w = Math.round(rx * Math.sqrt((j + 0.6) / h));
    for (let x = -w; x <= w; x++) {
      const n = hash(cx + x + (j >> 1) >> 1, j + (x & 1) >> 1, 9), u = x / rx;
      p.set(cx + x, y - h + 1 + j, r[Math.max(0, Math.min(5, lo + (u < -0.2 ? 2 : u < 0.4 ? 1 : 0) + (n > 0.72 ? 2 : n < 0.25 ? -1 : 0)))]);
    }
  }
}
var ingots = (p, x, y, r, n = 3) => {
  for (let k = 0; k < n; k++) for (let i = 0; i < n - k; i++) {
    const X = x + i * 7 + k * 3, Y = y - 4 - k * 3;
    p.h_(X + 1, Y, 4, r[5]).h_(X, Y + 1, 6, r[4]).h_(X, Y + 2, 6, r[2]).set(X + 5, Y + 1, r[2]).set(X + 5, Y + 2, r[1]);
  }
};
function smith(p, x, y, f, shirt = C.red, flip = false) {
  const up = f % 4 < 2;
  p.stamp(x, y - 13, ["..hhh..", ".hhhhh.", ".hsses.", "..sss..", ".rrrrr.", "rrraarr", "rraaaRr", "s.aaa.s", "..aaa..", "..aaa..", "..p.p..", "..p.p..", ".bb.bb."], { h: W[1], s: C.skin[4], e: W[0], r: shirt[3], R: shirt[2], a: W[3], p: C.blue[2], b: C.coal[1] }, flip);
  const d = flip ? -1 : 1, hx = x + 3 + 3 * d;
  if (up) {
    p.line(hx, y - 7, hx + 3 * d, y - 12, C.skin[3]).line(hx + 3 * d, y - 12, hx + 4 * d, y - 15, W[4]).rect(hx + 4 * d - 2, y - 18, 5, 3, M[3]).h_(hx + 4 * d - 2, y - 18, 5, M[5]);
  } else {
    p.line(hx, y - 7, hx + 3 * d, y - 6, C.skin[3]).line(hx + 3 * d, y - 6, hx + 6 * d, y - 6, W[4]).rect(hx + 6 * d - 1, y - 8, 3, 5, M[3]).v_(hx + 6 * d - 1, y - 8, 5, M[5]);
  }
}
var anvil = (p, x, y) => p.stamp(x, y - 8, ["hhhhhhhhhhh.", ".mmmmmmmmmkk", "...kmmmmkk..", "....kmmk....", "...kmmmmk...", "...kkkkkk...", "..wwwwwwww..", "..WWWWWWWW.."], { h: M[5], m: M[2], k: M[1], w: W[3], W: W[1] });
function wheel2(p, cx, cy, r, f, frames, n, rim, spoke, paddle) {
  const a0 = f / frames * (6.283 / n);
  for (let i = 0; i < n; i++) {
    const a = a0 + i * 6.283 / n, c = Math.cos(a), s2 = Math.sin(a);
    p.line(cx, cy, cx + Math.round(c * (r - 1)), cy + Math.round(s2 * (r - 1)), spoke[3]).line(cx + 1, cy + 1, cx + 1 + Math.round(c * (r - 2)), cy + 1 + Math.round(s2 * (r - 2)), spoke[1]);
    if (paddle) {
      const X = cx + c * (r + 1), Y = cy + s2 * (r + 1);
      p.line(Math.round(X - s2 * 2), Math.round(Y + c * 2), Math.round(X + s2 * 2), Math.round(Y - c * 2), spoke[4]).line(Math.round(X - s2 * 2 + c * 2), Math.round(Y + c * 2 + s2 * 2), Math.round(X + c * 2), Math.round(Y + s2 * 2), spoke[2]);
    }
  }
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) {
    const d = Math.sqrt(x * x + y * y);
    if (d <= r + 0.3 && d > r - 2.6) p.set(cx + x, cy + y, rim[d > r - 0.9 ? x + y < -r * 0.4 ? 3 : 1 : x + y < 0 ? 5 : 3]);
  }
  p.oval(cx, cy, 2.5, 2.5, rim[2]).set(cx - 1, cy - 1, rim[5]).set(cx, cy, rim[1]);
}
function gear(p, cx, cy, r, teeth, a0, ramp) {
  for (let y = -r - 3; y <= r + 3; y++) for (let x = -r - 3; x <= r + 3; x++) {
    const d = Math.hypot(x, y), a = Math.atan2(y, x) - a0, tooth = (a * teeth / 6.283 % 1 + 1) % 1 < 0.5, out = r + (tooth ? 3 : 0);
    if (d > out + 0.2) continue;
    const lit4 = -(x + y) / (d + 0.1);
    let t2 = d > r - 1.5 ? lit4 > 0.5 ? 5 : lit4 > -0.4 ? 3 : 1 : d > r * 0.72 ? lit4 > 0 ? 4 : 2 : d > r * 0.55 ? lit4 > 0 ? 1 : 3 : null;
    if (t2 === null) {
      const q = (a * 5 / 6.283 % 1 + 1) % 1;
      if (d > r * 0.26 && (q > 0.34 || r < 8)) {
        if (r >= 8) t2 = 0;
        else t2 = 2;
      } else t2 = d > r * 0.16 ? lit4 > 0 ? 4 : 2 : 1;
    }
    p.set(cx + x, cy + y, ramp[t2]);
  }
}
function saw(p, x, y, w, h, n, r) {
  const tw = w / n;
  for (let k = 0; k < n; k++) {
    const x0 = Math.round(x + k * tw), x1 = Math.round(x + (k + 1) * tw);
    for (let X = x0; X < x1; X++) {
      const t2 = (X - x0) / (x1 - x0 - 1), top = Math.round(y + h - 5 - (1 - t2) * (h - 5));
      for (let Y = top; Y < y + h; Y++) p.set(X, Y, r[Y === top ? 5 : Y === top + 1 ? 4 : (Y - top) % 4 === 3 ? 1 : X - x0 < 6 ? 2 : 3]);
    }
    p.rect(x0, y + 1, 5, h - 2, C.blue[2]).v_(x0, y + 1, h - 2, M[5]).v_(x0 + 4, y + 1, h - 2, M[1]).h_(x0, y + h >> 0, 5, M[3]);
    for (let Y = y + 2; Y < y + h - 2; Y += 5) p.h_(x0 + 1, Y, 3, C.blue[4]).h_(x0 + 1, Y + 4, 3, M[2]);
    p.glow(x0 + 1, y + 3, 3, h - 7, F2[4]);
  }
  p.h_(x, y + h, w, r[1]);
}
var rivets = (p, x, y, w, step3 = 4) => {
  for (let i = 1; i < w; i += step3) p.set(x + i, y, M[5]).set(x + i + 1, y, M[1]);
};
function pot2(p, x, y, r, big) {
  if (big) p.stamp(x, y - 9, ["..kkkk..", "...ab...", "..aabc..", ".aaabbc.", "aaabbbcc", "gggggggg", "abbbbbcc", ".abbbcc.", "..cccc.."], { a: r[4], b: r[3], c: r[2], k: r[5], g: C.sand[4] });
  else p.stamp(x, y - 5, [".kk.", "kabk", "aabc", "abbc", ".cc."], { a: r[4], b: r[3], c: r[2], k: r[5] });
}
var make_default = {
  toolmaker: shop(34, 4, 8, (p, f, fx) => {
    const u = 34, b = u + 32;
    p.patch(24, b - 7, 20, 11, C.soil, 3).floor();
    p.wall("plaster", 12, b - 27, 26, 18, C.sand);
    p.h_(12, b - 10, 26, W[1]);
    p.stamp(15, b - 23, ["mmm", "mMm", ".w.", ".w.", ".w.", ".w.", ".w."], { m: S[3], M: S[1], w: W[2] }).stamp(21, b - 23, [".w.", ".w.", ".w.", ".w.", "mmm", "MmM", ".M."], { m: S[3], M: S[1], w: W[2] }).stamp(27, b - 23, ["m....m", ".mmmm.", "..ww..", "..ww..", "..ww..", "..ww.."], { m: S[2], w: W[2] });
    post(p, 9, b - 28, 27);
    post(p, 38, b - 28, 27);
    p.roof(6, b - 41, 38, 14, C.autumn, "plank", 5).eave(12, b - 27, 26, 2);
    for (let x = 8; x < 42; x += 5) p.rect(x, b - 28, 3, 2 + x % 2, C.autumn[2]).set(x + 1, b - 27, C.autumn[4]);
    p.rect(20, b - 62, 4, 27, W[3]).v_(20, b - 62, 27, W[5]).v_(23, b - 62, 27, W[1]);
    p.stamp(9, b - 63, ["aa..............", "abaa...........", "abbbaaaaaaaaaa..", "abbbbbbbbbbbbbaa", "abbbbbbbbbbbbbbc", "aabbbdbbbbbbbbbc", "abbbbbbdbbbbbbcc", "abbbbdbbbbbbbcc.", "abbbdddcccccc...", "abbdc...........", "adc.............", "cc.............."], { a: S[5], b: S[4], d: S[3], c: S[1] });
    p.line(18, b - 62, 25, b - 54, W[5]).line(18, b - 54, 25, b - 62, W[1]).line(19, b - 54, 26, b - 62, W[3]);
    p.stamp(20, b - 15, [".hhhh.", "hhhhhh", "hssss.", ".sess.", ".rrrr.", "rrrrss", "rRrrss", ".bbbb.", ".bb.bb", ".kk.kk"], { h: C.coal[3], s: C.skin[4], e: W[0], r: C.teal[3], R: C.teal[2], b: W[2], k: W[1] });
    const gx = 34, gy = b - 6;
    p.line(gx - 6, b + 1, gx, gy, W[3]).line(gx + 6, b + 1, gx, gy, W[1]);
    p.oval(gx, gy, 7, 7, S[2]).oval(gx - 0.5, gy - 0.5, 5.6, 5.6, S[4]).oval(gx - 1, gy - 1, 3, 3, S[3]);
    for (let i = 0; i < 3; i++) {
      const a = f / 4 * 2.094 + i * 2.094;
      p.rect(gx + Math.round(Math.cos(a) * 4), gy + Math.round(Math.sin(a) * 4), 2, 1, S[1]);
    }
    p.oval(gx, gy, 1.5, 1.5, W[1]);
    heap2(p, 11, b + 1, 7, 7, S, 2);
    p.stamp(6, b - 12, [".aa", "aab", "abb", "bb."], { a: S[5], b: S[3] });
    fx(() => sparks(p, gx - 6, gy - 5, f, 7, 6));
  }),
  sawmill: shop(34, 4, 10, (p, f, fx) => {
    const u = 34, b = u + 64;
    p.patch(40, b - 17, 36, 18, C.soil, 3).floor();
    p.wall("plank", 12, u + 16, 44, 30);
    p.shade(12, u + 16, 44, 30, 2);
    p.stamp(16, u + 24, ["mmmmmmmmmm", "mMmMmMmMmM", "ww......ww"], { m: M[3], M: M[1], w: W[4] });
    for (const x of [9, 55]) post(p, x, u + 16, 34);
    beam(p, 9, u + 16, 49);
    p.roof(5, u - 22, 58, 38, C.teal, "plank", 9).eave(12, u + 19, 43, 2);
    p.pediment(34, u - 4, 14, 12, "plank").gable(34, u - 18, 16, 14, 11, C.teal, "plank");
    p.oval(34, u - 2, 4, 4, W[0]);
    wheel2(p, 34, u - 2, 3, 0, 1, 4, M, M);
    const cx = 33, cy = u + 39;
    gear(p, cx, cy, 13, 14, f / 4 * 0.449, [M[0], M[1], M[3], M[4], M[4], M[5]]);
    p.oval(cx, cy, 10, 10, (x, y) => M[x + y < -0.5 ? 5 : x + y < 0.3 ? 4 : 3]);
    for (let i = 0; i < 2; i++) {
      const a = f / 4 * 1.571 + i * 3.14;
      for (let k = 4; k < 10; k++) p.set(cx + Math.round(Math.cos(a + k * 0.07) * k), cy + Math.round(Math.sin(a + k * 0.07) * k), M[i ? 2 : 5]);
    }
    p.oval(cx, cy, 3, 3, M[1]).set(cx - 1, cy - 1, M[5]);
    p.rect(10, u + 46, 46, 3, W[5]).rect(10, u + 49, 46, 3, W[2]);
    for (const x of [12, 30, 49]) p.rect(x, u + 52, 4, 8, W[2]).v_(x, u + 52, 8, W[4]);
    p.rect(9, u + 39, 19, 7, W[2]).h_(9, u + 39, 19, W[4]).h_(9, u + 40, 19, W[3]).h_(9, u + 45, 19, W[1]);
    for (let x = 12; x < 27; x += 5) p.h_(x, u + 42, 3, W[1]);
    p.rect(7, u + 39, 3, 7, W[5]).v_(8, u + 41, 3, W[3]);
    for (let k = 0; k < 6; k++) {
      const y = b - 5 - k * 4, x = 58 + k % 2;
      p.h_(x, y, 17, C.sand[4]).h_(x, y + 1, 17, C.sand[3]).h_(x, y + 2, 17, C.sand[1]).rect(x + 16, y, 3, 3, W[5]).set(x + 17, y + 1, W[3]);
    }
    p.v_(63, b - 26, 26, W[2]).v_(70, b - 26, 26, W[2]);
    p.lantern(56, u + 38);
    p.logs(9, b + 1, 3);
    heap2(p, 37, b, 8, 7, C.sand, 1);
    p.stamp(46, b - 9, ["...mm..", "..mMMm.", "..mM...", ".ww....", "kkkkkkk", "kWWWWWk", ".kkkkk."], { m: M[4], M: M[2], w: W[5], k: W[1], W: W[3] });
    fx(() => {
      for (let i = 0; i < 10; i++) {
        const a = hash(i, f, 2);
        p.set(cx - 8 - a * 8 + i % 3, cy + 3 + hash(i, f, 5) * 16, C.sand[i % 2 ? 4 : 5]);
      }
    });
  }),
  potter: shop(42, 4, 7, (p, f, fx) => {
    const u = 42, b = u + 32;
    p.patch(24, b - 7, 20, 10, C.soil, 3).floor();
    const half = (t2) => t2 < 0.14 ? 12 : t2 < 0.55 ? 12 + 2 * Math.sin((t2 - 0.14) / 0.41 * 3.14) : t2 < 0.76 ? 12 - (t2 - 0.55) / 0.21 * 8 : 4.5;
    tower(p, 20, b - 3, 58, half, C.brick, 4);
    band(p, 20, b - 12, 13, M);
    band(p, 20, b - 36, 11, M);
    p.rect(14, b - 62, 13, 3, C.brick[4]).h_(14, b - 60, 13, C.brick[1]).h_(16, b - 63, 9, C.coal[0]);
    p.smoke.push([20, b - 65]);
    p.rect(12, b - 17, 17, 16, S[2]).h_(12, b - 17, 17, S[4]);
    mouth(p, 16, b - 14, 9, 13, f);
    post(p, 31, b - 27, 27);
    post(p, 43, b - 27, 27);
    for (const y of [b - 19, b - 9]) beam(p, 31, y, 15);
    pot2(p, 33, b - 19, C.teal);
    pot2(p, 38, b - 19, C.brick);
    pot2(p, 43, b - 19, C.blue);
    pot2(p, 34, b - 9, C.brick);
    pot2(p, 40, b - 9, C.sand);
    p.roof(29, b - 34, 18, 7, C.wood, "plank", 2);
    pot2(p, 33, b + 1, C.brick, 1);
    pot2(p, 41, b + 2, C.teal, 1);
    heap2(p, 7, b + 2, 5, 5, C.brick, 1);
    p.logs(11, b + 2, 2);
    fx(() => {
      for (let i = 0; i < 4; i++) {
        const y = b - 16 - (f + i * 2) % 6 * 1.5;
        if (i < 2) p.set(18 + i * 4 + f % 2, y, F2[4]);
      }
    });
  }),
  charcoal: shop(30, 4, 5, (p, f, fx) => {
    const u = 30, b = u + 32;
    p.patch(24, b - 8, 21, 12, C.coal, 2).floor();
    for (let j = 0; j < 36; j++) {
      const t2 = j / 35, w = Math.round(3 + 15 * Math.pow(t2, 0.72));
      for (let x = -w; x <= w; x++) {
        const q = x / (w + 0.5), n = hash(x + 40 >> 1, j >> 1, 3);
        let k = q < -0.5 ? 3 : q < -0.1 ? 4 : q < 0.4 ? 2 : 1;
        if (n > 0.82) k++;
        if (n < 0.2) k--;
        const turf = hash(x + 40 >> 2, j >> 2, 8) > 0.8 && j > 5;
        p.set(20 + x, b - 35 + j, turf ? C.leaf[Math.max(1, Math.min(4, k))] : C.soil[Math.max(0, k)]);
      }
    }
    for (let i = 0; i < 6; i++) {
      const x = 11 + i * 3, h = [11, 15, 18, 18, 15, 10][i], hot = (f + i * 3) % 4;
      p.rect(x, b - 1 - h, 3, h, W[0]).v_(x, b - h, h - 1, C.fire[hot === 0 ? 3 : 2]).v_(x + 1, b - h + 2, h - 3, C.fire[hot < 2 ? 1 : 0]).set(x + 1, b - 1 - h, C.fire[1]);
      for (let y = b - h + 1; y < b - 1; y += 4) p.rect(x, y + (i + f) % 3, 1, 2, C.fire[4]);
      p.glow(x, b - h, 1, h - 1, C.fire[hot === 0 ? 4 : 3]).glow(x + 1, b - h + 2, 1, h - 3, C.fire[2]);
    }
    for (let i = 0; i < 9; i++) {
      const x = 8 + i * 3, h = [8, 14, 18, 21, 21, 18, 14, 9, 4][i];
      p.rect(x, b - 3 - h, 3, 2, S[2 + i % 2]).h_(x, b - 3 - h, 3, S[4]);
    }
    p.rect(17, b - 39, 7, 4, C.coal[2]).h_(17, b - 39, 7, C.coal[4]).h_(18, b - 38, 5, C.fire[f % 2 ? 2 : 1]);
    p.smoke.push([20, b - 41]);
    heap2(p, 40, b - 4, 6, 9, C.coal, 1);
    heap2(p, 40, b + 2, 6, 4, C.coal, 1);
    p.stamp(31, b - 13, [".hhhh.", "hhhhhh", ".sess.", ".ssss.", ".rrrr.", "srrrRs", "srrrRs", ".bbbb.", ".bb.b.", ".bb.b.", ".kk.kk"], { h: C.coal[3], s: C.skin[3], e: W[0], r: C.red[3], R: C.red[2], b: C.coal[4], k: W[0] });
    p.line(38, b - 19, 27, b + 1, W[5]).line(39, b - 19, 28, b + 1, W[2]).rect(24, b, 6, 2, M[4]);
    for (const [x, y] of [[38, 0], [42, -1], [40, -3]]) p.rect(x, b + y, 2, 1, C.fire[(f + x) % 4 < 2 ? 3 : 1]).glow(x, b + y, 2, 1, C.fire[2]);
    fx(() => {
      for (let i = 0; i < 4; i++) {
        const t2 = (f + i * 1.3) % 4;
        p.set(12 + i * 5, Math.round(b - 22 - t2 * 3), C.fire[4]);
      }
    });
  }),
  brickworks: shop(36, 4, 6, (p, f, fx) => {
    const u = 36, b = u + 64;
    p.patch(40, b - 20, 36, 21, C.soil, 3).floor();
    p.patch(62, b - 8, 14, 9, C.brick, 3).floor();
    tower(p, 53, u + 30, 46, (t2) => 7 - t2 * 2.5, C.brick, 3);
    p.rect(47, u - 18, 13, 3, C.brick[4]).h_(47, u - 16, 13, C.brick[1]).h_(49, u - 19, 9, C.coal[0]);
    band(p, 53, u - 4, 5, M);
    p.smoke.push([53, u - 21]);
    p.wall("brick", 10, u + 22, 38, 25);
    p.v_(10, u + 22, 25, C.brick[4]).v_(47, u + 22, 25, C.brick[0]);
    for (let j = 0; j < 17; j++) {
      const w = Math.round(21 * Math.sqrt(1 - ((16 - j) / 17) ** 2));
      for (let x = -w; x <= w; x++) {
        const n = (x + 40 + (j / 3 | 0) * 3) % 7 === 0 || j % 3 === 2, t2 = x < -w * 0.5 ? 4 : x < w * 0.25 ? 3 : 2;
        p.set(29 + x, u + 6 + j, C.brick[j < 2 ? 5 : n ? t2 - 1 : t2]);
      }
    }
    p.h_(9, u + 22, 40, S[4]).h_(9, u + 23, 40, S[2]);
    p.rect(19, u + 27, 20, 19, S[2]);
    mouth(p, 23, u + 31, 12, 15, f);
    for (const x of [13, 42]) mouth(p, x, u + 37, 4, 7, f + 2);
    post(p, 7, u + 52, 12);
    post(p, 32, u + 52, 12);
    for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) {
      const x = 10 + i * 6 + k * 2, y = b - 4 - k * 4;
      p.rect(x, y, 5, 3, C.sand[2]).h_(x, y, 5, C.sand[4]).h_(x, y + 3, 5, C.sand[0]);
    }
    p.roof(5, u + 47, 32, 7, C.thatch, "thatch", 3);
    for (let k = 0; k < 4; k++) for (let i = 0; i < 3 - (k === 3); i++) {
      const x = 56 + i * 7 + k % 2 * 3, y = b - 6 - k * 4;
      p.rect(x, y, 6, 3, C.brick[3]).h_(x, y, 6, C.brick[5]).set(x + 5, y + 1, C.brick[1]).h_(x, y + 3, 6, C.brick[1]);
    }
    p.rect(62, u + 34, 12, 2, W[5]).h_(62, u + 36, 12, W[1]).v_(63, u + 37, 6, W[2]).v_(72, u + 37, 6, W[1]);
    p.rect(64, u + 31, 7, 3, C.soil[4]).h_(64, u + 31, 7, C.soil[5]);
    p.line(46, b - 2, 52, b - 17, W[4]).stamp(43, b - 4, [".mm.", "mmMm", "mMMm", ".mm."], { m: M[3], M: M[2] });
    heap2(p, 46, b + 2, 7, 4, C.brick, 2);
  }),
  smelter: shop(44, 4, 8, (p, f, fx) => {
    const u = 44, b = u + 64;
    p.patch(40, b - 20, 36, 21, C.soil, 3).floor();
    const cx = 37;
    tower(p, cx, u + 49, 68, (t2) => t2 < 0.1 ? 21 : 19 - t2 * 10, C.stone, 5);
    band(p, cx, u + 2, 14, M);
    band(p, cx, u + 20, 17, M);
    p.rect(cx - 11, u - 24, 23, 6, S[3]).h_(cx - 11, u - 24, 23, S[5]).h_(cx - 11, u - 19, 23, S[1]).h_(cx - 8, u - 25, 17, C.coal[0]);
    p.smoke.push([cx, u - 28]);
    p.rect(cx - 9, u + 27, 19, 22, S[3]).h_(cx - 9, u + 27, 19, S[5]);
    mouth(p, cx - 6, u + 31, 13, 17, f);
    p.rect(cx - 2, u + 49, 5, 6, C.coal[1]).rect(8 + 19, b - 10, 26, 9, S[2]).h_(27, b - 10, 26, S[4]);
    for (let y = u + 48; y < b - 7; y++) {
      const c = F2[(y + f) % 3 === 0 ? 5 : 3];
      p.h_(cx - 1, y, 3, c).set(cx, y, F2[(y + f) % 3 ? 4 : 5]);
      p.glow(cx - 1, y, 3, 1, c);
    }
    for (let i = 0; i < 3; i++) {
      const x = 29 + i * 8, c = F2[[4, 3, 2][(i + f) % 3]];
      p.rect(x, b - 7, 6, 4, c).h_(x, b - 7, 6, F2[5]);
      p.glow(x, b - 7, 6, 4, c);
    }
    p.h_(29, b - 8, 22, F2[3]);
    p.glow(29, b - 8, 22, 1, F2[3]);
    const s2 = [0, 2, 4, 2][f];
    p.stamp(55, u + 40, ["aaaa...", "aaaaaaa"], { a: W[4] });
    for (let x = 0; x < 18; x++) {
      const h = Math.round(x / 17 * (11 - s2)) + 2, X = 53 + x, yb = u + 45;
      p.v_(X, yb - (h >> 1), h, C.autumn[x % 4 < 2 ? 2 : 1]);
      p.set(X, yb - (h >> 1) - 1, W[5]).set(X, yb - (h >> 1) + h, W[2]);
    }
    p.h_(49, u + 45, 5, M[3]).rect(70, u + 37 + (s2 >> 1), 6, 2, W[4]);
    post(p, 62, u + 50, 9);
    heap2(p, 13, u + 50, 8, 10, C.brick, 2);
    for (const [x, y] of [[10, u + 46], [15, u + 43], [13, u + 48]]) p.rect(x, y, 2, 2, C.teal[4]);
    heap2(p, 68, b - 6, 8, 9, C.metal, 2);
    heap2(p, 57, b + 1, 7, 7, C.coal, 1);
    ingots(p, 9, b + 1, C.gold, 3);
    fx(() => sparks(p, cx, u + 47, f, 11, 6));
  }),
  bronzesmith: shop(34, 4, 7, (p, f, fx) => {
    const u = 34, b = u + 64;
    p.patch(40, b - 18, 36, 19, C.soil, 3).floor();
    p.wall("stone", 11, u + 41, 58, 5).wall("timber", 11, u + 17, 58, 25, C.sand);
    p.roof(6, u - 12, 68, 31, C.autumn, "tile", 8).eave(11, u + 19, 58, 2);
    p.chimney(56, u - 24, 9, 22, C.stone);
    p.pediment(27, u - 2, 14, 13, "plaster", C.sand).gable(27, u - 15, 16, 14, 11, C.autumn);
    const shield = (x, y) => {
      p.oval(x, y, 5, 5, C.gold[2]).oval(x - 0.5, y - 0.5, 3.8, 3.8, C.gold[3]).oval(x - 1, y - 1, 2, 2, C.gold[4]).set(x - 2, y - 2, C.gold[5]).set(x, y, C.gold[1]);
    };
    shield(27, u + 4);
    p.rect(14, u + 24, 27, 22, C.coal[1]);
    beam(p, 13, u + 22, 29);
    post(p, 12, u + 22, 27);
    post(p, 40, u + 22, 27);
    p.rect(17, u + 39, 14, 7, C.brick[2]).h_(17, u + 39, 14, C.brick[4]);
    p.flame(24, u + 39, 0.85, f);
    p.window(48, u + 24, 6, 7, { shutters: C.teal });
    p.door(59, u + 30, 8, 16, C.teal);
    p.h_(43, u + 36, 14, W[1]);
    for (const [x, y] of [[44, 37], [50, 37]]) p.stamp(x, u + y, ["..k..", ".aab.", "aabbc", "abbcc", ".ccc."], { k: W[1], a: C.gold[5], b: C.gold[3], c: C.gold[2] });
    anvil(p, 31, b - 4);
    smith(p, 19, b - 2, f, C.teal);
    ingots(p, 52, b + 1, C.gold, 3);
    p.crate(62, b - 7, 9);
    p.stamp(63, b - 21, ["..a..a..", ".aab.aab", "abbw.bbw", ".bcw..cw", "...w...w", "...w...w"], { a: C.gold[5], b: C.gold[3], c: C.gold[2], w: W[4] });
    p.barrel(8, b);
    shield(47, b - 6);
    fx(() => {
      if (f % 4 >= 2) sparks(p, 35, b - 13, f, 9, 8);
    });
  }),
  weaver: shop(32, 4, 5, (p, f, fx) => {
    const u = 32, b = u + 64;
    p.patch(40, b - 17, 36, 18, C.green, 3).floor();
    p.wall("stone", 11, u + 34, 42, 5).wall("timber", 11, u + 13, 42, 22);
    p.roof(7, u - 16, 50, 31, C.blue, "tile", 8).eave(11, u + 15, 42, 2);
    p.chimney(14, u - 24, 7, 15, C.stone);
    p.pediment(36, u - 4, 13, 12, "plaster").gable(36, u - 18, 15, 13, 11, C.blue);
    p.window(33, u + 1, 6, 6);
    p.door(16, u + 23, 9, 16, C.blue);
    p.window(31, u + 21, 14, 9, { flowers: 1 });
    for (let x = 33; x < 44; x += 3) p.v_(x, u + 21, 9, C.sand[4]);
    post(p, 73, u - 2, 47);
    post(p, 50, u + 8, 37);
    p.line(51, u + 9, 73, u + 1, W[2]);
    const cloth = (x, y, w, h, r, ph) => {
      for (let j = 0; j < h; j++) {
        const s2 = Math.round(Math.sin(j * 0.33 + f * 1.571 + ph) * (j / h) * 2);
        for (let i = 0; i < w; i++) {
          let t2 = i < 2 ? 4 : i === 3 || i === w - 1 ? 2 : 3;
          if (j % 11 > 8) t2 = Math.min(5, t2 + 1);
          if (j === h - 1 && i % 2) continue;
          p.set(x + i + s2, y + j, j === h - 5 ? C.gold[4] : r[t2]);
        }
      }
      p.h_(x - 1, y - 1, w + 2, W[5]);
    };
    cloth(54, u + 9, 6, 30, C.red, 0);
    cloth(61, u + 6, 6, 37, C.teal, 2);
    cloth(68, u + 4, 6, 28, C.gold, 4);
    const vat = (x, y, r) => {
      p.oval(x, y - 8, 7, 3, W[5]).oval(x, y - 8, 5.5, 2, r[3]).h_(x - 3, y - 9, 4, r[5]);
      for (let j = 0; j < 8; j++) {
        const w = j > 5 ? 6 : 7;
        for (let i = -w; i <= w; i++) p.set(x + i, y - 6 + j, W[j === 2 || j === 6 ? 1 : i < -3 ? 4 : i < 3 ? 3 : 2]);
      }
    };
    vat(17, b - 2, C.pink);
    vat(33, b + 1, C.blue);
    post(p, 43, b - 22, 22);
    post(p, 66, b - 22, 22);
    beam(p, 43, b - 23, 26);
    for (let x = 47; x < 66; x += 2) p.v_(x, b - 20, 10, C.plaster[x % 4 === 1 ? 4 : 3]);
    for (let j = 0; j < 9; j++) p.h_(46, b - 11 + j, 20, [C.red[3], C.red[3], C.gold[4], C.teal[3], C.teal[2], C.gold[4], C.red[3], C.red[2], W[4]][j]);
    for (let x = 48; x < 65; x += 4) p.set(x, b - 8, C.plaster[5]).set(x + 1, b - 7, C.plaster[5]);
    p.rect(48 + [0, 5, 10, 5][f], b - 13, 5, 2, W[5]);
    p.sack(68, b + 1, C.plaster).sack(72, b - 3, C.plaster);
  }),
  papermill: shop(34, 4, 8, (p, f, fx) => {
    const u = 34, b = u + 64;
    p.patch(40, b - 17, 36, 18, C.grass, 3).floor();
    p.rect(44, b - 13, 34, 13, S[2]).h_(44, b - 13, 34, S[5]);
    p.rect(46, b - 11, 30, 9, C.water[2]);
    for (let x = 46; x < 74; x += 7) p.h_(x + f * 2 % 7, b - 8 + x % 3, 3, C.water[4]);
    p.floor();
    p.wall("stone", 9, u + 14, 41, 34);
    p.roof(5, u - 18, 50, 33, C.red, "tile", 9).eave(9, u + 15, 41, 2);
    p.chimney(36, u - 26, 7, 16, C.brick);
    p.pediment(22, u - 4, 13, 12, "plank").gable(22, u - 17, 15, 13, 11, C.red);
    p.window(19, u + 1, 6, 6);
    p.door(14, u + 31, 9, 17, C.teal);
    p.window(30, u + 23, 7, 8, { flowers: 1 });
    p.rect(65, u - 4, 14, 4, W[3]).h_(65, u - 4, 14, W[5]).h_(66, u - 3, 13, C.water[4]);
    post(p, 74, u, 44);
    wheel2(p, 58, u + 30, 19, f, 4, 8, W, W, true);
    p.oval(58, u + 30, 2, 2, M[4]);
    p.rect(46, b - 9, 26, 4, C.water[2]);
    for (let i = 0; i < 14; i++) p.set(47 + hash(i, f) * 24, b - 10 + hash(i, f, 2) * 4, C.water[i % 2 ? 5 : 4]);
    post(p, 8, b - 19, 19);
    post(p, 39, b - 19, 19);
    p.h_(9, b - 19, 31, W[2]);
    for (let i = 0; i < 3; i++) {
      const x = 12 + i * 9, s2 = (f + i) % 4 === 1 ? 1 : 0;
      p.rect(x, b - 18, 7, 11 - s2, C.plaster[5]).v_(x + 6, b - 18, 11 - s2, C.plaster[3]).h_(x, b - 8 - s2, 7, C.plaster[3]).h_(x + 1, b - 15, 4, C.plaster[3]).h_(x + 1, b - 12, 5, C.plaster[3]).set(x, b - 19, W[5]);
    }
    for (let k = 0; k < 4; k++) p.h_(27, b + 1 - k * 2, 11, C.plaster[5]).h_(27, b + 2 - k * 2, 11, C.plaster[2]);
    p.logs(9, b + 2, 2);
    fx(() => {
      for (let y = u - 1; y < u + 14; y++) {
        const x = 64 - (y - u >> 3);
        p.set(x, y, C.water[(y - f * 2 + 40) % 5 < 2 ? 5 : 4]).set(x + 1, y, C.water[3]);
      }
      for (let i = 0; i < 8; i++) p.set(50 + hash(i, f, 7) * 18, b - 14 - hash(i, f, 8) * 5, C.water[5]);
    });
  }),
  ironworks: shop(60, 4, 8, (p, f, fx) => {
    const u = 60, b = u + 64;
    p.patch(40, b - 20, 36, 21, C.coal, 3).floor();
    tower(p, 60, u + 34, 72, (t2) => 10 - t2 * 4, C.brick, 4);
    band(p, 60, u - 14, 7, M);
    band(p, 60, u + 4, 8, M);
    p.rect(52, u - 41, 17, 5, M[2]).h_(52, u - 41, 17, M[4]).h_(52, u - 37, 17, M[1]);
    p.flame(60, u - 42, 1.1, f);
    p.smoke.push([60, u - 50]);
    p.wall("brick", 9, u + 16, 48, 34, [C.brick[0], C.coal[1], C.coal[2], C.coal[3], C.coal[4], C.coal[5]]);
    p.wall("stone", 9, u + 46, 62, 4);
    for (let y = 0; y < 26; y++) {
      const in_ = Math.round(8 * (1 - y / 25));
      for (let x2 = 5 + in_; x2 < 61 - in_; x2++) p.set(x2, u - 8 + y, M[y === 0 ? 5 : y === 25 ? 0 : x2 % 5 === 0 ? 4 : x2 % 5 === 4 ? 1 : y > 19 ? 2 : x2 < 20 ? 3 : 2]);
    }
    for (const [x2, y] of [[14, u + 3], [44, u + 11], [30, u - 2]]) p.rect(x2, y, 4, 5, C.autumn[2]).set(x2, y, C.autumn[3]).v_(x2 + 1, y + 5, 2, C.autumn[1]);
    p.rect(20, u - 14, 24, 8, M[2]).roof(18, u - 20, 28, 7, C.slate, "slate", 4);
    for (let x2 = 22; x2 < 42; x2 += 5) p.rect(x2, u - 12, 3, 5, F2[2]).set(x2, u - 12, F2[4]).glow(x2, u - 12, 3, 5, F2[3]);
    p.rect(16, u + 23, 30, 27, C.brick[2]);
    for (let x2 = 16; x2 < 46; x2 += 4) p.set(x2, u + 24, C.brick[4]);
    mouth(p, 20, u + 27, 22, 23, f);
    p.rect(20, u + 41, 22, 1, M[1]);
    for (const x2 of [25, 31, 37]) p.v_(x2, u + 36, 14, M[0]);
    p.h_(8, b - 2, 66, M[4]).h_(8, b + 1, 66, M[2]);
    for (let x2 = 9; x2 < 74; x2 += 5) p.v_(x2, b - 1, 2, W[2]);
    const x = 9 + [0, 1, 2, 1][f];
    heap2(p, x + 9, b - 11, 8, 5, C.autumn, 1);
    p.rect(x, b - 11, 19, 7, M[2]).h_(x, b - 11, 19, M[4]).v_(x, b - 11, 7, M[3]).h_(x + 1, b - 5, 17, M[1]);
    rivets(p, x, b - 9, 18);
    for (const wx of [x + 4, x + 14]) p.oval(wx, b - 2, 2.5, 2.5, C.coal[1]).set(wx, b - 2, M[5]);
    heap2(p, 70, u + 49, 8, 12, C.coal, 1);
    ingots(p, 46, b - 6, C.metal, 3);
    fx(() => sparks(p, 31, u + 48, f, 13, 7));
  }),
  ironsmith: shop(34, 4, 7, (p, f, fx) => {
    const u = 34, b = u + 64;
    p.patch(40, b - 18, 36, 19, C.soil, 3).floor();
    p.wall("stone", 10, u + 12, 44, 36);
    p.shade(30, u + 12, 24, 36, 2);
    for (let y = 0; y < 14; y++) {
      const w = 6 + Math.round(y * 0.7);
      p.wall("brick", 22 - w, u + 13 + y, w * 2, 1);
    }
    p.h_(6, u + 27, 32, C.brick[5]).h_(6, u + 28, 32, C.brick[1]);
    p.rect(9, u + 29, 26, 9, C.coal[0]);
    p.flame(17, u + 38, 0.75, f).flame(24, u + 38, 1, f + 1);
    p.wall("brick", 8, u + 38, 28, 10).h_(8, u + 38, 28, S[5]);
    post(p, 52, u + 14, 34);
    p.roof(5, u - 13, 54, 28, C.slate, "slate", 8).eave(10, u + 15, 43, 2);
    p.chimney(17, u - 27, 11, 24, C.brick);
    p.h_(37, u + 20, 14, W[5]);
    for (const x of [39, 44, 48]) p.v_(x, u + 21, 8, M[4]).set(x - 1, u + 28, M[3]).set(x + 1, u + 28, M[3]);
    post(p, 68, u + 8, 40);
    beam(p, 57, u + 8, 17);
    p.rect(58, u + 13, 11, 12, W[4]).h_(58, u + 13, 11, W[5]).h_(58, u + 24, 11, W[2]);
    p.stamp(60, u + 15, [".mmmmm.", "mm...mm", "m.....m", "m.....m", "mm...mm", ".m...m.", "kk...kk"], { m: M[1], k: C.coal[0] });
    anvil(p, 42, b - 5);
    p.h_(44, b - 14, 7, F2[3]).h_(46, b - 14, 3, F2[5]);
    p.glow(44, b - 14, 7, 1, F2[4]);
    smith(p, 58, b - 3, f, C.red, true);
    p.barrel(31, b);
    p.h_(32, b - 8, 4, C.water[4]);
    p.sack(9, b, C.stone);
    heap2(p, 19, b + 1, 7, 6, C.coal, 1);
    p.stamp(69, b - 8, [".mm.....", "m..m.mm.", "m..mm..m", ".mm.m..m", ".....mm."], { m: M[3] });
    fx(() => {
      if (f % 4 >= 2) sparks(p, 47, b - 14, f, 10, 9);
      for (let i = 0; i < 3; i++) p.set(32 + i * 2, b - 11 - (f + i) % 4 * 2, S[5]);
    });
  }),
  glassworks: shop(54, 4, 7, (p, f, fx) => {
    const u = 54, b = u + 64;
    p.patch(40, b - 20, 36, 21, C.sand, 2).floor();
    const half = (t2) => t2 < 0.1 ? 26 : 25 - Math.pow((t2 - 0.1) / 0.9, 0.8) * 19;
    tower(p, 33, u + 52, 98, half, C.brick, 4);
    band(p, 33, u + 14, 22, S);
    band(p, 33, u - 22, 12, S);
    p.rect(26, u - 50, 15, 5, C.brick[4]).h_(26, u - 46, 15, C.brick[1]).h_(28, u - 51, 11, C.coal[0]);
    p.smoke.push([33, u - 53]);
    for (const x of [25, 37]) {
      p.arch(x, u - 4, 5, 9, F2[1]).rect(x + 1, u - 1, 3, 5, F2[3]);
      p.glow(x, u - 2, 5, 7, F2[4]);
    }
    p.rect(18, u + 27, 31, 25, S[2]);
    for (let x = 19; x < 49; x += 6) p.h_(x, u + 28, 4, S[4]);
    mouth(p, 23, u + 31, 21, 21, f);
    const g2 = [0, 1, 2, 1][f];
    smith(p, 8, b - 1, 0, C.teal);
    p.rect(14, b - 21, 8, 7, 0);
    p.line(13, b - 10, 27, b - 13 - g2, M[4]).line(13, b - 9, 27, b - 12 - g2, M[1]);
    p.oval(29, b - 13 - g2, 3 + (g2 > 1), 3, F2[3]).set(28, b - 14 - g2, F2[5]).set(29, b - 14 - g2, F2[4]);
    p.glow(27, b - 16 - g2, 6, 6, F2[4]);
    post(p, 52, u + 24, 40);
    post(p, 74, u + 24, 40);
    p.roof(49, u + 16, 31, 10, C.teal, "plank", 3);
    const bottle = (x, y, r) => p.stamp(x, y - 8, [".k.", ".a.", ".a.", "aab", "wab", "wbb", "abb", "bbb"], { k: W[4], a: r[4], b: r[2], w: C.ice[5] });
    for (const [y, rs] of [[u + 37, [C.ice, C.green, C.blue, C.ice]], [u + 49, [C.blue, C.gold, C.ice, C.green]]]) {
      beam(p, 52, y, 25);
      rs.forEach((r, i) => bottle(56 + i * 5, y, r));
    }
    for (const [x, h] of [[57, 12], [65, 14]]) {
      p.rect(x, b - h, 8, h, W[3]).rect(x + 1, b - h + 1, 6, h - 2, C.ice[2]).line(x + 1, b - h + 6, x + 5, b - h + 2, C.ice[5]).line(x + 1, b - h + 8, x + 6, b - h + 3, C.ice[4]);
    }
    p.crate(43, b + 1, 9);
    heap2(p, 47, b - 7, 4, 4, C.sand, 3);
    fx(() => {
      const s2 = [[58, u + 31], [67, b - 10], [71, u + 43], [63, b - 6]][f];
      p.h_(s2[0] - 1, s2[1], 3, C.ice[5]).v_(s2[0], s2[1] - 1, 3, C.ice[5]);
    });
  }),
  steelmill: shop(80, 4, 7, (p, f, fx) => {
    const u = 80, b = u + 64;
    p.patch(56, b - 20, 52, 21, C.coal, 3).floor();
    for (const [x, h, i] of [[24, 66, 0], [44, 78, 1], [64, 66, 2]]) {
      tower(p, x, u + 16, h, (t2) => 7 - t2 * 2, C.brick, 3);
      for (const k of [6, 14]) band(p, x, u + 16 - h + k, 5, k === 6 ? C.plaster : M);
      p.rect(x - 6, u + 13 - h, 13, 4, M[2]).h_(x - 6, u + 13 - h, 13, M[4]).h_(x - 4, u + 12 - h, 9, C.coal[0]);
      p.smoke.push([x, u + 9 - h]);
      if (i === 1) p.flame(x, u + 12 - h, 0.7, f);
    }
    p.wall("brick", 10, u + 18, 68, 32);
    saw(p, 7, u - 6, 73, 23, 4, C.slate);
    p.h_(9, u + 18, 70, M[3]).h_(9, u + 19, 70, M[1]);
    rivets(p, 10, u + 18, 68);
    for (const x of [14, 28]) {
      p.arch(x, u + 24, 9, 17, F2[1]);
      for (let j = 4; j < 17; j += 4) p.h_(x, u + 24 + j, 9, C.coal[1]);
      p.v_(x + 4, u + 25, 16, C.coal[1]);
      p.rect(x + 1, u + 34, 3, 6, F2[2]).rect(x + 5, u + 29, 3, 4, F2[3]);
      p.glow(x, u + 27, 9, 13, F2[3]);
    }
    p.rect(44, u + 22, 34, 28, C.coal[0]);
    p.rect(44, u + 46, 34, 4, F2[0]);
    post(p, 42, u + 20, 30);
    p.rect(44, u + 22, 60, 4, M[2]).h_(44, u + 22, 60, M[5]).h_(44, u + 25, 60, M[1]);
    for (let x = 47; x < 102; x += 8) p.line(x, u + 25, x + 4, u + 22, M[1]);
    p.rect(100, u + 25, 4, 39, M[2]).v_(100, u + 25, 39, M[4]);
    p.line(57, u + 26, 55, u + 37, M[4]).line(71, u + 26, 74, u + 35, M[3]);
    for (let j = 0; j < 16; j++) {
      const w = j < 9 ? 11 : 11 - Math.round((j - 8) * 0.8), sk = Math.round((j - 8) * 0.2);
      for (let i = -w; i <= w; i++) {
        const q = i / w, t2 = q < -0.75 ? 2 : q < -0.4 ? 5 : q < -0.05 ? 4 : q < 0.45 ? 3 : q < 0.8 ? 2 : 1;
        p.set(64 + i + sk, u + 33 + j - Math.round(i * 0.22), j === 4 || j === 11 ? C.autumn[t2 > 3 ? 3 : 1] : M[t2]);
      }
    }
    for (let i = -11; i <= 11; i++) {
      const y = u + 32 - Math.round(i * 0.22), h = Math.round(2.6 * Math.sqrt(1 - (i / 11.5) ** 2));
      p.v_(62 + i, y - h, h * 2 + 1, M[5]);
      if (h > 0) {
        p.v_(62 + i, y - h + 1, h * 2 - 1, F2[(i + f * 2 + 40) % 7 < 3 ? 5 : 4]);
        p.glow(62 + i, y - h + 1, 1, h * 2 - 1, F2[4]);
      }
    }
    p.oval(63, u + 41, 3, 3, M[1]).oval(62.5, u + 40.5, 1.6, 1.6, M[5]);
    for (let y = u + 33; y < b - 8; y++) {
      const x = 76 + Math.min(4, y - u - 33 >> 1), c = F2[(y - f * 2 + 40) % 6 < 2 ? 5 : 4];
      p.h_(x, y, 2, c).set(x + 2, y, F2[2]);
      p.glow(x, y, 3, 1, c);
    }
    p.rect(68, b - 12, 26, 11, S[2]).h_(68, b - 12, 26, S[4]).rect(71, b - 9, 20, 5, F2[3]).h_(72, b - 9 + f % 2, 17, F2[5]);
    p.glow(71, b - 9, 20, 5, F2[4]);
    for (let k = 0; k < 3; k++) {
      const y = b - 6 - k * 5, x = 10 + k * 3;
      p.rect(x, y, 30, 2, M[4]).h_(x, y, 30, M[5]).rect(x + 2, y + 2, 26, 2, M[1]).h_(x, y + 4, 30, M[3]);
    }
    ingots(p, 46, b + 1, C.metal, 3);
    heap2(p, 101, b + 1, 9, 10, C.coal, 1);
    for (const x of [93]) p.oval(x, u + 40, 7, 7, M[2]).oval(x, u + 40, 5, 5, M[4]).oval(x, u + 40, 3, 3, M[1]);
    p.v_(93, u + 26, 7, M[3]);
    fx(() => {
      sparks(p, 81, b - 11, f, 14, 11);
      sparks(p, 77, u + 33, f + 1, 6, 4);
    });
  }),
  toolworks: shop(34, 4, 6, (p, f, fx) => {
    const u = 34, b = u + 64;
    p.patch(40, b - 18, 36, 19, C.stone, 2).floor();
    p.wall("brick", 9, u + 16, 62, 32);
    p.wall("stone", 9, u + 46, 62, 3);
    p.chimney(60, u - 26, 8, 40, C.brick);
    saw(p, 6, u - 6, 68, 22, 3, C.teal);
    p.rect(9, u + 17, 62, 7, C.plaster[4]).h_(9, u + 17, 62, C.plaster[5]).h_(9, u + 23, 62, C.plaster[2]);
    p.rect(27, u + 12, 27, 13, W[1]).rect(28, u + 13, 25, 11, W[3]).h_(28, u + 13, 25, W[5]);
    p.stamp(31, u + 14, ["mm.mm.............", "mm.mm..........hhh", ".mmm.........hhhhh", "..mmm.......www.hh", "...mmm.....www....", "....mmm...www....."], { m: M[5], h: M[3], w: C.gold[4] });
    p.oval(44, u + 18, 4, 4, C.gold[3]).oval(44, u + 18, 1.5, 1.5, W[1]);
    for (const [x, y] of [[44, u + 13], [44, u + 22], [39, u + 18], [49, u + 18]]) p.rect(x, y, 2, 2, C.gold[4]);
    p.window(13, u + 28, 7, 10);
    p.window(60, u + 28, 7, 10);
    p.rect(24, u + 25, 32, 24, C.brick[0]).rect(32, u + 39, 16, 7, C.brick[1]).glow(32, u + 40, 16, 5, F2[2]).h_(23, u + 24, 34, S[5]).v_(23, u + 25, 24, S[4]).v_(56, u + 25, 24, S[2]);
    const d = [0, 3, 7, 1][f];
    p.rect(29, u + 27, 3, 22, M[3]).v_(29, u + 27, 22, M[5]).rect(48, u + 27, 3, 22, M[2]).v_(48, u + 27, 22, M[4]);
    p.rect(29, u + 26, 22, 4, M[3]).h_(29, u + 26, 22, M[5]);
    p.rect(38, u + 30, 4, 2 + d, M[5]);
    p.rect(33, u + 31 + d, 14, 7, M[2]).h_(33, u + 31 + d, 14, M[4]).h_(33, u + 37 + d, 14, M[0]);
    rivets(p, 33, u + 34 + d, 13);
    p.rect(33, u + 46, 14, 4, M[1]).h_(33, u + 46, 14, M[3]);
    p.h_(36, u + 45, 8, F2[d > 5 ? 5 : 3]);
    p.glow(36, u + 45, 8, 1, F2[4]);
    p.crate(9, b + 1, 13);
    p.stamp(9, b - 22, [".mm....mm..m.", "mmmm...mm.mmm", "mm.....mm..m.", ".w..mm.w...w.", ".w.mm..w...w.", ".w..w..w...w.", ".w..w..w...w.", "....w........"], { m: M[4], w: W[4] });
    p.crate(58, b, 14);
    p.stamp(59, b - 20, ["mm..mmm..mmm", "mMmm.m..mmMm", ".w...m...w..", ".w...w...w..", ".w...w...w..", ".w...w...w.."], { m: M[4], M: M[2], w: C.red[3] });
    p.barrel(25, b + 1);
    wheel2(p, 46, b - 6, 7, f, 4, 4, M, M);
    ingots(p, 31, b + 2, C.metal, 2);
    fx(() => {
      if (f === 2) sparks(p, 40, u + 45, 2, 12, 12);
      if (f === 3) sparks(p, 40, u + 45, 7, 8, 5);
    });
  }),
  engineworks: shop(50, 4, 7, (p, f, fx) => {
    const u = 50, b = u + 64;
    p.patch(56, b - 20, 52, 21, C.stone, 2).floor();
    for (const [x, w] of [[8, 34], [76, 34]]) {
      p.wall("brick", x + 1, u + 18, w - 2, 30).wall("stone", x + 1, u + 44, w - 2, 5);
      p.roof(x, u - 6, w, 25, C.teal, "tile", 4).eave(x + 1, u + 19, w - 2, 2);
    }
    p.chimney(14, u - 28, 9, 24, C.brick);
    p.chimney(94, u - 22, 8, 20, C.brick);
    p.wall("brick", 38, u + 2, 44, 46).wall("stone", 38, u + 44, 44, 5);
    p.v_(38, u + 2, 47, C.brick[5]).v_(81, u + 2, 47, C.brick[1]);
    p.pediment(60, u - 14, 24, 17, "brick").gable(60, u - 31, 28, 19, 12, C.teal);
    p.oval(60, u - 3, 5, 5, C.plaster[4]).line(60, u - 3, 60, u - 7, INK).line(60, u - 3, 63, u - 3, INK);
    for (const x of [14, 28, 86, 100]) {
      p.arch(x - 1, u + 24, 7, 16, C.blue[1]).v_(x + 2, u + 25, 15, W[2]).h_(x - 1, u + 31, 7, W[2]).set(x, u + 28, C.blue[4]);
      p.glow(x - 1, u + 27, 7, 13, F2[3]);
      p.h_(x - 2, u + 40, 9, S[4]);
    }
    const a = f / 4 * (6.283 / 14);
    p.oval(60, u + 23, 22, 22, C.brick[1]);
    gear(p, 57, u + 23, 17, 14, a, C.gold);
    gear(p, 78, u + 38, 7, 7, -a * 2 + 0.25, M);
    gear(p, 41, u + 41, 5, 6, -a * 2.3, C.autumn);
    p.h_(8, b + 1, 62, M[4]).h_(8, b + 2, 62, M[1]);
    for (let j = 0; j < 15; j++) {
      const t2 = [1, 3, 4, 5, 5, 4, 3, 3, 3, 2, 2, 2, 1, 1, 0][j];
      p.h_(17 + (j === 0 || j === 14 ? 2 : 0), b - 22 + j, 30 - (j === 0 || j === 14 ? 4 : 0), C.teal[t2]);
    }
    for (const x of [21, 32, 43]) p.v_(x, b - 22, 15, C.gold[3]).v_(x + 1, b - 22, 15, C.gold[1]);
    p.rect(22, b - 29, 5, 7, M[2]).v_(22, b - 29, 7, M[4]).h_(21, b - 30, 7, C.gold[4]);
    p.smoke.push([24, b - 33]);
    p.oval(35, b - 23, 4, 3, C.gold[3]).set(33, b - 25, C.gold[5]);
    const pi = [0, 2, 4, 2][f];
    p.rect(47, b - 17, 8, 7, M[3]).h_(47, b - 17, 8, M[5]);
    p.h_(55, b - 14, 4 + pi, M[4]).h_(55, b - 13, 4 + pi, M[2]);
    wheel2(p, 22, b - 6, 6, f, 4, 5, M, M);
    wheel2(p, 62, b - 10, 10, f, 4, 6, [C.red[0], C.red[1], C.red[2], C.red[3], C.red[4], C.red[5]], M);
    p.line(59 + pi, b - 14, 62 + [0, 4, 0, -4][f], b - 10 + [-4, 0, 4, 0][f], M[5]);
    wheel2(p, 39, b - 6, 6, f, 4, 5, M, M);
    p.rect(104, u + 12, 3, 52, W[3]).v_(104, u + 12, 52, W[5]).v_(106, u + 12, 52, W[1]);
    beam(p, 82, u + 12, 25);
    p.brace(96, u + 15, 8, 12, -1);
    p.v_(87, u + 15, 22 + (f > 1), M[4]);
    gear(p, 87, u + 44 + (f > 1), 6, 8, 0.2, C.gold);
    p.crate(76, b + 1, 12).barrel(91, b + 1);
    ingots(p, 95, b - 6, C.gold, 2);
    heap2(p, 8 + 4, b - 2, 4, 5, C.coal, 1);
    fx(() => sparks(p, 72, u + 34, f, 7, 4));
  }),
  wireworks: shop(36, 4, 8, (p, f, fx) => {
    const u = 36, b = u + 64;
    p.patch(40, b - 18, 36, 19, C.soil, 3).floor();
    p.wall("stone", 11, u + 40, 44, 6).wall("plaster", 11, u + 15, 44, 26, C.sand);
    for (const x of [11, 53]) p.wall("brick", x - 1, u + 15, 4, 31);
    p.roof(6, u - 14, 54, 31, C.green, "tile", 8).eave(11, u + 17, 44, 2);
    p.chimney(14, u - 24, 8, 18, C.brick);
    p.rect(19, u - 4, 26, 11, C.plaster[4]).h_(19, u - 4, 26, C.plaster[5]).h_(19, u + 6, 26, C.plaster[1]);
    for (let i = 0; i < 4; i++) p.oval(24 + i * 5, u + 1, 3, 3, C.autumn[3]).set(24 + i * 5, u + 1, C.coal[1]).set(23 + i * 5, u - 1, C.autumn[5]);
    p.door(15, u + 29, 9, 17, C.teal);
    p.window(28, u + 24, 7, 9);
    p.window(41, u + 24, 7, 9);
    post(p, 68, u - 26, 72);
    for (const y of [u - 23, u - 13]) {
      beam(p, 60, y, 19);
      for (const x of [60, 75]) p.stamp(x, y - 4, [".a.", "aab", "bbb", ".k."], { a: C.ice[5], b: C.ice[2], k: M[2] });
    }
    p.line(56, u + 1, 61, u - 26, C.autumn[3]).line(57, u + 9, 61, u - 16, C.autumn[3]);
    const drum = (cx, y, r) => {
      wheel2(p, cx, y - r, r, f, 4, 5, W, W);
      p.oval(cx, y - r, r - 3, r - 3, C.autumn[2]);
      for (let k = r - 3; k > 2; k -= 2) p.oval(cx, y - r, k, k, C.autumn[k % 4 === 0 ? 4 : 3]);
      p.oval(cx, y - r, 2, 2, W[2]);
      for (let i = 0; i < 2; i++) {
        const a = f / 4 * 3.14 + i * 3.14;
        for (let k = 3; k < r - 2; k++) p.set(cx + Math.round(Math.cos(a) * k), y - r + Math.round(Math.sin(a) * k), C.autumn[5]);
      }
    };
    drum(48, b - 1, 12);
    drum(20, b + 1, 8);
    p.line(28, b - 13, 37, b - 16, C.autumn[4]).line(60, b - 16, 69, u + 40, C.autumn[4]);
    for (let k = 0; k < 4; k++) p.oval(68, b - 4 - k * 3, 9, 3, C.autumn[2]).oval(68, b - 5 - k * 3, 9, 3, C.autumn[4]).oval(68, b - 5 - k * 3, 4, 1, C.autumn[1]).h_(62, b - 6 - k * 3, 6, C.autumn[5]);
    p.crate(31, b + 2, 9);
    for (let i = 0; i < 2; i++) p.stamp(32 + i * 5, b - 11, [".a.", "aab", "abb", ".k."], { a: C.ice[5], b: C.ice[2], k: M[2] });
    fx(() => {
      const x = [58, 61, 59, 60][f], y = u - [3, 18, 24, 10][f];
      if (f % 2 === 0) {
        p.h_(x - 1, y, 3, C.ice[4]).v_(x, y - 1, 3, C.ice[4]).set(x, y, C.ice[5]);
        p.glow(x - 1, y - 1, 3, 3, C.ice[5]);
      }
    });
  }),
  powerhouse: shop(72, 4, 8, (p, f, fx) => {
    const u = 72, b = u + 64;
    p.patch(40, b - 20, 36, 21, C.coal, 3).floor();
    for (const x of [22, 57]) {
      tower(p, x, u + 16, 74, (t2) => 9 - t2 * 3, C.brick, 3);
      for (const y of [u - 50, u - 42]) band(p, x, y, 6, C.plaster);
      p.rect(x - 8, u - 61, 17, 5, C.brick[4]).h_(x - 8, u - 57, 17, C.brick[1]).h_(x - 5, u - 62, 11, C.coal[0]);
      p.smoke.push([x, u - 65]);
    }
    p.wall("brick", 9, u + 14, 62, 36);
    p.wall("stone", 9, u + 47, 62, 4);
    p.roof(5, u - 8, 70, 23, C.slate, "slate", 8).eave(9, u + 15, 62, 2);
    p.pediment(40, u - 4, 13, 12, "brick").gable(40, u - 17, 15, 13, 10, C.slate, "slate");
    p.window(37, u + 1, 6, 7);
    for (let j = 0; j < 22; j++) {
      const t2 = [1, 2, 4, 5, 5, 4, 4, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2, 1, 1, 1, 0, 0][j], c = j === 0 || j === 21 ? 4 : j === 1 || j === 20 ? 2 : j === 2 || j === 19 ? 1 : 0;
      p.h_(12 + c, u + 24 + j, 40 - c * 2, M[t2]);
    }
    for (const x of [17, 46]) {
      p.v_(x, u + 24, 22, C.gold[2]).v_(x + 1, u + 24, 22, C.gold[4]);
    }
    for (let x = 21; x < 45; x += 4) p.set(x, u + 28, M[2]).set(x, u + 42, M[5]);
    p.oval(31, u + 33, 6, 6, C.gold[3]).oval(31, u + 33, 4.4, 4.4, C.plaster[5]);
    const an = -2.3 + [0, 0.5, 0.9, 0.4][f];
    p.line(31, u + 33, 31 + Math.round(Math.cos(an) * 4), u + 33 + Math.round(Math.sin(an) * 4), C.red[2]).set(31, u + 33, C.coal[1]);
    p.v_(40, u + 19, 6, M[3]).v_(41, u + 19, 6, M[1]).rect(36, u + 18, 11, 2, C.red[3]);
    p.rect(15, u + 46, 5, 8, M[1]).rect(44, u + 46, 5, 8, M[1]);
    p.wall("brick", 53, u + 24, 19, 27, [C.brick[0], C.brick[0], C.brick[1], C.brick[2], C.brick[3], C.brick[4]]);
    mouth(p, 57, u + 33, 11, 13, f);
    p.h_(56, u + 46, 13, M[2]);
    p.v_(61, u + 37, 9, M[0]).v_(64, u + 37, 9, M[0]);
    p.rect(50, u + 27, 8, 3, M[3]).h_(50, u + 27, 8, M[5]);
    heap2(p, 65, b + 2, 11, 11, C.coal, 1);
    p.line(48, b - 1, 58, b - 12, W[4]).stamp(56, b - 17, [".mm..", "mmmm.", "mmmM.", ".mM.."], { m: M[4], M: M[2] });
    p.rect(9, b - 15, 17, 14, W[3]);
    for (let x = 9; x < 26; x += 3) p.v_(x, b - 15, 14, W[2]);
    p.h_(9, b - 13, 17, M[2]).h_(9, b - 5, 17, M[2]).h_(9, b - 16, 17, W[5]).h_(11, b - 15, 13, C.water[3]).h_(13, b - 15, 4, C.water[5]);
    p.rect(26, b - 8, 12, 3, M[3]).h_(26, b - 8, 12, M[5]).rect(35, b - 14, 3, 8, M[3]).v_(35, b - 14, 8, M[5]);
    p.oval(36, b - 15, 3, 2, C.red[3]);
    fx(() => {
      const t2 = f % 4;
      if (t2 < 3) p.oval(46 + t2, u + 16 - t2 * 2, 1 + t2, 1 + (t2 > 0), C.snow[4 - t2]);
      sparks(p, 62, u + 43, f, 6, 3);
    });
  }),
  turbine: shop(80, 6, 9, (p, f, fx) => {
    const u = 80, b = u + 32, hx = 24, hy = 28;
    p.patch(24, b - 6, 18, 9, C.grass, 3).floor();
    tower(p, hx, b - 3, b - 3 - hy - 2, (t2) => 6 - t2 * 3.4, C.metal, 1);
    for (const y of [b - 30, b - 52]) p.h_(hx - 4, y, 9, C.metal[2]);
    p.rect(hx - 8, b - 7, 17, 6, S[3]).h_(hx - 8, b - 7, 17, S[5]).h_(hx - 8, b - 2, 17, S[1]);
    p.arch(hx - 3, b - 17, 7, 11, C.teal[2]).v_(hx, b - 14, 7, C.teal[1]).set(hx + 2, b - 11, C.gold[4]);
    p.window(hx - 1, b - 27, 3, 4);
    p.rect(hx - 4, hy - 4, 11, 8, M[3]).h_(hx - 3, hy - 5, 9, M[5]).h_(hx - 4, hy + 3, 11, M[1]);
    const sails = new Px(p.w, p.h);
    for (let k = 0; k < 3; k++) {
      const a = -1.5708 + k * 2.0944 + f / 6 * 2.0944, c = Math.cos(a), s2 = Math.sin(a);
      for (let d = 3; d <= 23; d += 0.4) {
        const w = d < 7 ? 1.4 : 0.8 + 3.6 * (1 - (d - 7) / 16);
        for (let q = 0; q <= w; q += 0.4) sails.set(Math.round(hx + c * d - s2 * q), Math.round(hy + s2 * d + c * q), d > 17 && d < 20.5 ? C.red[q < 1.5 ? 4 : 3] : C.snow[q < 1.2 ? 5 : q < 3.5 ? 3 : 1]);
      }
    }
    p.put(sails.outline(), 0, 0);
    p.oval(hx, hy, 3.5, 3.5, M[3]).oval(hx - 0.5, hy - 0.5, 2, 2, C.gold[4]).set(hx - 1, hy - 1, C.gold[5]);
    p.bush(10, b - 1, 5, 4, C.leaf, C.gold[4]).bush(39, b, 4, 3, C.leaf, C.pink[3]);
    p.ball(37, b - 6, 4, 3, S, 1, 5);
    p.fence(5, b - 4, 12);
    fx(() => {
      p.set(hx + 7, hy, f % 6 < 3 ? C.red[4] : C.red[2]);
      if (f % 6 < 3) p.glow(hx + 6, hy - 1, 3, 3, C.red[4]);
    });
  }),
  starforge: shop(48, 6, 7, (p, f, fx) => {
    const u = 48, b = u + 64;
    p.patch(40, b - 20, 36, 21, C.slate, 2).floor();
    p.wall("stone", 14, u + 18, 52, 31, C.slate);
    p.v_(14, u + 18, 31, C.slate[4]).v_(65, u + 18, 31, C.slate[0]);
    for (const x of [11, 63]) p.wall("stone", x, u + 26, 7, 25, C.slate).h_(x - 1, u + 25, 9, C.slate[5]).h_(x - 1, u + 26, 9, C.slate[2]);
    for (let j = 0; j < 28; j++) {
      const w = Math.round(29 * Math.sqrt(1 - ((27 - j) / 28.5) ** 2));
      for (let x = -w; x <= w; x++) {
        const q = x / (w + 0.5);
        let t2 = q < -0.8 ? 2 : q < -0.45 ? 3 : q < -0.2 ? 4 : q < 0.3 ? 2 : q < 0.7 ? 1 : 0;
        const rib = Math.abs((Math.asin(q) * 2.6 % 1 + 1) % 1) < 0.14;
        p.set(40 + x, u - 8 + j, rib ? C.gold[q < 0 ? 4 : 2] : C.slate[t2]);
      }
    }
    p.h_(10, u + 19, 61, C.gold[4]).h_(10, u + 20, 61, C.gold[2]).h_(11, u + 21, 59, C.slate[0]);
    for (const [x, y] of [[24, u + 4], [33, u + 12], [52, u + 6], [58, u + 13], [27, u - 1]]) p.set(x, y, C.ice[5]).set(x + 1, y, C.ice[3]);
    p.rect(33, u - 14, 15, 7, C.slate[2]).h_(32, u - 15, 17, C.gold[4]).h_(32, u - 8, 17, C.gold[2]);
    for (let x = 35; x < 46; x += 4) p.rect(x, u - 13, 3, 5, C.ice[3]).set(x, u - 13, C.ice[5]).glow(x, u - 13, 3, 5, C.ice[4]);
    p.rect(28, u + 25, 24, 24, C.slate[1]);
    p.arch(31, u + 28, 18, 21, C.blue[1]);
    for (let y = 0; y < 17; y++) for (let x = 0; x < 16; x++) {
      const d = Math.hypot(x - 7.5, (y - 11) * 0.9) + Math.sin(Math.atan2(y - 11, x - 7.5) * 3 + f * 1.047) * 1.3;
      if (d < 10) {
        const c = d < 2.5 ? C.ice[5] : d < 4.5 ? C.ice[4] : d < 6.5 ? C.ice[2] : d < 8.2 ? C.ice[0] : C.blue[2];
        p.set(32 + x, u + 32 + y, c);
        p.glow(32 + x, u + 32 + y, 1, 1, c);
      }
    }
    p.h_(26, u + 49, 28, S[4]).h_(24, u + 51, 32, S[3]).h_(24, u + 52, 32, S[1]);
    const cr = (x, y, h, w, lean = 0) => {
      for (let j = 0; j < h; j++) {
        const t2 = h - 1 - j, hw = Math.min(w, Math.floor(t2 * 0.6)), o = Math.round(lean * j / h);
        for (let i = -hw; i <= hw; i++) {
          const k = C.ice[i === -hw ? 4 : i < 0 ? 5 : i === 0 ? 3 : i < hw ? 2 : 0];
          p.set(x + o + i, y - j, k);
          p.glow(x + o + i, y - j, 1, 1, k);
        }
      }
    };
    cr(9, b - 1, 14, 3, -5);
    cr(17, b - 1, 12, 2, 4);
    cr(13, b + 1, 22, 3, -1);
    cr(71, b - 1, 15, 3, 5);
    cr(62, b, 10, 2, -4);
    cr(67, b + 2, 20, 3, 1);
    for (const x of [13, 67]) p.h_(x - 6, b + 2, 13, C.slate[2]).h_(x - 4, b + 3, 9, C.slate[1]);
    anvil(p, 34, b + 1);
    p.stamp(36, b - 12, ["..a..", ".aab.", "aaabb", ".abb."], { a: C.ice[5], b: C.ice[3] });
    p.glow(36, b - 12, 5, 4, C.ice[5]);
    const dy = [0, -1, -2, -2, -1, 0][f], sy = u - 30 + dy;
    for (let j = -10; j <= 10; j++) {
      const w = Math.round(6 * (1 - Math.abs(j) / 10.5));
      for (let i = -w; i <= w; i++) {
        const k = C.ice[i < -1 ? j < 0 ? 5 : 3 : i < 2 ? j < 0 ? 4 : 2 : j < 0 ? 2 : 1];
        p.set(40 + i, sy + j, k);
        p.glow(40 + i, sy + j, 1, 1, k);
      }
    }
    fx(() => {
      for (let i = 0; i < 4; i++) {
        const a = f / 6 * 1.571 + i * 1.571, x = 40 + Math.round(Math.cos(a) * 14), y = sy + Math.round(Math.sin(a) * 6);
        p.h_(x - 1, y, 3, C.ice[3]).v_(x, y - 1, 3, C.ice[3]).set(x, y, C.ice[5]);
        p.glow(x - 1, y - 1, 3, 3, C.ice[5]);
      }
      for (let i = 0; i < 5; i++) {
        const t2 = (f + i * 1.3) % 6;
        p.set(34 + i * 3, b - 14 - t2 * 2.5, C.ice[t2 < 3 ? 5 : 3]);
      }
    });
  }),
  sunlamp: shop(62, 6, 8, (p, f, fx) => {
    const u = 62, b = u + 64, cx = 40, cy = u - 26;
    p.patch(cx, b - 20, 36, 21, C.sand, 3).floor();
    const step_ = (w, y, h) => {
      p.wall("stone", cx - w, y, w * 2, h);
      p.rect(cx - w, y, w * 2, 3, S[4]).h_(cx - w, y, w * 2, S[5]).h_(cx - w, y + 3, w * 2, S[2]).v_(cx - w, y, h, S[4]).v_(cx + w - 1, y, h, S[1]);
    };
    step_(33, b - 9, 10);
    step_(25, b - 18, 9);
    step_(17, b - 26, 8);
    tower(p, cx, b - 27, b - 27 - (cy + 26), (t2) => t2 < 0.12 ? 12 - t2 * 40 : t2 > 0.82 ? 6 + (t2 - 0.82) * 36 : 7, C.plaster, 1);
    for (const x of [-4, 0, 4]) p.v_(cx + x, cy + 33, b - 33 - (cy + 33), C.plaster[x < 0 ? 3 : 2]);
    band(p, cx, b - 33, 9, C.gold);
    band(p, cx, cy + 27, 12, C.gold);
    band(p, cx, b - 47, 7, C.gold);
    p.oval(cx, b - 40, 3.5, 3.5, C.gold[2]).oval(cx - 0.5, b - 40.5, 2.2, 2.2, C.gold[4]).set(cx - 1, b - 41, C.gold[5]);
    for (let x = 16; x <= 64; x += 8) if (x < 32 || x > 46) p.stamp(x - 1, b - 6, [".a.", "abc", ".c."], { a: C.gold[4], b: C.gold[3], c: C.gold[1] });
    for (let x = 22; x <= 58; x += 6) p.rect(x, b - 14, 2, 3, C.teal[2]).set(x, b - 14, C.teal[4]);
    for (let t2 = 0; t2 <= 1; t2 += 0.02) {
      const a = 0.15 + t2 * 2.84;
      for (const [r, c] of [[23, C.gold[3]], [22, C.gold[4]], [21, C.gold[2]]]) p.set(cx + Math.round(Math.cos(a) * r), cy + Math.round(Math.sin(a) * r), c);
    }
    for (const s2 of [-1, 1]) {
      p.oval(cx + s2 * 22, cy + 3, 2.5, 2.5, C.gold[4]).set(cx + s2 * 22 - 1, cy + 2, C.gold[5]);
      p.line(cx + s2 * 9, b - 36, cx + s2 * 16, cy + 17, C.gold[2]).line(cx + s2 * 9, b - 35, cx + s2 * 16, cy + 18, C.gold[1]);
    }
    p.oval(cx, cy, 15, 15, (x, y, X, Y) => {
      const n = hash(X + f * 2 >> 1, Y >> 1, 4), l = (x + 0.3) ** 2 + (y + 0.3) ** 2;
      let t2 = l < 0.14 ? 5 : l < 0.55 ? 4 : l < 1.15 ? 3 : 2;
      if (n > 0.84) t2++;
      if (n < 0.12) t2--;
      const c = F2[Math.max(1, Math.min(5, t2))];
      p.glow(X, Y, 1, 1, c);
      return c;
    });
    for (const x of [10, 69]) p.lantern(x, b - 8);
    p.bush(13, b - 1, 6, 4, C.leaf, C.gold[4]).bush(66, b - 1, 6, 4, C.leaf, C.red[3]).bush(22, b + 1, 4, 3, C.leaf, C.pink[3]);
    p.arch(cx - 4, b - 11, 8, 12, C.teal[1]).v_(cx, b - 8, 9, C.teal[3]).set(cx + 2, b - 4, C.gold[4]);
    fx(() => {
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * 6.283 + f / 6 * 0.524, long = (i + (f >> 1)) % 2 === 0, r1 = long ? 24 : 20;
        for (let r = 17; r <= r1; r++) {
          const X = cx + Math.round(Math.cos(a) * r), Y = cy + Math.round(Math.sin(a) * r), c = r < 19 ? F2[4] : r < 22 ? C.gold[4] : C.gold[3];
          p.set(X, Y, c);
          p.glow(X, Y, 1, 1, c);
        }
      }
      const m = f / 6 * 1.047;
      for (let i = 0; i < 6; i++) {
        const a = m + i * 1.047, X = cx + Math.round(Math.cos(a) * 27), Y = cy + Math.round(Math.sin(a) * 9) + 8;
        p.set(X, Y, F2[5]).set(X + 1, Y, F2[4]);
        p.glow(X, Y, 2, 1, F2[5]);
      }
    });
  })
};

// ../kindlemark-site-full/src/sprites/goods.js
var art = (rows, r, s2, t2) => (p) => {
  const k = {};
  for (let i = 0; i < 6; i++) {
    k["012345"[i]] = r[i];
    if (s2) k["abcdef"[i]] = s2[i];
    if (t2) k["ABCDEF"[i]] = t2[i];
  }
  p.stamp(1, 1, rows, k);
};
var goods_default = {
  // a fat drop of water
  water: art([
    "......4.......",
    "......43......",
    ".....4332.....",
    ".....4332.....",
    "....453322....",
    "...45433322...",
    "...55333322...",
    "..4533333221..",
    "..4533333221..",
    "..4533333221..",
    "..3453332211..",
    "...33443211...",
    "....222211...."
  ], C.water),
  // three round berries under two leaves
  berries: art([
    ".......dd.....",
    "..eed..dc.....",
    ".eddcc.dd.....",
    "..cccbbdeeed..",
    "......bdddcc..",
    "...343.b.cc...",
    "..45332b343...",
    "..3433245332..",
    "..3333234332..",
    "...222133322..",
    ".....34322221.",
    ".....4532.....",
    ".....3322.....",
    "......21......"
  ], C.red, C.leaf),
  // a plump fish facing left, forked tail
  fish: art([
    "..............",
    "......33......",
    ".....3221.....",
    "....444333..32",
    "..44544433.332",
    ".4554444333322",
    ".40544433333..",
    ".eeeeeeeeee22.",
    ".eefffffeeddd.",
    "..effffeed.dd.",
    "....eeed....dc",
    ".....dd.......",
    ".............."
  ], C.water, C.snow),
  // a round crusty loaf with three slashes
  bread: art([
    "..............",
    "..............",
    "....333333....",
    "..3344444433..",
    ".344f544f5433.",
    ".34fe44fe44f3.",
    "34fe44fe44fe32",
    "33e444e444e322",
    "33444444443322",
    "23333333333221",
    ".122222222211.",
    "..1111111111..",
    ".............."
  ], C.wood, C.plaster),
  // a ham on the bone
  meat: art([
    "...........fe.",
    "..........ffee",
    "..........feee",
    ".........fed..",
    "......222fe...",
    "....2233322...",
    "...234443332..",
    "..2344333332..",
    ".23443333322..",
    ".2343333322...",
    ".233333322....",
    ".12333222.....",
    "..122221......",
    "...1111......."
  ], C.red, C.plaster),
  // a tankard with a head of foam
  beer: art([
    "...ff.fff.....",
    "..fffffffff...",
    ".effffeffffe..",
    ".eefeeeefeee..",
    "..2e4443322...",
    "..a54443332bb.",
    "..ccccccccbc.b",
    "..25443332.c.b",
    "..25443332.c.b",
    "..25443332.cbb",
    "..ccccccccbbb.",
    "..24333322....",
    "...bbbbbbb...."
  ], C.gold, C.snow),
  // a two handled jar with a painted band
  pottery: art([
    "....433332....",
    "....111111....",
    ".....4332.....",
    "..33.4332.22..",
    ".3..443332..2.",
    ".3.44433332.2.",
    "..444333332.1.",
    "..eefeefeedd..",
    "..dedededddd..",
    "..444333332...",
    "...4333332....",
    "....33332.....",
    "....43332....."
  ], C.brick, C.plaster),
  // a folded-out tunic with a belt
  clothes: art([
    "..............",
    "....44ee33....",
    "..4444ee3333..",
    ".444443333333.",
    "44424433333.32",
    "44.244333331.2",
    "ee.244333331ee",
    "...bbbccbbbb..",
    "...244333331..",
    "..24443333331.",
    "..24433333321.",
    "..eeeeeeeeeee.",
    ".............."
  ], C.teal, C.wood),
  // a scroll, rolled top and bottom, with lines of writing and a red seal
  paper: art([
    "..............",
    ".355555555553.",
    ".345555555552.",
    "..2222222222..",
    "...4555555 4..",
    "...4522222 4..",
    "...4555555 4..",
    "...4522225 4..",
    "...4555555 4..",
    "...4522bbc 4..",
    ".355555dcba53.",
    ".344444cbb442.",
    "..2222222222.."
  ].map((r) => r.replace(" ", "5")), C.plaster, C.red),
  // three round logs, ringed ends to the front
  wood: art([
    ".....bddb.....",
    "....deeeed4443",
    "...beebbeeb333",
    "...debeebed222",
    "...beebbeeb111",
    "....deeeed....",
    "..bddb..bddb..",
    ".deeeed.deeeed",
    "beebbeebeebbee",
    "debeebedebeebe",
    "beebbeebeebbee",
    ".deeeed.deeeed",
    "..bddb...bddb."
  ], C.wood, [C.wood[1], C.wood[2], C.wood[3], C.wood[4], C.sand[3], C.sand[4]]),
  // two dressed stone blocks on a third
  stone: art([
    "..............",
    "....555554....",
    "...5444443 ...",
    "...4333332....",
    "...4333332....",
    "...3222221....",
    "555554.555554.",
    "54444325444432",
    "43333214333321",
    "43333214333321",
    "43333214333321",
    "32222113222211",
    ".............."
  ], C.stone),
  // a mound of wet clay with a finger hollow and a smooth sheen
  clay: art([
    "..............",
    "..............",
    "......4444....",
    "....44555443..",
    "...4551114433.",
    "...4411233333.",
    "..45443333322.",
    ".4544333332221",
    "45444343333221",
    "44333433322221",
    "33333333222211",
    ".222222222111.",
    ".............."
  ], C.brick),
  // a tied sheaf of wheat
  wheat: art([
    "..4..45..4....",
    ".45..44.453...",
    ".443.43.44.4..",
    "4.43443.4345..",
    "45.4344434 44.",
    ".443.333343...",
    "..4333333332..",
    "....333322....",
    "....ccccbb....",
    "....bbbbaa....",
    "....333322....",
    "...33.33.22...",
    "..33..32..22..",
    "..2...22...1.."
  ], C.gold, C.red),
  // a fleecy ball of wool with a loose strand
  wool: art([
    "..............",
    "....55..55....",
    "...5554 5554..",
    "..55444554443.",
    ".554455544443.",
    ".5444444 4443.",
    "55544454455443",
    "54445444554443",
    "54455444444433",
    ".444444544433.",
    ".3344443 4433.",
    "..333 33333...",
    "...........33.",
    ".........333.."
  ].map((r) => r.replace(" ", "3")), C.snow),
  // grey rock shot through with copper and green rust
  copper: art([
    "..............",
    ".....332......",
    "...33ee3322...",
    "..3eefe33222..",
    "..3edde332e2..",
    ".33cddc22fed2.",
    ".33ccc222eddc2",
    "33B33322edc221",
    "3BCB32ee2cc221",
    "33B32eedc22111",
    "2323edddc2CB11",
    ".2222cccc2B11.",
    "..1111111111.."
  ], C.stone, C.autumn, C.teal),
  // pale tin crystals standing out of dark rock
  tin: art([
    "......f.......",
    ".....ffd......",
    ".....fed..f...",
    "..f..fed.fed..",
    ".fed.fed.fec..",
    ".fed.fedfec...",
    ".3eddfedec233.",
    "332edeedc22332",
    "33232ddc232322",
    "3322332223fd21",
    "232223322fec11",
    ".2222222222111",
    "..1111111111.."
  ], C.coal, C.snow),
  // a heap of rusty lumps
  ironore: art([
    "..............",
    "..............",
    ".....4432.....",
    "....453321....",
    "....4332 1....",
    "..443.3221....",
    ".45332.222.43.",
    ".433321.4432..",
    ".3332214533221",
    "44.22.14333221",
    "4332.443222211",
    "33221433221111",
    ".2211.22211.1."
  ].map((r) => r.replace(" ", "d")), C.brick, C.gold),
  // black glinting coal
  coal: art([
    "..............",
    "..............",
    ".....5432.....",
    "....544321....",
    "....43f221....",
    "..5443.32215..",
    ".544322.11543.",
    ".4f32215.4f321",
    ".332211544322.",
    "54421.44332211",
    "4f321.4f322111",
    "33221.33221111",
    ".2111..2111.1."
  ], C.coal, C.snow),
  // three sawn planks, fanned
  planks: art([
    "..............",
    ".........55554",
    "......555443de",
    "...55544433...",
    "ed4443332.5554",
    "ed332...55543d",
    ".....5554433..",
    "..555443332...",
    "5544333.......",
    "4433.....55554",
    "ed3...555443de",
    "ed.555443332..",
    "..544333......",
    "..ed3........."
  ], C.wood, C.sand),
  // a little stack of fired bricks
  bricks: art([
    "..............",
    "..............",
    "...544441.....",
    "...433331.....",
    "...322221.....",
    "...111111.....",
    "544441544441..",
    "433331433331..",
    "322221322221..",
    "111111111111..",
    "..544441544441",
    "..433331433331",
    "..322221322221"
  ], C.brick),
  // a bronze bell
  bronze: art([
    "......ee......",
    ".....e..c.....",
    "......dc......",
    ".....4432.....",
    "....453322....",
    "...45433322...",
    "...45333322...",
    "...45333321...",
    "...45333321...",
    "..4453333221..",
    ".444433333221.",
    "55555444333321",
    ".11111bb11111.",
    "......cb......"
  ], [C.wood[0], C.wood[2], C.autumn[2], C.gold[2], C.gold[3], C.gold[4]], C.wood),
  // an iron anvil
  iron: art([
    "..............",
    "..............",
    "...55555555555",
    ".55444444444 4",
    "544333333333 3",
    ".21122222222 2",
    "...1112222111.",
    ".....43221....",
    ".....43221....",
    "....4332221...",
    "..44333322211.",
    "..33222222111.",
    ".............."
  ].map((r) => r.replace(" ", "1")), C.metal),
  // one broad polished ingot with a hard glint
  steel: art([
    "..............",
    "...........5..",
    "..........555.",
    "...........5..",
    "....4444444...",
    "...45555554...",
    "..4555555542..",
    ".45555555432..",
    "33333333332221",
    "34443333322211",
    "33333333222111",
    "22222222221111",
    ".............."
  ], [C.slate[1], C.slate[2], C.slate[3], C.slate[4], C.slate[5], C.snow[5]]),
  // a window pane in a wooden frame, streaked with light
  glass: art([
    "..............",
    ".dddddddddddd.",
    ".d445320d4432c",
    ".d453320d4332c",
    ".d533240d3325c",
    ".d332450d3253c",
    ".cccccccccccc.",
    ".d445330d4432c",
    ".d453350d3335c",
    ".d433530d3353c",
    ".d335330d3532c",
    ".cbbbbbbbbbbb.",
    ".............."
  ].map((r) => r.replace(/0/g, "2")), C.ice, C.wood),
  // copper wire wound on a wooden spool
  wire: art([
    "..dddddddddd..",
    ".deeeeeeeeddc.",
    "..cbbbbbbbbc..",
    "....544321....",
    "...55443321...",
    "...43322211...",
    "...55443321...",
    "...43322211...",
    "...55443321...",
    "...43322211.3.",
    "....544321..3.",
    "..dddddddddd3.",
    ".deeeeeeeeddc.",
    "..cbbbbbbbbc.."
  ], C.autumn, C.wood),
  // two meshed cogs: a big brass one and a small steel one
  machines: art([
    "....33........",
    ".33.43.33.....",
    ".344444433....",
    "..44333333....",
    "344432 133 2..",
    "34432...1332..",
    ".4433...332...",
    "..333333322e..",
    ".33233232feee.",
    ".....32.eeddee",
    ".......fed..dd",
    ".......eed..dc",
    "........edddc.",
    "........dc.cc."
  ].map((r) => r.replace(/ /g, ".")), C.gold, C.metal),
  // a stone axe, head lashed to a crooked haft
  stonetools: art([
    "......5544....",
    "....55444433..",
    "...544443b332.",
    "..5444433cb322",
    "..443333bbc221",
    "...3332.cbc21.",
    "....22.ccb....",
    "......dcb.....",
    ".....dcb......",
    "....dcb.......",
    "...dcb........",
    "..dcb.........",
    ".dcb..........",
    ".ba..........."
  ], C.stone, C.wood),
  // a bronze sickle
  bronzetools: art([
    ".....455554...",
    "...4554444443.",
    "..454432223432",
    ".4543......232",
    ".454........22",
    ".443.........1",
    ".443..........",
    ".3432.........",
    "..3432........",
    "...33321......",
    "......ccb.....",
    ".......dcb....",
    "........dcb...",
    ".........ba..."
  ], [C.wood[0], C.wood[2], C.autumn[2], C.gold[2], C.gold[3], C.gold[4]], C.wood),
  // an iron pick
  irontools: art([
    "..............",
    "...4555554....",
    ".554444444432.",
    "4432222dc22332",
    "42.....dc...22",
    "1......dc....1",
    ".......dc.....",
    ".......dc.....",
    ".......dc.....",
    ".......dc.....",
    ".......dc.....",
    ".......dc.....",
    ".......bb....."
  ], C.metal, C.wood),
  // a bright hand saw with a red grip
  steeltools: art([
    "..............",
    "..........222.",
    ".........23332",
    "ff.......232.2",
    "eeeff....23..2",
    "deeeeeff.23..2",
    ".ddeeeeee23332",
    "..bddeeeee2332",
    "...b.ddeeee22.",
    "......bdddee..",
    ".........bdd..",
    "...........b..",
    ".............."
  ], C.red, C.snow),
  // a sack of spice spilling open, with a star anise
  spices: art([
    ".....4554.....",
    "...45544332...",
    "..4554433322..",
    ".ee44333322dd.",
    ".defeeeeeeedc.",
    "..dddddddddc..",
    ".eeeeeddddccc.",
    ".eeebdddddccc.",
    "eeabbbadddcccc",
    "eedbbbddddcccb",
    "eeabdbaddcccbb",
    ".dddddcccccbb.",
    "..cccccccbbb..",
    ".............."
  ], C.autumn, C.sand),
  // a pale stone with a crescent in it and two sparks
  moonstone: art([
    "...........f..",
    ".f........fff.",
    "......554..f..",
    "....55444432..",
    "...54ff444332.",
    "..54ff44443321",
    "..5ff444433321",
    "..4ff443333221",
    "..44ff44333221",
    "..344fffff3211",
    "...3344443221.",
    "....33322211..",
    "......1111...."
  ], [C.slate[1], C.slate[2], C.slate[3], C.slate[4], C.slate[5], C.snow[3]], C.snow),
  // a five pointed star of glass, lit from inside
  starglass: art([
    "......55......",
    "......53......",
    ".....5443.....",
    ".....5f43.....",
    "555544ff433333",
    ".454fffffe332.",
    "..44fffffe32..",
    "...4ffffee2...",
    "...44feee32...",
    "..443ee3332...",
    "..433...332...",
    ".433.....322..",
    ".32.......21.."
  ], C.ice, C.gold)
};

// ../kindlemark-site-full/src/sprites/life.js
var SEAS = { pine: [C.leaf, C.leaf, C.leaf, C.leaf], oak: [C.green, C.leaf, C.autumn, C.snow] };
function pine(v, s2) {
  const p = new Px(34, 52), cx = 17, r = SEAS.pine[s2], tall = 38 + v * 3;
  p.seed = v + 1;
  p.rect(cx - 2, 44, 4, 6, C.wood[2]).v_(cx - 2, 44, 6, C.wood[3]).v_(cx + 1, 44, 6, C.wood[0]);
  for (let k = 0; k < 4; k++) {
    const base = 46 - k * 9, top = base - 15, hw = 13 - k * 2.6;
    for (let y = 0; y < 15; y++) {
      const half = 1 + hw * y / 14;
      for (let x = -Math.ceil(half); x <= half; x++) {
        const rag = y > 11 && hash(cx + x, k, v) > 0.55 - (y - 12) * 0.28 && y > 12;
        if (rag) continue;
        const l = -x / (hw + 1) + (14 - y) / 26, n = hash(x + 40, y + k * 20, v);
        let i = l > 0.42 ? 4 : l > 0.05 ? 3 : l > -0.35 ? 2 : 1;
        if (y > 11) i = Math.max(1, i - 1);
        if (n > 0.86) i = Math.min(5, i + 1);
        if (n < 0.16) i = Math.max(1, i - 1);
        p.set(cx + x, top + y + (38 - tall), r[i]);
      }
    }
    if (s2 === 3) for (let x = -Math.round(hw); x <= hw * 0.7; x++) {
      const y = Math.round(3 + Math.abs(x) * (11 / (hw + 1)));
      if (hash(x + 9, k, v + 4) > 0.22) p.set(cx + x, top + y + (38 - tall), C.snow[4]).set(cx + x, top + y + 1 + (38 - tall), C.snow[x < 0 ? 4 : 2]);
    }
  }
  return p.outline(C.leaf[0]);
}
function oak(v, s2) {
  const p = new Px(38, 46), cx = 19;
  p.seed = v + 3;
  const r = SEAS.oak[s2];
  p.rect(cx - 3, 32, 6, 12, C.wood[2]).v_(cx - 3, 32, 12, C.wood[4]).v_(cx - 2, 34, 9, C.wood[3]).v_(cx + 2, 32, 12, C.wood[0]).set(cx - 4, 43, C.wood[2]).set(cx + 3, 43, C.wood[1]);
  p.line(cx, 34, cx + 6, 27, C.wood[1]).line(cx - 1, 34, cx - 7, 28, C.wood[2]);
  const blobs = [[0, 12, 11, 9], [-9, 20, 8, 7], [9, 20, 8, 7], [0, 24, 10, 7], [-4, 15, 8, 7], [5, 16, 7, 6]].map(([x, y, a, b], i) => [cx + x + Math.round((hash(i, v) - 0.5) * 3), y + Math.round((hash(i, v, 2) - 0.5) * 3), a, b]);
  for (const [x, y, a, b] of blobs) {
    p.ball(x, y + 1, a, b, r, 0, 3);
    p.ball(x, y, a, b, r, 1, 5);
  }
  for (let i = 0; i < 70; i++) {
    const x = 3 + hash(i, v, 5) * 32, y = 4 + hash(i, v, 6) * 28, c = p.get(x, y);
    if (c && r.includes(c)) {
      const q = r.indexOf(c);
      p.set(x, y, r[Math.min(5, q + 1)]).set(x + 1, y, r[Math.min(5, q + 1)]).set(x + 1, y + 1, r[Math.max(0, q - 1)]);
    }
  }
  return p.outline(s2 === 2 ? C.autumn[0] : s2 === 3 ? C.snow[0] : C.leaf[0]);
}
function bushy(v, s2) {
  const p = new Px(20, 16);
  p.seed = v;
  p.bush(10, 9, 8, 6, s2 === 3 ? C.snow : s2 === 2 ? C.autumn : C.green, s2 < 2 ? [C.pink[3], C.gold[4], C.red[3]][v % 3] : 0);
  return p.outline(C.leaf[0]);
}
function crag2(v, s2, ore2) {
  const p = new Px(44, 48), r = s2 === 3 ? C.stone : C.rock;
  p.seed = v;
  const peaks = [[22 + (hash(v, 1) - 0.5) * 6, 4 + hash(v, 2) * 5, 17], [11 + hash(v, 3) * 3, 17 + hash(v, 4) * 4, 10], [33 - hash(v, 5) * 3, 19 + hash(v, 6) * 4, 10]];
  for (const [px, py, hw] of [peaks[0], peaks[1], peaks[2]]) for (let y = py | 0; y < 45; y++) {
    const t2 = (y - py) / (45 - py), half = 2 + hw * Math.pow(t2, 0.72) + (hash(y >> 2, v, px | 0) - 0.5) * 3, ridge = px + Math.sin(y * 0.35 + v) * 1.6 + (hash(y >> 3, v, 9) - 0.5) * 3;
    for (let x = Math.ceil(px - half); x <= px + half; x++) {
      const d = x - ridge, band2 = hash(x + y >> 3, y - x >> 3, v), n = hash(x >> 1, y >> 1, v);
      let i = d < -half * 0.5 ? 3 : d < 0 ? 4 : d < half * 0.45 ? 2 : 1;
      if (band2 > 0.72) i++;
      if (band2 < 0.2) i--;
      if (n > 0.93) i++;
      if (y > 40) i--;
      if (y < py + 5 && d < 1) i = 5;
      p.set(x, y, r[Math.max(0, Math.min(5, i))]);
    }
  }
  for (let k = 0; k < 4; k++) {
    let x = 10 + hash(k, v, 7) * 24, y = 16 + hash(k, v, 8) * 14;
    for (let i = 0; i < 7; i++) {
      if (p.get(x, y)) p.set(x, y, r[0]).set(x - 1, y, r[Math.min(5, 4)]);
      x += hash(i, k, v) > 0.5 ? 1 : -1;
      y += 1 + (hash(i, k, v + 1) > 0.6 ? 1 : 0);
    }
  }
  if (ore2) for (let k = 0; k < 7; k++) {
    const x = 9 + hash(k, v, 11) * 26 | 0, y = 17 + hash(k, v, 12) * 23 | 0;
    if (p.get(x, y) && p.get(x + 3, y + 2)) p.stamp(x, y, [".bc.", "abbd", ".dd."], { a: ore2[4], b: ore2[3], c: ore2[5], d: ore2[1] });
  }
  if (s2 === 3) for (let x = 0; x < 44; x++) {
    let y = 0;
    while (y < 45 && !p.get(x, y)) y++;
    const l = 2 + hash(x >> 1, v, 13) * 5;
    for (let k = 0; k < l && y < 40; k++) p.set(x, y + k, C.snow[k < l - 1 ? 5 : 3]);
  }
  else for (let x = 6; x < 38; x++) if (hash(x, v, 14) > 0.55) p.set(x, 44, C.grass[2]).set(x, 43, C.grass[3]);
  return p.outline(r[0]);
}
function person3(look, dir, a, load2) {
  const p = new Px(16, 22), s2 = look.skin, h = look.hair, t2 = look.top, l = look.legs, k = { s: s2[3], S: s2[2], h: h[2], H: h[3], t: t2[3], T: t2[2], U: t2[4], b: C.wood[1], l: l[2], L: l[1], o: C.wood[0], e: INK }, up = a % 2;
  const head2 = dir === "down" ? [".HHHH.", "HHhhhh", "hssssh", "sesses", ".sssS."] : dir === "up" ? [".HHHH.", "HHhhhh", "Hhhhhh", "hhhhhh", ".hhhh."] : [".HHHH.", "HHhhhh", "hhssss", "hhsses", ".ssss."], body2 = dir === "right" ? [".UttT.", ".UttT.", ".UtST.", ".bbbb.", ".UttT."] : ["UUttTT", "UUttTT", "sUttTS", "sbbbbS", ".UttT."], legs = [[".ll.L.", ".ll.L.", "oo..o."], [".llLL.", ".ooL..", "...oo."], [".L.ll.", ".L.ll.", ".o..oo"], [".llLL.", "..Loo.", ".oo..."]][a];
  p.stamp(5, 3 - up + 1, head2, k).stamp(5, 8 - up + 1, body2, k).stamp(5, 14, legs, k);
  if (look.hat) p.h_(4, 5 - up, 8, look.hat[2]).h_(5, 4 - up, 6, look.hat[3]).h_(6, 3 - up, 4, look.hat[4]);
  if (load2) {
    const x = dir === "right" ? 9 : 5, y = 9 - up;
    p.rect(x, y, 6, 5, load2[3]).h_(x, y, 6, load2[4]).v_(x + 5, y, 5, load2[1]).h_(x, y + 4, 6, load2[1]);
  }
  return p.outline();
}
var LOOKS = [[C.red], [C.teal], [C.gold], [C.green], [C.blue], [C.wood], [C.plaster], [C.pink]].map(([top], i) => ({ skin: C.skin.map((c, j) => C.skin[Math.max(0, j - i % 3)]), hair: [C.wood, C.coal, C.thatch, C.soil][i % 4], top, legs: [C.wood, C.slate, C.soil][i % 3], hat: i === 5 ? C.thatch : i === 2 ? C.wood : null }));

// ../kindlemark-site-full/src/ext/rails.view.js
init_data();
init_rails();
var { MAP: N5, TICK: TICK3 } = data_exports;
var RGB = (c) => [c & 255, c >> 8 & 255, c >> 16 & 255];
var PICK2 = ["wood", "thatch", "red", "teal", "slate", "stone", "plaster", "leaf", "water", "soil", "sand", "metal", "gold", "brick", "blue", "green", "pink", "coal", "autumn"];
var rampFor = (k) => {
  const c = GOODS[k]?.color ?? 12420162, t2 = [c >> 16, c >> 8 & 255, c & 255];
  let best2 = "wood", bd = 1e9;
  for (const n of PICK2) {
    const a = RGB(C[n][3]), d = (a[0] - t2[0]) ** 2 + (a[1] - t2[1]) ** 2 + (a[2] - t2[2]) ** 2;
    if (d < bd) {
      bd = d;
      best2 = n;
    }
  }
  return C[best2];
};
var SHAPE = { wood: "logs", planks: "planks", beer: "barrel", water: "barrel", wine: "barrel", oil: "barrel", wheat: "sack", flour: "sack", clothes: "sack", wool: "sack", stone: "heap", coal: "heap", clay: "heap", copper: "heap", tin: "heap", ironore: "heap", gems: "heap", sand: "heap", iron: "bars", bronze: "bars", steel: "bars" };
function load(p, cx, y, good, w, full) {
  const r = rampFor(good), kind = SHAPE[good] || "crate", hw = w >> 1, tall = full > 0.6;
  if (kind === "heap") {
    const h = tall ? 7 : 4;
    for (let i = -hw; i <= hw; i++) {
      const t2 = Math.round(h * (1 - (i / (hw + 1)) ** 2));
      for (let j = 0; j < t2; j++) {
        const n2 = hash(i + 40 >> 1, j >> 1, 9);
        p.set(cx + i, y - j, r[j === t2 - 1 ? i < 0 ? 5 : 4 : n2 > 0.7 ? 4 : n2 < 0.25 ? 1 : i < 0 ? 3 : 2]);
      }
    }
    return;
  }
  if (kind === "logs") {
    for (let k = 0; k < (tall ? 3 : 2); k++) {
      const Y = y - 2 - k * 3, l = w - k * 3, x = cx - (l >> 1);
      p.rect(x, Y, l, 3, C.wood[3]).h_(x, Y, l, C.wood[4]).h_(x, Y + 2, l, C.wood[1]).rect(x, Y, 2, 3, C.wood[5]);
    }
    return;
  }
  if (kind === "planks") {
    for (let k = 0; k < (tall ? 5 : 3); k++) p.h_(cx - hw, y - k, w, C.wood[k % 2 ? 5 : 3]);
    p.v_(cx - 3, y - (tall ? 4 : 2), tall ? 5 : 3, C.metal[2]).v_(cx + 3, y - (tall ? 4 : 2), tall ? 5 : 3, C.metal[2]);
    return;
  }
  if (kind === "bars") {
    for (let k = 0; k < (tall ? 3 : 2); k++) for (let x = cx - hw + k * 2; x + 4 <= cx + hw - k * 2 + 1; x += 5) p.rect(x, y - 1 - k * 3, 4, 2, r[3]).h_(x, y - 2 - k * 3, 4, r[5]);
    return;
  }
  const n = Math.max(1, Math.floor(w / 6)), x0 = cx - (n * 6 >> 1);
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 6, Y = y - (tall && i % 2 ? 2 : 0);
    if (kind === "barrel") p.stamp(x, Y - 7, [".abb.", "abbbc", "mmmmm", "abbbc", "abbbc", "mmmmm", ".cc.."], { a: C.wood[4], b: C.wood[3], c: C.wood[1], m: r[3] });
    else if (kind === "sack") p.stamp(x, Y - 6, ["..a..", ".kkk.", "abbbc", "aabbc", "abbbc", ".ccc."], { a: r[5], b: r[4], c: r[2], k: r[1] });
    else p.rect(x, Y - 5, 5, 6, r[3]).h_(x, Y - 5, 5, r[5]).v_(x, Y - 5, 6, r[4]).v_(x + 4, Y - 5, 6, r[1]).h_(x, Y - 2, 5, r[2]);
  }
}
var wheel3 = (p, x, y, r, f, rim = C.coal, hub = C.metal) => {
  p.oval(x, y, r, r, rim[2]).oval(x, y, r - 1, r - 1, rim[4]);
  const s2 = f % 2;
  p.line(x - (s2 ? r - 2 : 0), y - (s2 ? 0 : r - 2), x + (s2 ? r - 2 : 0), y + (s2 ? 0 : r - 2), rim[1]);
  if (s2) p.line(x - 1, y - 1, x + 1, y + 1, rim[1]);
  p.set(x, y, hub[5]);
};
var edgeWheels = (p, cx, y, hw, f, ys) => {
  for (const Y of ys) for (const x of [cx - hw - 1, cx + hw - 1]) p.rect(x, Y - 4, 3, 7, C.coal[2]).v_(x + (x < cx ? 0 : 2), Y - 3, 5, C.coal[4]).set(x + 1, Y - 3 + f * 2 % 5, C.metal[4]);
};
var ART = {
  horse: {
    side: [34, 28, (p, f) => {
      const l = f % 2, k = { a: C.wood[1], b: C.wood[4], c: C.wood[3], h: C.wood[0], w: C.plaster[5], e: C.coal[0], n: C.pink[2] };
      for (const [x, d, col] of [[9, 1, 1], [19, 0, 1], [6, 0, 2], [22, 1, 2]]) {
        const up = l === d ? 2 : 0;
        p.rect(x, 17, 2, 5, C.wood[col]).rect(x + (up ? 1 : 0), 21, 2, 4 - up, C.wood[col]).rect(x + (up ? 1 : 0), 25 - up, 3, 2, C.coal[1]);
      }
      p.stamp(1, 1, [".....................h..h.......", ".....................cchc.......", "....................hcbbbb......", "...................hhcbebbb.....", "..................hhccbbbbbbb...", ".................hhcccc..bbwnb..", "................hhcccc.....nnn..", "......bbbbbbbbbbhccccc..........", "...hhbbbbbbbbbbbbcccc...........", "..hhbbbbbbbbbbbbbbccc...........", ".hhhcbbbbbbbbbbbbcccc...........", ".hh.ccccccccccccccccc...........", ".hh.cccccccccccccccc............", ".h...aaaacccccccaaaa............", ".......aaaaaaaaaa..............."], k);
      p.line(19, 9, 22, 15, C.red[3]).line(20, 9, 23, 15, C.red[2]).h_(0, 15, 9, C.wood[5]).h_(0, 16, 9, C.wood[1]).h_(9, 15, 12, C.red[2]);
    }],
    down: [22, 32, (p, f) => {
      const l = f % 2;
      for (const [x, d] of [[5, 0], [14, 1]]) {
        const up = l === d ? 2 : 0;
        p.rect(x, 18, 3, 11 - up, C.wood[2]).v_(x, 18, 11 - up, C.wood[4]).rect(x, 29 - up, 3, 2, C.coal[1]);
      }
      p.oval(11, 17, 8, 7, (u) => C.wood[u < -0.3 ? 3 : u < 0.4 ? 2 : 1]);
      p.h_(3, 16, 16, C.red[3]);
      p.stamp(5, 1, [".k........k.", ".kck....kck.", ".kbbkhhkbbk.", "..kbbhhbbk..", ".kbbbwwbbbk.", ".kebbwwbbek.", ".kbbbwwbbbk.", "..kbbwwbbk..", "..kbbwwbbk..", "..kbbwwbbk..", "..kbbbbbbk..", "..kppppppk..", "..kpkppkpk..", "...kkkkkk..."], { k: C.wood[0], b: C.wood[4], c: C.wood[2], h: C.wood[1], e: C.coal[0], w: C.plaster[5], p: C.pink[2] });
    }],
    up: [22, 32, (p, f) => {
      const l = f % 2;
      for (const [x, d] of [[5, 0], [14, 1]]) {
        const up = l === d ? 2 : 0;
        p.rect(x, 20, 3, 9 - up, C.wood[2]).v_(x, 20, 9 - up, C.wood[4]).rect(x, 29 - up, 3, 2, C.coal[1]);
      }
      p.stamp(7, 1, ["d......d", "cd....dc", "ccbbbbcc", ".cbhhbc.", "..chhc..", "..chhc..", "..chhc.."], { b: C.wood[4], c: C.wood[3], d: C.wood[1], h: C.wood[0] });
      p.oval(11, 15, 7, 9, (u) => C.wood[u < -0.3 ? 4 : u < 0.4 ? 3 : 2]);
      p.v_(11, 7, 8, C.wood[2]);
      p.stamp(9, 14, [".aa.", "aaaa", "aada", "adaa", "aaaa", "aada", "adaa", ".aa.", ".aa.", ".a.."], { a: C.wood[0], d: C.wood[1] });
    }]
  },
  steam: {
    side: [40, 34, (p, f) => {
      p.rect(2, 24, 35, 3, C.coal[1]).h_(2, 24, 35, C.coal[4]);
      p.rect(13, 14, 22, 10, C.green[2]).h_(13, 14, 22, C.green[4]).h_(13, 15, 22, C.green[5]).h_(13, 22, 22, C.green[1]).h_(13, 23, 22, C.green[0]);
      for (const x of [19, 28]) p.v_(x, 14, 10, C.gold[3]).v_(x + 1, 14, 10, C.gold[1]);
      p.rect(33, 14, 4, 10, C.coal[2]).v_(33, 14, 10, C.coal[4]).set(36, 19, C.gold[4]);
      p.rect(30, 7, 4, 7, C.coal[2]).v_(30, 7, 7, C.coal[4]).rect(29, 4, 6, 3, C.coal[1]).h_(29, 4, 6, C.coal[4]);
      p.oval(23, 13, 3, 3, C.gold[3]).set(22, 11, C.gold[5]).set(22, 12, C.gold[5]);
      p.rect(3, 9, 11, 15, C.green[2]).v_(3, 9, 15, C.green[4]).v_(13, 9, 15, C.green[0]).rect(6, 12, 6, 6, C.blue[1]).h_(6, 12, 6, C.blue[4]).rect(7, 14, 3, 4, C.skin[3]).h_(7, 13, 4, C.blue[3]).glow(6, 12, 6, 6, C.fire[3]);
      p.rect(1, 6, 15, 3, C.red[3]).h_(1, 6, 15, C.red[4]).h_(1, 8, 15, C.red[1]).rect(36, 24, 3, 4, C.red[3]).set(38, 28, C.metal[3]).line(36, 27, 39, 31, C.metal[2]);
      wheel3(p, 9, 27, 6, f, C.red);
      wheel3(p, 22, 28, 4, f + 1, C.red);
      wheel3(p, 31, 28, 4, f, C.red);
      const a = f * 1.57;
      p.line(9 + Math.round(Math.cos(a) * 2), 27 + Math.round(Math.sin(a) * 2), 31 + Math.round(Math.cos(a) * 2), 28 + Math.round(Math.sin(a) * 2), C.metal[4]);
    }],
    down: [24, 38, (p, f) => {
      edgeWheels(p, 12, 0, 9, f, [24, 32]);
      p.rect(5, 6, 14, 16, C.green[2]).v_(5, 6, 16, C.green[4]).v_(18, 6, 16, C.green[0]);
      p.rect(3, 4, 18, 4, C.red[3]).h_(3, 4, 18, C.red[4]).h_(3, 7, 18, C.red[1]);
      for (const x of [6, 15]) p.rect(x, 9, 3, 4, C.blue[2]).set(x, 9, C.blue[4]).glow(x, 9, 3, 4, C.fire[3]);
      p.oval(12, 23, 8, 8, C.coal[1]).oval(12, 23, 7, 7, (u, v) => C.coal[u + v < -0.5 ? 4 : u + v > 0.7 ? 1 : 2]);
      p.oval(12, 23, 3, 3, C.gold[2]).set(11, 22, C.gold[5]).set(12, 22, C.gold[4]);
      p.rect(10, 9, 4, 7, C.coal[2]).v_(10, 9, 7, C.coal[4]).rect(9, 7, 6, 2, C.coal[3]);
      p.oval(12, 15, 2, 2, C.fire[5]).glow(10, 13, 5, 5, C.fire[5]);
      p.rect(2, 31, 20, 3, C.red[3]).h_(2, 31, 20, C.red[4]);
      for (const x of [3, 18]) p.rect(x, 32, 3, 3, C.metal[3]).set(x, 32, C.metal[5]);
      for (let x = 6; x < 19; x += 3) p.line(x, 34, x - 1 + (x > 12 ? 2 : 0), 36, C.metal[2]);
    }],
    up: [24, 38, (p, f) => {
      edgeWheels(p, 12, 0, 9, f, [12, 28]);
      p.rect(6, 3, 12, 14, C.green[2]).v_(6, 3, 14, C.green[4]).v_(17, 3, 14, C.green[0]).oval(12, 7, 3, 3, C.coal[2]).oval(12, 7, 2, 2, C.coal[0]);
      p.h_(6, 11, 12, C.gold[3]);
      p.rect(3, 15, 18, 4, C.red[3]).h_(3, 15, 18, C.red[4]).h_(3, 18, 18, C.red[1]);
      p.rect(4, 19, 16, 13, C.green[2]).v_(4, 19, 13, C.green[4]).v_(19, 19, 13, C.green[0]);
      p.rect(7, 21, 10, 8, C.coal[1]).glow(8, 26, 8, 3, C.fire[3]);
      p.rect(9, 26, 6, 3, C.fire[2]).h_(10, 26, 4, C.fire[4]);
      p.rect(2, 32, 20, 3, C.red[2]).h_(2, 32, 20, C.red[4]);
    }]
  },
  express: {
    side: [42, 30, (p, f) => {
      p.stamp(1, 7, ["...wwwwwwwwwwwwwwwwwwwwwwwwwwwwww.....", ".wwtttttttttttttttttttttttttttttttt...", "wttttttttttttttttttttttttttttttttttt..", "tttttttttttttttttttttttttttttttttttt.."], { w: C.plaster[5], t: C.plaster[3] });
      p.rect(1, 11, 37, 12, C.teal[3]).rect(38, 15, 2, 8, C.teal[3]).h_(1, 11, 37, C.teal[4]).rect(1, 19, 40, 2, C.plaster[5]).rect(1, 21, 39, 2, C.teal[2]).h_(1, 22, 39, C.teal[1]);
      for (const x of [4, 12, 20]) p.rect(x, 13, 6, 5, C.blue[1]).h_(x, 13, 6, C.blue[4]).set(x + 1, 14, C.blue[3]).rect(x + 2, 15, 3, 3, C.skin[x === 12 ? 2 : 4]).glow(x, 13, 6, 5, C.fire[4]);
      p.stamp(29, 12, ["bbbbbbb..", "bwbbbbbb.", "bbwbbbbbb", "bbbbbbbbb", "bbbbbbbbb"], { b: C.blue[2], w: C.blue[4] });
      p.rect(38, 21, 3, 2, C.fire[5]).glow(37, 20, 5, 3, C.fire[5]);
      p.line(14, 7, 20, 3, C.metal[2]).line(20, 3, 15, 1, C.metal[2]).h_(10, 0, 11, C.metal[4]);
      if (f % 2) p.set(12, 1, C.ice[5]).set(17, 1, C.ice[4]).glow(10, 0, 11, 2, C.ice[4]);
      p.rect(3, 23, 34, 2, C.coal[1]);
      for (const x of [6, 14, 28, 36]) wheel3(p, x, 25, 3, f);
    }],
    down: [24, 40, (p, f) => {
      edgeWheels(p, 12, 0, 9, f, [14, 31]);
      p.rect(3, 6, 18, 28, C.teal[3]).v_(3, 6, 28, C.teal[4]).v_(20, 6, 28, C.teal[1]);
      p.rect(4, 3, 16, 18, C.plaster[4]).v_(4, 3, 18, C.plaster[5]).v_(19, 3, 18, C.plaster[2]).h_(5, 2, 14, C.plaster[5]);
      for (let y = 7; y < 20; y += 4) p.h_(8, y, 8, C.plaster[2]);
      p.rect(5, 22, 14, 6, C.blue[1]).line(6, 26, 10, 22, C.blue[4]).v_(12, 22, 6, C.teal[1]).glow(5, 22, 14, 6, C.fire[3]);
      p.rect(3, 29, 18, 2, C.plaster[5]);
      for (const x of [5, 16]) p.rect(x, 32, 3, 3, C.fire[5]).glow(x, 32, 3, 3, C.fire[5]);
      p.rect(5, 35, 14, 2, C.coal[2]);
    }],
    up: [24, 40, (p, f) => {
      edgeWheels(p, 12, 0, 9, f, [14, 31]);
      p.rect(3, 6, 18, 28, C.teal[3]).v_(3, 6, 28, C.teal[4]).v_(20, 6, 28, C.teal[1]);
      p.rect(4, 3, 16, 24, C.plaster[4]).v_(4, 3, 24, C.plaster[5]).v_(19, 3, 24, C.plaster[2]).h_(5, 2, 14, C.plaster[5]);
      for (let y = 7; y < 26; y += 4) p.h_(8, y, 8, C.plaster[2]);
      p.line(6, 16, 12, 10, C.metal[2]).line(18, 16, 12, 10, C.metal[2]).h_(5, 9, 14, C.metal[4]);
      p.rect(6, 29, 12, 4, C.blue[1]).h_(6, 29, 12, C.blue[3]);
      for (const x of [5, 17]) p.rect(x, 34, 2, 2, C.red[3]).glow(x, 34, 2, 2, C.red[4]);
    }]
  },
  wagon: {
    side: [28, 30, (p, f, good, full) => {
      if (good) load(p, 14, 17, good, 20, full);
      p.rect(2, 17, 24, 7, C.wood[3]).h_(2, 17, 24, C.wood[5]).h_(2, 20, 24, C.wood[1]).h_(2, 23, 24, C.wood[1]);
      for (const x of [2, 13, 24]) p.v_(x, 16, 8, C.metal[2]).v_(x + 1, 16, 8, C.metal[1]);
      p.h_(0, 22, 2, C.metal[3]).h_(26, 22, 2, C.metal[3]);
      wheel3(p, 7, 25, 4, f);
      wheel3(p, 20, 25, 4, f + 1);
    }],
    down: [22, 34, (p, f, good, full) => {
      edgeWheels(p, 11, 0, 8, f, [12, 26]);
      p.rect(3, 6, 16, 23, C.wood[3]).rect(5, 8, 12, 16, C.wood[1]);
      if (good) {
        load(p, 11, 17, good, 12, full);
        load(p, 11, 25, good, 12, full);
      }
      p.v_(3, 6, 23, C.wood[5]).v_(4, 7, 22, C.wood[3]).v_(18, 6, 23, C.wood[2]).h_(3, 6, 16, C.wood[4]).rect(3, 25, 16, 5, C.wood[3]).h_(3, 25, 16, C.wood[5]).h_(3, 29, 16, C.wood[1]).v_(6, 25, 5, C.metal[2]).v_(15, 25, 5, C.metal[2]).rect(9, 30, 4, 2, C.metal[2]);
    }]
  }
};
ART.wagon.up = ART.wagon.down;
var pics = /* @__PURE__ */ new Map();
var pic = (kind, dir, f = 0, good = "", full = 0) => {
  const key = kind + dir + f + good + (full > 0.6 ? 1 : 0);
  let s2 = pics.get(key);
  if (s2) return s2;
  const [w, h, draw] = ART[kind][dir], p = new Px(w, h);
  draw(p, f, good, full);
  p.outline();
  s2 = { w, h, c: typeof document !== "undefined" ? p.canvas() : null, g: typeof document !== "undefined" ? p.glowCanvas() : null, px: p };
  pics.set(key, s2);
  return s2;
};
var still = (key, w, h, draw) => {
  let s2 = pics.get(key);
  if (!s2) {
    const p = new Px(w, h);
    draw(p);
    s2 = { w, h, c: typeof document !== "undefined" ? p.canvas() : null, g: typeof document !== "undefined" ? p.glowCanvas() : null, px: p };
    pics.set(key, s2);
  }
  return s2;
};
var puff2 = (r) => still("puff" + r, r * 2 + 3, r * 2 + 3, (p) => {
  p.oval(r + 1, r + 1, r, r, (u, v) => u + v < -0.45 ? C.snow[5] : u + v > 0.55 ? C.snow[2] : C.snow[4]);
});
var driver = () => still("driver", 12, 16, (p) => {
  p.stamp(1, 1, ["..hhhh..", "..hhhhh.", "hhhhhhhhh", "..ssss..", "..sess..", "...ss...", ".bbbbbb.", "sbbbbbbs", ".bbbbbb.", "..dddd.."], { h: C.thatch[3], s: C.skin[4], e: C.coal[0], b: C.teal[3], d: C.wood[2] });
  p.outline();
});
var DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
function lines(mask) {
  const has3 = DIRS.map((_, i) => !!(mask & 1 << i)), out = [];
  const straight = (ax, ay, bx, by) => {
    const l = Math.hypot(bx - ax, by - ay);
    out.push({ l, at: (t2) => [ax + (bx - ax) * t2, ay + (by - ay) * t2, -(by - ay) / l, (bx - ax) / l] });
  };
  const curve = (a, b) => {
    const cx = a === 1 || b === 1 ? 32 : 0, cy = a === 2 || b === 2 ? 32 : 0;
    const t0 = cy ? -Math.PI / 2 : Math.PI / 2, t1 = cx ? Math.PI : 0;
    let d = t1 - t0;
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;
    out.push({ l: 25, at: (t2) => {
      const q = t0 + d * t2;
      return [cx + Math.cos(q) * 16, cy + Math.sin(q) * 16, Math.cos(q), Math.sin(q)];
    } });
  };
  const v = has3[0] && has3[2], h = has3[1] && has3[3];
  if (v) straight(16, 0, 16, 32);
  if (h) straight(0, 16, 32, 16);
  if (!(v && h)) {
    for (const a of [0, 2]) for (const b of [1, 3]) if (has3[a] && has3[b]) curve(a, b);
  }
  return out;
}
function tileArt(mask, wet, road) {
  return still(`t${mask}${wet}${road}`, 32, 32, (p) => {
    const ls = lines(mask), walk = (fn, step3 = 0.02) => {
      for (const s2 of ls) for (let t2 = 0; t2 <= 1.0001; t2 += step3) fn(...s2.at(Math.min(1, t2)), t2, s2);
    };
    const inside = (x, y) => x >= 0 && y >= 0 && x < 32 && y < 32;
    if (wet) {
      const v = mask === 5;
      walk((x, y, nx, ny) => {
        for (let k = -11; k <= 11; k++) {
          const X = Math.floor(x + nx * k), Y = Math.floor(y + ny * k);
          if (inside(X, Y)) p.set(X, Y, C.wood[Math.abs(k) === 11 ? 1 : Math.abs(k) === 10 ? 5 : 2]);
        }
      }, 0.015);
      if (!v) {
        for (const x of [3, 17]) {
          p.rect(x, 27, 3, 5, C.wood[2]).v_(x, 27, 5, C.wood[4]).v_(x + 3, 27, 5, C.wood[0]);
        }
        p.line(6, 27, 16, 31, C.wood[1]).line(20, 27, 31, 31, C.wood[1]).h_(0, 31, 32, C.water[5]);
      } else for (const y of [5, 21]) for (const x of [2, 27]) p.rect(x, y, 3, 8, C.wood[1]).h_(x, y, 3, C.wood[4]);
    } else if (!road) {
      walk((x, y, nx, ny) => {
        for (let k = -11; k <= 11; k++) {
          const X = Math.floor(x + nx * k), Y = Math.floor(y + ny * k);
          if (!inside(X, Y)) continue;
          const n = hash(X >> 1, Y >> 1, 21);
          if (Math.abs(k) > 9 && n < 0.5) continue;
          p.set(X, Y, n > 0.82 ? C.stone[4] : n < 0.18 ? C.soil[2] : Math.abs(k) > 9 ? C.soil[3] : C.rock[3]);
        }
      }, 0.015);
    }
    for (const s2 of ls) {
      const n = Math.round(s2.l / 6.4);
      for (let i = 0; i < n; i++) {
        const [x, y, nx, ny] = s2.at((i + 0.5) / n), tx = ny, ty = -nx;
        for (let k = -8; k <= 8; k++) for (let j = -1.4; j <= 1.4; j += 0.7) {
          const X = Math.floor(x + nx * k + tx * j), Y = Math.floor(y + ny * k + ty * j);
          if (inside(X, Y)) p.set(X, Y, C.wood[j < -0.7 ? 4 : j > 0.6 ? 1 : Math.abs(k) === 8 ? 1 : 2]);
        }
      }
    }
    if (road) walk((x, y, nx, ny) => {
      for (let k = -8; k <= 8; k++) {
        const X = Math.floor(x + nx * k), Y = Math.floor(y + ny * k);
        if (inside(X, Y)) p.set(X, Y, C.wood[(Math.abs(nx) > 0.7 ? X : Y) % 4 === 3 ? 1 : 3]);
      }
    });
    for (const pass of [1, 0]) walk((x, y, nx, ny) => {
      for (const k of [-5, 5]) {
        const X = Math.floor(x + nx * k + (pass ? Math.abs(ny) > 0.7 ? 0 : 1 : 0)), Y = Math.floor(y + ny * k + (pass ? Math.abs(ny) > 0.7 ? 1 : 0 : 0));
        if (inside(X, Y)) p.set(X, Y, pass ? C.metal[1] : C.metal[5]);
      }
    });
  });
}
var station = { up: 42, frames: 4, fps: 4, draw(p, f) {
  const B8 = 42 + 64;
  p.patch(40, B8 - 26, 33, 26, C.stone, 3);
  p.floor();
  p.wall("brick", 11, 70, 58, 12).wall("timber", 11, 54, 58, 17);
  p.door(40, 66, 10, 16, C.teal);
  for (const x of [17, 56]) p.window(x, 61, 7, 9, { flowers: 1 });
  p.roof(6, 30, 68, 26, C.red, "tile", 7).eave(11, 56, 58, 2);
  p.chimney(58, 22, 7, 13);
  p.pediment(40, 30, 14, 14, "plaster");
  p.rect(26, 43, 29, 12, C.plaster[4]).v_(26, 43, 12, C.wood[2]).v_(54, 43, 12, C.wood[2]).h_(26, 54, 29, C.wood[1]);
  p.gable(40, 16, 18, 15, 10, C.teal, "tile");
  p.oval(40, 43, 8, 8, C.wood[1]).oval(40, 43, 6, 6, C.plaster[5]).set(40, 38, C.wood[2]).set(40, 48, C.wood[2]).set(35, 43, C.wood[2]).set(45, 43, C.wood[2]);
  p.v_(40, 39, 5, C.coal[0]).h_(40, 43, 4, C.coal[0]);
  p.glow(35, 38, 11, 11, C.fire[4]).glow(40, 39, 1, 5, C.wood[1]).glow(40, 43, 4, 1, C.wood[1]);
  p.v_(40, 8, 8, C.metal[2]).set(40, 7, C.gold[4]);
  p.stamp(41, 8, [["rrrrr.", "rrrrrr", "rrr..."], ["rrrr..", "rrrrrr", ".rrrr."], ["rrrrrr", "rrrr..", "rr...."], ["rrr...", "rrrrrr", "rrrrr."]][f], { r: C.gold[4] });
  p.rect(9, 82, 62, 12, C.wood[3]);
  for (let x = 9; x < 71; x += 5) p.v_(x, 82, 12, C.wood[1]);
  p.h_(9, 82, 62, C.wood[1]).h_(9, 93, 62, C.wood[5]).rect(9, 94, 62, 2, C.gold[4]);
  p.wall("stone", 9, 96, 62, 7);
  for (const x of [11, 31]) p.v_(x, 72, 18, C.wood[3]).v_(x + 1, 72, 18, C.wood[1]);
  for (let i = 0; i < 26; i++) {
    const c = (i >> 2) % 2 ? C.plaster : C.teal;
    p.v_(9 + i, 66, 6, c[i % 4 === 3 ? 3 : 4]).set(9 + i, 66, c[5]);
    if (i % 4 === 1 || i % 4 === 2) p.set(9 + i, 72, c[3]);
  }
  p.rect(14, 82, 15, 3, C.wood[4]).h_(14, 82, 15, C.wood[5]).rect(14, 86, 15, 2, C.wood[2]).v_(15, 88, 3, C.coal[2]).v_(27, 88, 3, C.coal[2]);
  p.rect(47, 85, 9, 7, C.red[2]).h_(47, 85, 9, C.red[4]).v_(51, 85, 7, C.gold[3]).h_(49, 84, 4, C.wood[1]);
  p.rect(49, 80, 7, 5, C.teal[3]).h_(49, 80, 7, C.teal[5]).v_(52, 80, 5, C.gold[2]);
  for (const x of [58, 64]) p.stamp(x, 82, [".mm..", ".ab..", "aabbc", "aabbc", "mmmmm", "aabbc", "aabbc", ".ccc."], { a: C.metal[5], b: C.metal[4], c: C.metal[2], m: C.metal[3] });
  p.lantern(72, 101);
  p.bush(8, 101, 5, 4, C.leaf, C.pink[3]);
  p.crate(60, 104, 7);
} };
var engineshed = { up: 46, frames: 6, fps: 5, draw(p, f) {
  const B8 = 46 + 64;
  p.patch(40, B8 - 22, 34, 23, C.soil, 2);
  p.floor();
  p.wall("brick", 7, 62, 48, 38);
  p.wall("stone", 7, 99, 48, 5);
  p.pediment(31, 40, 24, 22, "brick");
  p.gable(31, 22, 28, 24, 16, C.slate, "slate");
  for (const x of [7, 51]) p.rect(x, 60, 4, 44, C.brick[2]).v_(x, 60, 44, C.brick[4]).rect(x - 1, 57, 6, 3, C.plaster[4]);
  p.rect(25, 14, 13, 11, C.wood[2]);
  for (let y = 16; y < 24; y += 3) p.h_(26, y, 11, C.wood[4]).h_(26, y + 1, 11, C.wood[0]);
  p.roof(22, 8, 19, 7, C.red, "tile", 4);
  p.smoke.push([31, 7]);
  p.oval(31, 55, 5, 5, C.plaster[4]).oval(31, 55, 3, 3, C.blue[1]).h_(28, 55, 7, C.wood[2]).v_(31, 52, 7, C.wood[2]).glow(29, 53, 5, 5, C.fire[4]);
  p.arch(17, 67, 28, 35);
  p.rect(27, 74, 8, 9, C.coal[3]).v_(27, 74, 9, C.coal[5]).rect(25, 72, 12, 3, C.gold[2]).h_(25, 72, 12, C.gold[4]);
  p.oval(31, 89, 11, 11, C.coal[1]).oval(31, 89, 10, 10, (u, v) => C.coal[u + v < -0.55 ? 5 : u + v < 0 ? 4 : u + v > 0.75 ? 1 : 3]);
  p.oval(31, 89, 4, 4, C.gold[2]).oval(30, 88, 2, 2, C.gold[4]);
  p.oval(31, 80, 2, 2, C.fire[f % 3 === 0 ? 4 : 5]).glow(29, 78, 5, 5, C.fire[5]);
  p.rect(18, 98, 26, 5, C.red[3]).h_(18, 98, 26, C.red[4]).h_(18, 102, 26, C.red[1]);
  for (const x of [20, 40]) p.oval(x, 101, 2, 2, C.metal[4]);
  for (const x of [24, 37]) p.rect(x, 103, 2, 7, C.metal[4]).v_(x + 1, 103, 7, C.metal[1]);
  for (let y = 105; y < 111; y += 4) p.h_(21, y, 3, C.wood[3]).h_(26, y, 11, C.wood[3]).h_(39, y, 3, C.wood[3]);
  for (const x of [57, 72]) p.rect(x, 56, 2, 38, C.wood[3]).v_(x + 1, 56, 38, C.wood[1]);
  p.line(58, 70, 72, 90, C.wood[2]).line(72, 70, 58, 90, C.wood[1]);
  for (let i = 0; i < 22; i++) {
    const t2 = i < 5 ? 4 : i < 14 ? 3 : 2;
    p.v_(55 + i, 40, 22, C.wood[i % 4 === 3 ? 1 : t2]);
  }
  for (const y of [44, 56]) p.h_(55, y, 22, C.metal[3]).h_(55, y + 1, 22, C.metal[1]);
  for (let j = 0; j < 12; j++) p.h_(65 - j - 1, 28 + j, j * 2 + 3, C.red[2]).h_(65 - j - 1, 28 + j, j + 1, C.red[3]).set(65 - j - 1, 28 + j, C.red[5]);
  p.set(65, 27, C.gold[4]);
  p.h_(50, 60, 7, C.metal[3]).v_(50, 60, 9, C.metal[2]);
  p.set(50, 70 + f * 4 % 20, C.water[4]).set(50, 71 + f * 4 % 20, C.water[5]);
  for (const [x, y, r] of [[64, 93, 6], [71, 98, 5], [60, 99, 5], [66, 102, 6], [73, 104, 4]]) p.ball(x, y, r, r - 2, C.coal, 1, 5);
  p.line(58, 100, 68, 84, C.wood[4]).line(59, 100, 69, 84, C.wood[2]).stamp(67, 79, ["..mm", ".mmm", "mmm.", "mm.."], { m: C.metal[4] });
  p.oval(11, 98, 7, 7, C.wood[0]).oval(11, 98, 6, 6, C.red[3]).oval(11, 98, 4, 4, C.coal[1]);
  for (let i = 0; i < 6; i++) p.line(11, 98, Math.round(11 + Math.cos(i * 1.047) * 5), Math.round(98 + Math.sin(i * 1.047) * 5), C.red[3]);
  p.oval(11, 98, 1, 1, C.metal[5]);
  p.barrel(47, 108).crate(5, 110, 8).lantern(46, 96);
} };
var at = (path, s2) => {
  const n = path.length, i = Math.max(0, Math.min(n - 2, Math.floor(s2))), a = path[i], b = path[Math.min(n - 1, i + 1)], t2 = Math.max(0, Math.min(1, s2 - i));
  const ax = a % N5, ay = a / N5 | 0;
  return [(ax + (b % N5 - ax) * t2 + 0.5) * TILE, (ay + ((b / N5 | 0) - ay) * t2 + 0.5) * TILE];
};
var pose = (path, s2) => {
  const a = at(path, s2 - 0.3), b = at(path, s2 + 0.3), c = at(path, s2), dx = b[0] - a[0], dy = b[1] - a[1];
  return { x: (a[0] + b[0] + c[0]) / 3, y: (a[1] + b[1] + c[1]) / 3, dir: Math.abs(dx) >= Math.abs(dy) ? "side" : dy > 0 ? "down" : "up", flip: Math.abs(dx) >= Math.abs(dy) && dx < 0, dx, dy };
};
var FOOT = { side: 8, down: 18, up: 18 };
var rails_view_default = {
  sprites: { station, engineshed },
  pics: { wagon: (dir, good) => pic("wagon", dir, 0, good, 1).px, stock: (k, dir) => pic(k, dir, 0).px, track: (m, w = 0, r = 0) => tileArt(+m, +w, +r).px },
  goods: {},
  setup(v, g2, st, x) {
    x.puffs = [];
    x.head = {};
  },
  ground(v, g2, st, x, c, L, T8) {
    const x0 = Math.floor(L / TILE) - 1, x1 = Math.ceil((L + v.W) / TILE), y0 = Math.floor(T8 / TILE) - 1, y1 = Math.ceil((T8 + v.H) / TILE);
    const yard2 = (X, Y) => {
      const id = g2.occ[Y * N5 + X];
      const b = id && g2.byId.get(id);
      return b && (b.type === "station" || b.type === "engineshed");
    };
    for (let Y = y0; Y <= y1; Y++) for (let X = x0; X <= x1; X++) {
      const k = Y * N5 + X, kind = st.track[k];
      if (!kind || X < 0 || X >= N5) continue;
      let m = 0;
      DIRS.forEach(([dx, dy], i) => {
        if (st.track[(Y + dy) * N5 + X + dx]) m |= 1 << i;
      });
      if (m === 1 || m === 4) m = 5;
      else if (m === 2 || m === 8) m = 10;
      else if (!m) m = yard2(X, Y - 1) || yard2(X, Y + 1) ? 10 : 5;
      c.drawImage(tileArt(m, kind === 2 ? 1 : 0, g2.road[k] && kind !== 2 ? 1 : 0).c, X * TILE - L, Y * TILE - T8);
    }
  },
  frame(v, g2, st, x, dt, frac) {
    if (!x.puffs) this.setup(v, g2, st, x);
    const moving = (g2.pace ?? 1) > 0;
    let yard2 = 0;
    for (const t2 of st.trains) {
      const wagons = t2.kind === "horse" ? 2 : 3, gap = 0.82, lead = t2.kind === "horse" ? 0.8 : 1.05, len = lead + (wagons - 1) * gap;
      const list = Object.entries(t2.cargo).sort((a, b) => b[1] - a[1]), per = KINDS[t2.kind].cap / wagons, fill = [];
      let left2 = 0, li = -1;
      for (let w = 0; w < wagons; w++) {
        let room3 = per, best2 = "", most = 0, got = 0;
        while (room3 > 0.5) {
          if (left2 <= 0) {
            li++;
            if (li >= list.length) break;
            left2 = list[li][1];
          }
          const m = Math.min(left2, room3);
          left2 -= m;
          room3 -= m;
          got += m;
          if (m > most) {
            most = m;
            best2 = list[li][0];
          }
        }
        fill.push([best2, got / per]);
      }
      if (!t2.path.length) {
        const b = g2.byId.get(t2.shed) || g2.byId.get(t2.at);
        if (t2.state !== "yard" || !b) continue;
        v.put(pic(t2.kind, "down"), b.x * TILE + 8 + yard2 % 3 * 22, (b.y + b.h) * TILE + 28);
        yard2++;
        continue;
      }
      const run = t2.state === "run" && moving, s2 = t2.d + (run ? frac * TICK3 * KINDS[t2.kind].speed * (t2.nocoal ? 0.5 : 1) : 0), end = t2.path.length - 1;
      const head2 = Math.min(end, Math.max(Math.min(s2, end), Math.min(len, end))), f = run ? Math.floor(v.clock * (t2.kind === "horse" ? 6 : 10)) % 4 : 0;
      const h = pose(t2.path, head2), jig = run ? Math.floor(v.clock * 8 + t2.id) % 2 ? -1 : 0 : 0;
      v.put(pic(t2.kind, h.dir, f), h.x, h.y + FOOT[h.dir], { flip: h.flip, dy: jig });
      let first = null;
      for (let w = 0; w < wagons; w++) {
        const ws = head2 - lead - w * gap;
        if (ws < -0.5) break;
        const q = pose(t2.path, Math.max(0, ws));
        first ||= q;
        const [good, q2] = fill[w];
        v.put(pic("wagon", q.dir, f % 2, good, q2), q.x, q.y + FOOT[q.dir], { flip: q.flip });
        if (w === 0 && t2.kind === "horse") v.put(driver(), q.x + (q.dir === "side" ? q.flip ? -9 : 9 : 0), q.y + FOOT[q.dir] + 0.5, { dy: q.dir === "side" ? -13 : -16 });
      }
      if (t2.state === "load" && t2.plan.length && moving && first) {
        const b = g2.byId.get(t2.at);
        if (b) for (let i = 0; i < 3; i++) {
          const [k, amt] = t2.plan[0];
          let q = (v.clock * 1.4 + i / 3) % 1;
          if (amt > 0) q = 1 - q;
          const bx = (b.x + b.w / 2) * TILE, by = (b.y + b.h / 2) * TILE;
          v.put(still("hop" + k, 12, 12, (p) => {
            load(p, 5, 9, k, 7, 0);
            p.outline();
          }), first.x + (bx - first.x) * q, Math.max(first.y, by) + 10, { dy: first.y + (by - first.y) * q - Math.max(first.y, by) - 10 - Math.round(Math.sin(q * Math.PI) * 24) });
        }
      }
      if (moving && t2.kind === "steam") {
        x.head[t2.id] = (x.head[t2.id] || 0) - dt;
        if (x.head[t2.id] <= 0 && x.puffs.length < 160) {
          x.head[t2.id] = run ? 0.16 : 0.8;
          const o = h.dir === "side" ? [h.flip ? -12 : 12, -30] : h.dir === "down" ? [0, -30] : [0, -36];
          x.puffs.push({ x: h.x + o[0], y: h.y, z: o[1] + FOOT[h.dir], t: 0 });
        }
      }
    }
    for (const q of x.puffs) {
      if (moving) {
        q.t += dt;
        q.z -= dt * 18;
        q.x += dt * 6;
      }
      const k = q.t / 1.8;
      if (k < 1) v.put(puff2(2 + Math.floor(Math.min(0.75, k) * 6)), q.x, q.y + 30, { dy: q.z - 30, alpha: k < 0.6 ? 1 : (1 - k) / 0.4 });
    }
    x.puffs = x.puffs.filter((q) => q.t < 1.8);
  }
};

// ../kindlemark-site-full/src/ext/deep.view.js
var gem = (p, x, y, s2 = 1) => {
  if (s2) p.stamp(x - 3, y - 6, ["..aab..", ".awabb.", "aaabbcc", ".abbcc.", "..bcc..", "...c..."], { w: C.ice[5], a: C.teal[5], b: C.teal[4], c: C.teal[2] });
  else p.stamp(x - 2, y - 3, [".wa.", "aabc", ".bc."], { w: C.ice[5], a: C.teal[5], b: C.teal[4], c: C.teal[2] });
  p.glow(x - 1, y - (s2 ? 4 : 2), 3, s2 ? 3 : 2, C.teal[4]);
};
var beam2 = (p, x0, y0, x1, y1, w = 3) => {
  for (let i = 0; i < w; i++) p.line(x0 + i, y0, x1 + i, y1, C.wood[i === 0 ? 4 : i === w - 1 ? 1 : 3]);
};
var wheel4 = (p, cx, cy, R, turn, rim = C.wood, spoke = C.wood) => {
  for (let y = -R - 1; y <= R + 1; y++) for (let x = -R - 1; x <= R + 1; x++) {
    const d = Math.hypot(x, y);
    if (d <= R + 0.4 && d > R - 2.4) p.set(cx + x, cy + y, d > R - 0.8 ? rim[1] : rim[x + y < -R * 0.4 ? 5 : x + y > R * 0.5 ? 2 : 4]);
  }
  for (let k = 0; k < 6; k++) {
    const a = turn + k * Math.PI / 3;
    p.line(cx, cy, Math.round(cx + Math.cos(a) * (R - 2)), Math.round(cy + Math.sin(a) * (R - 2)), spoke[k % 2 ? 3 : 2]);
  }
  p.oval(cx, cy, 2, 2, C.metal[2]).set(cx - 1, cy - 1, C.metal[5]);
};
var shafthead = { up: 40, frames: 6, fps: 8, draw(p, f) {
  const B8 = 40 + 64;
  p.patch(40, B8 - 24, 33, 25, C.soil, 3);
  p.patch(46, B8 - 16, 17, 10, C.rock, 3);
  p.floor();
  p.wall("stone", 9, 76, 22, 4).wall("plank", 9, 60, 22, 17);
  p.door(13, 68, 6, 11, C.wood);
  p.window(23, 66, 4, 5);
  p.roof(6, 42, 28, 20, C.teal, "plank", 4).eave(9, 62, 22, 2);
  p.chimney(11, 34, 5, 10, C.stone);
  for (const [x, y, rx] of [[64, 60, 4], [70, 65, 5], [61, 67, 5], [74, 72, 4], [67, 71, 6], [57, 73, 4], [72, 77, 5], [63, 77, 5]]) p.ball(x, y, rx, rx - 1, rx % 2 ? C.stone : C.rock, 1, 4);
  gem(p, 66, 64, 0);
  gem(p, 72, 73, 0);
  p.line(60, 66, 56, 52, C.wood[3]).line(61, 66, 57, 52, C.wood[1]).stamp(52, 49, [".mmmm.", "mm..mm"], { m: C.metal[4] });
  p.oval(46, 87, 15, 8, C.coal[0]);
  p.oval(46, 89, 10, 5, C.teal[0]);
  p.dither(40, 88, 13, 4, C.teal[0], C.teal[2], 0.3 + 0.25 * Math.sin(f / 6 * 6.283));
  p.glow(43, 89, 7, 1, C.teal[f % 3 === 0 ? 4 : 3]).glow(45, 90, 3, 1, C.teal[4]);
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * 6.283, x = Math.round(46 + Math.cos(a) * 16), y = Math.round(87 + Math.sin(a) * 9);
    p.rect(x - 2, y - 2, 5, 4, C.stone[Math.sin(a) > 0.3 ? 3 : 2]).h_(x - 2, y - 2, 5, C.stone[Math.sin(a) > 0.3 ? 5 : 4]).h_(x - 2, y + 2, 5, C.stone[1]);
  }
  beam2(p, 27, 96, 37, 34, 4);
  beam2(p, 62, 96, 52, 34, 4);
  beam2(p, 33, 62, 58, 62, 1);
  p.rect(32, 60, 28, 3, C.wood[2]).h_(32, 60, 28, C.wood[4]);
  p.line(33, 62, 56, 44, C.wood[2]).line(56, 62, 37, 44, C.wood[1]);
  p.roof(31, 10, 30, 11, C.red, "tile", 6);
  p.v_(34, 21, 12, C.wood[1]).v_(57, 21, 12, C.wood[1]);
  p.rect(34, 33, 24, 4, C.wood[3]).h_(34, 33, 24, C.wood[5]).h_(34, 36, 24, C.wood[1]);
  wheel4(p, 46, 31, 11, f / 6 * (Math.PI / 3), C.wood, C.metal);
  const by = [74, 70, 66, 64, 68, 72][f];
  p.v_(46, 34, by - 34, C.sand[3]).v_(57, 32, 40, C.sand[2]);
  p.line(43, by + 2, 46, by - 1, C.metal[3]).line(49, by + 2, 46, by - 1, C.metal[2]);
  p.stamp(42, by + 2, ["kkkkkkkkk", "khmmmmmnk", ".kmmmmnk.", ".khhhhhk.", "..kkkkk.."], { k: C.wood[1], m: C.wood[3], n: C.wood[2], h: C.metal[3] });
  gem(p, 46, by + 3, 0);
  for (const y of [97, 101]) p.h_(52, y, 27, C.metal[4]).h_(52, y + 1, 27, C.metal[1]);
  for (let x = 54; x < 78; x += 5) p.v_(x, 96, 8, C.wood[2]).v_(x + 1, 96, 8, C.wood[1]);
  p.stamp(58, 86, ["mmmmmmmmmmmmmmm", "mhhhhhhhhhhhhhd", ".wwwwwwwwwwwwd.", ".wpwwpwwpwwpwd.", "..wwwwwwwwwwd..", "..dddddddddd..."], { m: C.metal[4], h: C.metal[2], d: C.metal[1], w: C.wood[3], p: C.wood[4] });
  for (const [x, y] of [[61, 85], [65, 83], [69, 85]]) p.ball(x, y, 3, 2, C.rock, 1, 4);
  gem(p, 66, 86, 1);
  gem(p, 71, 86, 0);
  for (const x of [61, 69]) p.oval(x, 95, 3, 3, C.metal[1]).set(x, 95, C.metal[4]);
  p.crate(9, 100, 9).barrel(19, 102).lantern(70, 80);
  p.line(36, 102, 41, 91, C.wood[4]).stamp(37, 88, [".mmmm.", "m..mm.", "....m."], { m: C.metal[4] });
} };
var lapidary = { up: 34, frames: 4, fps: 8, draw(p, f) {
  const B8 = 34 + 64;
  p.patch(40, B8 - 16, 33, 17, C.stone, 3);
  p.floor();
  p.wall("stone", 10, 80, 48, 6).wall("timber", 10, 58, 48, 23);
  p.roof(5, 30, 58, 30, C.teal, "tile", 6).eave(10, 60, 48, 2);
  p.chimney(48, 22, 7, 14);
  p.pediment(30, 32, 15, 14, "plaster").gable(30, 18, 18, 15, 12, C.teal, "tile");
  p.oval(30, 40, 8, 7, C.wood[1]).oval(30, 40, 7, 6, C.coal[1]);
  p.stamp(24, 35, ["...aaaaaa....", "..awaaabbb...", ".awaaabbbbc..", "aaaaabbbbccc.", ".aaabbbbccc..", "..abbbbccc...", "...bbbccc....", "....bbcc.....", ".....cc......"].map((r) => r.slice(0, 13)), { w: C.ice[5], a: C.teal[5], b: C.teal[4], c: C.teal[2] });
  p.glow(26, 36, 9, 7, C.teal[4]);
  const tw = [[25, 34], [36, 37], [27, 46], [35, 43]][f];
  p.h_(tw[0] - 1, tw[1], 3, C.ice[5]).v_(tw[0], tw[1] - 1, 3, C.ice[5]);
  p.door(15, 68, 8, 14, C.red);
  p.rect(29, 66, 24, 14, C.wood[1]).rect(30, 67, 22, 12, C.blue[0]).rect(30, 75, 22, 4, C.red[1]);
  gem(p, 34, 76, 0);
  gem(p, 41, 76, 1);
  gem(p, 48, 76, 0);
  p.line(31, 68, 35, 72, C.blue[3]);
  p.glow(30, 67, 22, 2, C.fire[4]).glow(30, 73, 22, 1, C.fire[3]);
  p.h_(28, 80, 26, C.wood[4]);
  for (let i = 0; i < 26; i++) {
    const c = (i >> 2) % 2 ? C.plaster : C.red;
    p.v_(28 + i, 62, 4, c[i % 4 === 3 ? 3 : 4]).set(28 + i, 66, i % 4 === 1 || i % 4 === 2 ? c[3] : 0);
  }
  p.line(59, 96, 66, 82, C.wood[2]).line(74, 96, 67, 82, C.wood[1]);
  wheel4(p, 67, 83, 9, f * (Math.PI / 12), C.stone, C.stone);
  p.h_(60, 96, 16, C.wood[1]).rect(61, 93, 13, 3, C.water[2]).h_(61, 93, 13, C.water[4]);
  if (f % 2) p.set(57, 80, C.fire[4]).set(55, 79, C.fire[5]).set(57, 77, C.fire[3]);
  else p.set(56, 82, C.fire[4]).set(54, 81, C.fire[3]).set(58, 76, C.fire[5]);
  p.rect(25, 89, 24, 3, C.wood[4]).h_(25, 89, 24, C.wood[5]).v_(27, 92, 6, C.wood[1]).v_(46, 92, 6, C.wood[1]).h_(25, 92, 24, C.wood[2]);
  p.ball(30, 86, 4, 3, C.rock, 1, 4);
  gem(p, 31, 87, 0);
  gem(p, 39, 89, 1);
  p.ball(45, 87, 3, 2, C.stone, 1, 4);
  p.barrel(9, 97).bush(16, 96, 4, 3, C.leaf, C.gold[4]).crate(51, 98, 7);
  gem(p, 55, 91, 0);
  p.lantern(12, 80);
} };
var deep_view_default = {
  sprites: { shafthead, lapidary },
  goods: { gems: (p) => {
    p.stamp(2, 3, ["...aaaaaa...", "..awwaabbb..", ".awaaaabbbb.", "aaaaaabbbbcc", ".aaaabbbbcc.", "..aabbbbcc..", "...abbbcc...", "....bbcc....", ".....cc....."], { w: C.ice[5], a: C.teal[5], b: C.teal[4], c: C.teal[2] });
    p.stamp(11, 10, [".ab.", "aabc", ".bc."], { a: C.ice[4], b: C.ice[2], c: C.ice[0] });
  } }
};

// ../kindlemark-site-full/src/ext/neighbours.view.js
init_data();
init_neighbours();
var N6 = 72;
var Z = 32;
var CLOTH = { reed: C.teal, bracken: C.autumn, amber: C.gold, cinder: C.red, high: C.blue };
var BADGE = {
  reed: [".....", "w.ww.", "wwwkw", "w.ww.", "....."],
  // fish
  bracken: [".....", "..w..", ".www.", "ww.ww", "w...w"],
  // hill
  amber: ["..w..", ".ww..", "wwwww", "wwwww", ".w.w."],
  // apple
  cinder: ["wwww.", "wwwww", "..w..", "..w..", "..w.."],
  // hammer
  high: [".....", "ww.ww", "wwkww", "wwkww", "..k.."]
  // open book
};
var badge = (p, id, x, y) => p.stamp(x, y, BADGE[id], { w: C.plaster[5], k: CLOTH[id][1] });
function banner(p, id, x, y, w = 9, h = 14, f = 0) {
  const c = CLOTH[id];
  p.h_(x - 1, y, w + 2, C.wood[1]).set(x - 2, y, C.gold[4]).set(x + w + 1, y, C.gold[4]);
  for (let j = 1; j < h; j++) {
    const s2 = j > h / 2 ? [0, 1, 0, -1][(f + (j >> 2)) % 4] : 0;
    for (let i = 0; i < w; i++) {
      if (j > h - 4 && Math.abs(i - (w - 1) / 2) < j - (h - 4)) continue;
      p.set(x + i + s2, y + j, c[i === 0 ? 4 : i === w - 1 ? 1 : j === 1 ? 4 : j === h - 5 ? 4 : 3]);
    }
  }
  badge(p, id, x + (w - 5 >> 1), y + 3);
}
var column2 = (p, x, y, h) => {
  p.rect(x, y, 4, h, C.plaster[4]).v_(x, y, h, C.plaster[5]).v_(x + 3, y, h, C.plaster[2]).rect(x - 1, y - 2, 6, 2, C.plaster[5]).h_(x - 1, y - 1, 6, C.plaster[2]).rect(x - 1, y + h - 2, 6, 2, C.stone[4]);
};
var figure = (p, x, y, c, flip) => p.stamp(x, y - 12, ["..hhh..", ".hhhhh.", "..sks..", "..sss..", ".abbbc.", "sabbbcs", ".abbbc.", ".abbbc.", "..l.l..", "..l.l..", "..l.l..", ".kk.kk."], { h: C.wood[2], s: C.skin[4], k: C.coal[1], a: c[4], b: c[3], c: c[2], l: C.wood[1] }, flip);
var sprites = {
  // a travellers' inn: brick below, a jettied timber storey above, blue slates, a hanging sign and the welcome lamps
  nb_guest: { up: 48, frames: 4, fps: 4, draw(p, f) {
    const b = 48 + 64;
    p.cobble(8, b - 16, 64, 17).floor();
    p.wall("brick", 12, b - 34, 54, 24).wall("stone", 12, b - 11, 54, 4);
    p.wall("timber", 9, b - 57, 60, 21);
    p.h_(9, b - 36, 60, C.wood[3]).h_(9, b - 35, 60, C.wood[1]).eave(12, b - 34, 54, 2);
    for (const x of [11, 26, 39, 52, 65]) p.rect(x, b - 34, 2, 3, C.wood[2]);
    for (const x of [15, 33, 56]) p.window(x, b - 52, 7, 9, { flowers: true });
    p.chimney(14, 14, 7, 16).chimney(58, 16, 7, 14);
    p.roof(5, b - 85, 68, 30, C.blue, "slate", 8).eave(9, b - 55, 60, 2);
    for (const x of [23, 55]) {
      p.pediment(x, b - 72, 7, 7, "plaster").gable(x, b - 80, 10, 8, 8, C.blue, "slate");
      p.window(x - 2, b - 70, 5, 5);
    }
    p.arch(20, b - 30, 14, 23, C.coal[1]);
    p.door(22, b - 24, 10, 17, C.red);
    p.window(44, b - 28, 13, 11, { shutters: C.teal });
    p.v_(48, b - 28, 11, C.wood[2]).v_(53, b - 28, 11, C.wood[2]);
    const s2 = [0, 1, 0, -1][f];
    p.h_(66, b - 34, 11, C.metal[2]).v_(68 + s2, b - 33, 3, C.metal[3]).v_(74 + s2, b - 33, 3, C.metal[3]);
    p.rect(65 + s2, b - 30, 13, 11, C.wood[2]).rect(66 + s2, b - 29, 11, 9, C.wood[4]).stamp(67 + s2, b - 28, ["......gg.", ".....g...", "r.....gg.", "rwwbbbbb.", "rrrrrrrrr", "r.......r"], { r: C.wood[1], w: C.plaster[5], b: C.red[3], g: C.gold[4] });
    p.lantern(16, b - 8).lantern(39, b - 8);
    p.rect(44, b - 9, 18, 3, C.wood[4]).h_(44, b - 7, 18, C.wood[2]).v_(46, b - 6, 5, C.wood[1]).v_(59, b - 6, 5, C.wood[1]);
    p.rect(62, b - 9, 13, 9, C.red[2]).h_(62, b - 9, 13, C.red[4]).v_(65, b - 9, 9, C.gold[3]).v_(71, b - 9, 9, C.gold[3]);
    p.sack(48, b - 9, C.sand);
    p.bush(9, b - 3, 5, 5, C.leaf, C.pink[3]).barrel(2, b - 9);
  } },
  // the embassy: a pale stone hall with columns, a clock in the pediment, a copper roof and every town's banner
  nb_embassy: { up: 56, frames: 4, fps: 5, draw(p, f) {
    const b = 56 + 64;
    p.cobble(8, b - 14, 96, 15).patch(17, b - 6, 9, 5, C.green, 3).patch(95, b - 6, 9, 5, C.green, 3).floor();
    p.roof(6, b - 76, 34, 28, C.teal, "tile", 6).roof(72, b - 76, 34, 28, C.teal, "tile", 0);
    p.wall("stone", 10, b - 50, 92, 36, C.sand);
    p.eave(10, b - 50, 92, 2);
    for (const x of [14, 26, 79, 91]) {
      p.window(x, b - 43, 7, 11);
      p.h_(x - 1, b - 46, 9, C.plaster[5]).h_(x - 1, b - 45, 9, C.plaster[2]);
    }
    p.wall("plaster", 36, b - 64, 40, 50);
    p.roof(33, b - 90, 46, 22, C.teal, "tile", 8);
    for (let i = 0; i <= 25; i++) {
      const h = Math.round(18 * (1 - i / 25));
      for (const x of [56 - i, 56 + i]) {
        p.v_(x, b - 62 - h, h, C.plaster[x < 56 ? 4 : 3]).set(x, b - 63 - h, C.plaster[5]).set(x, b - 62 - h, C.plaster[5]).set(x, b - 61 - h, C.plaster[2]);
      }
    }
    p.rect(30, b - 62, 52, 4, C.plaster[4]).h_(30, b - 62, 52, C.plaster[5]).h_(30, b - 59, 52, C.plaster[1]);
    p.oval(56, b - 70, 6, 6, C.gold[2]).oval(56, b - 70, 4.6, 4.6, C.plaster[5]).v_(56, b - 73, 4, INK).h_(56, b - 70, 3, INK);
    p.rect(55, b - 90, 2, 9, C.gold[3]).oval(56, b - 92, 2, 2, C.gold[4]);
    p.arch(48, b - 46, 16, 33, C.coal[1]);
    p.door(50, b - 38, 12, 24, C.wood);
    p.v_(56, b - 38, 24, C.wood[0]).set(54, b - 26, C.gold[4]).set(58, b - 26, C.gold[4]).glow(50, b - 45, 12, 5, C.fire[4]);
    for (const x of [33, 42, 66, 75]) column2(p, x, b - 56, 43);
    for (let i = 0; i < 4; i++) {
      p.rect(32 - i * 2, b - 13 + i * 3, 48 + i * 4, 3, C.stone[4]).h_(32 - i * 2, b - 13 + i * 3, 48 + i * 4, C.stone[5]).h_(32 - i * 2, b - 11 + i * 3, 48 + i * 4, C.stone[2]);
    }
    p.rect(50, b - 13, 12, 12, C.red[3]).v_(50, b - 13, 12, C.gold[3]).v_(61, b - 13, 12, C.gold[3]);
    banner(p, "reed", 11, b - 31, 9, 16, f);
    banner(p, "bracken", 23, b - 31, 9, 16, (f + 1) % 4);
    banner(p, "amber", 79, b - 31, 9, 16, (f + 2) % 4);
    banner(p, "cinder", 91, b - 31, 9, 16, (f + 3) % 4);
    for (const x of [8, 100]) {
      p.v_(x, b - 92 + 8, 18, C.wood[3]).stamp(x + 1, b - 84, [["bbbbb.", "bbbbbb", "bbb..."], ["bbbb..", "bbbbbb", "..bbbb"], ["bbbbb.", "..bbbb", "bbb..."], ["bbbbbb", "bbbbb.", "......"]][f], { b: C.blue[3] });
    }
    for (const x of [18, 94]) {
      p.rect(x - 3, b - 6, 7, 6, C.brick[3]).h_(x - 3, b - 6, 7, C.brick[5]);
      p.ball(x, b - 10, 4, 5, C.leaf, 1, 5).ball(x, b - 17, 3, 3, C.leaf, 1, 5);
    }
    p.lantern(29, b - 2).lantern(84, b - 2);
  } },
  // Reedwater's gift: a pool with a wattle weir funnelling into woven traps, a reed hut and eels smoking
  nb_weir: { up: 34, frames: 4, fps: 4, draw(p, f) {
    const b = 34 + 32;
    p.patch(40, b - 12, 34, 13, C.sand, 2).oval(45, b - 11, 30, 11, C.water[2]).oval(46, b - 12, 25, 8, C.water[3]);
    for (let i = 0; i < 6; i++) p.h_(22 + (hash(i, 2) * 40 | 0) + f, b - 18 + i * 3, 5, C.water[i % 2 ? 4 : 5]);
    p.floor();
    p.wall("plank", 8, b - 26, 22, 16);
    p.door(13, b - 22, 7, 12, C.wood);
    p.roof(4, b - 46, 30, 21, C.thatch, "thatch", 8).eave(8, b - 25, 22, 2);
    p.v_(18, b - 51, 6, C.wood[2]).set(16, b - 51, C.wood[3]).set(21, b - 50, C.wood[3]);
    p.v_(50, b - 40, 24, C.wood[2]).v_(74, b - 40, 24, C.wood[1]).h_(48, b - 39, 29, C.wood[4]).h_(48, b - 38, 29, C.wood[1]);
    for (let i = 0; i < 4; i++) p.stamp(53 + i * 6, b - 37, [".k.", "aab", ".ab", "aa.", "ab.", ".ab", ".ab", "aa.", "b.."], { a: C.metal[4], b: C.metal[2], k: C.coal[1] }, !!(i % 2));
    const wattle = (x0, y0, x1, y1) => {
      for (let i = 0; i <= 5; i++) {
        const x = x0 + (x1 - x0) * i / 5 | 0, y = y0 + (y1 - y0) * i / 5 | 0;
        p.v_(x, y - 7, 9, C.wood[2]).v_(x + 1, y - 7, 9, C.wood[4]);
      }
      p.line(x0, y0 - 5, x1, y1 - 5, C.wood[3]).line(x0, y0 - 2, x1, y1 - 2, C.wood[3]).line(x0, y0 - 4, x1, y1 - 4, C.wood[1]);
    };
    wattle(20, b - 7, 42, b - 1);
    wattle(75, b - 14, 56, b - 1);
    p.oval(49, b - 2, 9, 5, C.thatch[1]).oval(49, b - 3, 8, 4, C.thatch[3]);
    for (let x = 42; x < 58; x += 3) p.line(x, b - 6, x + 2, b + 1, C.thatch[1]).line(x + 2, b - 6, x, b + 1, C.thatch[5]);
    p.oval(49, b - 3, 2.6, 2, C.coal[0]);
    const jy = [0, 5, 7, 3][f];
    if (jy) p.stamp(31 + f * 3, b - 12 - jy, ["..aaaa..", ".aa..aa.", "ab....ak", "b......."], { a: C.metal[4], b: C.metal[2], k: C.coal[0] });
    p.h_(32, b - 8, 10, C.water[5]);
    for (const [x, y] of [[72, b - 4], [76, b - 9], [5, b - 5]]) {
      p.v_(x, y - 10, 11, C.leaf[3]).v_(x + 2, y - 7, 8, C.leaf[4]).v_(x - 2, y - 6, 7, C.leaf[2]).rect(x, y - 13, 2, 4, C.wood[3]);
    }
    p.barrel(34, b - 14);
  } },
  // Brackenhold's gift: a timber headframe with a turning wheel over a stone-ringed shaft, and a loaded cart
  nb_shaft: { up: 46, frames: 4, fps: 7, draw(p, f) {
    const b = 46 + 64;
    p.patch(40, b - 20, 34, 22, C.rock, 2).floor();
    p.ball(16, b - 36, 11, 10, C.rock, 1, 4).ball(10, b - 30, 7, 6, C.rock, 1, 4);
    p.wall("stone", 48, b - 36, 27, 20);
    p.door(56, b - 30, 9, 14, C.wood);
    p.roof(45, b - 54, 33, 19, C.red, "plank", 4).eave(48, b - 35, 27, 2);
    p.chimney(66, b - 62, 6, 12, C.stone);
    p.oval(32, b - 14, 17, 9, C.stone[2]).oval(32, b - 16, 17, 9, C.stone[4]).oval(32, b - 16, 12, 6, C.coal[0]).h_(24, b - 17, 16, C.coal[1]);
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * 6.283;
      p.line(32 + Math.cos(a) * 12, b - 16 + Math.sin(a) * 6, 32 + Math.cos(a) * 17, b - 16 + Math.sin(a) * 9, C.stone[2]);
    }
    p.v_(26, b - 20, 8, C.wood[3]).v_(30, b - 20, 8, C.wood[3]);
    for (let y = 0; y < 8; y += 3) p.h_(26, b - 19 + y, 5, C.wood[4]);
    const beam3 = (x0, y0, x1, y1) => p.line(x0, y0, x1, y1, C.wood[4]).line(x0 + 1, y0, x1 + 1, y1, C.wood[2]).line(x0 + 2, y0, x1 + 2, y1, C.wood[1]);
    beam3(14, b - 13, 26, b - 70);
    beam3(48, b - 13, 36, b - 70);
    beam3(19, b - 36, 43, b - 36);
    beam3(20, b - 38, 40, b - 58);
    beam3(41, b - 38, 22, b - 58);
    p.rect(23, b - 72, 18, 4, C.wood[3]).h_(23, b - 72, 18, C.wood[5]).h_(23, b - 69, 18, C.wood[1]);
    const cx = 32, cy = b - 79;
    p.oval(cx, cy, 10, 10, C.metal[1]).oval(cx, cy, 8, 8, C.metal[4]).oval(cx, cy, 6.4, 6.4, C.coal[2]);
    for (let k = 0; k < 3; k++) {
      const a = k * 1.047 + f * 0.262, dx = Math.cos(a) * 7, dy = Math.sin(a) * 7;
      p.line(cx - dx, cy - dy, cx + dx, cy + dy, C.metal[4]);
    }
    p.oval(cx, cy, 2, 2, C.gold[3]);
    const d = [0, 4, 8, 4][f];
    p.v_(cx + 8, cy, 62 - d, C.sand[2]);
    p.rect(cx + 5, b - 22 - d, 8, 7, C.wood[3]).h_(cx + 5, b - 22 - d, 8, C.wood[5]).h_(cx + 5, b - 19 - d, 8, C.metal[3]).rect(cx + 6, b - 24 - d, 6, 2, C.coal[2]);
    p.h_(44, b - 3, 34, C.metal[3]).h_(44, b - 1, 34, C.metal[1]);
    for (let x = 45; x < 78; x += 5) p.v_(x, b - 3, 4, C.wood[2]);
    p.ball(57, b - 14, 6, 4, C.coal, 1, 5).ball(65, b - 15, 5, 4, C.stone, 2, 5).rect(50, b - 13, 22, 8, C.metal[2]).h_(50, b - 13, 22, C.metal[4]).h_(50, b - 6, 22, C.metal[0]).v_(55, b - 12, 6, C.metal[1]).v_(66, b - 12, 6, C.metal[1]);
    for (const x of [54, 67]) p.oval(x, b - 4, 3.4, 3.4, C.coal[1]).oval(x, b - 4, 1.4, 1.4, C.metal[4]);
    p.lantern(8, b - 2);
    p.line(70, b - 36, 77, b - 20, C.wood[4]).h_(74, b - 20, 6, C.metal[4]).set(73, b - 19, C.metal[3]);
    p.crate(2, b - 12, 9);
  } },
  // Ambermead's gift: a great blossom tree hung with ribbons, the whole street dancing round it
  nb_maytree: { up: 60, frames: 8, fps: 6, draw(p, f) {
    const b = 60 + 32, cx = 24;
    p.patch(cx, b - 9, 20, 10, C.green, 3).floor();
    p.rect(cx - 3, b - 40, 7, 32, C.wood[3]).v_(cx - 3, b - 40, 32, C.wood[4]).v_(cx + 2, b - 40, 32, C.wood[2]).v_(cx + 3, b - 40, 32, C.wood[1]);
    p.line(cx - 2, b - 30, cx - 13, b - 46, C.wood[3]).line(cx + 2, b - 34, cx + 13, b - 48, C.wood[2]).line(cx - 3, b - 9, cx - 8, b - 6, C.wood[3]).line(cx + 3, b - 9, cx + 8, b - 7, C.wood[2]);
    for (const [x, y, rx, ry] of [[-10, 55, 11, 10], [11, 57, 11, 10], [0, 68, 13, 12], [-12, 67, 9, 8], [12, 69, 8, 8], [1, 52, 12, 9], [0, 80, 8, 7]]) p.ball(cx + x, b - y, rx, ry, C.pink, 1, 5);
    for (let i = 0; i < 46; i++) {
      const x = cx - 19 + (hash(i, 1) * 38 | 0), y = b - 80 + (hash(i, 2) * 34 | 0);
      if (p.get(x, y)) p.rect(x, y, 2, 2, i % 5 === 0 ? C.leaf[4] : i % 3 === 0 ? C.plaster[5] : C.pink[4]).set(x, y, i % 5 ? C.snow[5] : C.leaf[5]);
    }
    p.stamp(cx - 2, b - 91, ["..y..", ".yyy.", "yyyyy", ".yyy.", ".y.y."], { y: C.gold[4] });
    const cols = [C.red[3], C.gold[4], C.teal[4], C.blue[4]];
    for (let i = 0; i < 4; i++) {
      const a = f / 8 * 1.571 + i * 1.571, ex = cx + Math.round(Math.cos(a) * 17), ey = b - 16 + Math.round(Math.sin(a) * 6);
      p.line(cx + (i - 2) * 2, b - 46, ex, ey, cols[i]);
    }
    for (let i = 0; i < 4; i++) {
      const a = f / 8 * 1.571 + i * 1.571, x = cx + Math.round(Math.cos(a) * 17), y = b - 2 + Math.round(Math.sin(a) * 6) - (f & 1);
      figure(p, x - 3, y, [C.red, C.gold, C.teal, C.blue][i], Math.sin(a) > 0);
      p.h_(x - 2, y - 12, 5, C.gold[4]).set(x - 1, y - 12, C.pink[4]).set(x + 1, y - 12, C.pink[4]);
    }
  } },
  // Cindermoor's gift: a great trip hammer beating on the anvil beside a roaring forge
  nb_hammer: { up: 46, frames: 6, fps: 8, draw(p, f) {
    const b = 46 + 64;
    p.patch(40, b - 18, 34, 20, C.coal, 3).floor();
    p.wall("brick", 6, b - 52, 32, 38);
    p.chimney(10, b - 86, 10, 24);
    p.chimney(26, b - 76, 7, 14);
    p.roof(3, b - 70, 38, 20, C.slate, "slate", 5).eave(6, b - 51, 32, 2);
    p.arch(12, b - 40, 20, 24, C.coal[0]);
    p.flame(22, b - 18, 1.1, f).flame(17, b - 17, 0.6, f + 2).flame(27, b - 17, 0.7, f + 4);
    p.h_(13, b - 17, 18, C.fire[2]).h_(14, b - 16, 16, C.fire[1]);
    for (const x of [44, 72]) {
      p.rect(x, b - 60, 5, 50, C.wood[3]).v_(x, b - 60, 50, C.wood[5]).v_(x + 4, b - 60, 50, C.wood[1]).rect(x - 2, b - 12, 9, 5, C.stone[3]).h_(x - 2, b - 12, 9, C.stone[5]);
    }
    p.rect(41, b - 66, 39, 7, C.wood[3]).h_(41, b - 66, 39, C.wood[5]).h_(41, b - 60, 39, C.wood[1]);
    for (const x of [44, 74]) p.rect(x, b - 65, 3, 5, C.metal[3]);
    const lift2 = [16, 19, 20, 12, 0, 5][f], hy = b - 36 - lift2;
    p.v_(59, b - 59, hy - (b - 59), C.sand[2]).v_(60, b - 59, hy - (b - 59), C.sand[1]);
    p.rect(52, hy, 17, 12, C.metal[2]).h_(52, hy, 17, C.metal[4]).v_(52, hy, 12, C.metal[3]).v_(68, hy, 12, C.metal[0]).h_(52, hy + 11, 17, C.metal[0]).rect(52, hy + 3, 17, 3, C.red[3]).h_(52, hy + 3, 17, C.red[4]);
    for (const x of [54, 60, 66]) p.set(x, hy + 4, C.gold[4]);
    p.rect(54, b - 16, 13, 10, C.wood[2]).h_(54, b - 16, 13, C.wood[4]).h_(54, b - 11, 13, C.metal[3]);
    p.rect(52, b - 22, 17, 4, C.metal[3]).h_(50, b - 22, 21, C.metal[5]).rect(56, b - 18, 9, 2, C.metal[1]);
    p.rect(54, b - 25, 14, 3, C.fire[3]).h_(55, b - 25, 12, C.fire[5]).glow(54, b - 25, 14, 3, C.fire[4]);
    if (f === 4 || f === 5) {
      const r = f === 4 ? 6 : 11;
      for (let i = 0; i < 10; i++) {
        const sx = 61 + Math.round((i < 5 ? -1 : 1) * (r + i % 5 * 2)), sy = b - 25 - Math.round(i % 5 * (f === 4 ? 2.6 : 1.4));
        p.rect(sx, sy, 2, 2, C.fire[i % 2 ? 4 : 5]).glow(sx, sy, 2, 2, C.fire[5]);
      }
    }
    p.ball(10, b - 6, 9, 6, C.coal, 1, 4).rect(8, b - 11, 2, 2, C.coal[5]);
    p.barrel(28, b - 1).h_(29, b - 9, 4, C.water[4]);
    p.line(36, b - 14, 40, b - 2, C.metal[4]).line(40, b - 14, 36, b - 2, C.metal[2]);
    p.logs(66, b + 1, 2);
  } },
  // Highcairn's gift: a slim stone tower of lit reading rooms under a steep blue spire
  nb_tower: { up: 90, frames: 4, fps: 3, draw(p, f) {
    const b = 90 + 64;
    p.patch(40, b - 18, 33, 20, C.green, 3);
    for (let i = 0; i < 7; i++) p.oval(40, b - 1 - i * 2, 6, 1.4, C.stone[4]);
    p.floor();
    p.wall("stone", 48, b - 40, 26, 30, C.sand);
    p.window(55, b - 32, 6, 10).window(65, b - 32, 6, 10);
    p.roof(46, b - 58, 32, 19, C.blue, "slate", 5).eave(48, b - 39, 26, 2);
    p.wall("stone", 16, b - 100, 34, 90);
    p.shade(42, b - 100, 4, 90, 1).shade(46, b - 100, 4, 90, 2);
    for (const y of [b - 40, b - 72, b - 100]) p.rect(14, y, 38, 3, C.plaster[4]).h_(14, y, 38, C.plaster[5]).h_(14, y + 2, 38, C.plaster[2]).shade(16, y + 3, 34, 2, 1);
    p.arch(25, b - 30, 16, 21, C.coal[1]);
    p.door(27, b - 24, 12, 15, C.blue);
    for (const y of [b - 62, b - 91]) for (const x of [22, 37]) {
      p.arch(x, y, 8, 15, C.coal[1]);
      p.rect(x + 1, y + 4, 6, 10, C.blue[1]).v_(x + 4, y + 4, 10, C.wood[2]).h_(x + 1, y + 8, 6, C.wood[2]).set(x + 2, y + 5, C.blue[4]).glow(x + 1, y + 4, 3, 10, C.fire[4]).glow(x + 5, y + 4, 2, 10, C.fire[3]).h_(x - 1, y + 15, 10, C.plaster[4]);
    }
    for (let j = 0; j < 40; j++) {
      const h = 2 + Math.round(j * 0.5);
      for (let x = -h; x <= h; x++) {
        const q = x / h;
        p.set(33 + x, b - 139 + j, C.blue[j % 5 === 4 ? 1 : (x + (j / 5 | 0) * 3 + 99) % 6 === 0 ? 1 : q < -0.55 ? 4 : q < 0.15 ? 3 : 2]);
      }
    }
    p.h_(10, b - 100, 47, C.gold[2]);
    p.window(31, b - 113, 5, 7);
    p.v_(33, b - 150, 11, C.metal[2]).stamp(34, b - 150, [["gggg.", "ggggg", "g...."], ["ggg..", "ggggg", "..ggg"], ["gggg.", ".gggg", "gg..."], ["ggggg", "gggg.", "....."]][f], { g: C.gold[4] });
    for (let i = 0; i < 70; i++) {
      const y = b - 12 - (hash(i, 5) * 50 | 0), x = 16 + (hash(i, 6) * (9 - (b - y) / 8) | 0);
      p.rect(x, y, 2, 2, C.leaf[2 + i % 3]);
    }
    p.rect(3, b - 9, 14, 3, C.wood[4]).h_(3, b - 7, 14, C.wood[2]).v_(4, b - 6, 5, C.wood[1]).v_(15, b - 6, 5, C.wood[1]);
    figure(p, 6, b - 5, C.blue);
    p.stamp(55, b - 9, [".rrrrr.", ".wwwwwr", "bbbbbbb", "bwwwwwb", "ggggggg", "gwwwwwg", "ggggggg"], { r: C.red[3], w: C.plaster[5], b: C.blue[3], g: C.green[3] });
    p.lantern(46, b - 4).bush(70, b - 6, 6, 5, C.leaf, C.blue[4]);
    if (f & 1) p.set(9, b - 120, C.gold[5]).glow(9, b - 120, 2, 2);
    else p.set(62, b - 104, C.gold[5]).glow(62, b - 104, 2, 2);
  } }
};
var cache3 = /* @__PURE__ */ new Map();
var pic2 = (key, w, h, draw) => {
  let s2 = cache3.get(key);
  if (!s2) {
    const p = new Px(w, h);
    draw(p);
    p.outline();
    s2 = { w, h, c: p.canvas(), g: p.glowCanvas(), px: p };
    cache3.set(key, s2);
  }
  return s2;
};
function body(p, id, x, y, dir, f, hat = true) {
  const c = CLOTH[id], K = { h: c[2], H: c[4], s: C.skin[4], S: C.skin[3], k: C.coal[1], a: c[4], b: c[3], c: c[2], d: C.wood[1], g: C.gold[4], w: C.wood[2] };
  const bob = f % 2 ? 1 : 0;
  const top = dir === "side" ? ["...HHh...", "..HHhhh..", ".hhhhhhh.", "...ssk...", "...sssS..", "..abbc...", ".aabbbc..", ".aabsbc..", ".aggggc..", ".abbbbcc."] : dir === "down" ? ["...HHh...", "..HHhhh..", ".hhhhhhh.", "..sksks..", "...sss...", "..abbbc..", ".aabbbcc.", ".sabbbcs.", "..ggggg..", ".abbbbbc."] : ["...HHh...", "..HHhhh..", ".hhhhhhh.", "..ddddd..", "...ddd...", "..abbbc..", ".aawwwcc.", ".sawwwcs.", "..gwwwg..", ".abbbbbc."];
  p.stamp(x, y - 14 + bob, top, K);
  const legs = dir === "side" ? [["..d..d...", ".d....d..", ".kk...kk."], ["...dd....", "...dd....", "...kkk..."], ["..dd.d...", "..d...d..", "..kk..kk."], ["...dd....", "...dd....", "...kkk..."]][f] : [["..dd.dd..", "..dd.dd..", "..kk.kk.."], ["..dd.dd..", "..kk.dd..", ".....kk.."], ["..dd.dd..", "..dd.dd..", "..kk.kk.."], ["..dd.dd..", "..dd.kk..", "..kk....."]][f];
  p.stamp(x, y - 4 + bob, legs, K);
  if (bob) p.h_(x + 2, y - 1, 5, 0);
}
var bearer = (id, dir, f) => pic2(`be${id}${dir}${f}`, 22, 31, (p) => {
  body(p, id, 10, 29, dir, f);
  p.v_(3, 4, 25, C.wood[3]).v_(4, 4, 25, C.wood[1]).rect(2, 2, 4, 2, C.gold[4]);
  const c = CLOTH[id];
  for (let i = 0; i < 9; i++) {
    const s2 = [0, 1, 0, -1][(f + (i >> 2)) % 4];
    p.v_(5 + i, 5 + s2, 10 - (i > 6 ? 2 : 0), c[i < 2 ? 4 : i > 6 ? 2 : 3]);
  }
  badge(p, id, 7, 7 + [0, 1, 0, -1][f]);
  p.h_(5, 21, 6, CLOTH[id][3]).rect(4, 20, 2, 2, C.skin[4]);
});
var cart2 = (id, f, gift2) => pic2(`ct${id}${f}${gift2}`, 38, 24, (p) => {
  const c = CLOTH[id];
  if (gift2) {
    p.rect(4, 6, 9, 8, C.wood[4]).h_(4, 6, 9, C.wood[5]).v_(8, 6, 8, c[3]).h_(4, 9, 9, c[3]).stamp(6, 3, ["cc.cc", ".ccc.", "..c.."], { c: c[4] });
    p.ball(16, 10, 5, 5, C.sand, 1, 5).h_(15, 6, 3, C.wood[2]);
  } else {
    p.ball(8, 10, 6, 5, C.sand, 1, 5).ball(16, 11, 5, 4, c, 1, 5).h_(7, 6, 3, C.wood[2]);
  }
  p.rect(2, 13, 20, 4, C.wood[3]).h_(2, 13, 20, C.wood[5]).h_(2, 16, 20, C.wood[1]).h_(2, 14, 20, c[3]);
  p.line(21, 15, 28, 14, C.wood[2]);
  p.oval(9, 18, 4.5, 4.5, C.wood[1]).oval(9, 18, 3, 3, C.wood[4]);
  const a = f * 0.785;
  p.line(9 - Math.cos(a) * 3, 18 - Math.sin(a) * 3, 9 + Math.cos(a) * 3, 18 + Math.sin(a) * 3, C.wood[1]).line(9 + Math.sin(a) * 3, 18 - Math.cos(a) * 3, 9 - Math.sin(a) * 3, 18 + Math.cos(a) * 3, C.wood[1]).set(9, 18, C.metal[4]);
  body(p, id, 27, 23, "side", f);
});
var post2 = (id, f) => pic2(`po${id}${f}`, 30, 42, (p) => {
  p.v_(8, 6, 34, C.wood[3]).v_(9, 6, 34, C.wood[2]).v_(10, 6, 34, C.wood[1]).oval(9, 5, 2, 2, C.gold[4]);
  banner(p, id, 13, 8, 11, 18, f);
  p.h_(10, 8, 4, C.wood[1]);
  for (const [x, y, r] of [[5, 37, 4], [13, 38, 3], [9, 34, 3], [19, 39, 2]]) p.ball(x, y, r, r - 0.5, C.stone, 1, 5);
});
var lamp2 = pic2.bind(null, "roadlamp", 12, 28, (p) => {
  p.v_(5, 8, 18, C.metal[2]).v_(6, 8, 18, C.metal[1]).rect(3, 25, 6, 2, C.stone[3]).rect(3, 3, 6, 6, C.fire[4]).rect(4, 4, 3, 3, C.fire[5]).h_(2, 2, 8, C.metal[1]).h_(4, 1, 4, C.metal[2]).h_(3, 9, 6, C.metal[1]).glow(3, 3, 6, 6, C.fire[4]);
});
var stake = pic2.bind(null, "roadstake", 10, 14, (p) => {
  p.v_(4, 3, 10, C.wood[4]).v_(5, 3, 10, C.wood[2]).rect(6, 3, 3, 3, C.red[3]);
});
var waiting = (id, f) => pic2(`wa${id}${f}`, 18, 34, (p) => {
  body(p, id, 4, 33, "down", f === 3 ? 2 : 0);
  p.rect(12, 24, 4, 5, C.plaster[5]).h_(12, 25, 4, C.plaster[2]).h_(12, 27, 4, C.plaster[2]);
  const y = 2 + [0, 1, 2, 1][f];
  p.oval(8, y + 6, 6, 6, C.gold[3]).oval(7, y + 5, 4, 4, C.gold[4]).rect(8, y + 2, 2, 5, C.red[2]).rect(8, y + 8, 2, 2, C.red[2]).set(5, y + 3, C.gold[5]).glow(3, y + 2, 10, 9, C.gold[3]);
});
var feastPic = (id, f) => pic2(`fe${id}${f}`, 100, 54, (p) => {
  for (const x of [3, 95]) p.v_(x, 4, 46, C.wood[3]).v_(x + 1, 4, 46, C.wood[1]);
  for (let x = 4; x < 95; x++) p.set(x, 5 + Math.round(Math.sin((x - 4) / 91 * 3.1416) * 7), C.coal[2]);
  for (let i = 1; i < 8; i++) {
    const x = 4 + i * 11.4 | 0, y = 6 + Math.round(Math.sin(i / 8 * 3.1416) * 7), c = [C.fire, C.red, C.gold, C.teal][i % 4];
    p.rect(x - 1, y, 4, 5, c[3]).h_(x - 1, y, 4, c[4]).set(x, y + 2, C.fire[5]).glow(x - 1, y, 4, 5, C.fire[4]);
  }
  const ids2 = [C.red, CLOTH[id], C.green, CLOTH[id], C.blue];
  for (let i = 0; i < 5; i++) figure(p, 12 + i * 16, 35 + ((f + i) % 4 === 0 ? -1 : 0), ids2[i], i & 1);
  p.rect(8, 31, 84, 7, C.plaster[5]).h_(8, 37, 84, C.plaster[3]);
  for (let x = 8; x < 92; x += 6) p.rect(x, 38, 4, 3, C.red[3]).h_(x + 1, 41, 2, C.red[3]);
  p.ball(24, 31, 6, 3, C.autumn, 2, 5).h_(17, 34, 14, C.metal[4]).rect(30, 29, 2, 3, C.plaster[4]);
  p.ball(50, 30, 5, 4, C.sand, 2, 5).rect(62, 27, 5, 7, C.gold[3]).h_(62, 27, 5, C.plaster[5]).v_(67, 29, 3, C.gold[2]);
  p.ball(77, 31, 5, 3, C.red, 2, 5).rect(75, 28, 2, 2, C.leaf[4]);
  p.rect(39, 30, 3, 4, C.wood[4]).rect(86, 30, 3, 4, C.wood[4]);
  p.v_(12, 38, 9, C.wood[2]).v_(87, 38, 9, C.wood[2]);
  for (let i = 0; i < 4; i++) figure(p, 20 + i * 18, 53 - ((f + i * 2) % 4 === 1 ? 1 : 0), [CLOTH[id], C.wood, CLOTH[id], C.pink][i], i > 1);
});
var open = (g2, k) => !g2.occ[k] && g2.terrain[k] !== T.WATER && !SOLID.has(g2.terrain[k]);
function route(g2, from, dir) {
  const sx = Math.min(N6 - 2, Math.max(1, Math.floor(from.x + from.w / 2))), sy = Math.min(N6 - 2, from.y + from.h), start2 = sy * N6 + sx;
  const L = Math.hypot(dir[0], dir[1]), tx = sx + dir[0] / L * 18, ty = sy + dir[1] / L * 18, prev = /* @__PURE__ */ new Map([[start2, -1]]), q = [start2];
  let best2 = start2, bd = 1e9;
  for (let i = 0; i < q.length && i < 2200; i++) {
    const k = q[i], x = k % N6, y = k / N6 | 0, d = Math.hypot(x - tx, y - ty);
    if (d < bd) {
      bd = d;
      best2 = k;
    }
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const X = x + a, Y = y + b, j = Y * N6 + X;
      if (X < 1 || Y < 1 || X >= N6 - 1 || Y >= N6 - 1 || prev.has(j) || !open(g2, j)) continue;
      prev.set(j, k);
      q.push(j);
    }
  }
  const path = [];
  for (let k = best2; k >= 0; k = prev.get(k)) path.push(k);
  return path.reverse();
}
var built = (g2, t2) => g2.buildings.find((b) => b.type === t2 && b.build <= 0);
function routes(g2, st, x) {
  const home = built(g2, "nb_embassy") || built(g2, "nb_guest"), from = home || g2.buildings.find((b) => b.type === "hearth");
  const key = `${g2.version}|${g2.mapVersion}|${from?.id || 0}|${g2.buildings.length}|${metIds(st).join()}`;
  if (key !== x.key) {
    x.key = key;
    x.home = home;
    x.paths = {};
    if (from) for (const id of metIds(st)) {
      const p = route(g2, from, TOWNS[id].dir);
      if (p.length >= 3) x.paths[id] = p;
    }
  }
  return x.paths || {};
}
var roadIds = (st, paths) => (st.road.done ? st.road.partners || [] : st.road.stage > 0 ? metIds(st).filter((id) => st.towns[id].fav >= 60) : []).filter((id) => paths[id]);
function ground(v, g2, st, x, c, L, T8) {
  const paths = routes(g2, st, x), ids2 = roadIds(st, paths);
  if (!ids2.length) return;
  const stage = st.road.done ? 3 : st.road.stage, seen2 = /* @__PURE__ */ new Set();
  const tile = (k) => cache3.get(`rt${stage}${k}`) || pic2(`rt${stage}${k}`, Z, Z, (p) => {
    for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) {
      const n = hash(i + k * 7, j, 3), X = i * 5 + 1 + (j & 1) * 2, Y = j * 4 + 1;
      if (Math.hypot(X - 14, Y - 14) > 17 || n < 0.12) continue;
      if (stage === 1) p.rect(X, Y, 5, 3, C.soil[n > 0.8 ? 4 : 3]).set(X + 1, Y + 1, C.soil[2]);
      else if (stage === 2) p.rect(X, Y, 4, 3, C.sand[n > 0.6 ? 3 : 2]).h_(X, Y, 3, C.sand[4]);
      else p.rect(X, Y, 4, 3, C.stone[n > 0.6 ? 4 : 3]).h_(X, Y, 3, C.stone[5]).h_(X, Y + 3, 4, C.stone[1]);
    }
    p.fl = p.d.map((q) => q ? 1 : 0);
    p.fd = p.d.slice();
  });
  for (const id of ids2) for (const k of paths[id]) {
    if (seen2.has(k) || g2.road[k]) continue;
    seen2.add(k);
    const X = k % N6 * Z - L, Y = Math.floor(k / N6) * Z - T8;
    if (X > -Z && Y > -Z && X < v.W && Y < v.H) c.drawImage(tile(k).c, X, Y);
  }
}
function frame(v, g2, st, x, dt) {
  const paths = routes(g2, st, x), clock4 = v.clock, pace = Math.min(3, g2.pace ?? 1);
  x.t = (x.t ?? 40) + dt * pace;
  const inV = (X, Y) => X > v.left - 80 && X < v.left + v.W + 80 && Y > v.top - 60 && Y < v.top + v.H + 90;
  const flap = Math.floor(clock4 * 5) % 4;
  const party = (id, path, f, out, gift2) => {
    const pos = out ? f : 1 - f, step3 = pace ? Math.floor(clock4 * 7) % 4 : 0;
    const [X, Y, dx, dy] = v.along(path, pos), sx = (dx || 0) * (out ? 1 : -1), sy = (dy || 0) * (out ? 1 : -1);
    if (!inV(X, Y)) return;
    const dir = sx ? "side" : sy > 0 ? "down" : "up", flip = sx < 0;
    v.put(bearer(id, dir, step3), X, Y + 8, { flip });
    const [X2, Y2, dx2] = v.along(path, Math.max(0, Math.min(1, pos - (out ? 1 : -1) * 1.1 / Math.max(1, path.length - 1))));
    v.put(cart2(id, step3, gift2 ? 1 : 0), X2, Y2 + 9, { flip: (dx2 || 0) * (out ? 1 : -1) < 0 });
  };
  IDS.forEach((id, i) => {
    const path = paths[id], t2 = st.towns[id];
    if (!path || !t2?.met) return;
    const walk = path.length / 1.1, rest = 45 - tierOf(t2.fav) * 9, cycle = walk * 2 + rest, u = (x.t + i * 17) % cycle;
    if (t2.fav >= 15 && x.home) {
      if (u < walk) party(id, path, u / walk, false);
      else if (u > walk + 8 && u < walk * 2 + 8) party(id, path, (u - walk - 8) / walk, true);
    }
    const trip = st.trips.findLast((w) => w.town === id);
    if (trip) {
      const e = (g2.time - trip.t) / (walk * 0.8);
      if (e >= 0 && e < 1) party(id, path, e, !["hello", "ask", "expert"].includes(trip.kind), true);
    }
    const end = path[path.length - 1], X = (end % N6 + 0.5) * Z, Y = (Math.floor(end / N6) + 0.9) * Z;
    if (inV(X, Y)) v.put(post2(id, (flap + i) % 4), X + 8, Y);
  });
  const ids2 = roadIds(st, paths);
  if (ids2.length) {
    const seen2 = /* @__PURE__ */ new Set();
    for (const id of ids2) paths[id].forEach((k, j) => {
      if (j % 5 !== 3 || seen2.has(k)) return;
      seen2.add(k);
      const X = k % N6 * Z + 29, Y = Math.floor(k / N6) * Z + 18;
      if (inV(X, Y)) v.put(st.road.done ? lamp2() : stake(), X, Y);
    });
  }
  const home = x.home;
  if (!home) return;
  const hx = (home.x + home.w / 2) * Z, hy = (home.y + home.h) * Z;
  if (st.reqs.length) v.put(waiting(st.reqs[0].town, Math.floor(clock4 * 4) % 4), hx + home.w * 16 + 6, hy + 2);
  if (st.feast > g2.time) {
    const last2 = st.trips.findLast((w) => w.kind === "feast");
    v.put(feastPic(last2?.town || metIds(st)[0] || "amber", Math.floor(clock4 * 3) % 4), hx, hy + 56);
  }
  if (home.type === "nb_guest") metIds(st).forEach((id, i) => v.put(pennant(id, (flap + i) % 4), home.x * Z + 5 + i * ((home.w * Z - 10) / 4), hy + 13, { ns: true }));
}
var pennant = (id, f) => pic2(`pe${id}${f}`, 12, 19, (p) => {
  p.v_(2, 2, 16, C.wood[2]).set(2, 1, C.gold[4]);
  const c = CLOTH[id];
  for (let i = 0; i < 7; i++) p.v_(3 + i, 2 + (i + f >> 1 & 1), 7 - (i >> 1), c[i < 2 ? 4 : 3]);
});
var neighbours_view_default = { sprites, goods: {}, ground, frame, art: { bearer, cart: cart2, post: post2, lamp: lamp2, stake, waiting, feastPic, pennant } };

// ../kindlemark-site-full/src/ext/wild.view.js
init_data();
init_wild();
var N7 = 72;
var Z2 = 32;
var cache4 = /* @__PURE__ */ new Map();
var pic3 = (key, w, h, draw) => {
  let s2 = cache4.get(key);
  if (!s2) {
    const p = new Px(w, h);
    draw(p);
    p.outline();
    s2 = { w, h, c: p.canvas(), g: p.glowCanvas(), px: p };
    cache4.set(key, s2);
  }
  return s2;
};
function leg2(p, x, y, gy, ph, col, foot, wide = 2, stride = 2) {
  const dx = ph < 0 ? 0 : [stride, 0, -stride, 0][ph], lift2 = ph === 3 ? 2 : 0, mid = y + gy >> 1, kx = x + (dx >> 1) + (ph === 3 ? 1 : 0);
  for (let i = 0; i < wide; i++) p.line(x + i, y, kx + i, mid, col);
  for (let i = 0; i < Math.max(1, wide - 1); i++) p.line(kx + i, mid, x + dx + i, gy - lift2, col);
  p.h_(x + dx, gy - lift2, wide, foot);
}
var PH = (f, k) => f < 0 ? -1 : (f + k) % 4;
var BEAST = {
  // deer: slim legs, cream rump, spotted back, branching antlers
  deer: { w: 30, h: 30, draw(p, f, pose2, pale, male = true) {
    const K = pale ? { a: C.snow[4], b: C.snow[2], h: C.snow[5], w: C.snow[5], n: C.gold[3], m: C.gold[4], k: C.blue[1], d: C.snow[1] } : { a: C.wood[4], b: C.wood[3], h: C.wood[5], w: C.plaster[4], n: C.plaster[2], m: C.sand[3], k: C.coal[0], d: C.wood[2] };
    const bob = f >= 0 && f % 2 ? 1 : 0;
    leg2(p, 7, 20, 28, PH(f, 2), K.d, C.coal[1], 2);
    leg2(p, 18, 20, 28, PH(f, 0), K.d, C.coal[1], 2);
    p.stamp(3, 14 + bob, ["...hhhhhhhhhhh....", ".hhaawaaaawaaaah..", "wwaaaaawaaaaaaaaa.", "wwwaaaaaaaaaaaaaw.", "wwbbaaaaaaaaaaaww.", ".wbbbbbwwwwwaaaw..", "...bbb.......bb..."], K);
    leg2(p, 4, 20, 28, PH(f, 0), K.b, C.coal[0], 2);
    leg2(p, 16, 20, 28, PH(f, 2), K.b, C.coal[0], 2);
    p.rect(4, 19 + bob, 3, 2, K.a);
    const antler = (x, y) => male && p.stamp(x, y, ["m.........m", "n...m..m..n", "nn..n..n.nn", ".nn.n..nnn.", "..nnn..nn..", "...nn.nn...", "....n.n...."], K);
    if (pose2 === "graze") {
      p.stamp(18, 17, ["aaa.......", "haaa......", ".aaaa.....", "..aaaaa...", "...baaaaa.", "....baakaa", ".....baaaa", "......bawk"], K);
      if (male) p.stamp(19, 12, ["m.....m", "nn..m.n", ".n..nnn", ".nn.n..", "..nnn..", "...n..."], K);
    } else {
      p.stamp(16, 8 + bob, ["......aa....", "....haaaaa..", "....aaaakaa.", "....aaaaaaak", "...baaawwww.", "..baaaw.....", "..aaaw......", ".baaaw......", "baaaw......."], K);
      p.set(19, 8 + bob, K.b).set(19, 7 + bob, K.a).set(20, 9 + bob, K.w);
      antler(16, 1 + bob);
    }
    if (pale) for (const [x, y] of [[2, 6], [8, 10], [27, 18], [13, 4]]) {
      p.set(x, y, C.ice[4]).glow(x, y, 1, 1, C.ice[5]);
    }
  } },
  // boar: humped, dark bristle mane, pink snout, white tusk
  boar: { w: 27, h: 21, draw(p, f, pose2, big) {
    const K = { a: C.soil[2], b: C.soil[1], h: C.soil[3], m: C.coal[2], n: C.coal[1], s: C.pink[3], t: C.pink[2], w: C.plaster[5], k: C.coal[0] };
    leg2(p, 7, 14, 19, PH(f, 2), C.soil[0], C.coal[0], 2, 1);
    leg2(p, 17, 14, 19, PH(f, 0), C.soil[0], C.coal[0], 2, 1);
    const y = pose2 === "graze" ? 2 : 0, bob = f >= 0 && f % 2 ? 1 : 0;
    p.stamp(2, 3 + bob, ["......mmmm..........", "....mmnmmmmmm.......", "...mmaamnmnmmmm.....", "..hhhhhaaaamnmmm....", ".hhhaaaaaaaaaaaaa...", "hhaaaaaaaaaaaaaaaa..", "haaaaaaaaaaaaaaaaa..", "aaaaaaaaaaaaaaaaaa..", "baaaaaaaaaaaaaaaa...", ".bbaaaaaaaaaaaaa....", "..bbbbaaaaaaabb.....", "....bbbbbbbbb......."], K);
    leg2(p, 4, 14, 19, PH(f, 0), K.b, K.k, 2, 1);
    leg2(p, 14, 14, 19, PH(f, 2), K.b, K.k, 2, 1);
    p.stamp(15, 6 + bob + y, [".nn.......", ".nsn......", ".hhhaa....", "haakaaa...", "aaaaaaaaa.", "baaaaaaass", "bbaaaaawsk", ".bbaaaawtt", "...bbb.w.."], K);
    p.set(1, 8 + bob, K.n).set(0, 9 + bob, K.n).set(1, 7 + bob, K.a);
  } },
  // wolf: grey, pale chest and muzzle, pointed ears, bushy tail
  wolf: { w: 30, h: 22, draw(p, f, pose2) {
    const K = { a: C.stone[3], b: C.stone[2], h: C.stone[4], w: C.stone[5], k: C.coal[0], y: C.gold[4], n: C.stone[1] };
    const bob = f >= 0 && f % 2 ? 1 : 0;
    leg2(p, 9, 14, 20, PH(f, 2), K.n, K.b, 2);
    leg2(p, 18, 14, 20, PH(f, 0), K.n, K.b, 2);
    p.stamp(0, 6 + bob, [".aa..............", "ahha..hhhhhhhh...", "ahhaahhaaaaaaah..", "wahaaaaaaaaaaaaa.", ".wwbaaaaaaaaaaww.", "....bbaaaaaaawww.", ".....bbbwwwwwww..", "......bb....ww..."], K);
    p.rect(14, 7 + bob, 5, 5, K.a).h_(14, 7 + bob, 4, K.h).rect(16, 11 + bob, 3, 2, K.w);
    leg2(p, 6, 13, 20, PH(f, 0), K.a, K.w, 2);
    leg2(p, 16, 13, 20, PH(f, 2), K.a, K.w, 2);
    if (pose2 === "howl") p.stamp(15, 0, [".........kk", "........aww", ".......aaw.", "..a...aaaw.", "..an.aayw..", "..aaaaaw...", "..aaaaaw...", ".aaaaaww...", "aaaaawww..."], K);
    else p.stamp(16, 3 + bob + (pose2 === "graze" ? 5 : 0), [".a...a.....", ".an..an....", ".ahaaaa....", "haaaaaaa...", "haaaayaaa..", "aaaawwwwwwk", "baawwwwwww.", ".bbwww....."], K);
  } },
  // otter: long low body, cream face, thick tail; frames 0..3 lope
  otter: { w: 25, h: 15, draw(p, f, pose2) {
    const K = { a: C.wood[3], b: C.wood[2], h: C.wood[4], w: C.plaster[4], k: C.coal[0], d: C.wood[1] };
    const arch2 = f === 1 || f === 2 ? 1 : 0;
    leg2(p, 8, 9, 13, PH(f, 2), K.d, K.d, 2, 1);
    leg2(p, 15, 9, 13, PH(f, 0), K.d, K.d, 2, 1);
    p.stamp(0, 6 - arch2, [".......hhhh.......", "d....hhaaaaahh....", "bb..haaaaaaaaaah..", ".abbaaaaaaaaaaaa..", "..bbbaaaaaawwww...", "......bbbwwww....."], K);
    leg2(p, 5, 9, 13, PH(f, 0), K.b, K.d, 2, 1);
    leg2(p, 13, 9, 13, PH(f, 2), K.b, K.d, 2, 1);
    if (pose2 === "graze") p.stamp(14, 0, ["..bhhh...", ".hhaaaaa.", ".haakaaa.", ".aawwkwwk", "..wwwwww.", "..awww...", ".aawww...", ".aaaw...."], K);
    else p.stamp(15, 3 - arch2, [".b...b...", ".hhhhhh..", "hhaakaaa.", "aaaawwwwk", ".awwwwww.", "..awww..."], K);
  } },
  // beaver: round, big flat crosshatched tail, orange teeth
  beaver: { w: 24, h: 16, draw(p, f, pose2) {
    const K = { a: C.wood[3], b: C.wood[2], h: C.wood[4], w: C.sand[2], k: C.coal[0], d: C.wood[1], t: C.coal[3], u: C.coal[2], o: C.fire[3] };
    leg2(p, 9, 11, 14, PH(f, 2), K.d, K.d, 2, 1);
    leg2(p, 15, 11, 14, PH(f, 0), K.d, K.d, 2, 1);
    p.stamp(0, 10, ["..ttttt..", ".tutututt", "tututututt", ".utututu."], K);
    p.stamp(6, 3, ["....hhhh.....", "..hhhaaah....", ".hhaaaaaaa...", "hhaaaaaaaaa..", "haaaaaaaaaaa.", "aaaaaaaaaawww", "baaaaaaawwww.", "bbaaaaawwww..", ".bbbbbbbbb..."], K);
    leg2(p, 8, 11, 14, PH(f, 0), K.b, K.d, 2, 1);
    leg2(p, 14, 11, 14, PH(f, 2), K.b, K.d, 2, 1);
    p.stamp(14, 2 + (f >= 0 && f % 2 ? 1 : 0), [".bb......", "bhhhhh...", "haaaaah..", "aaakaaaa.", "aaaaaaakk", ".aawwwww.", "..wwwoo..", ".....oo.."], K);
    if (pose2 === "graze") p.line(14, 12, 23, 9, C.wood[5]).line(14, 13, 23, 10, C.wood[2]).set(20, 8, C.leaf[4]).set(21, 7, C.leaf[4]).set(21, 8, C.leaf[3]);
  } },
  // bear: huge shoulder hump, round ears, tan muzzle
  bear: { w: 34, h: 26, draw(p, f, pose2) {
    const K = { a: C.wood[2], b: C.wood[1], h: C.wood[3], j: C.wood[4], w: C.sand[2], x: C.sand[3], k: C.coal[0] };
    leg2(p, 9, 17, 24, PH(f, 2), K.b, K.b, 4, 2);
    leg2(p, 22, 17, 24, PH(f, 0), K.b, K.b, 4, 2);
    const bob = f >= 0 && f % 2 ? 1 : 0;
    p.stamp(1, 4 + bob, [".............jjjj.......", "...........jjhhhhjj.....", "......jjjjjhhhhhhhhj....", "....jjhhhhhhhhaaaaahh...", "...jhhhhaaaaaaaaaaaaah..", "..jhhaaaaaaaaaaaaaaaaaa.", ".jhhaaaaaaaaaaaaaaaaaaa.", ".hhaaaaaaaaaaaaaaaaaaaa.", "hhaaaaaaaaaaaaaaaaaaaaaa", "haaaaaaaaaaaaaaaaaaaaaaa", "haaaaaaaaaaaaaaaaaaaaaaa", ".baaaaaaaaaaaaaaaaaaaaa.", ".bbaaaaaaabbbbaaaaaaaaa.", "..bbbbbbbbb...bbbbbbbb..", "...bbbbbb.......bbbb...."], K);
    leg2(p, 4, 17, 24, PH(f, 0), K.a, K.b, 4, 2);
    leg2(p, 18, 17, 24, PH(f, 2), K.a, K.b, 4, 2);
    const y = (pose2 === "graze" ? 14 : 6) + bob;
    p.stamp(21, y, [".bb....bb...", "bhxb..bhxb..", "bhhhhhhhhb..", "jhhhhhhhhh..", "hhhhhhkhhhh.", "hhhhhhhxxxxx", "ahhhhhxxxxkk", "aahhhhwwwww.", ".aaahhhww...", "...aaaa....."], K);
  } },
  // heron: stilt legs, slate wings, white neck in an S, gold bill, black plume
  heron: { w: 22, h: 30, draw(p, f, pose2) {
    const K = { a: C.slate[3], b: C.slate[2], h: C.slate[4], d: C.slate[1], w: C.snow[5], v: C.snow[3], k: C.coal[0], o: C.gold[3], p: C.gold[4] };
    leg2(p, 9, 19, 28, PH(f, 2), C.gold[1], C.gold[1], 1, 2);
    p.stamp(1, 12, ["......hhhh....", "....hhhhhhhh..", "..hhhaaaaaaaw.", ".hhaabbbaaaaww", "haabbbbbbaaaww", "abbddddbbaaww.", "bddddd.bbaww..", "dd..........."], K);
    leg2(p, 11, 19, 28, PH(f, 0), C.gold[2], C.gold[2], 1, 2);
    p.h_(10 + (f < 0 ? 0 : [3, 1, -1, 1][PH(f, 0)]), 28 - (PH(f, 0) === 3 ? 2 : 0), 3, C.gold[2]);
    if (pose2 === "graze") {
      p.stamp(11, 15, ["ww.......", "wwww.....", "..wwwk...", "....wkww.", "....vwwww", ".......oo", "........op", ".........o"], K);
    } else {
      p.stamp(9, 1, ["kk..........", "..kkkwww....", "....wwkww...", "....wwwwoooo", "....vww..ppp", "...vww......", "..vww.......", "..vww.......", "...vww......", "....vww.....", "....vwww....", "...vwwww....", "...vwww....."], K);
    }
  } }
};
var beast = (s2, f = -1, pose2 = "", tag = "") => pic3(`${s2}|${f}|${pose2}|${tag}`, BEAST[s2].w, BEAST[s2].h, (p) => {
  BEAST[s2].draw(p, f, pose2, false, !tag.includes("doe"));
  if (tag.includes("collar")) {
    const [x, y, w] = { wolf: [18, 11, 4], otter: [15, 8, 4], beaver: [15, 9, 4], bear: [22, 15, 5] }[s2];
    p.line(x, y, x + w - 1, y + 3, C.red[3]).line(x + 1, y, x + w - 1, y + 2, C.red[4]).set(x + w - 1, y + 4, C.gold[4]);
  }
});
var swimmer = (s2, f) => pic3(`swim${s2}|${f}`, BEAST[s2].w + 6, 14, (p) => {
  const b = beast(s2, -1, "").px, cut = s2 === "otter" ? 9 : 9;
  for (let y = 0; y < cut; y++) for (let x = 0; x < b.w; x++) {
    const c = b.d[y * b.w + x];
    if (c) p.set(x + 3, y + 12 - cut + (f === 1 ? 1 : 0), c);
  }
  p.floor();
  const w = C.water[5], v = C.water[4];
  p.h_(2 - (f & 1), 12, 7, w).h_(12 + (f & 1), 13, 8, v).h_(b.w - 2 + (f & 1), 12, 6, w).h_(0 + f, 10, 3, v);
});
var fawnSleep = (f) => pic3("bearsleep" + f, 40, 26, (p) => {
  p.ball(20, 17, 18, 11, C.stone, 1, 4).ball(20, 12, 14, 6, C.snow, 2, 5).oval(22, 20, 11, 6, C.coal[0]);
  const u = f ? 1 : 0;
  p.oval(21, 21 - u, 9, 4 + u, (x, y) => C.wood[y < -0.4 ? 3 : y < 0.3 ? 2 : 1]).oval(27, 22, 4, 3, C.wood[3]).rect(29, 23, 4, 2, C.sand[2]).set(33, 23, C.coal[0]).h_(26, 21, 2, C.coal[0]).oval(25, 19, 1.5, 1.5, C.wood[2]).oval(29, 19, 1.5, 1.5, C.wood[2]);
  p.h_(2, 24, 36, C.snow[4]).h_(5, 25, 28, C.snow[2]);
  for (let i = 0; i < 5; i++) p.line(6 + i, 9 + i, 2 + i * 2, 5 + i * 2, C.leaf[2]);
  if (f) p.rect(34, 14, 2, 2, C.snow[5]).rect(36, 10, 2, 2, C.snow[4]);
});
var dam = (f) => pic3("dam" + f, 44, 22, (p) => {
  const stick = (x0, y0, x1, y1, a) => {
    p.line(x0, y0, x1, y1, C.wood[a]).line(x0, y0 + 1, x1, y1 + 1, C.wood[a - 2]);
    p.set(x1, y1, C.sand[3]).set(x0, y0, C.sand[2]);
  };
  p.oval(22, 15, 17, 5, C.soil[1]).ball(22, 12, 12, 7, C.wood, 0, 3);
  for (let i = 0; i < 17; i++) {
    const x = 4 + (hash(i, 1) * 26 | 0), y = 8 + i % 8, dx = 7 + (hash(i, 2) * 6 | 0), dy = (hash(i, 3) * 7 | 0) - 3;
    stick(x, y + (dy < 0 ? 2 : 0), x + dx, y + dy, 2 + i % 4);
  }
  p.oval(18, 7, 3, 2, C.soil[2]).oval(26, 9, 2, 1, C.soil[3]).rect(29, 5, 2, 2, C.leaf[4]).set(31, 4, C.leaf[5]).v_(29, 6, 4, C.wood[2]);
  p.h_(3 + f, 19, 9, C.water[5]).h_(20 - f, 20, 12, C.water[4]).h_(34 + f, 18, 7, C.water[5]).h_(8, 21, 6, C.water[4]);
});
var hawk = (f) => pic3("hawk" + f, 30, 18, (p) => {
  const K = { a: C.soil[3], b: C.soil[2], d: C.soil[1], w: C.plaster[5], k: C.coal[0], y: C.gold[4] };
  const wing = [["aa.........", ".aaaa......", "..aaaaaa...", "...abbbaaa.", "....dbbbbaa", "......dbbb."], ["...........", "...........", "aaaaaaaaaa.", ".dbabbbbbaa", "...ddbbbbb.", "..........."], ["...........", "...........", "...........", "...aaaaaaa.", "..abbbbbbaa", ".adbbddb..."]][f];
  p.stamp(3, 3, wing, K).stamp(16, 3, wing, K, true);
  p.stamp(11, 7, ["..wkw...", "..wyw...", ".abbba..", ".abwwa..", "..bwb...", "..ddd...", ".d.d.d.."], K);
});
var LEG = {
  stag: (f) => pic3("lstag" + f, 56, 58, (p) => {
    const gl = (x, y, w = 1, h = 1, c = C.ice[5]) => p.rect(x, y, w, h, c).glow(x, y, w, h, c);
    const K = { a: C.snow[4], b: C.snow[3], h: C.snow[5], d: C.snow[1], k: C.blue[1] };
    leg2(p, 17, 40, 55, -1, C.snow[2], C.gold[3], 3);
    leg2(p, 34, 40, 55, -1, C.snow[2], C.gold[3], 3);
    p.ball(23, 36, 16, 9, C.snow, 2, 5).ball(36, 34, 8, 9, C.snow, 2, 5);
    leg2(p, 11, 40, 55, -1, K.b, C.gold[4], 3);
    leg2(p, 30, 40, 55, -1, K.b, C.gold[4], 3);
    p.oval(7, 31, 3, 4, K.h);
    for (let j = 0; j < 15; j++) p.h_(34 + (j >> 2), 34 - j, 9 - (j >> 2), K.a).set(34 + (j >> 2), 34 - j, K.b);
    for (let j = 0; j < 8; j++) p.h_(39 + (j & 1), 33 - j * 1, 6 - (j >> 1), K.h);
    p.ball(42, 19, 6, 5, C.snow, 3, 5).rect(45, 19, 8, 4, K.a).h_(45, 22, 7, K.d).rect(52, 19, 2, 2, K.k).rect(44, 17, 2, 2, K.k).set(44, 17, C.ice[4]).glow(44, 17, 2, 2, C.ice[5]);
    p.stamp(33, 14, ["hh...", "ahhh.", ".abbh", "..aah"], K);
    const tine = (pts) => {
      for (let i = 1; i < pts.length; i++) {
        const [a, b] = pts[i - 1], [c, d] = pts[i];
        p.line(a, b, c, d, C.gold[4]).line(a + 1, b, c + 1, d, C.gold[2]);
      }
      const [x, y] = pts[pts.length - 1];
      p.set(x, y, C.gold[5]).glow(x - 1, y, 2, 2, C.gold[5]);
    };
    tine([[40, 15], [34, 11], [27, 11], [21, 7], [19, 2]]);
    tine([[34, 11], [33, 5], [35, 2]]);
    tine([[27, 11], [25, 5], [27, 1]]);
    tine([[27, 11], [21, 13], [16, 11]]);
    tine([[43, 14], [45, 9], [43, 5], [44, 1]]);
    tine([[45, 9], [50, 7], [52, 3]]);
    tine([[45, 11], [50, 12], [54, 9]]);
    for (const [x, y] of [[18, 32], [24, 30], [29, 33], [15, 37]]) p.rect(x, y, 2, 2, C.gold[5]).glow(x, y, 2, 2, C.gold[4]);
    for (let i = 0; i < 9; i++) {
      const x = 3 + (i * 17 + f * 2) % 50, y = 52 - (i * 11 + f * 7) % 42;
      if (!p.get(x, y)) {
        gl(x, y, 2, 1);
        gl(x, y - 1, 1, 1);
      }
    }
  }),
  boar: (f) => pic3("lboar" + f, 62, 46, (p) => {
    leg2(p, 18, 33, 43, -1, C.coal[1], C.coal[0], 4, 1);
    leg2(p, 38, 33, 43, -1, C.coal[1], C.coal[0], 4, 1);
    p.oval(25, 26, 20, 13, (u, v) => C.rock[v > 0.55 ? 0 : v > 0.15 ? 1 : u + v < -0.7 ? 3 : 2]);
    for (let i = 0; i < 46; i++) {
      const x = 8 + (hash(i, 8) * 32 | 0), y = 18 + (hash(i, 9) * 16 | 0);
      p.line(x, y, x - 2, y + 2, C.rock[y > 27 ? 0 : 3]);
    }
    leg2(p, 11, 34, 43, -1, C.rock[1], C.coal[0], 4, 1);
    leg2(p, 32, 34, 43, -1, C.rock[1], C.coal[0], 4, 1);
    p.ball(22, 14, 12, 4, C.leaf, 1, 5).ball(33, 11, 8, 3, C.leaf, 1, 5);
    for (let i = 0; i < 16; i++) p.rect(11 + i * 2, 16 + (hash(i, 4) * 4 | 0), 2, 1 + i % 3, C.leaf[2]);
    p.v_(18, 4, 9, C.wood[2]).v_(19, 4, 9, C.wood[4]).ball(18, 4, 5, 4, C.leaf, 2, 5).ball(23, 6, 3, 2, C.leaf, 2, 5).set(17, 3, C.pink[4]).set(20, 5, C.pink[4]).set(24, 12, C.gold[4]).set(30, 9, C.pink[3]).set(27, 11, C.snow[5]);
    for (let i = 0; i < 9; i++) p.line(36 + i * 2, 14 + (i >> 1), 34 + i * 2, 8 + i, C.coal[2]);
    p.oval(45, 27, 11, 10, C.coal[0]).oval(46, 27, 10, 9, (u, v) => C.rock[v > 0.4 ? 1 : u + v < -0.6 ? 4 : v < -0.1 ? 3 : 2]).rect(51, 27, 8, 8, C.rock[2]).h_(51, 27, 8, C.rock[4]).rect(57, 26, 3, 9, C.pink[3]).set(58, 29, C.coal[0]).set(58, 32, C.coal[0]);
    p.stamp(38, 15, ["nn.....", "nssn...", ".nsssn.", "..nnnnn"], { n: C.rock[1], s: C.pink[2] });
    p.rect(48, 23, 3, 2, C.fire[4]).glow(48, 23, 3, 2, C.fire[5]).h_(47, 22, 5, C.coal[1]);
    p.line(46, 32, 58, 36, C.coal[1]).line(46, 33, 57, 37, C.coal[1]);
    const tusk = (x, y, a, b) => p.line(x, y, x + 4, y + 2, a).line(x + 4, y + 2, x + 8, y - 4, a).line(x, y + 1, x + 4, y + 3, a).line(x + 5, y + 2, x + 9, y - 3, b).line(x + 8, y - 4, x + 7, y - 7, a);
    tusk(48, 33, C.plaster[5], C.plaster[3]);
    for (const [x, d] of [[1, 0], [50, 1]]) {
      const y = 39 - (f + d & 1);
      p.oval(x + 5, y, 5, 3, C.soil[3]).h_(x + 2, y - 1, 7, C.sand[3]).h_(x + 1, y + 1, 8, C.sand[3]).oval(x + 10, y - 1, 2.6, 2.6, C.soil[3]).set(x + 11, y - 2, C.coal[0]).rect(x + 12, y - 1, 2, 2, C.pink[3]).v_(x + 2, y + 3, 3, C.soil[1]).v_(x + 7, y + 3, 3, C.soil[1]);
    }
  }),
  heron: (f) => pic3("lheron" + f, 48, 64, (p) => {
    leg2(p, 20, 41, 61, -1, C.gold[1], C.gold[2], 2);
    p.h_(18, 61, 7, C.gold[2]);
    p.ball(20, 34, 14, 9, C.ice, 1, 5);
    for (let i = 0; i < 6; i++) {
      const y = 31 + i * 3;
      p.line(27 - i, y, 3 + i, y + 6 + (f & 1), C.blue[i & 1 ? 3 : 4]).line(27 - i, y + 1, 3 + i, y + 7 + (f & 1), C.blue[2]).rect(2 + i, y + 6 + (f & 1), 2, 2, C.gold[4]);
    }
    leg2(p, 24, 41, 61, -1, C.gold[3], C.gold[4], 2);
    p.h_(23, 61, 7, C.gold[4]);
    const neck = [[30, 33], [33, 31], [34, 28], [31, 25], [28, 22], [28, 18], [30, 15], [32, 13]];
    for (const [x, y] of neck) p.ball(x, y, 3, 3, C.snow, 3, 5);
    p.ball(33, 13, 5, 4, C.snow, 3, 5).line(37, 12, 46, 14, C.gold[4]).line(37, 13, 46, 14, C.gold[3]).line(37, 14, 44, 15, C.gold[2]).rect(34, 11, 2, 2, C.blue[1]).glow(34, 11, 2, 2, C.ice[5]);
    p.line(30, 11, 16, 8 + f, C.blue[3]).line(30, 12, 18, 13 + f, C.blue[4]).line(29, 12, 14, 11 + f, C.ice[3]);
    p.stamp(28, 2, ["p...p...p", "pp.ppp.pp", "gpgggggpg", "gggrgrggg", "ooooooooo"], { p: C.gold[5], g: C.gold[3], o: C.gold[2], r: C.water[4] }).glow(28, 2, 9, 3, C.gold[4]);
    for (const [x, y] of [[29, 36], [26, 38], [32, 37]]) p.rect(x, y, 2, 3, C.snow[5]);
    p.h_(9 - f, 62, 14, C.water[5]).h_(28 + f, 63, 14, C.water[5]).h_(14, 63, 9, C.water[4]);
    for (let i = 0; i < 7; i++) {
      const x = 4 + (i * 13 + f * 3) % 40, y = 52 - (i * 9 + f * 8) % 46;
      if (!p.get(x, y)) p.rect(x, y, 2, 2, C.ice[4]).glow(x, y, 2, 2, C.ice[5]);
    }
  })
};
function frame2(v, g2, st, x, dt, frac) {
  if (st.score === null) return;
  const t2 = g2.time + (g2.pace ? (frac || 0) * 0.5 : 0), clock4 = v.clock, live = (g2.pace ?? 1) > 0;
  const inV = (X, Y) => X > v.left - 70 && X < v.left + v.W + 70 && Y > v.top - 70 && Y < v.top + v.H + 90;
  for (const s2 of IDS2) {
    const n = Math.min(40, herdSize(st, s2));
    if (asleep(g2, s2)) {
      if (n) for (const k of (st.herds[s2] || []).slice(0, 2)) {
        if (k < 0 || g2.occ[k]) continue;
        const X = (k % N7 + 0.5) * Z2, Y = (Math.floor(k / N7) + 0.8) * Z2;
        if (inV(X, Y)) v.put(fawnSleep(Math.floor(clock4 * 0.7) & 1), X, Y);
      }
      continue;
    }
    for (let i = 0; i < n; i++) {
      const P2 = 9, T8 = t2 + i * 2.7, m = T8 % P2, tau = t2 + Math.min(P2, m * 1.8) - m, w = where(g2, st, s2, i, tau), w2 = w && where(g2, st, s2, i, tau + 1);
      if (!w) continue;
      const X = Math.round(w.x * Z2), Y = Math.round(w.y * Z2 + 6);
      if (!inV(X, Y)) continue;
      const moving = live && m < P2 / 1.8, flip = w2.x < w.x, wet = SPECIES[s2].wet, k = g2.terrain[Math.floor(w.y) * N7 + Math.floor(w.x)];
      const f = moving ? Math.floor(clock4 * (s2 === "wolf" || s2 === "otter" ? 8 : 5) + i) % 4 : -1;
      if (wet && s2 !== "heron" && k === T8.WATER && v.season !== 3) {
        v.put(swimmer(s2, Math.floor(clock4 * 3 + i) % 3), X, Y - 4, { flip, ns: true });
        continue;
      }
      const idle = !moving && (i + Math.floor(T8 / P2)) % 3 !== 0 && m < P2 - 1.5, pose2 = idle ? s2 === "wolf" && i === 0 && v.night > 0.4 ? "howl" : "graze" : "";
      v.put(beast(s2, f, pose2, s2 === "deer" && i % 3 === 1 ? "doe" : ""), X, Y, { flip, ns: wet && s2 === "heron" });
    }
  }
  if (st.pop.beaver >= 3) for (const [j, k] of (st.herds.beaver || []).slice(0, 4).entries()) {
    if (k < 0) continue;
    const X = (k % N7 + 0.5) * Z2, Y = (Math.floor(k / N7) + 0.9) * Z2;
    if (inV(X, Y)) v.put(dam(Math.floor(clock4 * 2 + j) & 1), X + (j & 1 ? 10 : -10), Y, { ns: true });
  }
  const cur = activeLegend(st);
  if (cur && needsMet(g2, st, cur) && st.legends[cur].home >= 0 && LEG[cur]) {
    const k = st.legends[cur].home, X = (k % N7 + 0.5) * Z2, Y = (Math.floor(k / N7) + 0.85) * Z2;
    if (inV(X, Y)) v.put(LEG[cur](Math.floor(clock4 * 2.5) % 4), X, Y, { flip: Math.sin(clock4 * 0.15) < 0, dy: cur === "heron" ? 2 : 0 });
  }
  for (const p of st.pals) {
    if (!palWorks(g2, st, p)) continue;
    const b = g2.byId.get(p.at) || g2.buildings.find((q) => q.type === "wild_mews");
    if (!b) continue;
    const cx = (b.x + b.w / 2) * Z2, cy = (b.y + b.h) * Z2, ph = clock4 * (p.kind === "bear" ? 0.12 : 0.35) + p.id * 2, rx = b.w * Z2 / 2 + 6;
    if (p.kind === "hawk") {
      v.put(hawk([0, 1, 2, 1][Math.floor(clock4 * 7) % 4]), cx + Math.cos(ph * 2) * 48, cy - 16 + Math.sin(ph * 2) * 20, { dy: -52, ns: true, flip: Math.sin(ph * 2) > 0 });
      continue;
    }
    const s2 = p.kind === "hound" ? "wolf" : p.kind, c = Math.cos(ph), stop = Math.abs(c) < 0.35;
    v.put(beast(s2, live && !stop ? Math.floor(clock4 * 7) % 4 : -1, "", "collar"), cx + Math.sin(ph) * rx, cy + 4 + Math.abs(c) * 8, { flip: c < 0 });
  }
}
var antlers = (p, x, y) => p.stamp(x, y, ["o...........o", "o..o.....o..o", "oo.o.....o.oo", ".oooo...oooo.", "...oo...oo...", "....ooooo....", ".....sks.....", "......s......"], { o: C.plaster[4], s: C.plaster[5], k: C.wood[1] });
var sprites2 = {
  // a log lodge with a mossy shingle roof, antlers on the gable, a tall watch post, a stretched hide and the woodpile
  wild_lodge: { up: 46, frames: 4, fps: 5, draw(p, f) {
    const b = 46 + 64;
    p.patch(38, b - 14, 32, 14, C.green, 3).patch(30, b - 6, 14, 6, C.soil, 3).floor();
    for (const x of [56, 70]) p.v_(x, 30, 74, C.wood[3]).v_(x + 1, 30, 74, C.wood[1]);
    p.line(57, 74, 70, 56, C.wood[2]).line(57, 56, 70, 74, C.wood[2]);
    p.rect(52, 40, 24, 4, C.wood[4]).h_(52, 43, 24, C.wood[1]);
    p.fence(52, 33, 24);
    p.v_(53, 22, 18, C.wood[2]).v_(74, 22, 18, C.wood[1]);
    for (let i = 0; i < 13; i++) p.h_(64 - 2 - i, 8 + i, 4 + i * 2, C.red[i % 4 === 3 ? 1 : 3]).h_(64 - 2 - i, 8 + i, 2 + i, C.red[i % 4 === 3 ? 2 : 4]);
    p.v_(64, 2, 7, C.wood[1]);
    p.stamp(65, 2, [["ggg.", "gggg", "gg.."], ["gg..", "gggg", ".ggg"], ["ggg.", ".ggg", "gg.."], ["gggg", "ggg.", "...."]][f], { g: C.gold[3] });
    p.wall("stone", 8, b - 20, 46, 6).wall("log", 8, b - 44, 46, 24);
    p.door(16, b - 30, 9, 16, C.teal);
    p.window(34, b - 34, 8, 8, { shutters: C.red });
    p.chimney(10, 34, 8, 20, C.stone);
    p.roof(5, b - 68, 52, 26, C.green, "plank", 5).eave(8, b - 42, 46, 2);
    for (let i = 0; i < 26; i++) p.rect(8 + (hash(i, 3) * 44 | 0), b - 66 + (hash(i, 4) * 8 | 0), 2 + i % 3, 1, C.leaf[3 + (i & 1)]);
    p.pediment(31, b - 62, 14, 14, "plank", C.wood).gable(31, b - 75, 17, 14, 11, C.green, "plank");
    antlers(p, 25, b - 61);
    p.v_(57, b - 24, 22, C.wood[2]).v_(74, b - 24, 22, C.wood[1]).h_(57, b - 24, 18, C.wood[4]);
    p.stamp(59, b - 22, [".ab.......ba.", ".aaa.aaa.aaa.", "..aaaaaaaaa..", "..aacccccaa..", ".aaccccccaaa.", ".aaacccccaaa.", "..aaacccaaa..", "..aaaaaaaaa..", ".aaaa.a.aaaa.", ".ab.......ba."], { a: C.soil[3], b: C.soil[2], c: C.sand[3] });
    p.logs(48, b + 1, 3);
    p.barrel(2, b - 3);
    p.lantern(30, b - 3);
    p.line(27, b - 34, 29, b - 24, C.wood[4]).line(27, b - 14, 29, b - 24, C.wood[4]).v_(26, b - 33, 19, C.plaster[4]);
    p.bush(12, b - 1, 5, 4, C.leaf, C.red[3]).bush(43, b - 1, 4, 3, C.leaf, C.gold[4]);
  } },
  // a round stone mews under a red cone with a hawk on its sill, beside a thatched kennel with a hound at the door
  wild_mews: { up: 48, frames: 6, fps: 3, draw(p, f) {
    const b = 48 + 64;
    p.patch(40, b - 14, 34, 15, C.soil, 3).floor();
    p.wall("stone", 8, b - 62, 32, 50);
    for (let y = b - 62; y < b - 12; y++) {
      p.shade(8, y, 3, 1, -1);
      p.shade(33, y, 4, 1, 1).shade(37, y, 3, 1, 2);
    }
    for (let j = 0; j < 32; j++) {
      const half = 2 + Math.round(j * 0.6);
      for (let x = -half; x <= half; x++) {
        const q = x / half, ring = j % 5 === 4, sh = (x + (Math.floor(j / 5) & 1) * 2 + 60) % 5 === 0;
        p.set(24 + x, b - 93 + j, C.red[ring || sh ? 1 : q < -0.55 ? 4 : q < 0.2 ? 3 : 2]);
      }
    }
    p.h_(4, b - 61, 41, C.wood[4]).h_(4, b - 60, 41, C.wood[1]).eave(8, b - 59, 32, 2);
    p.v_(24, b - 100, 8, C.wood[1]).stamp(25, b - 100, f % 3 ? ["tttt.", "ttttt", "tt..."] : ["ttt..", "ttttt", ".tttt"], { t: C.teal[3] });
    p.arch(15, b - 52, 18, 18, C.coal[0]);
    p.rect(13, b - 35, 22, 3, C.wood[4]).h_(13, b - 32, 22, C.wood[1]);
    const turn = f === 3 || f === 4;
    p.stamp(18, b - 47, ["...aaa...", "..awwwa..", "..wkwwy..", "..awwwyy.", ".abbwwa..", "aabbbwwa.", "abbbbwwa.", "adbbbwa..", ".ddbbb...", "..ddyy...", ".dd.y.y..", ".d......."], { a: C.soil[3], b: C.soil[2], d: C.soil[1], w: C.plaster[5], k: C.coal[0], y: C.gold[4] }, turn);
    p.door(18, b - 27, 10, 15, C.wood);
    p.wall("stone", 42, b - 18, 34, 6).wall("timber", 42, b - 34, 34, 17);
    p.arch(48, b - 30, 12, 18, C.coal[0]);
    p.roof(38, b - 56, 42, 25, C.thatch, "thatch", 6).eave(42, b - 31, 34, 2);
    p.pediment(59, b - 50, 9, 9, "plaster").gable(59, b - 61, 11, 9, 10, C.thatch, "thatch");
    p.stamp(56, b - 49, [".a.a.", ".aaa.", ".....", "aaaaa", ".aaa."], { a: C.wood[2] });
    p.window(66, b - 28, 6, 6, { shutters: C.teal });
    p.stamp(44, b - 19, [".bb.....", "bwaaa...", "bbakaa..", ".baawwkk", "..aawww.", "..aaw...", ".aawwa..", ".bawwaa.", "bbawwab.", "bbaw.ab.", "bbbw.wb.", ".www.ww."], { a: C.autumn[3], b: C.autumn[1], w: C.plaster[5], k: C.coal[0] });
    p.line(44, b - 9, 40, b - 10 - (f & 1) * 4, C.autumn[3]).line(44, b - 8, 40, b - 9 - (f & 1) * 4, C.autumn[2]);
    p.rect(3, b - 12, 7, 10, C.wood[3]).h_(2, b - 13, 9, C.wood[5]).v_(8, b - 12, 10, C.wood[1]);
    p.stamp(3, b - 20, ["..aa..", ".awky.", ".abww.", "abbww.", "abbbw.", ".dd...", ".y.y.."], { a: C.slate[3], b: C.slate[2], d: C.slate[1], w: C.plaster[5], k: C.coal[0], y: C.gold[4] });
    p.oval(68, b - 6, 5, 2, C.brick[4]).h_(65, b - 7, 7, C.red[2]).set(68, b - 8, C.plaster[5]);
    p.sack(32, b - 3).barrel(72, b - 8);
    p.stamp(57, b - 6, [".a....a.", "aaaaaaaa", ".a....a."], { a: C.plaster[5] });
  } }
};
var wild_view_default = {
  sprites: sprites2,
  goods: {},
  frame: frame2,
  // test hook for the art sheet
  art: { beast, swimmer, LEG, hawk, dam, fawnSleep }
};

// ../kindlemark-site-full/src/ext/works.view.js
init_works();
var B3 = (up) => up + 96;
var poly = (p, pts, c) => {
  const ys = pts.map((q) => q[1]);
  for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
    const xs = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
      if (ay <= y + 0.5 !== by <= y + 0.5) xs.push(ax + (y + 0.5 - ay) / (by - ay) * (bx - ax));
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) p.set(x, y, typeof c === "function" ? c(x, y) : c);
  }
  return p;
};
var flag2 = (p, x, y, h, r, f) => {
  p.v_(x, y - h, h, C.wood[2]).v_(x + 1, y - h, h, C.wood[0]).rect(x, y - h - 2, 2, 2, C.gold[4]);
  for (let i = 0; i < 10; i++) {
    const o = Math.round(Math.sin(i * 0.8 - f * 1.57));
    p.v_(x + 2 + i, y - h + o, 6 - (i >> 2), r[3]).set(x + 2 + i, y - h + o, r[4]).set(x + 2 + i, y - h + o + 5 - (i >> 2), r[1]);
  }
};
var banner2 = (p, x, y, h, r, f) => {
  for (let j = 0; j < h; j++) {
    const o = j > h - 4 ? Math.round(Math.sin(f * 1.57 + x)) : 0;
    p.h_(x + o, y + j, 6, r[3]).set(x + o, y + j, r[4]).set(x + 5 + o, y + j, r[1]);
  }
  p.set(x + 2, y + h, r[2]).set(x + 3, y + h, r[2]).h_(x - 1, y - 1, 8, C.gold[3]).rect(x + 2, y + 4, 2, 4, C.gold[4]).rect(x + 1, y + 5, 4, 2, C.gold[4]);
};
var folk = (p, x, y, r, f = 0) => {
  p.stamp(x - 1, y - 13, [".hhhh.", "hhhhhh", "hssss.", ".sess.", ".bbbb.", "bbbbB.", "sbbbBs", ".bbbB.", ".dddd.", ".dd.d.", f ? "dd..dd" : ".dd.dd"], { h: C.wood[1], s: C.skin[4], e: C.wood[0], b: r[3], B: r[2], d: C.wood[1] });
};
var blocks = (p, x, y, r = C.stone) => {
  for (const [a, b] of [[0, 0], [9, 0], [4, -6]]) p.rect(x + a, y - 6 + b, 8, 6, r[3]).h_(x + a, y - 6 + b, 8, r[5]).v_(x + a, y - 6 + b, 6, r[4]).h_(x + a, y - 1 + b, 8, r[1]).v_(x + a + 7, y - 6 + b, 6, r[2]);
};
var planks = (p, x, y) => {
  for (let k = 0; k < 4; k++) p.rect(x + k % 2, y - 3 - k * 3, 20, 3, C.wood[4]).h_(x + k % 2, y - 3 - k * 3, 20, C.wood[5]).h_(x + k % 2, y - 1 - k * 3, 20, C.wood[2]).rect(x + k % 2, y - 3 - k * 3, 2, 3, C.sand[4]);
};
var stone = (p, cx, base, w, h, seed = 0) => {
  const hw = w / 2;
  for (let j = 0; j < h; j++) {
    const t2 = j / h, half = Math.round(hw * (t2 < 0.16 ? 0.55 + t2 * 2.8 : 1) - (hash(j >> 2, seed, 3) > 0.6 ? 1 : 0));
    for (let i = -half; i < half; i++) {
      const n = hash(cx + i >> 1, base + j >> 1, seed);
      p.set(cx + i, base - h + j, C.stone[i < -half + 2 ? 4 : i > half - 3 ? 1 : n > 0.86 ? 4 : n < 0.12 ? 2 : 3]);
    }
  }
  p.h_(cx - hw * 0.4, base - h, hw * 0.8, C.stone[5]);
  for (let i = -hw + 1; i < hw - 1; i++) if (hash(i, seed, 8) > 0.4) p.v_(cx + i, base - 1 - (hash(i, seed, 9) * 4 | 0), 2, C.green[hash(i, seed) > 0.5 ? 2 : 3]);
  if (seed % 3 === 0) p.stamp(cx - 2, base - h + 8, [".gg.", "g..g", "g.gg", ".g.."], { g: C.stone[1] });
};
var stones = { up: 44, draw(p, f) {
  const b = B3(44);
  const at3 = (i) => {
    const a = -Math.PI / 2 + i * Math.PI / 4;
    return [Math.round(56 + Math.cos(a) * 41), Math.round(b - 40 + Math.sin(a) * 30)];
  };
  const up = p.n ?? 8, lintel = p.n === void 0, order2 = [0, 7, 1, 6, 2, 5, 3, 4];
  const draw = (i) => {
    const [x, y] = at3(i);
    if (order2.indexOf(i) >= up) {
      p.oval(x, y + 4, 8, 3, C.soil[1]);
      return;
    }
    stone(p, x, y + 6, 13, [40, 37, 33, 25, 17, 25, 33, 37][i], i);
    if (lintel) for (const [dx, dy] of [[-1, 0], [0, 1], [1, 2], [0, 3], [0, 5], [-1, 6]]) p.rect(x + dx, y - 12 + dy, 2, 1, C.teal[4 + ((f + i) % 4 === 0 ? 1 : 0)]).glow(x + dx, y - 12 + dy, 2, 1, C.teal[5]);
  };
  const link = (i, j) => {
    const [ax, ay] = at3(i), [bx, by] = at3(j);
    poly(p, [[ax - 8, ay - 37], [bx + 8, by - 37], [bx + 8, by - 29], [ax - 8, ay - 29]], (x, y) => C.stone[hash(x >> 1, y >> 1, 4) > 0.8 ? 4 : 3]);
    p.line(ax - 8, ay - 37, bx + 7, by - 37, C.stone[5]).line(ax - 8, ay - 30, bx + 7, by - 30, C.stone[1]).line(ax - 8, ay - 29, bx + 7, by - 29, C.stone[0]);
  };
  if (lintel) {
    for (let y = -36; y <= 36; y++) for (let x = -48; x <= 48; x++) {
      const d = Math.hypot(x / 47, y / 35), n = hash(x + 60 >> 1, y + 60 >> 1, 6);
      if (d < 1 && d > 0.62 + n * 0.08) p.set(56 + x, b - 38 + y, C.sand[d > 0.95 || d < 0.68 ? 1 : n > 0.85 ? 4 : 3]);
      else if (d <= 0.62) p.set(56 + x, b - 38 + y, C.green[n > 0.8 ? 3 : 2]);
    }
    p.floor();
  }
  for (const i of [0, 7, 1]) draw(i);
  if (lintel) {
    link(7, 0);
    link(0, 1);
  }
  for (const i of [6, 2]) draw(i);
  p.oval(56, b - 34, 15, 8, C.stone[2]).oval(56, b - 36, 14, 7, C.stone[4]).rect(46, b - 46, 21, 9, C.stone[3]).h_(46, b - 46, 21, C.stone[5]).rect(44, b - 50, 25, 4, C.stone[4]).h_(44, b - 50, 25, C.stone[5]);
  if (lintel) {
    p.rect(51, b - 54, 11, 4, C.gold[2]).h_(51, b - 54, 11, C.gold[4]);
    p.flame(56, b - 55, 0.9, f);
    for (let i = 0; i < 14; i++) {
      const a = i * 0.449;
      p.oval(Math.round(56 + Math.cos(a) * 21), Math.round(b - 38 + Math.sin(a) * 12), 1, 1, [C.red, C.gold, C.plaster, C.pink][i % 4][4]);
    }
  } else {
    stone(p, 56, b - 38, 11, 7, 2);
    planks(p, 46, b - 24);
  }
  draw(5);
  draw(3);
  draw(4);
  if (lintel) {
    flag2(p, 11, b - 2, 34, C.red, f);
    flag2(p, 91, b - 2, 34, C.teal, f + 1);
    folk(p, 38, b - 16, C.red, f % 2);
    folk(p, 72, b - 18, C.blue, (f + 1) % 2);
    p.bush(26, b - 6, 5, 4, C.leaf, C.pink[3]).bush(84, b - 7, 5, 4, C.leaf, C.gold[4]);
  }
} };
var granary = { up: 52, draw(p, f) {
  const b = B3(52);
  p.rect(12, b - 26, 88, 14, C.coal[1]);
  for (const x of [16, 36, 56, 76, 96]) {
    p.rect(x - 3, b - 24, 7, 14, C.stone[3]).v_(x - 3, b - 24, 14, C.stone[5]).v_(x + 3, b - 24, 14, C.stone[1]);
    p.oval(x, b - 25, 7, 3, C.stone[2]).oval(x, b - 26, 6, 2, C.stone[4]);
    p.oval(x, b - 9, 5, 2, C.stone[2]);
  }
  p.rect(9, b - 32, 94, 5, C.wood[2]).h_(9, b - 32, 94, C.wood[5]).h_(9, b - 28, 94, C.wood[0]);
  p.wall("plank", 12, b - 68, 88, 36, C.red);
  for (const x of [12, 36, 74, 98]) p.rect(x, b - 68, 2, 36, C.plaster[4]).v_(x + 1, b - 68, 36, C.plaster[2]);
  p.brace(15, b - 66, 20, 33).brace(77, b - 66, 20, 33, -1);
  p.rect(43, b - 58, 26, 27, C.plaster[4]).wall("plank", 45, b - 56, 22, 24, C.wood).line(45, b - 56, 55, b - 33, C.plaster[3]).line(66, b - 56, 56, b - 33, C.plaster[3]).v_(55, b - 56, 24, C.wood[0]);
  for (const x of [20, 84]) p.window(x, b - 55, 8, 9, { shutters: C.teal });
  p.roof(6, b - 118, 100, 52, C.thatch, "thatch", 12).eave(12, b - 66, 88, 3);
  p.pediment(56, b - 100, 19, 18, "plank", C.red).gable(56, b - 118, 23, 19, 14, C.thatch, "thatch");
  p.rect(50, b - 96, 13, 14, C.coal[1]).rect(52, b - 88, 9, 6, C.gold[2]).h_(52, b - 88, 9, C.gold[4]);
  p.rect(48, b - 100, 17, 3, C.wood[2]).h_(48, b - 100, 17, C.wood[4]);
  const s2 = [0, 1, 0, -1][f];
  p.line(56, b - 98, 56 + s2 * 2, b - 76, C.sand[3]);
  p.sack(53 + s2 * 2, b - 68);
  for (const x of [26, 86]) {
    p.pediment(x, b - 92, 8, 7, "plank", C.wood).gable(x, b - 100, 10, 8, 8, C.thatch, "thatch");
    p.rect(x - 2, b - 90, 5, 5, C.coal[1]).glow(x - 2, b - 90, 5, 5, C.fire[3]);
  }
  p.v_(56, b - 128, 10, C.metal[2]).stamp(50, b - 130, [".....gg.....", ".g..gggg....", "gggggggggg.g", "..gggggg..gg"], { g: C.gold[3] });
  for (let k = 0; k < 4; k++) p.rect(46 - k, b - 27 + k * 6, 20 + k * 2, 6, C.wood[3]).h_(46 - k, b - 27 + k * 6, 20 + k * 2, C.wood[5]).h_(46 - k, b - 22 + k * 6, 20 + k * 2, C.wood[1]);
  const sheaf = (x, y) => p.stamp(x, y - 14, ["a.ba.ab.a.", "bababababa", ".bcbcbcbc.", "..cbcbcb..", "...cccc...", "...rrrr...", "..cbcbcb..", ".cbcbcbcb.", ".cbcbcbcb.", "cbcbcbcbcb", "ccccdccccc", "d.d.dd.d.d"].slice(0, 14), { a: C.gold[5], b: C.gold[4], c: C.gold[2], d: C.gold[1], r: C.red[3] });
  sheaf(9, b - 1);
  sheaf(20, b + 1);
  sheaf(12, b - 10);
  p.sack(72, b - 2).sack(79, b).sack(76, b - 9).barrel(90, b - 1).barrel(97, b - 3).lantern(38, b - 3);
  flag2(p, 7, b - 62, 16, C.gold, f);
  flag2(p, 93, b - 62, 16, C.gold, f + 2);
} };
var colossus = { up: 92, draw(p, f) {
  const b = B3(92), Q2 = C.gold, G4 = [C.wood[0], C.wood[1], C.wood[3], C.wood[4], C.wood[5], C.sand[3]];
  const step_ = (x, y2, w, h) => {
    p.wall("stone", x, y2, w, h);
    p.rect(x - 2, y2 - 3, w + 4, 4, C.stone[4]).h_(x - 2, y2 - 3, w + 4, C.stone[5]).h_(x - 2, y2, w + 4, C.stone[2]);
  };
  step_(12, b - 18, 88, 16);
  step_(24, b - 34, 64, 14);
  step_(34, b - 52, 44, 16);
  p.rect(44, b - 48, 24, 11, Q2[1]).rect(45, b - 47, 22, 9, Q2[2]).h_(45, b - 47, 22, Q2[4]).oval(56, b - 43, 4, 3, Q2[4]).oval(56, b - 43, 2, 1, Q2[1]);
  const y = b - 54;
  const lit4 = (x0, w) => (x) => G4[x - x0 < w * 0.22 ? 4 : x - x0 < w * 0.6 ? 3 : x - x0 < w * 0.82 ? 2 : 1];
  poly(p, [[42, y - 62], [34, y - 4], [52, y - 6], [52, y - 60]], (x, Y) => C.teal[(x + (Y >> 4)) % 6 < 2 ? 1 : 2]);
  poly(p, [[44, y - 30], [53, y - 30], [50, y], [42, y]], lit4(42, 11));
  poly(p, [[58, y - 30], [68, y - 30], [71, y], [63, y]], lit4(58, 13));
  p.rect(39, y - 3, 13, 4, G4[2]).h_(39, y - 3, 13, G4[5]).rect(62, y - 3, 13, 4, G4[2]).h_(62, y - 3, 13, G4[4]);
  poly(p, [[44, y - 42], [68, y - 42], [72, y - 24], [40, y - 24]], (x, Y) => G4[x % 6 === 0 ? 1 : x < 50 ? 4 : x < 62 ? 3 : 2]);
  poly(p, [[40, y - 70], [72, y - 70], [66, y - 42], [46, y - 42]], lit4(40, 32));
  p.line(55, y - 66, 55, y - 46, G4[1]).line(48, y - 60, 54, y - 57, G4[1]).line(57, y - 57, 64, y - 60, G4[1]);
  p.rect(45, y - 44, 23, 4, C.teal[2]).h_(45, y - 44, 23, C.teal[4]).oval(56, y - 42, 3, 3, Q2[4]);
  for (const [x, w] of [[46, 8], [57, 8]]) p.h_(x, y - 57, w, G4[1]).h_(x + 1, y - 66, w - 2, G4[5]).rect(x + 1, y - 65, 3, 3, G4[5]);
  for (const k of [0, 1]) p.h_(50, y - 53 + k * 4, 5, G4[4]).h_(57, y - 53 + k * 4, 4, G4[2]).h_(50, y - 51 + k * 4, 11, G4[1]);
  for (const x of [44, 60]) p.rect(x, y - 18, 5, 3, G4[5]).h_(x, y - 15, 6, G4[1]);
  poly(p, [[40, y - 70], [46, y - 68], [40, y - 46], [34, y - 50]], lit4(34, 12));
  p.oval(35, y - 44, 11, 13, G4[1]).oval(35, y - 44, 10, 12, (u, v) => u * u + v * v > 0.6 ? G4[u + v < 0 ? 5 : 2] : C.teal[u + v < -0.3 ? 4 : u + v > 0.5 ? 2 : 3]).oval(35, y - 44, 3, 3, G4[4]);
  poly(p, [[66, y - 70], [74, y - 70], [84, y - 94], [77, y - 97]], lit4(66, 18));
  p.oval(80, y - 97, 4, 4, G4[3]);
  p.v_(80, y - 112, 14, G4[2]).v_(81, y - 112, 14, G4[4]);
  poly(p, [[72, y - 116], [90, y - 116], [85, y - 108], [77, y - 108]], lit4(72, 18));
  p.h_(72, y - 116, 18, G4[5]);
  p.flame(81, y - 117, 1.05, f);
  p.rect(52, y - 74, 9, 5, G4[2]);
  p.oval(56, y - 81, 8, 9, G4[3]).oval(53, y - 83, 4, 5, G4[4]);
  p.h_(51, y - 82, 3, G4[0]).h_(58, y - 82, 3, G4[0]).v_(56, y - 81, 4, G4[5]).h_(54, y - 75, 5, G4[1]);
  p.rect(48, y - 90, 17, 4, Q2[2]).h_(48, y - 90, 17, Q2[5]);
  for (const [dx, h] of [[-8, 6], [-4, 9], [0, 12], [4, 9], [8, 6]]) poly(p, [[55 + dx, y - 90 - h], [58 + dx, y - 89], [53 + dx, y - 89]], Q2[dx < 0 ? 5 : 3]);
  for (let i = 0; i < 90; i++) {
    const x = 36 + (hash(i, 3, 1) * 40 | 0), Y = y - (hash(i, 5, 2) * 70 | 0), c = p.get(x, Y);
    if (c === G4[2] || c === G4[1]) p.rect(x, Y, 2 + i % 2, 2, C.teal[3]).h_(x, Y, 2, C.teal[4]);
  }
  p.lantern(17, b - 2).lantern(95, b - 2);
  p.bush(30, b - 3, 5, 4, C.leaf, C.red[3]).bush(82, b - 3, 5, 4, C.leaf, C.gold[4]);
  folk(p, 46, b + 1, C.red);
  folk(p, 64, b + 1, C.green, f % 2);
} };
var theatre = { up: 62, draw(p, f) {
  const b = B3(62), top = b - 122;
  p.wall("brick", 14, top + 30, 84, 46);
  p.pediment(56, top + 6, 40, 20, "plaster");
  p.gable(56, top - 2, 46, 22, 9, C.red, "tile");
  p.oval(56, top + 20, 7, 7, C.gold[2]).oval(56, top + 20, 6, 6, C.gold[4]);
  p.stamp(52, top + 17, [".k...k.", "kk...kk", ".......", ".kkkkk.", "..kkk.."], { k: C.wood[1] });
  p.rect(12, top + 28, 89, 5, C.plaster[4]).h_(12, top + 28, 89, C.plaster[5]).h_(12, top + 32, 89, C.plaster[2]);
  p.rect(30, top + 36, 53, 37, C.coal[1]);
  p.rect(34, top + 56, 45, 17, C.blue[1]);
  p.oval(68, top + 46, 4, 4, C.gold[5]);
  p.glow(34, top + 40, 45, 30, C.fire[2]);
  for (let i = 0; i < 12; i++) {
    const c = C.red[[4, 3, 2][i % 3]];
    p.v_(30 + i, top + 36, 37 - (i > 7 ? (i - 7) * 5 : 0), c).v_(82 - i, top + 36, 37 - (i > 7 ? (i - 7) * 5 : 0), c);
  }
  for (let x = 30; x < 83; x++) p.v_(x, top + 36, 3 + (x % 8 < 4 ? 2 : 0), C.red[2]);
  p.h_(30, top + 36, 53, C.gold[3]);
  folk(p, 47, top + 73, C.gold, f % 2);
  folk(p, 60, top + 73, C.teal, (f >> 1) % 2);
  p.rect(12, top + 73, 89, 6, C.wood[3]).h_(12, top + 73, 89, C.wood[5]).h_(12, top + 78, 89, C.wood[1]);
  for (const x of [12, 23, 84, 95]) {
    p.rect(x, top + 33, 6, 40, C.plaster[4]).v_(x, top + 33, 40, C.plaster[5]).v_(x + 3, top + 33, 40, C.plaster[3]).v_(x + 5, top + 33, 40, C.plaster[2]).rect(x - 1, top + 33, 8, 3, C.plaster[5]).rect(x - 1, top + 70, 8, 3, C.plaster[3]);
  }
  p.patch(56, b - 30, 40, 17, C.sand, 3);
  for (let r = 0; r < 3; r++) {
    const y0 = b - 26 + r * 11;
    for (let x = 10; x < 103; x++) {
      const u = (x - 56) / 46, y = y0 - Math.round(u * u * (16 - r * 2));
      if (Math.abs(x - 56) < 5) {
        p.v_(x, y, 10, C.stone[2]).h_(x, y + 3, 1, C.stone[5]).set(x, y + 7, C.stone[5]);
        continue;
      }
      p.v_(x, y, 4, C.stone[4]).set(x, y, C.stone[5]).v_(x, y + 4, 6, C.stone[2]).set(x, y + 9, C.stone[1]);
      if (x % 13 === 0) p.v_(x, y + 4, 6, C.stone[1]);
    }
    for (let x = 16; x < 96; x += 8) {
      if (Math.abs(x - 54) < 9) continue;
      const u = (x + 2 - 56) / 46, y = y0 - Math.round(u * u * (16 - r * 2)), h = hash(x, r, 5);
      if (h < 0.3) continue;
      const up = (f + (x >> 3) + r) % 4 === 0 ? 1 : 0;
      p.stamp(x, y - 4 - up, [".hh.", ".ss.", "bbbb", "bbbb"], { h: [C.wood, C.gold, C.coal][(x + r) % 3][2], s: C.skin[4], b: [C.red, C.teal, C.blue, C.green, C.gold][(h * 50 | 0) % 5][3] });
    }
  }
  banner2(p, 6, b - 82, 24, C.red, f);
  banner2(p, 100, b - 82, 24, C.teal, f + 1);
  p.lantern(9, b).lantern(103, b);
} };
var clock3 = { up: 90, draw(p, f) {
  const b = B3(90);
  p.patch(56, b - 14, 46, 14, C.stone, 3);
  p.floor();
  for (const x of [9, 73]) {
    p.wall("brick", x, b - 36, 30, 28);
    p.wall("stone", x, b - 12, 30, 6);
    for (const d of [5, 18]) p.window(x + d, b - 29, 7, 11);
    p.roof(x - 3, b - 58, 36, 23, C.slate, "slate", 5).eave(x, b - 36, 30, 2);
    p.chimney(x + (x < 50 ? 4 : 20), b - 66, 6, 11);
  }
  p.wall("stone", 35, b - 40, 42, 36);
  p.wall("brick", 39, b - 102, 34, 62);
  for (const x of [35, 73]) p.rect(x, b - 100, 4, 96, C.plaster[4]).v_(x, b - 100, 96, C.plaster[5]).v_(x + 3, b - 100, 96, C.plaster[2]);
  for (const y of [b - 42, b - 70]) p.rect(34, y, 44, 4, C.plaster[4]).h_(34, y, 44, C.plaster[5]).h_(34, y + 3, 44, C.plaster[2]);
  p.arch(48, b - 30, 16, 26, C.wood[2]);
  p.v_(56, b - 28, 24, C.wood[0]);
  for (const x of [51, 61]) p.v_(x, b - 24, 20, C.wood[3]);
  p.set(54, b - 15, C.gold[5]).set(58, b - 15, C.gold[5]);
  p.glow(50, b - 27, 12, 5, C.fire[3]);
  for (const x of [44, 60]) p.window(x, b - 62, 8, 14);
  p.rect(36, b - 104, 40, 35, C.plaster[3]).h_(36, b - 104, 40, C.plaster[5]).v_(36, b - 104, 35, C.plaster[4]).v_(75, b - 104, 35, C.plaster[2]);
  const cy = b - 87;
  p.oval(56, cy, 15, 15, C.gold[2]).oval(55, cy - 1, 14, 14, C.gold[4]).oval(56, cy, 12, 12, C.plaster[5]);
  p.glow(46, cy - 7, 21, 15, C.fire[4]).glow(49, cy - 10, 15, 21, C.fire[4]);
  for (let i = 0; i < 12; i++) {
    const a2 = i * 0.5236;
    p.set(Math.round(56 + Math.sin(a2) * 10), Math.round(cy - Math.cos(a2) * 10), C.wood[1]);
    if (i % 3 === 0) p.set(Math.round(56 + Math.sin(a2) * 9), Math.round(cy - Math.cos(a2) * 9), C.wood[1]);
  }
  const a = f * 1.5708 + 0.5;
  p.line(56, cy, Math.round(56 + Math.sin(a) * 9), Math.round(cy - Math.cos(a) * 9), C.coal[0]);
  p.line(56, cy, 51, cy - 3, C.coal[0]).line(57, cy, 52, cy - 3, C.coal[1]);
  p.rect(55, cy - 1, 3, 3, C.red[3]);
  p.glow(56, cy - 6, 1, 6, C.wood[1]);
  p.rect(33, b - 108, 46, 5, C.plaster[4]).h_(33, b - 108, 46, C.plaster[5]).h_(33, b - 104, 46, C.plaster[1]);
  p.rect(41, b - 130, 30, 22, C.coal[1]);
  for (const x of [39, 52, 57, 70]) p.rect(x, b - 130, 4, 22, C.plaster[4]).v_(x, b - 130, 22, C.plaster[5]).v_(x + 3, b - 130, 22, C.plaster[2]);
  const s2 = [0, 2, 0, -2][f];
  p.stamp(46 + s2, b - 124, ["....ab....", "...aabb...", "..awabbc..", "..aaabbc..", "..aaabbc..", ".aaaabbbc.", "cccccccccc", "....cc...."], { a: C.gold[4], b: C.gold[3], c: C.gold[1], w: C.gold[5] });
  p.rect(35, b - 134, 42, 5, C.plaster[4]).h_(35, b - 134, 42, C.plaster[5]).h_(35, b - 130, 42, C.plaster[1]);
  for (let j = 0; j < 34; j++) {
    const hw = Math.round(2 + j * 0.56), y = b - 168 + j;
    for (let i = -hw; i <= hw; i++) p.set(56 + i, y, C.teal[j % 5 === 4 ? 1 : i < -hw * 0.3 ? 4 : i < hw * 0.35 ? 3 : 2]);
    p.set(56 - hw, y, C.teal[5]);
  }
  p.v_(56, b - 178, 11, C.gold[2]).oval(56, b - 172, 2, 2, C.gold[4]);
  p.stamp(57, b - 180, [["rrrr", "rrrrr", "rr"], ["rrrrr", "rrrr", "r"], ["rrr", "rrrrr", "rrr"], ["rr", "rrrr", "rrrrr"]][f], { r: C.red[3] });
  for (const x of [34, 76]) {
    p.rect(x, b - 144, 3, 11, C.plaster[4]);
    poly(p, [[x + 1, b - 154], [x + 5, b - 144], [x - 2, b - 144]], C.teal[3]);
  }
  p.lantern(30, b).lantern(82, b);
  p.bush(14, b - 4, 6, 4, C.leaf, C.red[3]).bush(98, b - 4, 6, 4, C.leaf, C.pink[3]);
  folk(p, 42, b, C.blue);
  folk(p, 68, b + 1, C.red, f % 2);
} };
var fair = { up: 84, draw(p, f) {
  const b = B3(84);
  p.patch(56, b - 24, 50, 26, C.sand, 3);
  p.floor();
  const cx = 72, cy = b - 116, R = 34, a0 = f * (Math.PI / 16);
  p.line(cx - 1, cy, cx - 24, b - 30, C.metal[2]).line(cx, cy, cx - 23, b - 30, C.metal[4]).line(cx + 1, cy, cx + 24, b - 30, C.metal[2]).line(cx, cy, cx + 23, b - 30, C.metal[4]);
  for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
    const d = Math.hypot(x, y);
    if (d <= R + 0.5 && d > R - 1.6 || d <= R - 8 && d > R - 9.2) p.set(cx + x, cy + y, C.metal[x + y < 0 ? 5 : 3]);
  }
  for (let i = 0; i < 8; i++) {
    const a = a0 + i * (Math.PI / 4), x = Math.round(cx + Math.cos(a) * R), y = Math.round(cy + Math.sin(a) * R), r = [C.red, C.gold, C.teal, C.blue][i % 4];
    p.line(cx, cy, x, y, C.metal[4]);
    p.v_(x, y, 3, C.metal[1]).rect(x - 4, y + 2, 9, 7, r[3]).h_(x - 4, y + 2, 9, r[5]).h_(x - 3, y + 1, 7, r[4]).rect(x - 2, y + 4, 5, 2, C.coal[1]).h_(x - 4, y + 8, 9, r[1]);
    p.glow(x - 2, y + 4, 5, 2, C.fire[4]);
  }
  p.oval(cx, cy, 4, 4, C.gold[3]).set(cx - 1, cy - 2, C.gold[5]);
  for (let i = 0; i < 24; i++) {
    const a = a0 + i * 0.2618;
    p.glow(Math.round(cx + Math.cos(a) * R), Math.round(cy + Math.sin(a) * R), 2, 2, i % 2 ? C.fire[5] : C.pink[4]);
  }
  const hx = 46, base = b - 30;
  p.oval(hx, base - 28, 36, 34, (u, v) => C.water[v > 0 ? 3 : u + v < -0.7 ? 5 : u < -0.2 ? 4 : u < 0.5 ? 3 : 2]);
  p.rect(10, base - 28, 73, 34, C.water[3]);
  for (const k of [-36, -24, -12, 0, 12, 24, 36]) for (let j = 0; j <= 34; j++) p.set(hx + Math.round(k * Math.sqrt(1 - (j / 34) ** 2)), base - 28 - j, C.plaster[5]);
  p.rect(10, base - 28, 1, 34, C.plaster[5]);
  for (let x = 10; x <= 82; x += 12) p.v_(x, base - 28, 34, C.plaster[5]).v_(x + 1, base - 28, 34, C.plaster[2]);
  for (const y of [base - 28, base - 12]) p.rect(9, y, 75, 3, C.plaster[4]).h_(9, y, 75, C.plaster[5]).h_(9, y + 2, 75, C.plaster[1]);
  p.line(16, base - 40, 30, base - 54, C.ice[5]).line(20, base - 37, 30, base - 47, C.ice[5]);
  for (let x = 13; x < 80; x += 12) p.glow(x, base - 23, 9, 9, C.fire[3]).glow(x, base - 8, 9, 12, C.fire[3]);
  p.arch(38, base - 12, 17, 24, C.coal[1]);
  p.glow(40, base - 4, 13, 14, C.fire[4]);
  p.wall("stone", 8, base + 12, 78, 6);
  flag2(p, 46, base - 62, 18, C.red, f);
  for (let x = 12; x < 100; x += 6) {
    const y = b - 34 + Math.round(Math.sin((x - 12) / 88 * Math.PI) * 5), r = [C.red, C.gold, C.teal, C.pink][(x / 6 | 0) % 4];
    p.h_(x - 3, y, 6, C.wood[1]).rect(x - 1, y + 1, 4, 2, r[3]).rect(x, y + 3, 2, 2, r[2]);
  }
  const tent = (x, y, w, r) => {
    const hw = w >> 1;
    p.rect(x - hw + 2, y - 14, w - 4, 14, C.plaster[4]);
    for (let i = -hw + 2; i < hw - 2; i += 6) p.rect(x + i, y - 14, 3, 14, r[3]);
    p.arch(x - 4, y - 11, 8, 11);
    for (let j = 0; j < 16; j++) {
      const h = Math.round(j / 15 * hw);
      for (let i = -h; i <= h; i++) p.set(x + i, y - 30 + j, (Math.floor(i / (h + 1) * 3 + 3) % 2 ? C.plaster : r)[i < 0 ? 4 : 3]);
    }
    for (let i = -hw; i <= hw; i++) p.v_(x + i, y - 14, (i + 40) % 5 < 3 ? 3 : 1, r[2]);
    p.v_(x, y - 36, 6, C.wood[1]).rect(x + 1, y - 36, 5, 3, r[3]);
  };
  tent(22, b - 1, 28, C.red);
  tent(90, b - 1, 28, C.teal);
  for (const [x, y, r] of [[41, 2, C.gold], [52, -3, C.blue], [62, 1, C.pink], [72, -6, C.green]]) folk(p, x, b + y, r, (f + x) % 2);
  for (const [x, c] of [[37, C.red], [40, C.gold], [34, C.blue]]) {
    p.line(x, b - 20 - x % 5, 42, b - 5, C.plaster[3]).oval(x, b - 23 - x % 5, 3, 4, c[3]).set(x - 1, b - 25 - x % 5, c[5]);
  }
} };
var garden = { up: 66, draw(p, f) {
  const b = B3(66);
  p.patch(56, b - 40, 49, 42, C.green, 3);
  for (let i = 0; i < 9; i++) p.oval(56 + Math.round(Math.sin(i * 0.9) * 3), b - 2 - i * 4, 5, 2, C.stone[4]);
  p.floor();
  const cy = b - 68;
  p.oval(56, cy, 34, 38, (u, v) => v > 0.45 ? 0 : C.blue[u + v < -0.85 ? 5 : u < -0.25 ? 4 : u < 0.45 ? 3 : 2]);
  for (const k of [-34, -22, -8, 8, 22, 34]) for (let j = -16; j <= 37; j++) p.set(56 + Math.round(k * Math.sqrt(Math.max(0, 1 - (j / 38) ** 2))), cy - j, C.plaster[5]);
  for (const y of [cy - 18, cy + 2]) for (let x = -33; x <= 33; x++) if (Math.abs(x) <= 34 * Math.sqrt(Math.max(0, 1 - ((y - cy) / 38) ** 2))) p.set(56 + x, y + Math.round(x * x / 300), C.plaster[4]);
  p.line(34, cy - 18, 44, cy - 30, C.ice[5]).line(37, cy - 14, 44, cy - 23, C.ice[5]);
  p.wall("stone", 20, cy + 16, 73, 9);
  p.rect(19, cy + 14, 75, 3, C.gold[3]).h_(19, cy + 14, 75, C.gold[5]);
  for (let x = 22; x < 92; x += 3) {
    const h = 2 + (hash(x, 4, 2) * 8 | 0);
    p.rect(x, cy + 14 - h, 2, h, C.leaf[2]).set(x, cy + 14 - h, C.leaf[4]);
    if (hash(x, 7, 3) > 0.7) p.rect(x, cy + 13 - h, 2, 2, C.pink[4]);
  }
  p.arch(48, cy + 1, 16, 23, C.blue[0]);
  p.glow(50, cy + 6, 12, 18, C.teal[4]);
  p.v_(56, cy - 44, 7, C.gold[3]).v_(57, cy - 44, 7, C.gold[1]);
  poly(p, [[57, cy - 62], [61, cy - 52], [57, cy - 43], [52, cy - 52]], (x) => C.ice[x < 56 ? 5 : x < 58 ? 3 : 2]);
  p.glow(54, cy - 57, 6, 10, C.teal[4]);
  const star = (x, y, s2, c = C.gold) => {
    p.h_(x - s2, y, s2 * 2 + 1, c[4]).v_(x, y - s2, s2 * 2 + 1, c[4]).rect(x - 1, y - 1, 3, 3, c[5]);
    p.glow(x - s2, y, s2 * 2 + 1, 1, c[5]).glow(x, y - s2, 1, s2 * 2 + 1, c[5]);
  };
  star(48 + f % 2 * 17, cy - 54 - f % 3 * 2, 2);
  for (const [x, y, k] of [[32, cy - 14, 0], [70, cy - 24, 1], [62, cy - 6, 2], [42, cy - 4, 3], [78, cy + 2, 1], [46, cy - 26, 2]]) {
    if ((k + f) % 4 < 2) star(x, y, (k + f) % 4 ? 1 : 2, C.ice);
    else p.glow(x, y, 1, 1, C.ice[5]).set(x, y, C.ice[5]);
  }
  const bloom = (x, y, h, r, k) => {
    const sway = [0, 1, 0, -1][(f + k) % 4];
    for (let j = 0; j < h; j++) p.set(x + Math.round(sway * j / h), y - j, C.leaf[4]).set(x + 1 + Math.round(sway * j / h), y - j, C.leaf[3]).set(x - 1 + Math.round(sway * j / h), y - j, C.leaf[2]);
    p.oval(x + 4, y - (h >> 2), 4, 2, C.leaf[3]).oval(x - 4, y - (h >> 1), 3, 2, C.leaf[4]);
    p.stamp(x - 7, y - h - 2, ["..ll.", "lllll", ".lll."], { l: C.leaf[3] });
    const X = x + sway, Y = y - h - 5;
    for (const [dx, dy, t2] of [[-5, 0, 4], [5, 0, 2], [0, -6, 5], [-4, -5, 4], [4, -5, 3]]) p.oval(X + dx, Y + dy, 3, 4, r[t2]);
    p.oval(X, Y - 1, 3, 3, C.gold[4]).set(X - 1, Y - 2, C.gold[5]);
    p.glow(X - 2, Y - 3, 5, 5, C.fire[5]).glow(X - 1, Y - 9, 3, 3, r[5]).glow(X - 6, Y - 1, 3, 3, r[4]).glow(X + 4, Y - 1, 3, 3, r[4]);
  };
  bloom(18, b - 30, 28, C.pink, 0);
  bloom(95, b - 34, 34, C.teal, 2);
  bloom(28, b - 6, 14, C.teal, 1);
  bloom(85, b - 8, 18, C.pink, 3);
  bloom(12, b - 2, 8, C.blue, 2);
  bloom(101, b - 2, 9, C.blue, 0);
  p.oval(34, b - 20, 13, 7, C.stone[4]).oval(34, b - 20, 11, 5, C.water[1]).h_(28, b - 22, 6, C.water[3]);
  for (const [x, y, k] of [[30, b - 19, 0], [39, b - 21, 1], [36, b - 17, 2]]) if ((f + k) % 3) {
    p.set(x, y, C.ice[5]).glow(x, y, 1, 1, C.ice[5]);
  }
  p.line(78, b - 18, 78, b - 34, C.metal[4]).line(79, b - 18, 79, b - 34, C.metal[2]);
  for (const [dx, dy] of [[0, -40], [-7, -34], [7, -35], [-4, -28], [6, -27]]) {
    poly(p, [[78 + dx, b + dy - 7], [82 + dx, b + dy], [78 + dx, b + dy + 4], [74 + dx, b + dy]], (x) => C.ice[x < 78 + dx ? 5 : 2]);
    p.glow(77 + dx, b + dy - 2, 3, 3, C.ice[4]);
  }
  folk(p, 63, b - 1, C.gold, f % 2);
} };
var FULL = { gw_stones: stones, gw_granary: granary, gw_colossus: colossus, gw_theatre: theatre, gw_clock: clock3, gw_fair: fair, gw_garden: garden };
var site = (p, up) => {
  const b = B3(up);
  p.patch(56, b - 44, 49, 42, C.soil, 3);
  for (const y of [b - 72, b - 14]) p.rect(20, y, 72, 4, C.soil[1]).h_(20, y + 4, 72, C.soil[4]);
  for (const x of [20, 88]) p.rect(x, b - 72, 4, 60, C.soil[1]);
  p.floor();
  for (const [x, y] of [[16, b - 66], [94, b - 66], [16, b - 6], [94, b - 6]]) p.rect(x, y - 12, 3, 12, C.wood[4]).v_(x + 2, y - 12, 12, C.wood[1]).rect(x, y - 12, 3, 3, C.red[3]);
  p.h_(19, b - 75, 75, C.plaster[5]).h_(19, b - 15, 75, C.plaster[5]).line(17, b - 77, 17, b - 17, C.plaster[4]).line(95, b - 77, 95, b - 17, C.plaster[4]);
  p.ball(44, b - 42, 14, 8, C.soil, 1, 5);
  p.line(62, b - 34, 68, b - 54, C.wood[4]).line(63, b - 34, 69, b - 54, C.wood[2]).stamp(58, b - 36, [".mmmm", "mmmmm", "mmmm.", ".mm.."], { m: C.metal[4] });
  blocks(p, 24, b - 4);
  planks(p, 68, b - 2);
  p.barrel(52, b - 2);
  folk(p, 72, b - 40, C.red);
};
var pole = (p, x, y0, y1) => p.rect(x, y0, 2, y1 - y0, C.wood[4]).v_(x + 1, y0, y1 - y0, C.wood[2]);
function partial(p, def, stage, f) {
  const up = def.up, b = B3(up), full = new Px(p.w, p.h);
  full.seed = p.seed;
  def.draw(full, 0, {});
  full.outline();
  let top = 0;
  while (top < full.h && !full.d.subarray(top * full.w, (top + 1) * full.w).some((c) => c)) top++;
  const cut = Math.round(b - (b - top) * (stage === 1 ? 0.3 : 0.64));
  p.patch(56, b - 30, 50, 32, C.soil, 3).floor();
  let lo = p.w, hi = 0;
  for (let x = 0; x < p.w; x++) {
    const edge = cut + Math.floor(hash(x >> 3, stage, 2) * 3) * 3;
    for (let y = edge; y < p.h; y++) {
      const c = full.d[y * full.w + x];
      if (!c) continue;
      if (x < lo) lo = x;
      if (x > hi) hi = x;
      p.set(x, y, y < edge + 2 ? C.stone[5] : c);
    }
  }
  const x0 = Math.max(10, lo), x1 = Math.min(101, hi - 1), y0 = Math.max(10, cut - 16);
  for (let x = x0; x <= x1; x += (x1 - x0) / 3) pole(p, Math.round(x), y0 - Math.round(x) % 3, b - 8);
  for (let y = b - 30; y > y0; y -= 28) {
    p.rect(x0 - 2, y, x1 - x0 + 6, 3, C.wood[3]).h_(x0 - 2, y, x1 - x0 + 6, C.wood[5]).h_(x0 - 2, y + 2, x1 - x0 + 6, C.wood[1]);
    p.line(x0, y + 22, x0 + 18, y + 3, C.wood[2]);
  }
  folk(p, x0 + 20 + f * 2, y0 > b - 54 ? b - 30 : b - 54, C.gold, f % 2);
  folk(p, x1 - 20, b - 30, C.blue, (f >> 1) % 2);
  const mx = 101, my = Math.max(8, y0 - 22);
  pole(p, mx, my, b - 4);
  p.rect(mx - 32, my, 36, 3, C.wood[3]).h_(mx - 32, my, 36, C.wood[5]).line(mx - 18, my + 3, mx, my + 20, C.wood[2]);
  const drop = 10 + [0, 3, 6, 3][f];
  p.v_(mx - 30, my + 3, drop, C.sand[3]).rect(mx - 35, my + 3 + drop, 11, 8, C.stone[3]).h_(mx - 35, my + 3 + drop, 11, C.stone[5]).h_(mx - 35, my + 10 + drop, 11, C.stone[1]);
  blocks(p, 9, b);
  planks(p, 80, b + 1);
}
var sprites3 = {};
for (const id in FULL) {
  const def = FULL[id];
  sprites3[id] = { up: def.up, frames: 4, fps: id === "gw_fair" ? 6 : 5, draw(p, f, o) {
    const n = WORKS[id].stages.length, s2 = Math.min(n, o?.stage || 0);
    if (s2 >= n) return def.draw(p, f, o);
    if (!s2) return site(p, def.up);
    if (id === "gw_stones") {
      p.patch(56, B3(def.up) - 40, 48, 40, C.soil, 3).floor();
      p.n = s2 === 1 ? 4 : 7;
      def.draw(p, f, o);
      p.n = void 0;
      blocks(p, 10, B3(def.up));
      if (s2 === 2) {
        pole(p, 40, 62, 108);
        pole(p, 70, 62, 108);
        p.rect(38, 62, 36, 3, C.wood[4]);
        p.v_(55, 65, 12 + [0, 2, 4, 2][f], C.sand[3]).rect(48, 77 + [0, 2, 4, 2][f], 15, 7, C.stone[3]).h_(48, 77 + [0, 2, 4, 2][f], 15, C.stone[5]);
        folk(p, 30, B3(def.up) - 14, C.gold, f % 2);
      }
      return;
    }
    partial(p, def, s2, f);
  } };
}
var HUES = { seed: [C.green, C.gold], fires: [C.red, C.gold], harvest: [C.autumn, C.gold], lantern: [C.gold, C.red], market: [C.teal, C.plaster], vigil: [C.blue, C.ice], masks: [C.pink, C.teal], founders: [C.red, C.blue] };
var cache5 = /* @__PURE__ */ new Map();
var art2 = (key, w, h, draw, ink2 = true) => {
  let s2 = cache5.get(key);
  if (!s2) {
    const p = new Px(w, h);
    draw(p);
    if (ink2) p.outline();
    s2 = { w, h, c: typeof document !== "undefined" ? p.canvas() : null, g: typeof document !== "undefined" ? p.glowCanvas() : null, px: p };
    cache5.set(key, s2);
  }
  return s2;
};
var bunting = (id, f) => art2(`b${id}${f}`, 132, 46, (p) => {
  const [a, b] = HUES[id] || HUES.seed;
  for (const x of [1, 129]) {
    p.rect(x, 4, 2, 41, C.wood[3]).v_(x + 1, 4, 41, C.wood[1]).rect(x - 1, 2, 4, 3, C.gold[4]);
  }
  const sag = (x) => 7 + Math.round(9 * Math.sin(Math.PI * (x - 2) / 128));
  for (let x = 3; x < 129; x++) p.set(x, sag(x), C.wood[1]);
  for (let i = 0, x = 7; x < 124; x += 10, i++) {
    const r = i % 2 ? b : a, y = sag(x + 2) + 1, w = (i + f) % 2;
    if (id === "lantern" || id === "vigil") {
      p.v_(x + 2, y, 2, C.wood[1]).oval(x + 2, y + 5, 3, 3, r[3]).set(x + 1, y + 4, r[5]).h_(x + 1, y + 2, 3, C.wood[1]);
      p.glow(x, y + 3, 5, 5, C.fire[4]);
    } else for (let j = 0; j < 7; j++) p.h_(x + (j >> 1) + (j > 3 ? w : 0), y + j, 7 - (j >> 1) * 2, r[j < 2 ? 4 : 3]);
  }
});
var dancer = (i, k) => art2(`d${i}_${k}`, 14, 20, (p) => {
  const hue = [C.red, C.teal, C.gold, C.blue, C.pink, C.green][i % 6], skin = C.skin[2 + i % 3], hair = [C.wood[1], C.gold[2], C.coal[2], C.autumn[2]][i % 4];
  const rows = [
    ["...hhhh...", "s.hhhhhh.s", "s..ssss..s", ".b.sees.b.", "..bbbbbb..", "...bbbb...", "...gggg...", "..bbbbbb..", ".bbbbbbbb.", ".cccccccc.", "...s..s...", "...d..d..."],
    ["...hhhh...", "..hhhhhh..", "...ssss...", "...sees...", "ssbbbbbbss", "...bbbb...", "...gggg...", "..bbbbbb..", ".bbbbbbbb.", "cccccccc..", "..s...s...", "..d...d..."]
  ][k % 2];
  p.stamp(2, 6, rows, { h: hair, s: skin, e: skin, b: hue[3], c: hue[2], g: C.plaster[5], d: C.wood[1] }, k > 1);
  if (i % 3 === 0) p.stamp(4, 5, ["f.f.f", "lllll"], { f: C.pink[4], l: C.leaf[3] });
});
var table = () => art2("table", 44, 24, (p) => {
  p.rect(1, 9, 42, 7, C.plaster[4]).h_(1, 9, 42, C.plaster[5]).rect(1, 14, 42, 2, C.red[3]);
  for (const x of [4, 37]) p.rect(x, 16, 3, 7, C.wood[2]);
  p.oval(10, 8, 6, 3, C.autumn[3]).oval(9, 7, 3, 1, C.autumn[5]);
  p.oval(23, 8, 4, 3, C.gold[2]).oval(22, 7, 2, 1, C.gold[4]);
  for (const x of [17, 30]) p.rect(x, 4, 4, 6, C.wood[3]).h_(x, 4, 4, C.plaster[5]);
  for (const x of [34, 37, 39]) p.oval(x, 8, 2, 2, x === 37 ? C.green[3] : C.red[3]);
});
var stall = (id) => art2("stall" + id, 36, 36, (p) => {
  const [a, b] = HUES[id];
  for (const x of [3, 31]) p.rect(x, 10, 2, 25, C.wood[2]);
  for (let i = 0; i < 34; i++) {
    const r = (i >> 2) % 2 ? b : a;
    p.v_(1 + i, 6, 9, r[3]).set(1 + i, 6, r[5]);
    if (i % 4 === 1 || i % 4 === 2) p.set(1 + i, 15, r[2]);
  }
  p.rect(3, 23, 30, 11, C.wood[3]).h_(3, 23, 30, C.wood[5]);
  for (let x = 8; x < 31; x += 7) p.v_(x, 24, 10, C.wood[1]);
  for (let x = 6; x < 30; x += 5) p.oval(x + 1, 21, 2, 2, [C.red, C.gold, C.green, C.autumn][(x >> 1) % 4][3]).set(x, 20, C.plaster[5]);
});
var bonfire = (f, blue) => art2(`fire${f}${blue}`, 28, 34, (p) => {
  for (let i = 0; i < 9; i++) p.ball(4 + i * 2.5 | 0, 30 + i % 2, 3, 2, C.stone, 1, 4);
  p.line(5, 29, 21, 23, C.wood[3]).line(22, 29, 7, 23, C.wood[2]);
  p.flame(14, 29, 1.6, f).flame(8, 29, 0.8, f + 2).flame(20, 29, 0.8, f + 1);
  if (blue) p.d.forEach((c, i) => {
    const k = C.fire.indexOf(c);
    if (k >= 0) p.d[i] = C.water[Math.min(5, k + 1)];
  });
});
var skylamp = (i) => art2("sky" + i % 2, 11, 14, (p) => {
  const r = i % 2 ? C.red : C.gold;
  p.oval(5, 5, 4, 5, r[4]).oval(5, 6, 2, 3, C.fire[4]).h_(3, 10, 5, r[2]).set(5, 11, C.fire[5]);
  p.glow(1, 1, 9, 11, C.fire[3]).glow(3, 3, 5, 7, C.fire[5]);
});
var works_view_default = {
  sprites: sprites3,
  pics: { bunting: () => bunting("seed", 0).px, dancer: (i, k) => dancer(+i, +k).px, table: () => table().px, stall: () => stall("market").px, fire: () => bonfire(0, 0).px, sky: () => skylamp(0).px },
  setup() {
  },
  frame(v, g2, st) {
    const n = st.now;
    if (!n || n.phase === "wait") return;
    const h = g2.buildings.find((b) => b.type === "hearth");
    if (!h) return;
    const cx = h.x * 32 + 32, cy = h.y * 32 + 34, t2 = v.clock * ((g2.pace ?? 1) > 0 ? 1 : 0), fr = Math.floor(t2 * 4) % 2;
    v.put(bunting(n.id, fr), cx, cy - 54);
    v.put(bunting(n.id, 1 - fr), cx, cy + 66);
    if (n.phase !== "on") return;
    const count = Math.min(12, 5 + Math.floor((g2.pop || 0) / 8));
    for (let i = 0; i < count; i++) {
      const a = i / count * 6.283 + t2 * 0.45, hop = Math.abs(Math.sin(t2 * 6 + i * 1.9));
      v.put(dancer(i, Math.floor(t2 * 3 + i) % 4), cx + Math.cos(a) * 46, cy + 4 + Math.sin(a) * 34, { dy: -Math.round(hop * 3) });
    }
    if (n.id === "harvest" || n.id === "founders" || n.id === "masks") v.put(table(), cx - 84, cy + 20), v.put(table(), cx + 84, cy + 20);
    if (n.id === "market" || n.id === "seed") v.put(stall(n.id), cx - 84, cy + 10), v.put(stall(n.id), cx + 84, cy + 10);
    if (n.id === "fires" || n.id === "vigil") for (const dx of [-80, 80]) v.put(bonfire(Math.floor(t2 * 8) % 4, n.id === "vigil" ? 1 : 0), cx + dx, cy + 22);
    if (n.id === "lantern") for (let i = 0; i < 10; i++) {
      const q = (t2 * 0.09 + hash(i, 1, 7)) % 1;
      v.put(skylamp(i), cx + (hash(i, 2, 7) - 0.5) * 170 + Math.sin(t2 + i) * 4, cy + 120, { dy: -90 - Math.round(q * 110), alpha: q > 0.75 ? (1 - q) * 4 : 1 });
    }
  }
};

// ../kindlemark-site-full/src/ext/trials.view.js
init_trials();
var Z3 = 32;
var cache6 = /* @__PURE__ */ new Map();
var pic4 = (key, w, h, draw) => {
  let s2 = cache6.get(key);
  if (!s2) {
    const p = new Px(w, h);
    draw(p);
    p.outline();
    s2 = { w, h, c: p.canvas(), g: p.glowCanvas(), px: p };
    cache6.set(key, s2);
  }
  return s2;
};
var METAL = [C.stone, C.autumn, C.snow, C.gold];
var post3 = (medals, glass, f) => pic4(`post${medals}${glass}${f}`, 62, 74, (p) => {
  p.patch(31, 64, 29, 9, C.soil, 3).oval(31, 66, 13, 4, C.stone[2]).oval(31, 64, 13, 4, C.stone[4]).floor();
  p.rect(28, 14, 6, 51, C.wood[3]).v_(28, 14, 51, C.wood[5]).v_(32, 14, 51, C.wood[2]).v_(33, 14, 51, C.wood[1]);
  p.rect(10, 18, 30, 3, C.wood[4]).h_(10, 20, 30, C.wood[1]).line(28, 29, 18, 21, C.wood[2]).line(28, 30, 19, 21, C.wood[1]);
  p.gable(31, 4, 14, 9, 5, C.red, "tile");
  p.oval(31, 3, 2, 2, C.gold[4]);
  if (glass === 8) {
    p.rect(8, 25, 14, 9, C.wood[3]).h_(8, 25, 14, C.wood[5]).v_(8, 25, 9, C.gold[3]).v_(21, 25, 9, C.gold[3]).rect(10, 27, 10, 5, C.ice[3]).rect(10, 28, 4, 3, C.gold[4]).rect(16, 28, 4, 3, C.gold[4]);
    p.v_(15, 21, 4, C.sand[2]);
  } else {
    p.v_(15, 21, 3, C.sand[2]).h_(10, 23, 11, C.wood[4]).h_(10, 24, 11, C.wood[2]).h_(10, 38, 11, C.wood[4]).h_(10, 39, 11, C.wood[2]).v_(10, 25, 13, C.wood[3]).v_(20, 25, 13, C.wood[1]);
    for (let j = 0; j < 13; j++) {
      const half = Math.max(0, Math.round(Math.abs(j - 6) * 0.65));
      for (let i = -half; i <= half; i++) {
        const top = j < 6 && j > glass * 0.7, bot = j > 11 - glass * 0.7 + Math.abs(i) * 0.6;
        p.set(15 + i, 25 + j, top || bot ? C.gold[i < 0 ? 4 : 3] : C.ice[i < 0 ? 4 : 2]);
      }
    }
    if (glass < 7) p.v_(15, 31, 4, C.gold[5]);
  }
  p.rect(20, 40, 24, 18, C.wood[1]).rect(21, 41, 22, 16, C.wood[4]).h_(19, 39, 26, C.wood[5]).h_(19, 40, 26, C.wood[2]);
  p.rect(23, 43, 9, 12, C.plaster[5]).rect(34, 44, 7, 9, C.plaster[4]);
  for (let j = 45; j < 54; j += 2) p.h_(24, j, 7 - (j & 3), C.plaster[1]);
  for (let j = 46; j < 52; j += 2) p.h_(35, j, 5, C.plaster[1]);
  p.rect(27, 42, 2, 2, C.red[3]).rect(37, 43, 2, 2, C.red[3]);
  for (let i = 0; i < 3; i++) if (i < medals) {
    const y = 36 - i * 8, c = METAL[i + 1];
    for (let k = 0; k < 13; k++) {
      const s2 = [0, 1, 0, -1][(f + (k >> 2) + i) % 4], h = Math.max(1, 7 - (k >> 1));
      p.v_(34 + k, y + s2 + (7 - h >> 1), h, c[k < 3 ? 4 : k < 8 ? 3 : 2]);
    }
    p.rect(35, y + 2 + [0, 1, 0, -1][(f + i) % 4], 2, 2, c[5]);
  }
  p.oval(49, 66, 8, 3, C.red[1]).rect(41, 56, 17, 10, C.red[3]).v_(41, 56, 10, C.red[4]).v_(57, 56, 10, C.red[1]).h_(41, 64, 17, C.gold[3]).oval(49, 56, 8, 3, C.plaster[5]).h_(41, 58, 17, C.gold[2]);
  for (let x = 42; x < 57; x += 5) p.line(x, 59, x + 2, 63, C.gold[4]).line(x + 4, 59, x + 2, 63, C.gold[4]);
  p.line(43, 50, 53, 55, C.wood[5]).line(55, 49, 47, 55, C.wood[3]).oval(43, 50, 1.6, 1.6, C.wood[5]).oval(55, 49, 1.6, 1.6, C.wood[5]);
  p.rect(3, 58, 16, 3, C.wood[4]).h_(3, 60, 16, C.wood[2]).v_(4, 61, 6, C.wood[1]).v_(17, 61, 6, C.wood[1]);
  p.stamp(4, 50, ["......gg", "h.....gg", "hgggggGg", "h.....GG", "......GG", ".h...h..", "..hhh..."], { g: C.gold[4], G: C.gold[2], h: C.gold[3] });
  p.lantern(26, 67);
  for (const [x, c] of [[8, C.pink], [34, C.gold], [38, C.snow]]) p.bush(x, 69, 3, 2, C.leaf).rect(x - 1, 66, 2, 2, c[4]);
});
var herald = (f) => pic4("herald" + f, 30, 32, (p) => {
  const K = { t: C.teal[3], T: C.teal[4], w: C.plaster[5], s: C.skin[4], k: C.coal[1], a: C.red[4], b: C.red[3], c: C.red[2], g: C.gold[4], d: C.wood[2], h: C.wood[3] };
  const call = f === 4, bob = !call && f % 2 ? 1 : 0;
  p.v_(5, 3 + bob, 26, C.wood[3]).v_(6, 3 + bob, 26, C.wood[1]).rect(4, 1 + bob, 4, 2, C.gold[4]).rect(7, 4 + bob, 8, 8, C.plaster[5]).h_(7, 11 + bob, 8, C.plaster[3]).rect(7, 7 + bob, 8, 2, C.red[3]).set(14, 11 + bob, 0).set(14, 10 + bob, 0);
  p.stamp(9, 13 + bob, [".ww.....", "..wTT...", "...TTtt.", ".ttttttt", "...hsk..", "...sssS.", "..abbc..", ".aaggbc.", ".aabbbc.", "gggggggg", ".abbbbc.", ".abbbbcc"], { ...K, S: C.skin[3] });
  p.stamp(9, 25 + bob, call ? ["..d..d..", "..d..d..", "..d..d..", "..kk.kk."] : [["..d..d..", ".d....d.", ".d....d.", "kk....kk"], ["...dd...", "...dd...", "...dd...", "...kkk.."], ["..dd.d..", "..d...d.", "..d...d.", ".kk...kk"], ["...dd...", "...dd...", "...dd...", "...kkk.."]][f], K);
  if (bob) p.h_(8, 29, 12, 0);
  p.rect(6, 20 + bob, 5, 2, C.red[3]).rect(5, 20 + bob, 2, 2, C.skin[4]);
  if (call) p.stamp(16, 15, [".......gg", "...gggggg", "sgggggggg", "ss.....gg"], K).stamp(26, 10, [".g.", "..g", "...", "g.."], K);
});
var arch = (tier, f) => pic4(`arch${tier}${f}`, 84, 80, (p) => {
  const M2 = METAL[tier] || C.gold;
  p.patch(42, 72, 38, 7, C.soil, 3);
  for (const [x, y] of [[36, 76], [46, 72], [39, 68], [50, 77]]) p.oval(x, y, 4, 2, C.stone[4]);
  p.floor();
  for (const x of [12, 64]) {
    p.rect(x, 62, 10, 12, C.stone[3]).v_(x, 62, 12, C.stone[5]).v_(x + 9, 62, 12, C.stone[1]).rect(x - 1, 60, 12, 3, C.stone[4]).h_(x - 1, 60, 12, C.stone[5]).rect(x + 3, 32, 4, 28, C.wood[2]);
  }
  const leaf = (x, y, r) => p.ball(x, y, r, r - 0.5, C.leaf, 1, 5);
  for (let y = 58; y > 32; y -= 5) {
    leaf(17 + y % 2 * 2 - 1, y, 5);
    leaf(69 - y % 2 * 2 + 1, y, 5);
  }
  for (let i = 0; i <= 18; i++) {
    const a = Math.PI * i / 18;
    leaf(Math.round(43 - Math.cos(a) * 26), Math.round(32 - Math.sin(a) * 19), 6);
  }
  for (let i = 0; i < 34; i++) {
    const a = Math.PI * hash(i, 1), r = 0.82 + hash(i, 2) * 0.34, x = Math.round(43 - Math.cos(a) * 26 * r), y = Math.round(32 - Math.sin(a) * 19 * r);
    if (p.get(x, y)) p.rect(x, y, 2, 2, [C.pink[3], C.snow[5], C.gold[4], C.red[3]][i % 4]);
  }
  for (let y = 36; y < 58; y += 7) p.rect(16, y, 2, 2, C.pink[4]).rect(70, y + 3, 2, 2, C.snow[5]);
  p.line(38, 17, 42, 28, C.red[3]).line(39, 17, 43, 28, C.red[2]).line(48, 17, 44, 28, C.red[3]).line(47, 17, 43, 28, C.red[2]);
  p.oval(43, 33, 8, 8, M2[2]).oval(43, 33, 6.4, 6.4, M2[4]).oval(43, 33, 4, 4, M2[3]).stamp(41, 31, ["..s..", "sssss", ".sss.", ".s.s."], { s: M2[5] }).set(39, 29, M2[5]).glow(39, 29, 2, 2, C.gold[5]);
  for (const [x, c, d] of [[5, C.red, 1], [79, C.teal, -1]]) {
    p.v_(x, 30, 43, C.wood[3]).v_(x + 1, 30, 43, C.wood[1]).rect(x - 1, 28, 4, 2, C.gold[4]);
    for (let k = 0; k < 9; k++) p.v_(x + (d > 0 ? 2 + k : -1 - k), 31 + [0, 1, 0, -1][(f + (k >> 1)) % 4], 8 - (k >> 1), c[k < 3 ? 4 : 3]);
  }
  p.barrel(25, 76);
  p.crate(54, 76, 8).oval(56, 66, 2, 2, C.autumn[3]).oval(60, 67, 2, 2, C.autumn[4]).set(56, 63, C.leaf[4]);
});
var HUES2 = [C.gold, C.red, C.ice, C.green, C.pink, C.fire];
var burst = (c, x, y, t2, hue, seed) => {
  const r = HUES2[hue], css2 = (n) => {
    const v = r[n];
    return `rgb(${v & 255},${v >> 8 & 255},${v >> 16 & 255})`;
  }, dot = (X, Y, w, col) => {
    c.fillStyle = col;
    c.fillRect(Math.round(X), Math.round(Y), w, w);
  };
  if (t2 < 0.25) {
    const u2 = t2 / 0.25, yy = y + (1 - u2) * 80;
    dot(x, yy, 3, css2(5));
    for (let i = 1; i < 6; i++) dot(x + (i & 1), yy + i * 4, 2, css2(i < 3 ? 4 : 2));
    return;
  }
  const u = (t2 - 0.25) / 0.75, grow = 1 - (1 - u) * (1 - u);
  if (u < 0.12) {
    dot(x - 4, y - 1, 9, css2(5));
    dot(x - 1, y - 4, 3, css2(5));
    dot(x - 1, y + 2, 3, css2(5));
  }
  for (let ring = 0; ring < 2; ring++) for (let i = 0, n = ring ? 9 : 18; i < n; i++) {
    const a = i / n * 6.283 + seed + ring * 0.35, d = (ring ? 18 : 34) * grow * (0.85 + hash(i, seed * 7 | 0) * 0.3), X = x + Math.cos(a) * d, Y = y + Math.sin(a) * d + u * u * 22;
    if (u > 0.7 && (i + Math.floor(u * 30)) % 3 === 0) continue;
    dot(X, Y, u < 0.45 ? 3 : u < 0.8 ? 2 : 1, css2(u < 0.3 ? 5 : u < 0.65 ? 4 : 3));
    if (u < 0.75) {
      dot(X - Math.cos(a) * 5, Y - Math.sin(a) * 5 - u * 3, 2, css2(3));
      dot(X - Math.cos(a) * 9, Y - Math.sin(a) * 9 - u * 5, 1, css2(2));
    }
  }
};
function frame3(v, g2, st, x, dt) {
  if (!st.trial) return;
  const sp = specOf(st.trial), live = (g2.pace ?? 1) > 0, clock4 = v.clock, p = st.post, a = st.arch, flap = Math.floor(clock4 * 4) % 4;
  const got = st.done ? st.done.tier : st.set ? tierFor(sp, elapsed(g2, st)) : 3;
  if (p) {
    const X = (p[0] + 0.5) * Z3, Y = (p[1] + 1) * Z3 + 4;
    x.turn = (x.turn || 0) + (live && !st.done && st.set ? dt : 0);
    const m = x.turn % 7, glass = st.done ? 7 : m > 6.6 ? 8 : Math.min(7, Math.floor(m / 0.82));
    v.put(post3(got, glass, flap), X, Y);
    const cycle = clock4 % 14, walking = live && cycle < 10;
    x.walk = (x.walk || 0) + (walking ? dt * 0.55 : 0);
    const c = Math.cos(x.walk), s2 = Math.sin(x.walk);
    v.put(herald(walking ? Math.floor(clock4 * 6) % 4 : 4), X + c * 30, Y + 10 + s2 * 10, { flip: walking ? s2 > 0 : c < 0 });
  }
  if (a) v.put(arch(st.done?.tier || 3, flap), (a[0] + 1) * Z3, (a[1] + 1) * Z3 + 4);
  if (st.done && x.seen === false && st.done.tier && !g2.quiet) x.party = 9;
  x.seen = !!st.done;
}
function over(v, g2, st, x, c, L, T8) {
  if (!(x.party > 0)) return;
  const now = v.clock, dt = Math.min(0.1, now - (x.last ?? now));
  x.last = now;
  if ((g2.pace ?? 1) > 0) x.party -= dt;
  const at3 = st.arch || st.post;
  if (!at3) return;
  const X = (at3[0] + 1) * Z3 - L, Y = at3[1] * Z3 - T8 - 90, gone = 9 - x.party;
  for (let i = 0; i < 13; i++) {
    const t2 = (gone - i * 0.55) / 1.6;
    if (t2 > 0 && t2 < 1) burst(c, X + (hash(i, 3) - 0.5) * 190, Y + (hash(i, 4) - 0.5) * 80, t2, i % HUES2.length, i + 1);
  }
}
var trials_view_default = {
  sprites: {},
  goods: {},
  frame: frame3,
  over,
  on(v, g2, st, x, type) {
    if (x && type === "trialparty") {
      x.party = 9;
      x.last = v.clock;
    }
  },
  art: { post: post3, herald, arch, burst }
};

// ../kindlemark-site-full/src/ext/folk.view.js
init_folk();
var fkPics = /* @__PURE__ */ new Map();
var fkPic = (key, w, h, draw, line = true) => {
  let s2 = fkPics.get(key);
  if (!s2) {
    const p = new Px(w, h);
    draw(p);
    if (line) p.outline();
    s2 = { w, h, c: p.canvas(), g: p.glowCanvas(), px: p };
    fkPics.set(key, s2);
  }
  return s2;
};
// speech bubble: white while they wait, gold once it can be granted
var fkBubble = (key, kind, ok) => fkPic(`b${key}${kind}${ok}`, 28, 32, (p) => {
  const r = ok ? C.gold : C.plaster, a = ok ? r[4] : r[5], d = ok ? r[2] : r[3];
  p.rect(3, 2, 22, 22, a).rect(2, 3, 24, 20, a).h_(3, 24, 22, d).v_(25, 4, 19, d);
  for (let i = 0; i < 5; i++) p.h_(11 + i, 24 + i, 6 - i, i ? a : a);
  if (kind === "good") {
    const q = new Px(16, 16), f = goodSprite(key);
    if (f) f(q);
    p.put(q.outline(), 6, 5);
    return;
  }
  const k = { w: C.wood[2], l: C.wood[4], r: C.red[3], g: C.green[2], h: C.pink[2], b: C.blue[2] };
  const art3 = {
    home: ["......rr......", ".....rrrr.....", "....rrrrrr....", "...rrrrrrrr...", "..rrrrrrrrrr..", ".rrrrrrrrrrrr.", "...llllllll...", "...llwwwlll...", "...llwwwlll...", "...llwwwlll..."],
    path: ["..........ll..", "........llll..", "......llllw...", ".....lllw.....", "....llll......", "....wllll.....", "......lllll...", ".......wlllll.", "......lllllll.", "....lllllllw.."],
    heart: ["..hhh....hhh..", ".hhhhh..hhhhh.", ".hhhhhhhhhhhh.", ".hhhhhhhhhhhh.", "..hhhhhhhhhh..", "...hhhhhhhh...", "....hhhhhh....", ".....hhhh.....", "......hh......"],
    quiet: [".......bbbbbb.", "...........b..", "..........b...", ".bbbbb...b....", "....b...bbbbbb", "...b..........", ".bbbbb........"]
  }[kind];
  p.stamp(7, 8, art3, k);
});
// small faces for the book
var FK_LOOK = {
  ashby: { h: "autumn", t: "pink", long: 1, skin: 4 },
  pell: { h: "snow", t: "slate", beard: 1, skin: 4 },
  thistle: { h: "gold", t: "green", skin: 5, twin: 1 },
  corrin: { h: "coal", t: "brick", beard: 1, skin: 2 },
  vane: { h: "snow", t: "blue", hood: 1, skin: 3 },
  lodd: { h: "wood", t: "plaster", hat: 1, skin: 4 },
  bexley: { h: "metal", t: "red", long: 1, gem: 1, skin: 4 },
  marrow: { h: "wood", t: "teal", hood: 1, skin: 3 }
};
var fkFaces = {};
function fkFace(id) {
  if (!fkFaces[id]) {
    let n = 0;
    for (const c2 of id) n = n * 31 + c2.charCodeAt(0) >>> 0;
    const o = FK_LOOK[id] || { h: ["wood", "coal", "gold", "autumn"][n % 4], t: ["teal", "red", "green", "blue", "brick"][n % 5], skin: 2 + n % 4, long: n >> 3 & 1, beard: (n >> 4 & 3) === 0 };
    const p = new Px(24, 24), S3 = C.skin, H = C[o.h], t2 = C[o.t], face = (x, y, flip) => {
      p.rect(x + 3, y + 14, 12, 8, t2[3]).h_(x + 4, y + 13, 10, t2[4]).v_(x + 14, y + 15, 7, t2[2]).rect(x + 8, y + 12, 3, 3, S3[Math.max(1, o.skin - 1)]);
      p.rect(x + 5, y + 4, 9, 9, S3[o.skin]).h_(x + 6, y + 13, 7, S3[Math.max(1, o.skin - 1)]).v_(x + 13, y + 5, 8, S3[Math.max(1, o.skin - 1)]);
      p.rect(x + 4, y + 1, 11, 4, H[3]).h_(x + 5, y + 1, 8, H[4]).v_(x + 4, y + 4, 4, H[2]).v_(x + 14, y + 4, 4, H[2]);
      if (o.long) p.rect(x + 3, y + 3, 2, 11, H[3]).rect(x + 14, y + 3, 2, 11, H[2]);
      if (o.hood) p.rect(x + 3, y, 13, 4, t2[2]).h_(x + 4, y, 10, t2[4]).rect(x + 3, y + 3, 2, 12, t2[2]).rect(x + 14, y + 3, 2, 12, t2[1]);
      if (o.hat) p.rect(x + 4, y - 1, 11, 4, C.plaster[5]).h_(x + 5, y + 3, 9, C.plaster[3]);
      p.rect(x + 7, y + 7, 1, 2, C.coal[0]).rect(x + 11, y + 7, 1, 2, C.coal[0]).set(x + 9, y + 9, S3[Math.max(1, o.skin - 1)]).h_(x + 8, y + 11, 3, C.red[2]);
      if (o.beard) p.rect(x + 5, y + 10, 9, 4, H[3]).h_(x + 6, y + 14, 7, H[2]).h_(x + 8, y + 11, 3, C.red[2]);
      if (o.gem) p.set(x + 9, y + 15, C.gold[5]).rect(x + 8, y + 14, 3, 1, C.gold[4]);
    };
    if (o.twin) {
      face(-2, 2);
      face(8, 1);
    } else face(3, 2);
    p.outline();
    const c = p.canvas(), out = Object.assign(document.createElement("canvas"), { width: 96, height: 96 }), x2 = out.getContext("2d");
    x2.imageSmoothingEnabled = false;
    x2.drawImage(c, 0, 0, 96, 96);
    fkFaces[id] = out.toDataURL();
  }
  return `<img class="face" src="${fkFaces[id]}" alt="">`;
}
var fkTree = (p, x, y, s2, seed) => {
  p.rect(x - 1, y - 10, 3, 10, C.wood[2]).v_(x - 1, y - 10, 10, C.wood[4]);
  p.ball(x, y - 17, 11, 10, C.leaf, 1, 4).ball(x - 5, y - 13, 7, 6, C.leaf, 1, 4).ball(x + 6, y - 13, 6, 5, C.leaf, 1, 3);
  for (let i = 0; i < 16; i++) {
    const a = hash(i, seed, 2) * 6.283, d = Math.sqrt(hash(i, seed, 3)) * 0.85;
    p.set(x + Math.cos(a) * d * 11, y - 16 + Math.sin(a) * d * 9, C.leaf[i % 2 ? 1 : 5]);
  }
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9 + seed, d = 0.35 + hash(i, seed, 5) * 0.45, X = Math.round(x + Math.cos(a) * d * 11), Y = Math.round(y - 16 + Math.sin(a) * d * 9);
    p.rect(X, Y, 2, 2, C.red[3]).set(X, Y, C.red[5]).set(X + 1, Y + 1, C.red[2]);
  }
};
var folk_view_default = {
  goods: {
    apples: art(["........d.....", ".......dee....", ".......dff....", "...333.d333...", "..34443334432.", ".3455433344432", ".3554333334432", ".3543333333422", ".3443333333322", ".3333333333322", "..33333333322.", "..23333333221.", "...222332221..", "....21..21...."], C.red, C.leaf),
    honey: art(["..............", "....bbbbbb....", "...bdeeeedb...", "....bbbbbb....", "...23333332...", "..2355444332..", "..2354443332..", "..23FFFFFF32..", "..23FEEEEF32..", "..23FFFFFF32..", "..2344433332..", "..2334333322..", "...22222222...", ".............."], C.gold, C.wood, C.plaster)
  },
  sprites: {
    // three rows of apple trees, a ladder against one, baskets in the grass
    fk_orchard: { up: 26, draw(p) {
      const b = 26 + 96;
      p.patch(56, b - 46, 50, 44, C.grass, 3).floor();
      for (let i = 0; i < 46; i++) p.set(10 + hash(i, 1, 4) * 92, b - 88 + hash(i, 2, 4) * 84, i % 5 ? C.grass[4] : [C.plaster[5], C.pink[4], C.gold[4]][i % 3]);
      p.floor();
      [[26, -62], [56, -65], [86, -62], [26, -33], [86, -33], [26, -5], [56, -7], [86, -4]].forEach(([x, y], i) => fkTree(p, x, b + y, 1, i + 1));
      // picker's ladder and full baskets in the clearing
      p.line(47, b - 26, 51, b - 58, C.wood[4]).line(53, b - 26, 56, b - 58, C.wood[3]);
      for (let k = 0; k < 6; k++) p.h_(48 + (k * 0.7 | 0), b - 30 - k * 5, 6, C.wood[5]);
      for (const [x, y] of [[60, -27], [70, -24]]) {
        p.stamp(x, b + y - 8, ["..r.rr..", ".rRrrRr.", "wwwwwwww", "wlwlwlwl", ".lwlwlw.", ".wwwwww."], { r: C.red[3], R: C.red[5], w: C.wood[4], l: C.wood[2] });
      }
      worker(p, 50, b - 24, C.gold, C.thatch, 0, "", false);
      p.rect(3, b - 8, 1, 6, C.wood[1]);
    } },
    // straw skeps on a plank bench, with flowers and bees
    fk_hives: { up: 18, frames: 4, fps: 6, draw(p, f) {
      const b = 18 + 32;
      p.patch(24, b - 9, 18, 9, C.grass, 3).floor();
      p.rect(8, b - 13, 32, 3, C.wood[4]).h_(8, b - 13, 32, C.wood[5]).h_(8, b - 11, 32, C.wood[1]);
      for (const x of [11, 35]) p.rect(x, b - 10, 2, 7, C.wood[2]);
      for (const [x, w, h] of [[15, 6, 14], [31, 6, 15]]) {
        for (let j = 0; j < h; j++) {
          const half = Math.round(w * Math.sqrt(1 - ((h - j - 1) / h) ** 2 * 0.92));
          for (let i = -half; i <= half; i++) p.set(x + i, b - 13 - h + j, C.thatch[j % 3 === 2 ? 1 : i < -half / 3 ? 5 : i < half / 2 ? 4 : 3]);
        }
        p.rect(x - 1, b - 16, 3, 3, C.coal[0]);
      }
      p.bush(9, b - 3, 4, 3, C.leaf, C.pink[3]).bush(38, b - 3, 5, 3, C.leaf, C.gold[4]).bush(23, b - 2, 4, 2, C.leaf, C.blue[5]);
      const at3 = [[22, 24], [24, 20], [27, 23], [24, 26]];
      for (let i = 0; i < 4; i++) {
        const [x, y] = at3[(i + f) % 4];
        p.set(x - 12 + i * 8, y - 4 + i % 2 * 5, C.gold[4]).set(x - 11 + i * 8, y - 4 + i % 2 * 5, C.coal[1]);
      }
    }, outline: true },
    // a long low house with a wide porch, a table outside and lamps in the windows
    fk_common: { up: 40, frames: 4, fps: 5, draw(p, f) {
      const b = 40 + 64;
      p.patch(40, b - 10, 37, 11, C.soil, 3).floor();
      p.wall("stone", 9, b - 16, 62, 5);
      p.wall("timber", 9, b - 40, 62, 25);
      p.window(15, b - 34, 8, 8, { shutters: C.green, flowers: 1 }).window(56, b - 34, 8, 8, { shutters: C.green, flowers: 1 });
      p.chimney(59, b - 82, 8, 24, C.stone);
      p.roof(4, b - 72, 72, 34, C.brick, "tile", 7).eave(9, b - 38, 62, 3);
      p.pediment(40, b - 56, 15, 13, "timber").gable(40, b - 69, 18, 15, 13, C.brick, "tile");
      p.door(35, b - 32, 11, 18, C.teal);
      p.stamp(37, b - 50, ["..d..", ".rRr.", "rrRrr", "rrrrr", ".r.r."], { d: C.leaf[3], r: C.red[3], R: C.red[5] });
      p.lantern(31, b - 12).lantern(50, b - 12);
      p.rect(12, b - 9, 17, 3, C.wood[4]).h_(12, b - 9, 17, C.wood[5]).h_(12, b - 7, 17, C.wood[1]).rect(14, b - 6, 2, 4, C.wood[1]).rect(25, b - 6, 2, 4, C.wood[1]);
      p.oval(17, b - 11, 2, 1, C.red[3]).set(17, b - 12, C.red[5]).rect(22, b - 12, 3, 3, C.gold[3]).h_(22, b - 12, 3, C.plaster[5]);
      worker(p, 59, b - 2, C.pink, C.wood, 0, "");
      p.barrel(66, b - 1);
      const o = f & 1;
      p.v_(5, b - 26, 24, C.wood[2]).stamp(6, b - 26 + o, ["rrgggrr", "rrgggrr", "rrgggr."], { r: C.red[3], g: C.gold[4] });
    } }
  },
  frame(v, g2, st) {
    for (const w of st.open) {
      const b = g2.byId.get(w.home);
      if (!b) continue;
      const ok = fkReady(g2, w), [x, y] = fkBubbleAt(b), kind = w.good ? "good" : w.path ? "path" : w.quiet ? "quiet" : w.near || w.tier ? "home" : "heart";
      // a high y keeps bubbles in front of every roof; dy brings them back up
      const top = y + 400;
      v.put(fkBubble(w.good || "", kind, ok), x, top, { ns: 1, dy: -400 - Math.round(Math.abs(Math.sin(v.clock * (ok ? 4 : 1.6) + w.id)) * (ok ? 5 : 2)) });
    }
  }
};

// ../kindlemark-site-full/src/ext/street.view.js
init_street();
// every 1 x 1 picture is 48 wide with its tile from x 8 to 40, and stands on b
var stDuck = (p, x, y, flip) => p.stamp(x, y - 6, [".gg....", "kgg....", "ogg..w.", ".wbbbww", ".bbbbb.", "..bbb.."], { g: C.green[2], k: C.coal[0], o: C.gold[3], w: C.plaster[5], b: C.wood[4] }, flip);
var stPedestal = (p, x, y, w, h) => p.wall("stone", x, y - h, w, h).rect(x - 2, y - h - 2, w + 4, 3, C.stone[4]).h_(x - 2, y - h - 2, w + 4, C.stone[5]).rect(x - 2, y - 3, w + 4, 3, C.stone[3]).h_(x - 2, y - 3, w + 4, C.stone[5]);
var street_view_default = {
  sprites: {
    st_flowers: { up: 14, draw(p) {
      const b = 46;
      p.patch(24, b - 11, 15, 10, C.soil, 2).floor();
      for (let i = 0; i < 12; i++) p.ball(10 + i * 2.5 | 0, b - 3 - (i % 2), 2, 2, C.stone, 2, 5);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) {
        const x = 12 + i * 4 + (r & 1) * 2, y = b - 8 - r * 5, c = [C.pink, C.gold, C.red, C.blue, C.plaster][(i + r * 2) % 5];
        p.v_(x + 1, y, 4, C.leaf[2]).set(x, y + 2, C.leaf[3]).set(x + 2, y + 3, C.leaf[3]);
        p.rect(x, y - 2, 3, 2, c[3]).set(x + 1, y - 3, c[4]).set(x, y - 2, c[5]).set(x + 1, y - 1, C.gold[4]);
      }
    } },
    st_bench: { up: 14, draw(p) {
      const b = 46;
      p.patch(24, b - 6, 15, 6, C.sand, 3).floor();
      for (const y of [18, 14]) p.rect(9, b - y, 30, 3, C.wood[4]).h_(9, b - y, 30, C.wood[5]).h_(9, b - y + 2, 30, C.wood[2]);
      p.rect(8, b - 10, 32, 4, C.wood[4]).h_(8, b - 10, 32, C.wood[5]).h_(8, b - 7, 32, C.wood[1]);
      for (const x of [11, 34]) p.rect(x, b - 19, 2, 9, C.metal[2]).rect(x, b - 6, 2, 5, C.metal[1]);
      p.stamp(26, b - 15, ["b.....", "bb.ooo", ".oooo.", "..o.o."], { b: C.red[3], o: C.soil[4] });
      p.rect(14, b - 13, 5, 3, C.red[3]).h_(14, b - 13, 5, C.red[4]).v_(16, b - 13, 3, C.gold[4]);
    } },
    st_sign: { up: 26, draw(p) {
      const b = 58;
      p.patch(24, b - 4, 10, 4, C.grass, 3).floor();
      p.rect(22, b - 44, 4, 42, C.wood[3]).v_(22, b - 44, 42, C.wood[5]).v_(25, b - 44, 42, C.wood[1]).rect(21, b - 47, 6, 3, C.wood[4]).h_(21, b - 47, 6, C.wood[5]);
      const arm = (y, dir, r) => {
        for (let j = 0; j < 7; j++) {
          const t2 = 3 - Math.abs(j - 3);
          if (dir > 0) p.h_(20, y + j, 16 + t2, r[j === 0 ? 5 : j === 6 ? 2 : 4]);
          else p.h_(12 - t2, y + j, 16 + t2, r[j === 0 ? 5 : j === 6 ? 2 : 4]);
        }
        for (let i = 0; i < 3; i++) p.h_((dir > 0 ? 23 : 14) + i * 4, y + 3, 3, C.wood[1]);
      };
      arm(b - 42, 1, C.plaster);
      arm(b - 32, -1, C.sand);
      arm(b - 22, 1, C.plaster);
      p.bush(17, b - 3, 4, 3, C.leaf, C.gold[4]).bush(31, b - 3, 4, 3);
    } },
    st_hedge: { up: 24, draw(p) {
      const b = 56;
      p.patch(24, b - 4, 14, 4, C.grass, 3).floor();
      p.ball(24, b - 9, 13, 9, C.leaf, 1, 4).ball(22, b - 19, 7, 6, C.leaf, 1, 4);
      p.stamp(24, b - 41, ["..aaa...", ".aaaaa..", ".aabaaoo", "..aaa...", ".aaa....", ".aaa....", "aaaa....", "aaaa....", ".aaaa...", ".aaaaa..", "..aaaaa.", "..aaaaa."], { a: C.leaf[3], b: C.coal[0], o: C.leaf[5] });
      for (let i = 0; i < 40; i++) {
        const a = hash(i, 3, 2) * 6.28, d = Math.sqrt(hash(i, 4, 2)) * 0.9;
        p.set(24 + Math.cos(a) * d * 12, b - 9 + Math.sin(a) * d * 8, C.leaf[i % 3 ? 1 : 5]);
      }
      p.bush(12, b - 12, 5, 5, C.leaf);
    } },
    st_lamp: { up: 34, draw(p) {
      const b = 66;
      p.patch(24, b - 4, 9, 4, C.stone, 3).floor();
      p.rect(23, b - 46, 3, 44, C.metal[2]).v_(23, b - 46, 44, C.metal[4]).rect(20, b - 6, 9, 5, C.metal[2]).h_(20, b - 6, 9, C.metal[4]).rect(21, b - 26, 7, 2, C.metal[3]);
      p.rect(19, b - 60, 11, 13, C.fire[4]).rect(21, b - 58, 7, 9, C.fire[5]).v_(19, b - 60, 13, C.metal[2]).v_(29, b - 60, 13, C.metal[1]).v_(24, b - 60, 13, C.metal[2]).h_(18, b - 47, 13, C.metal[3]);
      p.glow(19, b - 60, 11, 13, C.fire[4]).glow(21, b - 58, 7, 9, C.fire[5]);
      for (let i = 0; i < 5; i++) p.h_(18 + i, b - 61 - i, 13 - i * 2, C.metal[i ? 2 : 4]);
      p.set(24, b - 67, C.gold[4]);
      p.stamp(28, b - 40, ["..r.p", ".lrpl", "lgl.l", ".l..."], { r: C.red[3], p: C.pink[4], l: C.leaf[3], g: C.leaf[2] });
      p.h_(26, b - 41, 7, C.metal[3]);
    } },
    st_pots: { up: 16, draw(p) {
      const b = 48;
      p.patch(24, b - 6, 15, 6, C.sand, 3).floor();
      const pot = (x, w, h, r, r2, f) => {
        for (let j = 0; j < h; j++) {
          const half = Math.round(w * (0.62 + 0.38 * Math.sin(j / h * 2.9)));
          for (let i = -half; i <= half; i++) p.set(x + i, b - 3 - h + j, (j > h * 0.35 && j < h * 0.6 ? r2 : r)[i < -half / 2 ? 4 : i < half / 2 ? 3 : 2]);
        }
        p.h_(x - w + 1, b - 4 - h, w * 2 - 1, r[5]);
        p.bush(x, b - 8 - h, w, 4, C.leaf, f);
      };
      pot(15, 6, 13, C.brick, C.plaster, C.pink[4]);
      pot(34, 5, 11, C.blue, C.gold, C.red[4]);
      pot(25, 5, 8, C.teal, C.plaster, C.gold[4]);
    } },
    st_flags: { up: 34, frames: 4, fps: 5, draw(p, f) {
      const b = 66;
      p.patch(24, b - 4, 9, 4, C.soil, 3).floor();
      p.rect(23, b - 60, 3, 58, C.wood[3]).v_(23, b - 60, 58, C.wood[5]).oval(24, b - 62, 2, 2, C.gold[4]);
      for (const [ex, k] of [[4, 0], [44, 3]]) for (let i = 1; i < 6; i++) {
        const t2 = i / 5.4, x = Math.round(24 + (ex - 24) * t2), y = Math.round(b - 58 + t2 * 22 + Math.sin(t2 * 3.1) * 8), r = [C.red, C.gold, C.teal, C.pink, C.blue][(i + k) % 5], s2 = Math.round(Math.sin(f * 1.57 + i));
        p.h_(x - 2, y, 5, C.plaster[3]);
        for (let j = 0; j < 5; j++) p.h_(x - 2 + (j >> 1) + (j > 2 ? s2 : 0), y + 1 + j, 5 - (j >> 1) * 2, r[j < 2 ? 4 : 3]);
      }
      p.barrel(28, b - 2);
    } },
    st_statue: { up: 34, draw(p) {
      const b = 66, G = [C.teal[0], C.teal[1], C.teal[2], C.teal[3], C.teal[4], C.teal[5]];
      p.patch(24, b - 5, 15, 5, C.stone, 3).floor();
      stPedestal(p, 14, b - 1, 20, 17);
      p.rect(19, b - 14, 10, 6, C.gold[2]).h_(19, b - 14, 10, C.gold[4]).h_(21, b - 11, 6, C.gold[0]);
      p.stamp(15, b - 46, [".......aaaa.......", "......aabbbc......", "......ahhhbc......", "......abbbbc......", ".......abbc.......", ".....aabbbbcc.....", "....aabbbbbbcc....", "...aabbbbbbbbcc.ab", "...ab.abbbbbc.ccab", "...ab.abbbbbc..cbb", "...ab.abbbbbc...ab", "...bb.aabbbbc...ab", "..aab.aabbbcc...ab", "..aa..aabbbcc...ab", "......abbbbbc...ab", ".....aabbbbbc...ab", ".....aabbbbbcc..ab", ".....abbbcbbbc..ab", "....aabbbcbbbc..ab", "....aabbbcbbbcc.ab", "....abbbbcbbbbc.ab", "....abbbccbbbbc.ab", "...aabbbccbbbbccab", "...aabbbccbbbbccab", "...abbbbccbbbbbcab", "...aaabbccaabbbcab"], { a: G[4], b: G[3], c: G[1], h: G[1] });
      p.set(28, b - 47, C.plaster[5]).stamp(26, b - 51, ["www..", "wwwwo", ".ww.."], { w: C.plaster[5], o: C.gold[3] });
    } },
    st_clock: { up: 60, frames: 2, fps: 1, draw(p, f) {
      const b = 92;
      p.patch(24, b - 5, 16, 5, C.stone, 3).floor();
      p.wall("brick", 13, b - 62, 22, 60).v_(13, b - 62, 60, C.brick[4]).shade(31, b - 62, 4, 60, 1);
      for (const y of [62, 40, 6]) p.rect(11, b - y, 26, 3, C.stone[4]).h_(11, b - y, 26, C.stone[5]).h_(11, b - y + 2, 26, C.stone[2]);
      p.oval(24, b - 51, 8, 8, C.wood[1]).oval(24, b - 51, 7, 7, C.plaster[5]);
      for (let j = -6; j <= 6; j++) p.glow(24 - Math.round(Math.sqrt(40 - j * j)), b - 51 + j, Math.round(Math.sqrt(40 - j * j)) * 2 + 1, 1, C.fire[4]);
      for (let i = 0; i < 12; i++) p.set(24 + Math.round(Math.cos(i * 0.5236) * 6), b - 51 + Math.round(Math.sin(i * 0.5236) * 6), C.coal[1]);
      p.line(24, b - 51, 24, b - 56, C.coal[0]).line(24, b - 51, 27 + f, b - 50, C.red[2]);
      p.arch(20, b - 33, 9, 12, C.blue[1]).glow(20, b - 29, 9, 8, C.fire[3]);
      p.door(20, b - 17, 8, 12, C.teal);
      for (let j = 0; j < 20; j++) p.h_(24 - (j * 0.7 | 0) - 1, b - 82 + j, (j * 0.7 | 0) * 2 + 3, C.slate[j % 5 === 4 ? 1 : 3]).h_(24 - (j * 0.7 | 0) - 1, b - 82 + j, (j * 0.7 | 0) + 1, C.slate[j % 5 === 4 ? 2 : 4]);
      p.v_(24, b - 90, 9, C.gold[3]).stamp(24, b - 90, ["ggg.", "gggg", "ggg."], { g: C.gold[4] });
    } },
    st_glow: { up: 34, frames: 4, fps: 4, draw(p, f) {
      const b = 66, k = [0, 1, 2, 1][f];
      p.patch(24, b - 4, 11, 4, C.stone, 3).floor();
      p.rect(19, b - 9, 11, 8, C.metal[2]).h_(19, b - 9, 11, C.metal[4]).rect(23, b - 28, 3, 20, C.metal[3]).v_(23, b - 28, 20, C.metal[5]);
      p.line(19, b - 24, 23, b - 18, C.autumn[3]).line(29, b - 24, 25, b - 18, C.autumn[3]).rect(18, b - 31, 13, 3, C.metal[3]).h_(18, b - 31, 13, C.metal[5]);
      p.ball(24, b - 43, 12, 12, C.ice, 2, 5).oval(24, b - 43, 6 + k, 6 + k, C.ice[5]).oval(24, b - 43, 3, 3 + k, C.plaster[5]).set(19, b - 50, C.plaster[5]);
      for (const [r, c] of [[11, C.ice[3]], [8, C.ice[4]], [5, C.ice[5]]]) for (let j = -r; j <= r; j++) {
        const w = Math.round(Math.sqrt(r * r - j * j));
        p.glow(24 - w, b - 43 + j, w * 2 + 1, 1, c);
      }
    } },
    st_pond: { up: 10, frames: 4, fps: 2, draw(p, f) {
      const b = 74;
      p.patch(40, b - 31, 33, 29, C.grass, 3).floor();
      p.oval(40, b - 31, 29, 24, C.sand[3]).oval(40, b - 31, 27, 22, C.water[1]).oval(40, b - 30, 26, 20, C.water[2]).oval(39, b - 32, 22, 15, C.water[3]);
      for (let i = 0; i < 26; i++) {
        const a = i / 26 * 6.283;
        p.ball(Math.round(40 + Math.cos(a) * 29), Math.round(b - 31 + Math.sin(a) * 24), 3, 2, C.stone, 2, 5);
      }
      for (const [x, y] of [[28, 24], [50, 40], [56, 28], [34, 44]]) p.oval(x, b - y, 4, 2, C.leaf[3]).h_(x - 3, b - y - 1, 5, C.leaf[4]).set(x + 2, b - y, C.water[2]);
      for (const [x, y, c] of [[50, 42, C.pink], [28, 26, C.plaster]]) p.stamp(x - 2, b - y - 2, ["..a..", "aabaa", ".aaa."], { a: c[4], b: C.gold[4] });
      const o = [0, 1, 2, 1][f];
      p.h_(22 + o, b - 36, 6, C.water[5]).h_(44 - o, b - 21, 7, C.water[5]).h_(40 + o, b - 45, 4, C.water[5]);
      stDuck(p, 33 + o, b - 30);
      stDuck(p, 43 + o, b - 25);
      for (const x of [62, 65, 68]) p.v_(x, b - 24 - (x % 4), 16, C.leaf[2]).rect(x, b - 28 - (x % 4), 2, 5, C.wood[2]);
    } },
    st_fountain: { up: 26, frames: 4, fps: 6, draw(p, f) {
      const b = 90;
      p.oval(40, b - 26, 33, 24, C.stone[2]).cobble(12, b - 42, 56, 34).floor();
      p.oval(40, b - 20, 29, 17, C.stone[2]).oval(40, b - 25, 29, 17, C.stone[4]).oval(40, b - 26, 26, 14, C.water[2]).oval(40, b - 27, 23, 11, C.water[3]);
      p.rect(37, b - 48, 7, 24, C.stone[3]).v_(37, b - 48, 24, C.stone[5]).v_(43, b - 48, 24, C.stone[1]);
      p.oval(40, b - 47, 14, 6, C.stone[2]).oval(40, b - 49, 14, 5, C.stone[4]).oval(40, b - 50, 11, 3, C.water[4]);
      p.rect(38, b - 62, 5, 13, C.stone[4]).v_(38, b - 62, 13, C.stone[5]).oval(40, b - 63, 5, 2, C.stone[5]);
      for (let i = 0; i < 9; i++) for (const s2 of [-1, 1]) {
        const t2 = ((i + f / 4) % 9) / 9;
        p.rect(40 + s2 * Math.round(1 + t2 * 10), b - 74 + Math.round(t2 * t2 * 26 - Math.sin(t2 * 3.1) * 3), 1, 2, C.water[i % 2 ? 5 : 4]);
        p.v_(40 + s2 * (12 + (i % 3)), b - 46 + ((i * 3 + f * 2) % 20), 2, C.water[5]);
      }
      p.v_(40, b - 76, 13, C.water[5]).v_(41, b - 74, 11, C.water[4]);
      const o = f & 1;
      p.h_(24 + o, b - 22, 7, C.water[5]).h_(50 - o, b - 24, 6, C.water[5]);
      p.bush(9, b - 6, 5, 4, C.leaf, C.pink[3]).bush(71, b - 6, 5, 4, C.leaf, C.gold[4]);
    } }
  }
};

// ../kindlemark-site-full/src/ext/skies.view.js
init_skies();
var skArt = {
  rain: [["..............", "....wwww......", "...wwwwwww....", "..wwwwwwwwww..", ".gwwwwwwwwwwg.", ".ggggggggggggg", "..gggggggggg..", "..............", "..b...b...b...", ".b...b...b....", "...b...b...b..", "..b...b...b..."]],
  heat: [["......o.......", ".o....o....o..", "..o.......o...", "....yyyyy.....", "...yYYYYYy....", "oo.yYYYYYy.oo.", "...yYYYYYy....", "...yYYYYYy....", "....yyyyy.....", "..o.......o...", ".o....o....o..", "......o......."]],
  storm: [["....gggg......", "...ggggggg....", "..gggggggggg..", ".dggggggggggd.", ".ddddddddddddd", "..dddddddddd..", "......YY......", ".....YY.......", "....YYYY......", "......YY......", ".....YY.......", ".....Y........"]],
  fog: [["..............", "...wwwwwww....", ".wwwwwwwwwww..", "..............", "..ggggggggggg.", "ggggggggggg...", "..............", "...wwwwwwwww..", ".wwwwwwww.....", "..............", "..gggggggggg..", ".............."]],
  gale: [["..............", "......wwww....", ".....w....w...", "..........w...", "wwwwwwwwww....", "..............", ".gggggggggggg.", ".............g", ".........gggg.", "wwwwwww.......", ".......w......", ".....ww......."]],
  snow: [["......i.......", "..i...i...i...", "...i..i..i....", "....i.i.i.....", ".....iii......", ".iiiiiiiiiii..", ".....iii......", "....i.i.i.....", "...i..i..i....", "..i...i...i...", "......i......."]],
  aurora: [["..............", "....G.....G...", "..G.GG...GG.p.", "..GGGG.G.GGpp.", "..GGGGGG.GGpp.", "..GGpGGGGGppp.", "..GppGpGGpppp.", "...pp.ppGpp.p.", "...p..pp.p....", "......p.......", "..............", "dddddddddddddd"]],
  stars: [[".........YY...", "........YYYY..", ".........YY...", "........w.....", ".......w......", "..Y...w.......", ".YYY.w........", "..Y.w.....Y...", "...w.....YYY..", "..w.......Y...", ".w............", ".............."]],
  bow: [["..............", "....rrrrrr....", "..rroooooorr..", ".rooyyyyyyoor.", ".royyGGGGyyor.", "royGGbbbbGGyor", "royGbb..bbGyor", "royGb....bGyor", "royGb....bGyor", "wwwww....wwwww", "wwwwww..wwwwww", ".www......www."]],
  clear: [["..............", ".......oooo...", ".....oyyyyyo..", "....oyyyyyyyo.", "....oyyyyyyyo.", "...woyyyyyyyo.", ".wwwwwyyyyyo..", "wwwwwwwwwoo...", "wwwwwwwwwww...", ".ggggggggg....", "..............", ".............."]],
  none: [["..............", ".....gggg.....", "....gg..gg....", "........gg....", ".......gg.....", "......gg......", "......gg......", "..............", "......gg......", "......gg......", "..............", ".............."]]
};
var skUrls = {};
function skIcon(id, s2 = 18) {
  if (!skUrls[id]) {
    const p = new Px(16, 14);
    p.stamp(1, 1, skArt[id][0], { w: C.plaster[5], g: C.slate[4], d: C.slate[2], b: C.water[4], o: C.gold[3], y: C.gold[4], Y: C.gold[5], i: C.ice[4], G: C.teal[4], p: C.pink[3], r: C.red[3] });
    const c = p.canvas(), o = Object.assign(document.createElement("canvas"), { width: 64, height: 56 }), x = o.getContext("2d");
    x.imageSmoothingEnabled = false;
    x.drawImage(c, 0, 0, 64, 56);
    skUrls[id] = o.toDataURL();
  }
  return `<img src="${skUrls[id]}" alt="${SK[id]?.name || ""}" style="width:${s2}px;height:${Math.round(s2 * 0.875)}px;flex:none">`;
}
var skFlame = (f) => fkPic("fl" + f, 24, 34, (p) => p.flame(12, 31, 1.7, f).flame(7, 31, 0.9, f + 2).flame(17, 31, 0.9, f + 1));
var skStarPic = (f) => fkPic("st" + f, 27, 27, (p) => {
  const k = f % 2;
  p.stamp(4, 4, ["........a........", "........a........", ".......aba.......", ".......aba.......", "......abbba......", "aaaaaabbbbbaaaaaa", ".abbbbbcccbbbbba.", "..abbbcccccbbba..", "...abbcccccbba...", "...abbcccccbba...", "...abbbcccbbba...", "..abbbbbbbbbbba..", "..abbbaa.aabbba..", ".abbaa.....aabba.", ".aaa.........aaa."], { a: C.gold[k ? 3 : 4], b: C.gold[4], c: C.gold[5] });
  p.glow(4, 9, 17, 10, C.gold[4]).glow(9, 8, 7, 8, C.gold[5]);
});
var skies_view_default = {
  sprites: {
    sk_vane: { up: 40, frames: 6, fps: 2, draw(p, f) {
      const b = 72;
      p.patch(24, b - 4, 11, 4, C.stone, 3).floor();
      p.wall("stone", 18, b - 12, 13, 10).rect(16, b - 14, 17, 3, C.stone[4]).h_(16, b - 14, 17, C.stone[5]);
      p.rect(23, b - 46, 3, 33, C.wood[3]).v_(23, b - 46, 33, C.wood[5]).v_(25, b - 46, 33, C.wood[1]);
      p.h_(14, b - 40, 21, C.metal[3]).h_(14, b - 39, 21, C.metal[1]).stamp(11, b - 43, ["m..", "mmm", "m.."], { m: C.metal[4] }).stamp(35, b - 43, ["mm.", ".mm", "mm."], { m: C.metal[4] });
      const cock = ["......rr......", ".....rggr.....", ".....ggky.....", "g....ggg......", "gg..gggg......", "ggggggGG......", ".gggGGGG......", "..ggGGG.......", "...ggg........", "....g........."];
      p.stamp(f === 2 || f === 3 ? 17 : 16, b - 57 + (f === 4 ? 1 : 0), cock, { r: C.red[3], g: C.gold[4], G: C.gold[2], k: C.coal[0], y: C.gold[3] }, f > 2);
    } },
    sk_cistern: { up: 20, frames: 3, fps: 2, draw(p, f) {
      const b = 52;
      p.patch(24, b - 6, 16, 6, C.stone, 3).floor();
      for (let y = 0; y < 22; y++) p.h_(9, b - 25 + y, 30, C.stone[2]);
      p.wall("stone", 9, b - 25, 30, 22).shade(33, b - 25, 6, 22, 1);
      for (const y of [22, 9]) p.h_(9, b - y, 30, C.metal[3]).h_(9, b - y + 1, 30, C.metal[1]);
      p.oval(24, b - 26, 15, 6, C.stone[4]).oval(24, b - 26, 13, 4, C.water[2]).oval(23, b - 27, 10, 2, C.water[3]).h_(17 + f, b - 27, 6, C.water[5]);
      p.rect(35, b - 11, 5, 3, C.metal[3]).v_(39, b - 9, 4, C.water[4]).set(39, b - 5 + f % 2, C.water[5]);
      p.line(12, b - 30, 7, b - 44, C.wood[3]).line(7, b - 44, 20, b - 40, C.wood[4]).line(7, b - 43, 20, b - 39, C.wood[2]).rect(20, b - 41, 3, 12, C.wood[3]).v_(20, b - 41, 12, C.wood[5]);
      p.bush(9, b - 3, 4, 3, C.leaf).bush(38, b - 2, 4, 3, C.leaf, C.blue[5]);
    } },
    sk_bell: { up: 34, frames: 4, fps: 2, draw(p, f) {
      const b = 66, s2 = [0, 1, 0, -1][f];
      p.patch(24, b - 5, 15, 5, C.soil, 3).floor();
      for (const x of [11, 34]) p.rect(x, b - 44, 4, 42, C.wood[3]).v_(x, b - 44, 42, C.wood[5]).v_(x + 3, b - 44, 42, C.wood[1]);
      p.line(12, b - 16, 24, b - 3, C.wood[2]).line(36, b - 16, 24, b - 3, C.wood[2]);
      p.gable(24, b - 60, 19, 12, 7, C.red, "tile").rect(10, b - 44, 29, 3, C.wood[4]).h_(10, b - 44, 29, C.wood[5]);
      p.stamp(16 + s2, b - 41, [".....mmmmmm.....", "......mmmm......", ".....gggGGG.....", "....ggggGGGG....", "....gyggGGGG....", "....gyggGGGG....", "...ggyggGGGGG...", "...gyygggGGGG...", "...gyygggGGGG...", "..ggygggGGGGGG..", "..gggggggGGGGG..", ".gyyyyygggGGGGG.", ".DDDDDDDDDDDDDD.", "......dddd......", ".......dd......."], { m: C.metal[3], g: C.gold[3], G: C.gold[2], y: C.gold[5], D: C.gold[1], d: C.metal[1] });
      p.line(24 + s2, b - 27, 28, b - 8, C.sand[3]);
      p.stamp(14, b - 10, ["mmmmmm", "mbbbbm", ".mrrm.", ".mrrm.", "..mm.."], { m: C.metal[3], b: C.water[4], r: C.red[3] });
      p.stamp(31, b - 9, ["mmmmmm", "mbbbbm", ".mrrm.", ".mrrm.", "..mm.."], { m: C.metal[3], b: C.water[4], r: C.red[3] });
    } },
    sk_mast: { up: 76, frames: 4, fps: 5, draw(p, f) {
      const b = 108;
      p.patch(24, b - 5, 15, 5, C.stone, 3).floor();
      p.wall("brick", 13, b - 14, 22, 12).rect(11, b - 16, 26, 3, C.stone[4]).h_(11, b - 16, 26, C.stone[5]);
      for (let y = 0; y < 66; y++) {
        const h = Math.round(9 - y * 0.115);
        p.set(24 - h, b - 17 - y, C.metal[4]).set(25 - h, b - 17 - y, C.metal[2]).set(24 + h, b - 17 - y, C.metal[2]).set(23 + h, b - 17 - y, C.metal[3]);
        if (y % 11 === 0) p.h_(24 - h, b - 17 - y, h * 2, C.metal[3]);
      }
      for (let k = 0; k < 5; k++) {
        const y = b - 17 - k * 11, h = Math.round(9 - k * 1.27);
        p.line(24 - h, y, 23 + h - 1, y - 11, C.metal[2]).line(23 + h, y, 25 - h, y - 11, C.metal[1]);
      }
      p.rect(23, b - 98, 2, 16, C.gold[3]).v_(23, b - 98, 16, C.gold[5]).ball(24, b - 99, 4, 4, C.gold, 2, 5);
      p.glow(20, b - 102, 8, 8, C.ice[4]);
      const z2 = [[-6, -4], [5, -6], [7, 2], [-5, 4]][f];
      p.line(24, b - 99, 24 + z2[0], b - 99 + z2[1], C.ice[5]).glow(24 + z2[0], b - 99 + z2[1], 2, 2, C.ice[5]);
      p.stamp(20, b - 11, ["..y..", ".yy..", "yyyy.", "..yy.", "..y.."], { y: C.gold[4] });
    } }
  },
  frame(v, g2, st) {
    const f = Math.floor(v.clock * 8) % 4;
    for (const q of st.fires) {
      const b = g2.byId.get(q.id);
      if (!b) continue;
      const cx = (b.x + b.w / 2) * 32, y = (b.y + b.h) * 32;
      for (const [dx, dy, k] of b.w > 1 ? [[-14, 22, 1], [12, 14, 2], [0, 34, 0]] : [[0, 22, 0]]) v.put(skFlame((f + k) % 4), cx + dx, y + 1, { dy: -dy, ns: 1 });
    }
    if (st.star) {
      const age = g2.time - st.star.born, d = Math.max(0, 1 - age / 1.5);
      v.put(skStarPic(f >> 1), (st.star.x + 0.5) * 32 + d * 160, (st.star.y + 1) * 32, { dy: -Math.round(4 + Math.abs(Math.sin(v.clock * 3)) * 4 + d * 260) });
    }
  },
  over(v, g2, st, xv, c, L, Tp) {
    const n = st.now, W2 = v.W, H = v.H, t2 = v.clock;
    // weather eases in and out
    const id = n?.id || xv.id, want = n && g2.pace !== 0 ? 1 : n ? xv.k || 0 : 0;
    if (n && xv.id !== n.id) {
      xv.id = n.id;
      xv.k = 0;
    }
    xv.k = (xv.k || 0) + (want - (xv.k || 0)) * 0.02;
    const k = xv.k;
    if (k > 0.02) {
      if (id === "heat") {
        c.fillStyle = `rgba(255,170,60,${0.13 * k})`;
        c.fillRect(0, 0, W2, H);
      }
      if (id === "storm" || id === "rain" || id === "gale") {
        c.fillStyle = `rgba(24,34,62,${(id === "storm" ? 0.32 : 0.14) * k})`;
        c.fillRect(0, 0, W2, H);
      }
      if (id === "fog") for (let i = 0; i < 9; i++) {
        const y = ((i * 97 + Math.sin(t2 * 0.1 + i) * 20 - Tp * 0.6) % (H + 80) + H + 80) % (H + 80) - 40, x = ((i * 173 + t2 * (4 + i % 3 * 3) - L * 0.6) % (W2 + 320) + W2 + 320) % (W2 + 320) - 160;
        c.fillStyle = `rgba(226,234,236,${0.17 * k})`;
        for (const [a, b, w, h] of [[-130, -14, 260, 28], [-105, -22, 190, 44], [-60, -30, 120, 60]]) c.fillRect(Math.round(x + a), Math.round(y + b), w, h);
      }
      if (id === "fog") {
        c.fillStyle = `rgba(214,224,228,${0.2 * k})`;
        c.fillRect(0, 0, W2, H);
      }
      if (id === "gale") {
        c.fillStyle = `rgba(250,246,230,${0.5 * k})`;
        for (let i = 0; i < 16; i++) {
          const x = ((i * 91 + t2 * 260) % (W2 + 80)) - 40, y = ((i * 57 + Math.sin(t2 * 2 + i) * 10) % H + H) % H;
          c.fillRect(x | 0, y | 0, 16 + i % 4 * 5, 1);
        }
        for (let i = 0; i < 22; i++) {
          const x = ((i * 47 + t2 * (120 + i % 5 * 22)) % (W2 + 20)) - 10, y = ((i * 83 + Math.sin(t2 * 3 + i) * 18 + t2 * 14) % H + H) % H;
          c.fillStyle = css(C.autumn[2 + i % 3]);
          c.fillRect(x | 0, y | 0, 2, i % 2 ? 2 : 1);
        }
      }
      if (id === "aurora") {
        c.fillStyle = `rgba(14,20,60,${0.36 * k})`;
        c.fillRect(0, 0, W2, H);
        c.globalCompositeOperation = "lighter";
        for (let x = 0; x < W2; x += 3) {
          const w = x + L * 0.5;
          for (const [o, sp, col] of [[0, 0.3, "60,220,150"], [40, -0.22, "150,90,200"]]) {
            const y = H * 0.12 + o + Math.sin(w * 0.018 + t2 * sp) * 22 + Math.sin(w * 0.043 - t2 * sp * 1.7) * 9, h = 46 + Math.sin(w * 0.09 + t2) * 16;
            c.fillStyle = `rgba(${col},${0.17 * k})`;
            c.fillRect(x, y | 0, 3, h | 0);
            c.fillRect(x, (y + h * 0.35) | 0, 3, (h * 0.35) | 0);
          }
        }
        c.globalCompositeOperation = "source-over";
      }
      if (id === "stars") {
        c.fillStyle = `rgba(12,18,54,${0.34 * k})`;
        c.fillRect(0, 0, W2, H);
        for (let i = 0; i < 7; i++) {
          const q = (t2 * (0.22 + i * 0.03) + i * 0.37) % 1.6;
          if (q > 1) continue;
          const x0 = hash(i, Math.floor(t2 * (0.22 + i * 0.03) + i * 0.37), 4) * W2, y0 = hash(i, 3, 5) * H * 0.5, x = x0 - q * 120, y = y0 + q * 90;
          for (let j = 0; j < 14; j++) {
            c.fillStyle = `rgba(255,244,190,${(1 - j / 14) * (1 - q) * k})`;
            c.fillRect((x + j * 2.6) | 0, (y - j * 2) | 0, j < 2 ? 2 : 1, j < 2 ? 2 : 1);
          }
        }
      }
      if (id === "bow") {
        const cx = W2 * 0.5 - L * 0.05 % 60, r0 = Math.min(W2, H * 1.7) * 0.46, cols = ["201,74,52", "240,161,58", "255,217,102", "98,160,60", "74,128,189", "150,90,180"];
        for (let i = 0; i < 6; i++) {
          c.strokeStyle = `rgba(${cols[i]},${0.34 * k})`;
          c.lineWidth = 5;
          c.beginPath();
          c.arc(cx, H * 0.86, r0 - i * 5, Math.PI, Math.PI * 2);
          c.stroke();
        }
      }
    }
    if (st.flash) {
      const a = g2.time - st.flash.t;
      if (xv.fl !== st.flash.t) {
        xv.fl = st.flash.t;
        xv.fc = t2;
        if (!g2.quiet) play("thunder");
      }
      const q = t2 - xv.fc;
      if (q < 0.5 && a < 30) {
        const calmer = matchMedia("(prefers-reduced-motion:reduce)").matches;
        if (!calmer) {
          c.fillStyle = `rgba(230,240,255,${Math.max(0, 0.28 - q * 0.7)})`;
          c.fillRect(0, 0, W2, H);
        }
        let x = st.flash.x * 32 - L, y = st.flash.y * 32 - Tp;
        c.fillStyle = css(C.ice[5]);
        for (let i = 0; y > -20 && i < 90; i++) {
          const w = Math.round((hash(i >> 1, st.flash.t | 0, 9) - 0.5) * 9);
          c.fillRect((x + Math.min(0, w)) | 0, y | 0, Math.abs(w) + 3, 5);
          x += w;
          y -= 5;
        }
      }
    }
  }
};

// ../kindlemark-site-full/src/ext/digs.view.js
init_digs();
// 12 x 12 finds. Letters: k dark, a to e a ramp from dark to light, then x y z a second colour
var DG_ART = {
  flint: ["slate", "fire", [".......ee...", "......edd...", ".....edcc...", "....eddcb...", "...eddccb...", "..eddccbb...", ".eddccbb..z.", ".dccbbb..zyz", ".cbbbb..zyx.", "..bbb..zyx..", "......zyx...", ".....z......"]],
  needle: ["plaster", "red", ["..........ee", ".........ede", "........ed.e", ".......edee.", "......edd...", ".....edd....", "....edd..yy.", "...edd..y..y", "..edd..y...y", ".edd..y...y.", "edd..y..yy..", "dd...yyy...."]],
  pebble: ["stone", "red", ["............", "...eeeee....", "..eddddddd..", ".eddyddydcc.", ".edydyydydc.", "edddyddyddcc", "edyyyyyyyycc", "eddyddddydcb", ".ddydyydycc.", ".cdddyydccb.", "..cccccccb..", "...bbbbbb..."]],
  bowl: ["brick", "stone", ["............", "..zzyyyzz...", ".zyxxxxxyz..", "eyxxxxxxxyec", "edyyyyyyyydc", "eddddddddccb", ".eddddddccb.", ".edaeadaccb.", "..dddddccb..", "...dcccbb...", "....bbbb....", "............"]],
  whistle: ["gold", "green", ["e..e........", "ed.ed.e.....", "ed.ed.ed.e..", "edcedcedced.", "edcedcedcedc", "yyyyyyyyyyyy", "zzzzzzzzzzzz", "edcedcedcedc", "edcedc.dc.c.", "edcedc......", "edc.........", ".dc........."]],
  hook: ["plaster", "pink", [".eee........", "e...e.......", "ez..e.......", ".eee........", "..ed........", "..edz.......", "..ed.....e..", "..edz...ed..", "..edd...edc.", "...edd.ed.c.", "....eddd....", ".....ccc...."]],
  boat: ["brick", "blue", [".....e......", ".....ed.....", ".....e.d....", ".....e..d...", ".....eddd...", ".....e......", "e....e....e.", "ed...e...ed.", "eddddddddddc", ".edadadadcc.", "..dddddccc..", "yzyyzyyzyyzy"]],
  weight: ["stone", "wood", ["....zz......", "...z..z.....", "...z..y.....", "...eeee.....", "..edyydd....", ".edyyyydc...", ".edyddydc...", "eddyddyddc..", "eddddddddcb.", "edddddddccb.", ".cccccccbb..", "..bbbbbbb..."]],
  cup: ["brick", "plaster", ["..eeeeeeee..", ".edbbbbbbdc.", ".eddddddddcc", ".edzzzzzdc.c", ".ezdddddzc.c", ".ezdzzzdzc.c", ".ezdzdzdzcc.", ".ezdzdddzc..", ".edzzzzzdc..", "..eddddcc...", "...ecccc....", "..eccccccc.."]],
  comb: ["plaster", "teal", ["...eeeeee...", "..ezdddzdc..", ".eddzddzddc.", "eddddzzddddc", "eyyyyyyyyyyc", "eddddddddddc", "ed.d.d.d.d.c", "ed.d.d.d.d.c", "ed.d.d.d.d.c", "ed.d.d.d.d.c", ".d.d.d.d.d..", ".c.c.c.c.c.."]],
  bead: ["blue", "gold", ["....zzzz....", "...z....z...", "..z......z..", "..y......y..", "..y.eeee.y..", "...eeddddy..", "..eedzddcc..", ".eedaaddccb.", ".eddaaddccb.", ".edddddcccb.", "..ddddcccb..", "...bbbbbb..."]],
  crown: ["gold", "red", ["............", ".e....e.....", ".ee..eed..e.", ".ede.edd.ed.", ".eddedddddd.", ".edddddddd..", ".edydydyd...", ".edddddddd..", ".eeeeeeeeec.", ".dccccccccb.", "............", "............"]],
  mirror: ["gold", "ice", ["...eeeee....", "..eyyyyyd...", ".eyzzyyyyd..", ".eyzyyyyyd..", ".eyyyyyyxd..", ".eyyyyyxxd..", "..eyyyxxd...", "...eddddd...", ".....ed.....", ".....ed.....", "....eddd....", ".....cc....."]],
  bit: ["autumn", "wood", ["ee........ee", "e.e......e.e", "e.d......d.e", "ddddddddddcc", "ccccddccccbb", "e.d......d.e", "e.c......c.e", "ee........cc", ".y........y.", ".y........y.", ".yy......yy.", "..y......y.."]],
  disc: ["teal", "gold", ["...dddddd...", "..dddddzdd..", ".ddzdddddcc.", "ddddddyyddcc", "dzdddyyzddcc", "ddddyyzdddcb", "ddddyyzdzdcb", "dddddyyzddcb", "dddzddyyddbb", ".dddddddcbb.", "..dzddddbb..", "...cccbbb..."]],
  pin: ["autumn", "teal", ["......eeee..", ".....eyyzd..", "....eyyyzyd.", "....eyyyyyd.", "....eyyyxyd.", ".....eyyyd..", ".....edddd..", "....ed......", "...ed.......", "..ed........", ".ed.........", "ed.........."]],
  fern: ["rock", "coal", ["eeeeeeeeeee.", "edddydddddcc", "edyddyddyddc", "eddyyyyydddc", "eddddyddddcc", "edyddyddydcb", "eddyyyyyddcb", "eddddydddccb", "edyddyddydcb", "eddyyyyydccb", "eddddydddcbb", ".cccccbbbbb."]],
  shell: ["sand", "rock", ["...eeeeee...", "..eddddddd..", ".edyddddydc.", "eddyccccyddc", "edyceeeecydc", "eddceddecddc", "edyceydeccdc", "eddcedddcydb", "edyccccccddb", ".edyddydyccb", "..dddddccb..", "...cccbbb..."]],
  tooth: ["plaster", "wood", ["zyyyyyyyyyx.", "zyyyyyyyyxx.", "eeddddddccc.", ".edddddddcc.", ".eedddddcc..", "..edddddcc..", "..eeddddc...", "...edddcc...", "...eeddc....", "....eddc....", "....eec.....", ".....e......"]],
  wing: ["rock", "coal", ["eeeeeeeeeeee", "eddddddddddc", "edyydddddddc", "eddyyyyddddc", "edddydyyyddc", "eddyddydyydc", "eddydydydydc", "edyddydyddcc", "edyydyydyddc", "eddyyyyyyddb", "edddddddddcb", "cccccccccbbb"]],
  rings: ["metal", "gold", ["....eeee....", "..eed..dee..", ".ed.yyyy.dc.", ".e.yy..zy.c.", "ed.y.ee.y.dc", "e.y.ezzd.y.c", "e.y.ezzd.y.c", "ed.y.dd.y.cb", ".d.zy..yy.c.", ".dc.yyyy.cb.", "..ccd..dcb..", "....cccc...."]],
  eye: ["ice", "blue", ["............", "...eeeeee...", ".eeeddddddc.", "eeedyyyyddcc", "eedyyxxyydcc", "eddyxaaxydcc", "eddyxaaxydcb", "edddyxxyddcb", ".eddyyyydcb.", "..ddddddcb..", "...cccbbb...", "............"]],
  hum: ["slate", "ice", [".z...zz...z.", "..z......z..", "....eeee....", "z..eddddc..z", "..eddzzddc..", ".eddzddzdcc.", ".edzddddzcb.", ".eddzddzdcb.", "..eddzzdcb..", "z..dcccbb..z", "..z......z..", ".z...zz...z."]],
  key: ["metal", "teal", ["..eeee......", ".edyydd.....", "ed.zz.dc....", "edyzzydc....", "ed.yy.dc....", ".edyydc.....", "..eddc......", "...ed.......", "...ed.......", "...eddd.....", "...ed.......", "...eddd....."]]
};
var dgUrls = {};
function dgIcon(p, soil) {
  const key = p + (soil ? 1 : 0);
  if (!dgUrls[key]) {
    const [a, b, rows] = DG_ART[p], A = C[a], B7_ = C[b], q = new Px(16, 16);
    q.stamp(2, 2, rows, { a: A[0], b: A[1], c: A[2], d: A[3], e: A[5], x: B7_[1], y: B7_[3], z: B7_[5] });
    q.outline();
    const c = q.canvas(), o = Object.assign(document.createElement("canvas"), { width: 96, height: 96 }), x = o.getContext("2d");
    x.imageSmoothingEnabled = false;
    if (soil) {
      x.fillStyle = css(C.soil[1]);
      x.fillRect(0, 0, 96, 96);
    }
    x.drawImage(c, 0, 0, 96, 96);
    dgUrls[key] = o.toDataURL();
  }
  return dgUrls[key];
}
var dgMound = () => fkPic("mound", 40, 30, (p) => {
  p.oval(20, 24, 18, 5, C.grass[2]).ball(20, 20, 16, 11, C.green, 1, 4);
  for (let i = 0; i < 18; i++) p.v_(6 + hash(i, 1, 6) * 28, 12 + hash(i, 2, 6) * 14, 2, C.green[i % 2 ? 4 : 1]);
  p.stamp(13, 2, ["..eee..", ".eddcc.", ".edxcc.", ".ddxcb.", ".dxxxb.", ".ddccb.", "..dccb.", ".ddccb.", ".ddccbb"], { e: C.stone[5], d: C.stone[4], c: C.stone[3], b: C.stone[1], x: C.teal[3] });
  p.stamp(24, 7, [".ee.", "eddc", "edcb", "ddcb", "ddcb"], { e: C.stone[5], d: C.stone[4], c: C.stone[3], b: C.stone[1] });
  p.oval(20, 24, 6, 3, C.soil[1]).h_(16, 22, 8, C.soil[3]);
});
var dgTrowel = () => fkPic("trowel", 18, 22, (p) => p.stamp(3, 2, ["....ww....", "...wrrw...", "...wrrw...", "...wrrw...", "....ww....", "....mm....", "....mm....", "..mmmmmm..", ".mlllllnm.", ".mllllnnm.", "..mlllnm..", "..mllnnm..", "...mlnm...", "...mlnm...", "....mm...."], { w: C.wood[2], r: C.red[3], m: C.metal[2], l: C.metal[5], n: C.metal[4] }));
var digs_view_default = {
  sprites: {
    dg_camp: { up: 34, frames: 4, fps: 3, draw(p, f) {
      const b = 34 + 64;
      p.patch(40, b - 22, 37, 23, C.soil, 3).floor();
      // the trench, with string around it
      p.rect(42, b - 26, 30, 20, C.soil[0]).rect(44, b - 23, 26, 16, C.soil[1]).h_(42, b - 26, 30, C.soil[4]).dither(45, b - 22, 24, 14, C.soil[1], C.soil[2], 0.4);
      p.stamp(50, b - 20, [".ee...ee.", "edde.edde", ".eddeddc.", "..edddc..", ".eddeddc.", "ecce.ecce", ".cc...cc."], { e: C.plaster[5], d: C.plaster[4], c: C.plaster[2] });
      for (const [x, y] of [[40, 28], [73, 28], [40, 4], [73, 4]]) p.v_(x, b - y - 5, 7, C.wood[4]);
      p.h_(41, b - 31, 32, C.plaster[4]).h_(41, b - 7, 32, C.plaster[4]).v_(40, b - 32, 24, C.plaster[3]).v_(73, b - 32, 24, C.plaster[3]);
      // tent
      for (let j = 0; j < 34; j++) p.h_(22 - (j * 0.5 | 0), b - 60 + j, (j * 0.5 | 0) * 2 + 2, C.sand[j % 9 === 8 ? 2 : 4]).h_(22, b - 60 + j, (j * 0.5 | 0) + 1, C.sand[j % 9 === 8 ? 1 : 3]);
      for (let j = 0; j < 20; j++) p.h_(22 - (j * 0.25 | 0), b - 46 + j, (j * 0.25 | 0) * 2 + 1, C.coal[1]);
      p.v_(22, b - 66, 7, C.wood[2]).stamp(23, b - 66 + (f & 1), ["rrrr.", "rrrrr", "rrr.."], { r: C.teal[3] });
      worker(p, 38, b - 10, C.gold, C.thatch, f % 3, "spade");
      worker(p, 64, b - 27, C.red, C.wood, 0, "");
      p.crate(5, b - 4, 9).crate(15, b - 2, 8).stamp(6, b - 18, [".eee.", "edddc", "edddc", ".dcc."], { e: C.brick[5], d: C.brick[3], c: C.brick[2] });
      heap(p, 32, b - 1, 7, 7, C.soil, 4);
    } },
    dg_museum: { up: 44, frames: 2, fps: 1, draw(p, f) {
      const b = 44 + 64;
      p.cobble(12, b - 14, 88, 13).floor();
      p.rect(8, b - 14, 96, 4, C.stone[4]).h_(8, b - 14, 96, C.stone[5]).rect(5, b - 10, 102, 4, C.stone[3]).h_(5, b - 10, 102, C.stone[5]).h_(5, b - 7, 102, C.stone[1]);
      p.wall("plaster", 12, b - 54, 88, 40);
      p.roof(6, b - 82, 100, 30, C.teal, "slate", 8).eave(12, b - 52, 88, 3);
      p.window(17, b - 42, 10, 16).window(85, b - 42, 10, 16);
      p.rect(33, b - 56, 46, 44, C.plaster[3]).rect(35, b - 52, 42, 38, C.coal[1]);
      p.door(49, b - 34, 14, 20, C.red).glow(49, b - 34, 14, 3, C.fire[4]);
      for (const x of [34, 44, 63, 73]) {
        p.rect(x, b - 52, 6, 38, C.plaster[4]).v_(x, b - 52, 38, C.plaster[5]).v_(x + 4, b - 52, 38, C.plaster[3]).v_(x + 5, b - 52, 38, C.plaster[2]);
        p.rect(x - 1, b - 54, 8, 3, C.plaster[5]).rect(x - 1, b - 16, 8, 3, C.plaster[4]);
      }
      p.pediment(56, b - 76, 26, 18, "plaster").gable(56, b - 84, 30, 20, 5, C.teal, "slate").rect(30, b - 58, 53, 4, C.plaster[5]).h_(30, b - 55, 53, C.plaster[2]);
      p.stamp(49, b - 71, ["....ooooo....", "..oogggggoo..", ".oggooooogggo", ".ogog...ogggo", "oggo.ooo.oggo", "oggo.ogo.oggo", ".oggo...oggo.", "..oggooogggo.", "...ooggggoo..", ".....oooo...."], { o: C.gold[2], g: C.gold[4] });
      for (const x of [22, 88]) p.rect(x - 3, b - 62, 7, 16, C.red[3]).v_(x - 3, b - 62, 16, C.red[4]).v_(x + 3, b - 62, 16, C.red[1]).set(x, b - 46 + (f & 1), C.red[2]).rect(x - 1, b - 58, 3, 5, C.gold[4]);
      p.bush(9, b - 13, 5, 5, C.leaf, C.pink[3]).bush(103, b - 13, 5, 5, C.leaf, C.gold[4]);
      worker(p, 28, b - 3, C.blue, C.coal, 0, "");
    } }
  },
  frame(v, g2, st) {
    for (const q of st.sites) {
      v.put(dgMound(), (q.x + 0.5) * 32, (q.y + 1) * 32);
      // a trowel hops above it, in front of any tree
      v.put(dgTrowel(), (q.x + 0.5) * 32, (q.y + 1) * 32 + 400, { ns: 1, dy: -432 - Math.round(Math.abs(Math.sin(v.clock * 2 + q.id)) * 3) });
    }
  }
};

// ../kindlemark-site-full/src/ext/index.view.js
var VIEWS = { rails: rails_view_default, deep: deep_view_default, neighbours: neighbours_view_default, wild: wild_view_default, works: works_view_default, folk: folk_view_default, street: street_view_default, skies: skies_view_default, digs: digs_view_default, trials: trials_view_default };

// ../kindlemark-site-full/src/view.js
var { MAP: N8, T: T6, BUILDINGS: BUILDINGS4, TICK: TICK4 } = data_exports;
var S2 = {};
for (const set of [homes_default, town_default, raw_default, make_default]) Object.assign(S2, set);
for (const k in VIEWS) Object.assign(S2, VIEWS[k].sprites || {});
var stand = (w, h) => ({ up: 8, draw(p) {
  p.wall("plank", 10, 16, w * TILE - 4, h * TILE - 12).roof(8, 10, w * TILE, h * TILE - 14, C.slate, "slate");
} });
var spriteOf = (t2) => S2[t2] || stand(BUILDINGS4[t2].w, BUILDINGS4[t2].h);
var css = (c) => `rgb(${c & 255},${c >> 8 & 255},${c >> 16 & 255})`;
var AUT = ["5a4a1e", "7a6626", "9c8630", "b49c3a", "c9b44c", "e4d274"].map((h) => (255 << 24 | parseInt(h.slice(4), 16) << 16 | parseInt(h.slice(2, 4), 16) << 8 | parseInt(h.slice(0, 2), 16)) >>> 0);
var GR = [C.grass, C.grass, AUT, C.snow];
var cache7 = /* @__PURE__ */ new Map();
var still2 = (c) => c.transferToImageBitmap?.() || c;
var snowy = (p) => {
  if (p.fl) {
    for (let i = 0; i < p.d.length; i++) if (p.fl[i] && p.d[i]) {
      const q = rampOf(p.d[i]);
      if (q && (q[0] === "green" || q[0] === "grass" || q[0] === "leaf")) p.d[i] = C.snow[Math.min(4, q[1] + 1)];
    }
  }
  const s2 = p.d.slice(), W2 = p.w;
  for (let x = 0; x < W2; x++) for (let y = 1; y < p.h * 0.72; y++) {
    const c = s2[y * W2 + x], a = s2[(y - 1) * W2 + x];
    if (c && !a && s2[(y + 3) * W2 + x] && s2[(y + 5) * W2 + x]) {
      let deep = 0;
      while (deep < 16 && s2[(y + deep) * W2 + x]) deep++;
      const l = (deep > 15 ? 5 : 2) + Math.floor(hash(x >> 1, y >> 2, 3) * (deep > 15 ? 5 : 4));
      for (let k = 1; k <= l; k++) if (s2[(y + k) * W2 + x]) p.d[(y + k) * W2 + x] = C.snow[k === l ? 2 : k === 1 ? 5 : 4];
      break;
    }
  }
};
var keyOf = (t2, w, h, v, st, win) => `${t2}|${w}|${h}|${v}|${st}|${win}`;
function sprite(type, w, h, v = 0, stage = 0, winter = false) {
  const k = keyOf(type, w, h, v, stage, winter);
  let s2 = cache7.get(k);
  if (!s2) {
    const def = spriteOf(type);
    s2 = bake(def, w, h, { v, stage, winter }, winter && def.snow !== false && type !== "hearth" ? snowy : null);
    cache7.set(k, s2);
  }
  return s2;
}
var flipped = (s2, k = "c") => s2["f" + k] ||= (() => {
  const o = make(s2.w, s2.h), x = o.getContext("2d");
  x.translate(s2.w, 0);
  x.scale(-1, 1);
  x.drawImage(s2[k], 0, 0);
  return o;
})();
var simple = (key, f) => {
  let s2 = cache7.get(key);
  if (!s2) {
    const p = f();
    s2 = { w: p.w, h: p.h, c: p.canvas(), g: p.glowCanvas(), px: p };
    cache7.set(key, s2);
  }
  return s2;
};
var PLAY = 60;
var K8 = 8 * TILE;
var ids = 0;
var SHEET = 2048;
var sheets = [];
var shelf = null;
var pack = (cv) => {
  const w = cv.width + 2, h = cv.height + 2;
  if (w > 512 || h > 512) return cv.at_ = 0;
  if (shelf && shelf.x + w > SHEET) {
    shelf.y += shelf.h;
    shelf.x = shelf.h = 0;
  }
  if (!shelf || shelf.y + h > SHEET) {
    if (sheets.length >= 10) return cv.at_ = 0;
    const c = make(SHEET, SHEET);
    sheets.push(c);
    shelf = { c, g: c.getContext("2d"), x: 0, y: 0, h: 0 };
  }
  const a = { c: shelf.c, x: shelf.x + 1, y: shelf.y + 1 };
  shelf.g.drawImage(cv, a.x, a.y);
  shelf.x += w;
  shelf.h = Math.max(shelf.h, h);
  return cv.at_ = a;
};
var blit = (c, cv, x, y) => {
  let a = cv.at_;
  if (a === void 0) {
    cv.n_ = (cv.n_ || 0) + 1;
    a = cv.n_ > 2 ? pack(cv) : 0;
  }
  if (a) c.drawImage(a.c, a.x, a.y, cv.width, cv.height, x, y, cv.width, cv.height);
  else c.drawImage(cv, x, y);
};
var dark2 = (cv, glow) => {
  if (cv.nk_) return cv.nk_;
  const o = make(cv.width, cv.height), x = o.getContext("2d");
  x.drawImage(cv, 0, 0);
  x.globalCompositeOperation = "source-in";
  x.fillStyle = "#000";
  x.fillRect(0, 0, o.width, o.height);
  x.globalCompositeOperation = "source-over";
  if (glow) x.drawImage(glow, 0, 0);
  return cv.nk_ = o;
};
var View = class {
  constructor(canvas) {
    this.cv = canvas;
    this.x2 = canvas.getContext("2d", { alpha: false });
    this.b = make(8, 8);
    this.cx = this.wx = N8 * TILE / 2;
    this.cy = this.wy = N8 * TILE / 2;
    this.z = 3;
    this.clock = 0;
    this.dayT = 0.3;
    this.night = 0;
    this.opts = { cycle: true, weather: true, shadows: true };
    this.xv = {};
    this.puffs = [];
    this.walk = [];
    this.range = {};
    this.range2 = {};
    this.wet = 0;
    this.pops = /* @__PURE__ */ new Map();
    this.links = null;
    this.resize();
    addEventListener("resize", () => this.resize());
    try {
      new ResizeObserver((e) => {
        const b = e[0].devicePixelContentBoxSize?.[0];
        if (b && Math.abs(b.inlineSize - innerWidth * (devicePixelRatio || 1)) < 3) this.resize(b.inlineSize, b.blockSize);
      }).observe(canvas, { box: "device-pixel-content-box" });
    } catch {
    }
  }
  resize(w, h) {
    const d = devicePixelRatio || 1;
    w ||= Math.round(innerWidth * d);
    h ||= Math.round(innerHeight * d);
    if (d === this.dpr && w === this.cv.width && h === this.cv.height) return;
    this.cv.width = w;
    this.cv.height = h;
    this.dpr = d;
    document.documentElement.style.setProperty("--gi", `${Math.max(1, Math.round(22 * d / 16)) * 16 / d}px`);
    this.fit();
  }
  fit() {
    this.W = Math.ceil(this.cv.width / this.z) + 1;
    this.H = Math.ceil(this.cv.height / this.z) + 1;
    this.b.width = this.W;
    this.b.height = this.H;
    this.g2 = this.b.getContext("2d");
    this.g2.imageSmoothingEnabled = false;
    this.nb ||= make(8, 8);
    this.nb.width = this.W;
    this.nb.height = this.H;
    this.n2 = this.nb.getContext("2d", { alpha: false });
  }
  get dist() {
    return PLAY / this.z;
  }
  set dist(v) {
    this.z = Math.max(1, Math.min(7, Math.round(PLAY / v)));
    this.fit();
  }
  get wdist() {
    return this.dist;
  }
  set wdist(v) {
    this.dist = v;
  }
  setGame(g2) {
    this.g = g2;
    for (const k in VIEWS) this.xv[k] = {};
    this.chunks = /* @__PURE__ */ new Map();
    this.puffs = [];
    this.walk = [];
    this.boats = [];
    this.pops.clear();
    this.season = g2.season();
    this.won = g2.won;
    this.treesDirty = true;
    this.job = null;
    this.shore = null;
    this.base = null;
    this.drawn = 0;
    this.need = /* @__PURE__ */ new Map();
    const h = g2.buildings.find((b) => b.type === "hearth");
    this.focus(h || { x: N8 / 2 - 1, y: N8 / 2 - 1, w: 2, h: 2 }, true);
    this.ext("setup");
  }
  ext(name, ...a) {
    for (const k in VIEWS) if (VIEWS[k][name] && this.g.x[k] && !this.g.off[k]) VIEWS[k][name](this, this.g, this.g.x[k], this.xv[k], ...a);
  }
  /* ---------- the ground: one pixel at a time, in tiles of 8 x 8 ---------- */
  // Chunks are drawn a few rows per frame, so nothing ever stutters; until one is ready a plain patch of the right colour stands in.
  chunk(X, Y) {
    const c = this.chunks.get(Y * 100 + X);
    if (!c || c.old) this.want.push([X, Y, c ? 1 : 0]);
    return c?.c;
  }
  work(ms) {
    const t0 = performance.now();
    do {
      if (!this.job) {
        let q = this.want.sort((a, b) => a[2] - b[2]).shift();
        while (q && this.chunks.get(q[1] * 100 + q[0]) && !this.chunks.get(q[1] * 100 + q[0]).old) q = this.want.shift();
        if (!q) {
          if (this.whole) return;
          let best2 = 1e9;
          for (let Y = 0; Y < N8 / 8; Y++) for (let X = 0; X < N8 / 8; X++) {
            const c = this.chunks.get(Y * 100 + X);
            if (c && !c.old) continue;
            const d = Math.hypot(X * 8 * TILE + 4 * TILE - this.cx, Y * 8 * TILE + 4 * TILE - this.cy);
            if (d < best2) {
              best2 = d;
              q = [X, Y];
            }
          }
          if (!q) {
            this.whole = 1;
            return;
          }
        }
        this.job = [q[0], q[1], this.build(q[0], q[1])];
      }
      const r = this.job[2].next();
      if (r.done) {
        this.chunks.set(this.job[1] * 100 + this.job[0], { c: r.value, sig: this.sig(this.job[0], this.job[1]) });
        this.job = null;
      }
    } while (performance.now() - t0 < ms);
  }
  sig(X, Y) {
    let h = this.season + 1;
    const t2 = this.g.terrain;
    for (let y = Y * 8 - 1; y < Y * 8 + 9; y++) for (let x = X * 8 - 1; x < X * 8 + 9; x++) h = Math.imul(h, 31) + (x < 0 || y < 0 || x >= N8 || y >= N8 ? 0 : t2[y * N8 + x] + 1) | 0;
    return h;
  }
  coast() {
    const g2 = this.g, d = this.shore = new Uint8Array(N8 * N8).fill(9);
    let q = [];
    for (let i = 0; i < N8 * N8; i++) if (g2.terrain[i] !== T6.WATER) {
      d[i] = 0;
      q.push(i);
    }
    while (q.length) {
      const n = [];
      for (const i of q) {
        const x = i % N8;
        for (const j of [x && i - 1, x < N8 - 1 && i + 1, i - N8, i + N8]) if (j !== false && j >= 0 && j < N8 * N8 && d[j] > d[i] + 1 && d[i] < 6) {
          d[j] = d[i] + 1;
          n.push(j);
        }
      }
      q = n;
    }
    this.wave = new Float32Array(N8 * N8).map((_, i) => g2.terrain[i] === T6.WATER ? hash(i % N8, i / N8 | 0, 40) * 6 : -1);
    const p = new Px(N8, N8), s2 = this.season, W2 = s2 === 3 ? C.ice : C.water;
    for (let i = 0; i < N8 * N8; i++) {
      const t2 = g2.terrain[i];
      p.d[i] = t2 === T6.WATER ? W2[d[i] > 2 ? 2 : 3] : t2 === T6.SAND ? C.sand[2] : t2 === T6.CLAY ? C.brick[3] : SOLID.has(t2) ? C.rock[3] : GR[s2][3];
    }
    this.base = p.canvas();
  }
  *build(X, Y) {
    const g2 = this.g, L = 8 * TILE, M2 = 6, W2 = L + M2 * 2, ty = new Uint8Array(W2 * W2), ox = X * L - M2, oy = Y * L - M2, s2 = this.season;
    const field = (sc, seed) => {
      const o = new Float32Array(W2 * W2), n = Math.ceil(W2 / sc) + 2, i0 = Math.floor(ox / sc), j0 = Math.floor(oy / sc), lat = new Float32Array(n * n);
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) lat[j * n + i] = hash(i0 + i, j0 + j, seed);
      const I = new Int32Array(W2), F3 = new Float32Array(W2);
      for (let x = 0; x < W2; x++) {
        const q = (x + ox) / sc, u = q - Math.floor(q);
        I[x] = Math.floor(q) - i0;
        F3[x] = u * u * (3 - 2 * u);
      }
      for (let y = 0; y < W2; y++) {
        const q = (y + oy) / sc, v = q - Math.floor(q), h = v * v * (3 - 2 * v), J = (Math.floor(q) - j0) * n;
        for (let x = 0; x < W2; x++) {
          const a = J + I[x], f = F3[x];
          o[y * W2 + x] = (lat[a] * (1 - f) + lat[a + 1] * f) * (1 - h) + (lat[a + n] * (1 - f) + lat[a + n + 1] * f) * h;
        }
      }
      return o;
    };
    const A1 = field(11, 1), A2 = field(4, 2);
    yield;
    const B1 = field(11, 3), B22 = field(4, 4);
    yield;
    const m1 = field(26, 6), n2 = field(7, 8);
    yield;
    const w1 = field(38, 21), w2 = field(15, 22);
    yield;
    for (let i = 0; i < W2 * W2; i++) {
      const x = i % W2, y = i / W2 | 0, a = Math.floor((x + ox + (A1[i] - 0.5) * 22 + (A2[i] - 0.5) * 5) / TILE), b = Math.floor((y + oy + (B1[i] - 0.5) * 22 + (B22[i] - 0.5) * 5) / TILE);
      ty[i] = a < 0 || b < 0 || a >= N8 || b >= N8 ? 0 : g2.terrain[b * N8 + a];
    }
    yield;
    const p = new Px(L, L), G4 = GR[s2], wet = (t2) => t2 === T6.WATER, sh = (x, y) => x < 0 || y < 0 || x >= N8 || y >= N8 ? 9 : this.shore[y * N8 + x], sn1 = (x) => {
      const i = Math.floor(x), u = x - i, f = u * u * (3 - 2 * u);
      return hash(i, 1, 9) * (1 - f) + hash(i + 1, 1, 9) * f;
    };
    for (let y = 0; y < L; y++) {
      if (y && y % 24 === 0) yield;
      for (let x = 0; x < L; x++) {
        const i = (y + M2) * W2 + x + M2, t2 = ty[i], wx = x + X * L, wy = y + Y * L, n = hash(wx, wy, 5), m = m1[i], m2 = n2[i];
        let c;
        if (wet(t2)) {
          const near = (d) => !wet(ty[i - W2 * d]) || !wet(ty[i + W2 * d]) || !wet(ty[i - d]) || !wet(ty[i + d]);
          const R = s2 === 3 ? C.ice : C.water;
          if (!wet(ty[i - W2 * 2])) c = C.soil[1];
          else if (!wet(ty[i - W2 * 4])) c = C.soil[0];
          else if (near(1)) c = R[5];
          else if (near(3)) c = R[(wx + wy) % 3 ? 4 : 5];
          else if (near(5)) c = R[4];
          else {
            const fx = wx / TILE - 0.5, fy = wy / TILE - 0.5, tx = Math.floor(fx), tz = Math.floor(fy), u = fx - tx, v = fy - tz, far = (sh(tx, tz) * (1 - u) + sh(tx + 1, tz) * u) * (1 - v) + (sh(tx, tz + 1) * (1 - u) + sh(tx + 1, tz + 1) * u) * v;
            c = R[far + (w1[i] - 0.5) * 2.6 + (w2[i] - 0.5) * 1.3 + ((wx ^ wy) & 1) * 0.12 > 2.5 ? 2 : 3];
          }
          if (n > 0.997) c = R[4];
        } else if (t2 === T6.SAND) c = C.sand[s2 === 3 ? 4 : n > 0.94 ? 1 : m2 > 0.6 ? 3 : 2 + (n > 0.5 ? 1 : 0)];
        else if (t2 === T6.CLAY) c = C.brick[m2 > 0.62 ? 4 : m2 < 0.32 ? 2 : 3];
        else if (SOLID.has(t2)) c = (s2 === 3 ? C.stone : C.rock)[m2 > 0.6 ? 4 : m2 < 0.35 ? 2 : 3];
        else {
          let q = m + ((wx ^ wy) & 1) * 0.04 > 0.66 ? 4 : 3;
          if (t2 === T6.FOREST) q--;
          if (m2 > 0.9 && q > 3) q++;
          c = G4[Math.max(1, Math.min(5, q))];
          if (t2 === T6.FERTILE && s2 !== 3) {
            if ((wy + (sn1(wx / 13) * 4 | 0)) % 6 < 2) c = m2 > 0.4 ? C.soil[3] : C.soil[2];
          }
          const bx = wx >> 2, by = wy >> 2, r = hash(bx, by, 11);
          if (r > 0.9) {
            const u = wx & 3, v = wy & 3;
            if (u === 0 && v < 2 || u === 1 && v > 0 && v < 3 || u === 3 && v === 1) c = G4[Math.max(0, q - 2)];
            else if (u === 2 && v < 2) c = G4[Math.min(5, q + 1)];
          }
          if (r < 0.012 && s2 < 2 && t2 === T6.GRASS) {
            const u = wx & 3, v = wy & 3;
            if (u < 3 && v < 3 && (u === 1 || v === 1)) c = u === 1 && v === 1 ? C.gold[4] : [C.pink[4], C.snow[5], C.red[3], C.blue[4]][Math.floor(r * 330) % 4];
          }
          if (wet(ty[i + W2]) || wet(ty[i + W2 * 2])) c = s2 === 3 ? C.snow[2] : C.soil[3];
          else if (wet(ty[i + 1]) || wet(ty[i - 1])) c = C.sand[3];
        }
        if (t2 && !wet(t2) && t2 !== ty[i + W2] && !wet(ty[i + W2]) && (SOLID.has(t2) || t2 === T6.CLAY)) c = C.soil[1];
        p.d[y * L + x] = c;
      }
    }
    return still2(p.canvas());
  }
  paint() {
    if (!this.chunks) return;
    this.whole = 0;
    this.coast();
    this.job = null;
    for (const [k, c] of this.chunks) c.old = c.sig !== this.sig(k % 100, k / 100 | 0);
  }
  buildTrees() {
    this.treesDirty = true;
  }
  buildGround() {
    this.paint();
  }
  trees() {
    this.treesDirty = false;
    this.treeV = this.g.mapVersion;
    const g2 = this.g, l = [], s2 = this.season, ores = { [T6.COPPER]: C.autumn, [T6.TIN]: C.metal, [T6.IRON]: C.brick, [T6.COAL]: C.coal, [T6.ROCK]: null };
    for (let y = 0; y < N8; y++) for (let x = 0; x < N8; x++) {
      const k = y * N8 + x, t2 = g2.terrain[k], r = (n) => hash(x, y, n);
      if (t2 === T6.FOREST) {
        const n = r(1) > 0.5 ? 2 : 1;
        for (let i = 0; i < n; i++) {
          const v = r(20 + i) * 4 | 0, con = r(2 + i) > 0.42, spr = con ? simple(`p${v}${s2}`, () => pine(v, s2)) : simple(`o${v}${s2}`, () => oak(v, s2));
          l.push({ s: spr, x: x * TILE + 16 + ((r(4 + i) - 0.5) * 22 | 0), y: y * TILE + 20 + ((r(6 + i) - 0.3) * 14 | 0) + i * 5 });
        }
      } else if (t2 in ores) {
        const v = r(3) * 5 | 0, o = ores[t2];
        l.push({ s: simple(`r${v}${s2 === 3}${t2}`, () => crag2(v, s2, o)), x: x * TILE + 16 + ((r(4) - 0.5) * 6 | 0), y: y * TILE + 34 });
      } else if ((t2 === T6.GRASS || t2 === T6.FERTILE) && r(7) > 0.965) {
        const v = r(8) * 6 | 0;
        l.push({ s: simple(`b${v}${s2}`, () => bushy(v, s2)), x: x * TILE + 16, y: y * TILE + 24, k });
      }
    }
    this.tr = l.filter((t2) => t2.k === void 0 || !(g2.occ[t2.k] || g2.road[t2.k])).sort((a, b) => a.y - b.y);
    const old = this.strips || /* @__PURE__ */ new Map(), oldS = this.shades || /* @__PURE__ */ new Map(), st = /* @__PURE__ */ new Map(), sh = /* @__PURE__ */ new Map(), add = (m, k, t2) => {
      const q = m.get(k);
      if (q) {
        q.l.push(t2);
        q.sig += `${t2.x},${t2.y},${t2.s.id_ ||= ++ids};`;
      } else m.set(k, { l: [t2], sig: `${t2.x},${t2.y},${t2.s.id_ ||= ++ids};` });
    };
    for (const t2 of this.tr) {
      const col = Math.min(8, Math.max(0, t2.x / K8 | 0));
      add(st, ((t2.y + 1 + 31) / TILE | 0) * 10 + col, t2);
      add(sh, Math.min(8, t2.y / K8 | 0) * 100 + col, t2);
    }
    for (const [k, q] of st) {
      const o = old.get(k);
      if (o?.sig === q.sig) {
        st.set(k, o);
        continue;
      }
      let a = 1e9, b = 1e9, e = 0, f = 0;
      for (const t2 of q.l) {
        const x = t2.x - (t2.s.w >> 1), y = t2.y - t2.s.h + 2;
        a = Math.min(a, x);
        b = Math.min(b, y);
        e = Math.max(e, x + t2.s.w);
        f = Math.max(f, y + t2.s.h);
      }
      q.x = a;
      q.y = b;
      q.c = make(e - a, f - b);
      const c = q.c.getContext("2d");
      for (const t2 of q.l) c.drawImage(t2.s.c, t2.x - (t2.s.w >> 1) - a, t2.y - t2.s.h + 2 - b);
      q.c = still2(q.c);
    }
    for (const [k, q] of sh) {
      const o = oldS.get(k);
      if (o?.sig === q.sig) {
        sh.set(k, o);
        continue;
      }
      q.x = k % 100 * K8 - 32;
      q.y = (k / 100 | 0) * K8 - 8;
      q.c = make(K8 + 64, K8 + 16);
      const c = q.c.getContext("2d");
      c.fillStyle = "rgba(20,16,40,.26)";
      for (const t2 of q.l) {
        const w = Math.round(t2.s.w * 0.62), x = Math.round(t2.x - w / 2) + 2 - q.x, y = t2.y - 3 - q.y;
        c.clearRect(x, y, w, 3);
        c.fillRect(x + 1, y - 1, w - 2, 1);
        c.fillRect(x, y, w, 3);
        c.fillRect(x + 1, y + 3, w - 2, 1);
      }
      q.c = still2(q.c);
    }
    this.strips = st;
    this.shades = sh;
    this.wide ||= /* @__PURE__ */ new Map();
  }
  wideRow(r) {
    const l = [];
    for (let k = 0; k < 9; k++) {
      const q = this.strips.get(r * 10 + k);
      if (q) l.push(q);
    }
    if (!l.length) return null;
    const o = this.wide.get(r);
    if (o && o.l.length === l.length && o.l.every((q, i) => q === l[i])) return o;
    const x = Math.min(...l.map((q) => q.x)), y = Math.min(...l.map((q) => q.y)), c = make(Math.max(...l.map((q) => q.x + q.c.width)) - x, Math.max(...l.map((q) => q.y + q.c.height)) - y), g2 = c.getContext("2d");
    for (const q of l) g2.drawImage(q.c, q.x - x, q.y - y);
    const n = { l, x, y, c: still2(c) };
    this.wide.set(r, n);
    return n;
  }
  roadSprite(l, m, wet, v) {
    return simple(`rd${l}|${m}|${wet}|${v}|${this.season === 3}`, () => {
      const p = new Px(TILE, TILE), inR = (x, y) => {
        const dx = x - 15.5, dy = y - 15.5, w = 10.5 + (hash(x >> 2, y >> 2, v) - 0.5) * 2.4;
        return dx * dx + dy * dy < w * w * 1.25 || m & 1 && dy < 0 && Math.abs(dx) < w || m & 2 && dx > 0 && Math.abs(dy) < w || m & 4 && dy > 0 && Math.abs(dx) < w || m & 8 && dx < 0 && Math.abs(dy) < w;
      };
      if (wet) {
        const ns = m & 5 && !(m & 10);
        for (let y = 0; y < TILE; y++) for (let x = 0; x < TILE; x++) {
          const a = ns ? x : y, b = ns ? y : x;
          if (a < 5 || a > 26) continue;
          p.set(x, y, C.wood[a === 5 || a === 26 ? 1 : a === 6 || a === 25 ? 5 : b % 5 === 4 ? 1 : 3 + (hash(b / 5 | 0, v) > 0.5 ? 1 : 0) - (hash(a >> 2, b / 5 | 0, v) > 0.85 ? 1 : 0)]);
        }
        return p;
      }
      for (let y = 0; y < TILE; y++) for (let x = 0; x < TILE; x++) {
        if (!inR(x, y)) continue;
        const edge = !inR(x, y + 1) || !inR(x + 1, y), hi = !inR(x, y - 1) || !inR(x - 1, y), n = hash(x >> 1, y >> 1, v + 3);
        if (l === 2) {
          const row = Math.floor(y / 5), u = x + row % 2 * 4, t2 = hash(Math.floor(u / 7), row, v);
          p.set(x, y, C.stone[edge ? 1 : y % 5 === 4 || u % 7 === 6 ? 2 : (y % 5 === 0 ? 5 : 4) - (t2 > 0.6 ? 1 : 0)]);
        } else p.set(x, y, C.soil[edge ? 2 : hi ? 5 : n > 0.88 ? 5 : n < 0.1 ? 3 : 4]);
      }
      return p;
    });
  }
  /* ---------- things that move ---------- */
  man(i, dir, a, load2) {
    const L = LOOKS[i % LOOKS.length], ld = load2 && this.loadRamp(load2);
    return simple(`m${i % LOOKS.length}${dir}${a}${load2 || ""}`, () => person3(L, dir, a, ld));
  }
  loadRamp(k) {
    const c = GOODS[k].color, r = c >> 16, g2 = c >> 8 & 255, b = c & 255, f = (m) => (255 << 24 | Math.min(255, b * m) << 16 | Math.min(255, g2 * m) << 8 | Math.min(255, r * m)) >>> 0;
    return [f(0.35), f(0.55), f(0.8), f(1), f(1.25), f(1.45)];
  }
  along(tiles, f) {
    const p = f * (tiles.length - 1), i = Math.max(0, Math.min(tiles.length - 2, Math.floor(p))), t2 = p - i, a = tiles[i], b = tiles[i + 1] ?? a, ax = a % N8, ay = a / N8 | 0, bx = b % N8, by = b / N8 | 0;
    return [(ax + (bx - ax) * t2 + 0.5) * TILE, (ay + (by - ay) * t2 + 0.5) * TILE, bx - ax, by - ay];
  }
  // draw a picture standing on (x, y) in world pixels. o: {flip, dy, alpha}
  put(s2, x, y, o) {
    if (s2) this.list.push({ s: s2, x, y, ...o });
  }
  walker(x, y, dx, dy, who, load2, seed = 0, still3) {
    const dir = Math.abs(dx) >= Math.abs(dy) ? "right" : dy > 0 ? "down" : "up", a = still3 ? 1 : Math.floor(this.clock * 7 + seed) % 4;
    this.put(this.man(who, dir, a, load2), x, y + 6, { flip: dir === "right" && dx < 0 });
  }
  people(frac, dt) {
    const g2 = this.g, l = this.left - 40, t2 = this.top - 40, r = this.left + this.W + 40, b = this.top + this.H + 60, inV = (x, y) => x > l && y > t2 && x < r && y < b;
    if (this.z > 1) for (const q of g2.buildings) {
      if (q.build > 0) continue;
      const fly = BUILDINGS4[q.type].fly;
      for (let i = 0; i < q.agents.length; i++) {
        const a = q.agents[i];
        if (!a) continue;
        const s2 = g2.byId.get(a.src);
        if (!s2) continue;
        let f = Math.min(1, (a.t + frac * TICK4) / a.T);
        const back = a.phase === "back";
        if (fly) {
          if (back) f = 1 - f;
          const x2 = (q.x + q.w / 2 + (s2.x + s2.w / 2 - q.x - q.w / 2) * f) * TILE, y2 = (q.y + q.h / 2 + (s2.y + s2.h / 2 - q.y - q.h / 2) * f) * TILE;
          if (inV(x2, y2)) this.put(this.drone(back ? a.good : "", this.clock * 12 & 1), x2, y2, { dy: -20 - Math.sin(f * 3.14) * 40, sh: 1 });
          continue;
        }
        const p = g2.path(q, s2);
        if (!p) continue;
        const fw = q.id < s2.id !== back, [x, y, dx, dy] = this.along(p.tiles, fw ? f : 1 - f), o = fw ? 1 : -1;
        if (inV(x, y)) this.walker(x + (q.id * 7 + i * 5) % 9 - 4, y + (q.id * 3 + i * 7) % 7 - 3, dx * o, dy * o, q.id + i, back ? a.good : "", q.id + i * 2, !(g2.pace ?? 1));
      }
    }
    const want = this.z > 1 ? Math.min(160, (g2.pop || 0) * 0.35) : 0;
    if (this.walk.length < want && Math.random() < 0.2) {
      const hs = g2.buildings.filter((q) => q.n > 0 && !q.build), ws = g2.buildings.filter((q) => q.staff > 0 && !q.build);
      if (hs.length && ws.length) {
        const h = hs[Math.random() * hs.length | 0], w = ws[Math.random() * ws.length | 0];
        if (h !== w && Math.hypot(h.x - w.x, h.y - w.y) < 18) {
          const p = g2.path(h, w);
          if (p) this.walk.push({ t: 0, T: p.cost / 0.9, tiles: Math.random() < 0.5 ? p.tiles : [...p.tiles].reverse(), c: Math.random() * 8 | 0 });
        }
      }
    }
    const sp = Math.min(3, g2.pace ?? 1);
    for (const w of this.walk) {
      w.t += dt * sp;
      if (w.t >= w.T) continue;
      const [x, y, dx, dy] = this.along(w.tiles, w.t / w.T);
      if (inV(x, y)) this.walker(x, y, dx, dy, w.c, "", w.c, !sp);
    }
    this.walk = this.walk.filter((w) => w.t < w.T);
  }
  drone(load2, f) {
    return simple(`dr${load2}${f}`, () => {
      const p = new Px(20, 16);
      p.rect(6, 5, 8, 4, C.metal[3]).h_(6, 5, 8, C.metal[5]).set(12, 7, C.fire[4]);
      for (const x of [1, 13]) p.h_(x + (f ? 0 : 1), 3, f ? 6 : 4, C.metal[4]).v_(x + 3, 3, 3, C.metal[1]);
      if (load2) {
        const r = this.loadRamp(load2);
        p.rect(7, 10, 6, 5, r[3]).h_(7, 10, 6, r[4]);
      }
      return p.outline();
    });
  }
  boat(sky, f) {
    return simple(`bt${sky}${f}`, () => {
      const p = new Px(44, 50);
      if (sky) {
        p.rect(16, 12, 12, 26, C.snow[4]).v_(16, 12, 26, C.snow[5]).rect(25, 12, 3, 26, C.snow[1]);
        for (let i = 0; i < 10; i++) p.h_(21 - (i >> 1), 2 + i, 2 + (i >> 1) * 2, C.red[3]);
        p.rect(12, 30, 4, 9, C.red[2]).rect(28, 30, 4, 9, C.red[1]).oval(22, 20, 3, 3, C.water[4]).flame(22, 49, 0.9, f);
        return p.outline();
      }
      p.v_(21, 4, 32, C.wood[2]).v_(22, 4, 32, C.wood[0]);
      for (let y = 0; y < 22; y++) p.rect(23, 7 + y, 4 + Math.sin(y / 22 * 3.1) * 12, 1, C.plaster[y % 7 === 6 ? 2 : 4]);
      for (let y = 0; y < 18; y++) p.rect(20 - y * 0.6, 9 + y, y * 0.6, 1, C.plaster[3]);
      p.rect(18, 2, 4, 3, C.red[3]);
      for (let i = 0; i < 9; i++) p.h_(5 + i * 0.7, 35 + i, 34 - i * 1.5, C.wood[i === 0 ? 5 : i === 1 ? 4 : i % 3 === 0 ? 1 : 3]);
      return p.outline();
    });
  }
  ships(dt) {
    const g2 = this.g;
    for (const v of g2.voyages) if (!this.boats.some((b) => b.v === v)) {
      const sky = SITES[v.site].chart === "sky", dk = g2.buildings.find((b) => BUILDINGS4[b.type].chart === SITES[v.site].chart);
      if (!dk) continue;
      const [cx, cy] = g2.center(dk);
      let best2 = [-1, 0];
      for (let a = 0; a < 16; a++) {
        let ok = 0;
        for (let r = 1; r < 50; r++) {
          const X = Math.floor(cx + Math.cos(a / 16 * 6.283) * r), Y = Math.floor(cy + Math.sin(a / 16 * 6.283) * r);
          if (X < 0 || Y < 0 || X >= N8 || Y >= N8 || g2.terrain[Y * N8 + X] === T6.WATER) ok++;
        }
        if (ok > best2[0]) best2 = [ok, a / 16 * 6.283];
      }
      this.boats.push({ v, sky, cx, cy, a: best2[1] });
    }
    this.boats = this.boats.filter((b) => g2.voyages.includes(b.v));
    for (const b of this.boats) {
      const near = Math.min(b.v.t, b.v.T - b.v.t);
      if (near > 70) continue;
      if (b.sky) this.put(this.boat(1, this.clock * 9 & 1), b.cx * TILE, b.cy * TILE + 20, { dy: -near * near * 9 });
      else this.put(this.boat(0, 0), (b.cx + Math.cos(b.a) * (near * 0.8 + 1.8)) * TILE, (b.cy + Math.sin(b.a) * (near * 0.8 + 1.8)) * TILE + 16, { dy: Math.round(Math.sin(this.clock * 2)), flip: Math.cos(b.a) < 0 !== b.v.t > b.v.T / 2 });
    }
  }
  /* ---------- hooks main.js uses ---------- */
  addB(b) {
    this.pops.set(b.id, 1);
  }
  dropB() {
  }
  bump(id) {
    this.pops.set(id, 1);
  }
  fly() {
    this.won = 1;
    this.lt = 0;
  }
  ghost(type, x, y, rot, ok, R) {
    this.gh = type ? { type, x, y, rot, ok } : null;
    if (type) {
      const [w, h] = this.g.size(BUILDINGS4[type], rot);
      this.ring(this.range, x + w / 2, y + h / 2, R);
    } else this.range.r = 0;
  }
  ring(m, x, y, r) {
    m.x = x;
    m.y = y;
    m.r = r || 0;
  }
  mark(b) {
    this.sel = b;
  }
  tile(x, y, on2, c) {
    this.tl = on2 ? [x, y, c] : null;
  }
  overlay(f) {
    this.ovf = f;
    this.ovc = null;
  }
  at(px, py) {
    const s2 = this.dpr / this.z, x = (px * s2 + this.ox) / TILE, y = (py * s2 + this.oy) / TILE;
    return [Math.floor(x), Math.floor(y), x, y];
  }
  // finish any camera glide now, so screen and map positions agree
  settle() {
    this.cx = this.wx;
    this.cy = this.wy;
    this.ox = Math.round((this.cx - this.cv.width / this.z / 2) * this.z) / this.z;
    this.oy = Math.round((this.cy - this.cv.height / this.z / 2) * this.z) / this.z;
  }
  // tiles to screen pixels, where the camera is heading
  px(x, y) {
    const s2 = this.z / this.dpr;
    return [(x * TILE - this.wx) * s2 + innerWidth / 2, (y * TILE - this.wy) * s2 + innerHeight / 2];
  }
  variant(b) {
    return BUILDINGS4[b.type].house ? Math.floor(hash(b.x, b.y, 9) * 3) : 0;
  }
  spr(b, win = this.season === 3) {
    const v = this.variant(b), st = b.stage || 0;
    if (win) {
      const k = keyOf(b.type, b.w, b.h, v, st, true), s2 = cache7.get(k);
      if (s2) return s2;
      if (!this.need.has(k)) this.need.set(k, [b.type, b.w, b.h, v, st, true]);
    }
    return sprite(b.type, b.w, b.h, v, st);
  }
  // snow-capped pictures are made one per frame, starting before winter comes
  pickB(px, py) {
    const s2 = this.dpr / this.z, X = Math.floor(px * s2 + this.ox), Y = Math.floor(py * s2 + this.oy), l = [...this.g.buildings].sort((a, b) => b.y + b.h - a.y - a.h);
    for (const b of l) {
      const q = this.spr(b), x = X - (b.x * TILE - 8), y = Y - (b.y * TILE - q.up);
      if (x >= 0 && y >= 0 && x < q.w && y < q.h && q.px.get(x, y)) return b;
    }
    const [tx, ty] = this.at(px, py);
    return tx >= 0 && ty >= 0 && tx < N8 && ty < N8 ? this.g.byId.get(this.g.occ[ty * N8 + tx]) : null;
  }
  focus(b, snap) {
    this.wx = (b.x + (b.w || 1) / 2) * TILE;
    this.wy = (b.y + (b.h || 1) / 2) * TILE;
    if (snap) {
      this.cx = this.wx;
      this.cy = this.wy;
    }
  }
  pan(dx, dy) {
    const s2 = this.dpr / this.z;
    if (this.held) {
      this.cx -= dx * s2;
      this.cy -= dy * s2;
    }
    this.wx = Math.max(0, Math.min(N8 * TILE, this.wx - dx * s2));
    this.wy = Math.max(0, Math.min(N8 * TILE, this.wy - dy * s2));
  }
  zoom(f, px, py) {
    const o = this.z, n = Math.max(1, Math.min(7, o + (f < 1 ? 1 : f > 1 ? -1 : 0)));
    if (n === o) return;
    if (px !== void 0) {
      const kx = px * this.dpr - this.cv.width / 2, ky = py * this.dpr - this.cv.height / 2;
      this.wx += kx / o - kx / n;
      this.wy += ky / o - ky / n;
      this.cx = this.wx;
      this.cy = this.wy;
    }
    this.z = n;
    this.fit();
  }
  text() {
  }
  light(r) {
    return simple("li" + r, () => {
      const p = new Px(r * 2, r * 2);
      for (let y = 0; y < r * 2; y++) for (let x = 0; x < r * 2; x++) {
        const d = Math.hypot(x - r + 0.5, (y - r + 0.5) * 1.25) / r, q = Math.floor((1 - d) * 5 + ((x ^ y) & 1) * 0.5);
        if (q > 0) p.d[y * r * 2 + x] = (Math.min(5, q) * 14 << 24 | 5941503) >>> 0;
      }
      return p;
    });
  }
  frame(dt, frac) {
    const g2 = this.g, c = this.g2;
    this.clock += dt;
    const e = 1 - Math.exp(-dt * 14);
    this.cx += (this.wx - this.cx) * e;
    this.cy += (this.wy - this.cy) * e;
    const z = this.z, fx = Math.round((this.cx - this.cv.width / z / 2) * z), fy = Math.round((this.cy - this.cv.height / z / 2) * z), L = this.left = Math.floor(fx / z), Tp = this.top = Math.floor(fy / z), W2 = this.W, H = this.H;
    this.ox = fx / z;
    this.oy = fy / z;
    if (!this.shore) this.coast();
    if (this.season !== g2.season()) {
      this.season = g2.season();
      this.paint();
      this.treesDirty = true;
    }
    if (this.treeV !== g2.mapVersion) {
      this.treesDirty = true;
      if (this.treeV !== void 0) this.paint();
    }
    if (this.treesDirty) this.trees();
    if (this.season === 2 && g2.seasonLeft() < 60) for (const b of g2.buildings) this.spr(b, true);
    if (this.need.size) {
      const [k, a] = this.need.entries().next().value;
      this.need.delete(k);
      sprite(...a);
    }
    this.want = [];
    c.globalAlpha = 1;
    c.globalCompositeOperation = "source-over";
    c.fillStyle = css((this.season === 3 ? C.ice : C.water)[2]);
    c.fillRect(0, 0, W2, H);
    const K = 8 * TILE;
    for (let Y = Math.max(0, Math.floor(Tp / K)); Y <= Math.min(N8 / 8 - 1, (Tp + H) / K); Y++) for (let X = Math.max(0, Math.floor(L / K)); X <= Math.min(N8 / 8 - 1, (L + W2) / K); X++) {
      const q = this.chunk(X, Y);
      if (q) c.drawImage(q, X * K - L, Y * K - Tp);
      else c.drawImage(this.base, X * 8, Y * 8, 8, 8, X * K - L, Y * K - Tp, K, K);
    }
    this.work(this.drawn ? this.want.length ? 5 : 1.5 : 250);
    this.drawn = 1;
    const x0 = Math.max(0, Math.floor(L / TILE)), x1 = Math.min(N8 - 1, Math.floor((L + W2) / TILE)), y0 = Math.max(0, Math.floor(Tp / TILE)), y1 = Math.min(N8 - 1, Math.floor((Tp + H) / TILE));
    const wv = this.season === 3 ? C.ice : C.water;
    c.fillStyle = css(wv[5]);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const w0 = this.wave[y * N8 + x];
      if (w0 < 0) continue;
      const ph = w0 + this.clock * 0.5, q = ph % 6;
      if (q < 1.6) {
        const w = q < 0.4 || q > 1.2 ? 4 : 8, px = x * TILE + 6 + (hash(x, y, Math.floor(ph / 6)) * 16 | 0) - L, py = y * TILE + 6 + (hash(x, y, Math.floor(ph / 6) + 9) * 18 | 0) - Tp;
        c.fillRect(px, py, w, 1);
        c.fillRect(px + w, py + 1, 2, 1);
        c.fillRect(px - 2, py + 1, 2, 1);
      }
    }
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const k = y * N8 + x, l = g2.road[k];
      if (!l) continue;
      const n = (j) => g2.road[j] || g2.occ[j], m = (n(k - N8) ? 1 : 0) | (n(k + 1) ? 2 : 0) | (n(k + N8) ? 4 : 0) | (n(k - 1) ? 8 : 0);
      blit(c, this.roadSprite(l, m, g2.terrain[k] === T6.WATER, (x * 3 + y * 5) % 4).c, x * TILE - L, y * TILE - Tp);
    }
    this.ground = c;
    this.ext("ground", c, L, Tp);
    if (this.ovf) {
      if (!this.ovc || this.clock - this.ovt > 1) {
        this.ovt = this.clock;
        const p = new Px(N8, N8);
        for (let i = 0; i < N8 * N8; i++) {
          const q = this.ovf(i);
          if (q) p.d[i] = ((q[3] ?? 150) << 24 | q[2] << 16 | q[1] << 8 | q[0]) >>> 0;
        }
        this.ovc = p.canvas();
      }
      c.imageSmoothingEnabled = false;
      c.drawImage(this.ovc, -L, -Tp, N8 * TILE, N8 * TILE);
    }
    this.list = [];
    for (const b of g2.buildings) {
      const s2 = this.spr(b), x = b.x * TILE - 8, y = b.y * TILE - s2.up;
      if (x > L + W2 || y > Tp + H || x + s2.w < L || y + s2.h < Tp) continue;
      this.list.push({ b, s: s2, x, y: (b.y + b.h) * TILE - 1, ty: y });
    }
    this.people(frac, dt);
    this.ships(dt);
    this.ext("frame", dt, frac);
    this.list.sort((a, b) => a.y - b.y);
    const sh = this.opts.shadows;
    const on2 = (g2.pace ?? 1) > 0;
    if (sh) {
      c.fillStyle = "rgba(20,16,40,.26)";
      const shade = this.blob ||= (() => {
        const o2 = [];
        for (let w = 4; w <= 40; w++) {
          const v = make(w, 5), g3 = v.getContext("2d");
          g3.fillStyle = c.fillStyle;
          g3.beginPath();
          g3.rect(1, 0, w - 2, 1);
          g3.rect(0, 1, w, 3);
          g3.rect(1, 4, w - 2, 1);
          g3.fill();
          o2[w] = v;
        }
        return o2;
      })(), flat = (q) => {
        const w = Math.round((q.s.px?.w || q.s.w) * 0.62), x = Math.round(q.x - w / 2) + 2 - L, y = Math.round(q.y) - Tp - 3;
        if (shade[w]) blit(c, shade[w], x, y - 1);
        else c.fillRect(x, y, w, 3);
      };
      for (const q of this.shades.values()) if (q.x < L + W2 && q.y < Tp + H && q.x + q.c.width > L && q.y + q.c.height > Tp) c.drawImage(q.c, q.x - L, q.y - Tp);
      for (const q of this.list) if (!q.b && !q.ns) flat(q);
      for (const q of this.list) if (q.b && !(q.b.build > 0 && !q.b.keep)) blit(c, q.s.sh, q.x - L, q.ty - Tp);
    }
    if (this.opts.cycle) this.dayT = (this.dayT + dt / 240) % 1;
    else this.dayT = 0.32;
    const hh = Math.sin(this.dayT * 6.283), night2 = this.night = Math.max(0, Math.min(1, (0.05 - hh) / 0.3)), dusk = Math.max(0, 1 - Math.abs(hh - 0.08) / 0.28);
    const mix = (a, b, t2) => a.map((v, i) => Math.round(v + (b[i] - v) * t2)), tint = mix(mix([255, 255, 255], [255, 206, 170], dusk * 0.7), [92, 104, 168], night2);
    const gl = Math.max(night2, dusk * 0.7), nl = gl > 0.05 ? this.n2 : null, gw = (W2 >> 5) + 2, gh = (H >> 5) + 2, lit4 = nl && new Uint8Array(gw * gh);
    if (nl) {
      nl.fillStyle = "#000";
      nl.fillRect(0, 0, W2, H);
    }
    const night22 = (cv, glow, x, y) => {
      const a = Math.max(0, x >> 5), b = Math.min(gw - 1, x + cv.width >> 5), e2 = Math.max(0, y >> 5), f = Math.min(gh - 1, y + cv.height >> 5);
      let hit = glow ? 1 : 0;
      for (let j = e2; j <= f && (glow || !hit); j++) for (let i = a; i <= b; i++) if (glow) lit4[j * gw + i] = 1;
      else if (lit4[j * gw + i]) {
        hit = 1;
        break;
      }
      if (hit) blit(nl, dark2(cv, glow), x, y);
    };
    const busy2 = /* @__PURE__ */ new Set(), rows = ((Tp + H + 60) / TILE | 0) + 1;
    for (const q of this.list) if (!q.b) {
      const r = ((q.y + 32) / TILE | 0) * 10;
      busy2.add(r + ((q.x - 24) / K8 | 0)).add(r + ((q.x + 24) / K8 | 0));
    }
    let row = Math.max(0, Tp / TILE | 0), loose = [], li = 0;
    const c0 = Math.max(0, (L - 40) / K8 | 0), c1 = Math.min(8, (L + W2 + 40) / K8 | 0), one = (t2) => {
      const x = t2.x - (t2.s.w >> 1) - L, y = t2.y - t2.s.h + 2 - Tp;
      blit(c, t2.s.c, x, y);
      if (nl) night22(t2.s.c, null, x, y);
    };
    const wood = (y) => {
      for (; ; ) {
        while (li < loose.length && loose[li].y <= y) one(loose[li++]);
        if (li < loose.length || row > rows || (row - 1) * TILE - 1 >= y) return;
        loose = [];
        li = 0;
        let any = this.z > 1;
        for (let k = c0; k <= c1 && !any; k++) any = busy2.has(row * 10 + k);
        if (!any) {
          const q = this.wideRow(row);
          if (q) {
            c.drawImage(q.c, q.x - L, q.y - Tp);
            if (nl && z > 1) night22(q.c, null, q.x - L, q.y - Tp);
          }
          row++;
          continue;
        }
        for (let k = c0; k <= c1; k++) {
          const q = this.strips.get(row * 10 + k);
          if (!q) continue;
          if (busy2.has(row * 10 + k)) loose.push(...q.l);
          else {
            c.drawImage(q.c, q.x - L, q.y - Tp);
            if (nl) night22(q.c, null, q.x - L, q.y - Tp);
          }
        }
        if (loose.length) loose.sort((a, b) => a.y - b.y);
        row++;
      }
    };
    for (const q of this.list) {
      wood(q.y);
      if (q.b) {
        const b = q.b, s2 = q.s, f = s2.c.length > 1 ? b.on || BUILDINGS4[b.type].house || !BUILDINGS4[b.type].cycle ? Math.floor(this.clock * s2.fps * (on2 ? 1 : 0)) % s2.c.length : 0 : 0;
        let hop = 0;
        const pp = this.pops.get(b.id);
        if (pp) {
          hop = -Math.round(Math.abs(Math.sin(pp * 6)) * pp * 5);
          const n = pp - dt * 2.4;
          if (n > 0) this.pops.set(b.id, n);
          else this.pops.delete(b.id);
        }
        if (b.build > 0 && !b.keep) {
          const t2 = 1 - b.build / Math.max(1, BUILDINGS4[b.type].time), hh2 = Math.round(s2.h * (0.2 + t2 * 0.8));
          this.site(c, b, L, Tp);
          c.drawImage(s2.c[0], 0, s2.h - hh2, s2.w, hh2, q.x - L, q.ty - Tp + s2.h - hh2, s2.w, hh2);
          this.scaffold(c, b, L, Tp, t2);
        } else {
          blit(c, s2.c[f], q.x - L, q.ty - Tp + hop);
          if (nl) night22(s2.c[f], b.n || b.staff || !BUILDINGS4[b.type].house ? s2.glow[f] : null, q.x - L, q.ty - Tp + hop);
        }
      } else {
        const s2 = q.s, x = Math.round(q.x - s2.w / 2) - L, y = Math.round(q.y - s2.h + 2 + (q.dy || 0)) - Tp;
        if (q.alpha) c.globalAlpha = q.alpha;
        const cv = q.flip ? flipped(s2) : s2.c;
        blit(c, cv, x, y);
        if (nl) night22(cv, s2.g ? q.flip ? flipped(s2, "g") : s2.g : null, x, y);
        if (q.alpha) c.globalAlpha = 1;
      }
    }
    wood(1e9);
    this.smoke(c, dt, L, Tp);
    if (this.won) this.lantern(c, dt, L, Tp);
    if (this.raining) tint.forEach((v, i) => tint[i] = v * (1 - this.wet * [0.2, 0.14, 0.06][i]));
    if (tint[2] < 254) {
      c.globalCompositeOperation = "multiply";
      c.fillStyle = `rgb(${tint.map(Math.round)})`;
      c.fillRect(0, 0, W2, H);
      c.globalCompositeOperation = "source-over";
    }
    if (nl) {
      c.globalAlpha = gl;
      c.globalCompositeOperation = "lighten";
      c.drawImage(this.nb, 0, 0);
      c.globalCompositeOperation = "source-over";
      if (this.won && this.lan) c.drawImage(this.lan[0].g, this.lan[1], this.lan[2]);
      c.globalCompositeOperation = "lighter";
      const li2 = this.light(52), lb = this.light(120);
      for (const q of this.list) if (q.b && q.s.glow[0]) {
        const b = q.b, big = b.type === "hearth", s2 = big ? lb : li2;
        blit(c, s2.c, Math.round((b.x + b.w / 2) * TILE - s2.w / 2) - L, Math.round((b.y + b.h * 0.8) * TILE - s2.h / 2) - Tp);
      }
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = 1;
    }
    this.weather(c, dt, W2, H);
    this.marks(c, L, Tp);
    this.ext("over", c, L, Tp);
    const o = this.x2;
    o.imageSmoothingEnabled = false;
    o.drawImage(this.b, 0, 0, W2, H, L * z - fx, Tp * z - fy, W2 * z, H * z);
  }
  site(c, b, L, Tp) {
    c.fillStyle = css(C.soil[3]);
    c.fillRect(b.x * TILE + 2 - L, b.y * TILE + 4 - Tp, b.w * TILE - 4, b.h * TILE - 6);
    c.fillStyle = css(C.soil[2]);
    for (let i = 0; i < b.w * b.h * 9; i++) c.fillRect(b.x * TILE + 4 + (hash(i, b.id) * (b.w * TILE - 10) | 0) - L, b.y * TILE + 6 + (hash(i, b.id, 2) * (b.h * TILE - 12) | 0) - Tp, 2, 1);
  }
  scaffold(c, b, L, Tp) {
    const x = b.x * TILE - L, y = (b.y + b.h) * TILE - Tp, w = b.w * TILE, h = b.h * TILE * 0.7 | 0;
    c.fillStyle = css(C.wood[1]);
    for (let i = 0; i <= b.w * 2; i++) c.fillRect(x + 1 + i * ((w - 4) / (b.w * 2)) | 0, y - h, 2, h);
    c.fillStyle = css(C.wood[4]);
    for (let k = 1; k < 3; k++) c.fillRect(x, y - (h * k / 2.4 | 0), w, 2);
  }
  smoke(c, dt, L, Tp) {
    const on2 = (this.g.pace ?? 1) > 0;
    if (on2 && this.z > 1) for (const q of this.list) {
      if (!q.b || !q.s.smoke.length || q.b.build > 0) continue;
      const act = BUILDINGS4[q.b.type].cycle ? q.b.on : q.b.n > 0;
      if (act && Math.random() < dt * 2.2 && this.puffs.length < 400) {
        const s2 = q.s.smoke[Math.random() * q.s.smoke.length | 0];
        this.puffs.push({ x: q.x + s2[0], y: q.ty + s2[1], t: 0, s: Math.random() });
      }
    }
    for (const p of this.puffs) {
      p.t += dt;
      p.y -= dt * 11;
      p.x += dt * (3 + p.s * 3);
      const r = Math.round(p.t < 1.6 ? 1 + p.t * 1.5 + p.s : 3.4 + p.s - (p.t - 1.6) * 2.4), x = Math.round(p.x) - L, y = Math.round(p.y) - Tp, k = p.t > 1.4 ? 4 : 5;
      if (r > 0) blit(c, this.puff(r, k).c, x - r, y - r);
    }
    this.puffs = this.puffs.filter((p) => p.t < 3);
  }
  puff(r, k) {
    return simple(`pf${r}|${k}`, () => {
      const p = new Px(r * 2 + 1, r * 2 + 1);
      p.oval(r, r, r + 0.3, r + 0.3, (u, v, x, y) => u + v < -0.35 ? C.snow[5] : u + v > 0.7 ? C.stone[4] : C.snow[k === 5 ? 4 : 3]);
      return p;
    });
  }
  weather(c, dt, W2, H) {
    const s2 = this.season, k = Math.floor(this.clock / 40), rain = s2 !== 3 && hash(k, 5) > 0.92, sk2 = this.g.x.skies && !this.g.off.skies ? this.g.x.skies.now?.id || "" : null, on2 = this.opts.weather && (sk2 !== null ? ["rain", "storm", "snow"].includes(sk2) || s2 === 3 && !sk2 && hash(k, 6) > 0.75 : s2 === 3 ? hash(k, 6) > 0.62 : rain);
    this.wet += ((on2 ? 1 : 0) - this.wet) * Math.min(1, dt);
    this.raining = s2 !== 3 && this.wet > 0.05;
    if (this.wet < 0.04) return;
    const n = Math.round(W2 * H / (s2 === 3 ? sk2 === "snow" ? 1300 : 4200 : sk2 === "storm" ? 1900 : 3600) * this.wet);
    c.fillStyle = css(s2 === 3 ? C.snow[5] : C.water[4]);
    for (let i = 0; i < n; i++) {
      const v = s2 === 3 ? 11 + i % 5 * 4 : 260 + i % 5 * 30, x = ((hash(i, 1) * W2 + (s2 === 3 ? Math.sin(this.clock + i) * 6 : -this.clock * 60) - this.left) % W2 + W2) % W2, y = ((hash(i, 2) * H + this.clock * v - this.top) % H + H) % H;
      if (s2 === 3) c.fillRect(x | 0, y | 0, i % 9 ? 1 : 2, i % 9 ? 1 : 2);
      else c.fillRect(x | 0, y | 0, 1, 3);
    }
  }
  lantern(c, dt, L, Tp) {
    this.lt = (this.lt ?? 99) + dt;
    const b = this.g.buildings.find((q) => q.type === "skylantern"), x = b ? (b.x + 1.5) * TILE : N8 * 16, y = b ? (b.y + 1.5) * TILE : N8 * 16, s2 = simple("lan", () => {
      const q = sprite("skylantern", 3, 3, 0, 2).px, p = new Px(80, 124), hw = (y2) => y2 < 38 ? 14 : y2 < 123 ? Math.round(34 * Math.sqrt(Math.max(0, 1 - Math.abs((y2 - 82) / 48) ** 2.3))) : y2 < 133 ? 17 : 11;
      for (let y2 = 24; y2 < 142; y2++) {
        const w = hw(y2);
        for (let x2 = -w; x2 <= w; x2++) {
          const c2 = q.get(56 + x2, y2);
          if (c2 && c2 !== INK) p.set(40 + x2, y2 - 23, c2);
        }
      }
      p.outline();
      p.g = p.d.map((c2) => c2 === INK ? 0 : c2);
      p.gd = p.d.slice();
      return p;
    }), h = Math.min(150, this.lt * this.lt * 1.4) + Math.sin(this.clock * 0.7) * 4, X = Math.round(x - 40 + Math.sin(this.clock * 0.13) * Math.min(60, this.lt * 2)) - L, Y = Math.round(y - 113 - h) - Tp;
    c.drawImage(s2.c, X, Y);
    this.lan = [s2, X, Y];
  }
  marks(c, L, Tp) {
    const dot = (x, y, w = 1, h = 1) => c.fillRect(Math.round(x) - L, Math.round(y) - Tp, w, h), box = (x, y, w, h, col) => {
      c.fillStyle = css(INK);
      for (const [a, b, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
        const k = 9;
        c.fillRect((sx > 0 ? a : a - k) - 1 - L, (sy > 0 ? b : b - 3) - 1 - Tp, k + 2, 5);
        c.fillRect((sx > 0 ? a : a - 3) - 1 - L, (sy > 0 ? b : b - k) - 1 - Tp, 5, k + 2);
      }
      c.fillStyle = col;
      for (const [a, b, sx, sy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
        const k = 9;
        c.fillRect((sx > 0 ? a : a - k) - L, (sy > 0 ? b : b - 3) - Tp, k, 3);
        c.fillRect((sx > 0 ? a : a - 3) - L, (sy > 0 ? b : b - k) - Tp, 3, k);
      }
    };
    for (const [m, col] of [[this.range, C.plaster[5]], [this.range2, C.fire[3]]]) if (m.r) {
      const n = Math.ceil(m.r * 14);
      for (let i = 0; i < n; i++) {
        const a = i / n * 6.283 + this.clock * 0.03, x = (m.x + Math.cos(a) * m.r) * TILE, y = (m.y + Math.sin(a) * m.r) * TILE;
        c.fillStyle = css(INK);
        dot(x, y + 1, 4, 3);
        c.fillStyle = css(col);
        dot(x, y, 4, 2);
      }
    }
    if (this.sel && this.g.byId.has(this.sel.id)) {
      const b = this.sel, q = Math.round(Math.sin(this.clock * 5));
      box(b.x * TILE - 2 - q, b.y * TILE - 2 - q, b.w * TILE + 4 + q * 2, b.h * TILE + 4 + q * 2, css(C.fire[4]));
      c.fillStyle = css(C.fire[4]);
      for (const a of b.agents || []) {
        const s2 = a && this.g.byId.get(a.src);
        if (!s2) continue;
        const [x, y] = this.g.center(b), [u, v] = this.g.center(s2), n = Math.hypot(u - x, v - y) * 4;
        for (let i = 0; i < n; i++) dot((x + (u - x) * (i + this.clock * 2 % 1) / n) * TILE, (y + (v - y) * (i + this.clock * 2 % 1) / n) * TILE, 2, 2);
      }
    }
    for (const q of this.g.plans) if (!q.id) {
      const [w, h] = this.g.size(BUILDINGS4[q.type], q.rot), s2 = this.spr({ type: q.type, w, h, x: q.x, y: q.y });
      if (q.x * TILE > L + this.W || q.y * TILE > Tp + this.H + 60 || (q.x + w) * TILE < L || (q.y + h) * TILE < Tp) continue;
      c.fillStyle = "rgba(120,200,240,.3)";
      c.fillRect(q.x * TILE - L, q.y * TILE - Tp, w * TILE, h * TILE);
      c.globalAlpha = 0.45;
      c.drawImage(s2.c[0], q.x * TILE - 8 - L, q.y * TILE - s2.up - Tp);
      c.globalAlpha = 1;
      box(q.x * TILE + 1, q.y * TILE + 1, w * TILE - 2, h * TILE - 2, css(C.water[5]));
    }
    if (this.tl) {
      const [x, y, col] = this.tl;
      box(x * TILE, y * TILE, TILE, TILE, "#" + (col ?? 16777215).toString(16).padStart(6, "0"));
    }
    if (this.gh) {
      const q = this.gh, [w, h] = this.g.size(BUILDINGS4[q.type], q.rot), s2 = this.spr({ type: q.type, w, h, x: q.x, y: q.y });
      c.fillStyle = q.ok ? "rgba(150,235,110,.42)" : "rgba(235,80,60,.45)";
      c.fillRect(q.x * TILE - L, q.y * TILE - Tp, w * TILE, h * TILE);
      c.globalAlpha = 0.85;
      c.drawImage(s2.c[0], q.x * TILE - 8 - L, q.y * TILE - s2.up - Tp);
      c.globalAlpha = 1;
      box(q.x * TILE, q.y * TILE, w * TILE, h * TILE, css(q.ok ? C.green[4] : C.red[3]));
    }
  }
};
var goodSprite = (k) => {
  for (const v in VIEWS) if (VIEWS[v].goods?.[k]) return VIEWS[v].goods[k];
  return goods_default[k];
};
function renderIcons(types, goods) {
  const out = { b: {}, g: {} }, d = devicePixelRatio || 1, canvas = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });
  const big = (c, n) => {
    const o = canvas(c.width * n, c.height * n), x = o.getContext("2d");
    x.imageSmoothingEnabled = false;
    x.drawImage(c, 0, 0, o.width, o.height);
    return o.toDataURL();
  };
  const fit = (s2) => {
    const p = s2.px;
    let a = p.w, b = 0, t2 = p.h, e = 0;
    for (let y = 0; y < p.h; y++) for (let x2 = 0; x2 < p.w; x2++) if (p.d[y * p.w + x2]) {
      a = Math.min(a, x2);
      b = Math.max(b, x2);
      t2 = Math.min(t2, y);
      e = Math.max(e, y);
    }
    const w = b - a + 1, h = e - t2 + 1, W2 = Math.round(72 * d), H = Math.round(64 * d), k = Math.min(W2 / w, H / h), n = k >= 1 ? Math.floor(k) : k, o = canvas(W2, H), x = o.getContext("2d");
    x.imageSmoothingEnabled = k < 1;
    x.imageSmoothingQuality = "high";
    const uw = Math.round(w * n), uh = Math.round(h * n);
    x.drawImage(s2.c[0], a, t2, w, h, W2 - uw >> 1, H - uh, uw, uh);
    return o.toDataURL();
  };
  for (const t2 of types) {
    const d2 = BUILDINGS4[t2], st = t2.startsWith("gw_") ? 3 : t2 === "skylantern" ? 2 : 0, pic5 = () => fit(sprite(t2, d2.w, d2.h, 0, st));
    try {
      out.b[t2] = pic5();
    } catch (e) {
      console.error("sprite", t2, e.message);
      S2[t2] = stand(d2.w, d2.h);
      out.b[t2] = pic5();
    }
  }
  for (const k of goods) {
    const p = new Px(16, 16), f = goodSprite(k);
    try {
      if (f) f(p);
      else throw 0;
    } catch (e) {
      if (e) console.error("good", k, e.message);
      const c = GOODS[k].color, v = (255 << 24 | (c & 255) << 16 | c & 65280 | c >> 16) >>> 0;
      p.oval(8, 9, 5, 5, v);
    }
    p.outline();
    out.g[k] = big(p.canvas(), 3);
  }
  return out;
}

// ../kindlemark-site-full/src/ui.js
init_data();

// ../kindlemark-site-full/src/store.js
var gz = async (t2) => {
  const b = new Uint8Array(await new Response(new Blob([t2]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());
  let s2 = "";
  for (let i = 0; i < b.length; i += 8192) s2 += String.fromCharCode(...b.subarray(i, i + 8192));
  return btoa(s2);
};
var ungz = async (s2) => new Response(new Blob([Uint8Array.from(atob(s2), (c) => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
var PART = 15e4;
var db = null;
var busy = {};
var next = {};
var last = {};
var seen = {};
var local = { get(s2) {
  try {
    return localStorage.getItem("km-" + s2);
  } catch {
    return null;
  }
}, set(s2, t2) {
  try {
    localStorage.setItem("km-" + s2, t2);
    return true;
  } catch {
    return false;
  }
} };
var within2 = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(() => r(null), ms))]);
var at2 = (t2) => {
  try {
    return JSON.parse(t2).savedAt || 0;
  } catch {
    return 0;
  }
};
var store = {
  online: false,
  state: "",
  onstate: null,
  note(s2) {
    this.state = s2;
    this.onstate?.(s2);
  },
  async init() {
    if (window.desk) return;
    if (window.kmSeed) {
      try {
        const t2 = await ungz(decodeURIComponent(window.kmSeed));
        const o = JSON.parse(t2);
        o.savedAt = Date.now();
        if (o.b) {
          local.set("city-1", JSON.stringify(o));
          localStorage.setItem("km-slot", "city-1");
        }
      } catch (e) {
        console.warn("the city in the link could not be read", e);
      }
    }
    if (!window.claude?.use) return;
    db = await within2(window.claude.use("db").catch(() => null), 12e3);
    this.online = !!db;
    this.note(db ? "Saves online" : "Saved on this device only");
  },
  async load(s2) {
    if (window.desk) return window.desk.load(s2);
    const mine = local.get(s2);
    if (!db) return mine;
    let cloud = null;
    try {
      const h = await within2(db.doc("saves/" + s2).get(), 12e3);
      if (h?.exists) {
        const { parts, savedAt } = h.data(), l = [];
        for (let i = 0; i < parts; i++) l.push((await db.doc(`parts/${s2}-${savedAt}-${i}`).get()).data().t);
        cloud = await ungz(l.join(""));
        seen[s2] = savedAt;
      }
    } catch (e) {
      console.warn("online save could not be read", e);
      this.note("Online save could not be read");
    }
    return !cloud ? mine : !mine || at2(cloud) >= at2(mine) ? cloud : mine;
  },
  save(s2, t2) {
    if (window.desk) return window.desk.save(s2, t2);
    const ok = local.set(s2, t2);
    if (!db) return ok;
    next[s2] = t2;
    this.push(s2);
    return true;
  },
  async push(s2, force) {
    if (busy[s2] || !next[s2] || !force && Date.now() - (last[s2] || 0) < 6e4) return;
    busy[s2] = 1;
    last[s2] = Date.now();
    const t2 = next[s2];
    next[s2] = null;
    try {
      const z = await gz(t2), savedAt = at2(t2), parts = Math.ceil(z.length / PART);
      for (let i = 0; i < parts; i++) await db.doc(`parts/${s2}-${savedAt}-${i}`).set({ t: z.slice(i * PART, (i + 1) * PART) });
      const old = await db.doc("saves/" + s2).get(), o = old.exists ? old.data() : null;
      await db.doc("saves/" + s2).set({ savedAt, parts, name: JSON.parse(t2).name });
      if (o && o.savedAt !== savedAt) for (let i = 0; i < o.parts; i++) await db.doc(`parts/${s2}-${o.savedAt}-${i}`).delete().catch(() => {
      });
      this.note("Saved online");
    } catch (e) {
      console.warn("online save failed", e);
      next[s2] ||= t2;
      this.note("Offline: saved on this device");
    }
    busy[s2] = 0;
  }
};

// ../kindlemark-site-full/src/ui.js
init_ext();
var { BUILDINGS: B4, GOODS: G3, TECHS: TECHS4, FOODS: FOODS4 } = data_exports;
var $ = (s2) => document.querySelector(s2);
var esc = (s2) => String(s2).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
var num2 = (n) => {
  n = +n || 0;
  const a = Math.abs(n);
  if (a < 10 && a % 1 > 0.04) return n.toFixed(1);
  if (a < 1e4) return Math.round(n).toLocaleString("en-US");
  if (a < 1e6) return (n / 1e3).toFixed(a < 1e5 ? 1 : 0) + "k";
  return (n / 1e6).toFixed(2) + "M";
};
var span = (s2) => {
  s2 = Math.max(0, Math.round(s2));
  if (s2 < 90) return `${s2} s`;
  if (s2 < 5400) return `${Math.round(s2 / 60)} min`;
  return `${Math.floor(s2 / 3600)} h ${Math.round(s2 % 3600 / 60)} min`;
};
var bar = (f, c = "") => `<div class="bar ${c}"><i style="width:${Math.max(0, Math.min(100, f * 100)).toFixed(1)}%"></i></div>`;
var btn = (a, v, label, cls = "", extra = "") => `<button data-a="${a}" data-v="${v}" class="${cls}" ${extra}>${label}</button>`;
var UI = class {
  constructor(app2) {
    this.app = app2;
    this.icons = { b: {}, g: {} };
    this.modal = null;
    this.cat = "home";
    this.html = /* @__PURE__ */ new Map();
    this.down = false;
    this.seen = new Set(JSON.parse(localStorage.getItem("km-seen") || "[]"));
    addEventListener("pointerdown", () => this.down = true, true);
    addEventListener("pointerup", () => setTimeout(() => this.down = false, 0), true);
    addEventListener("pointercancel", () => this.down = false, true);
    addEventListener("click", () => this.down = false, true);
    try {
      this.fold = JSON.parse(localStorage.getItem("km-fold") || "{}");
    } catch {
      this.fold = {};
    }
    this.sheet = null;
    this.dock = document.createElement("nav");
    this.dock.id = "dock";
    this.dock.setAttribute("aria-label", "City");
    this.chip = document.createElement("div");
    this.chip.id = "chip";
    document.body.append(this.dock, this.chip);
    this.layout();
    addEventListener("resize", () => {
      this.layout();
      this.render();
    });
  }
  // phones (and very small windows) get a dock at the bottom and one sheet at a time; everything bigger keeps the full layout
  layout() {
    const w = innerWidth, h = innerHeight, c = document.body.classList;
    this.phone = w < 700 || h < 480;
    c.toggle("phone", this.phone);
    c.toggle("wide", this.phone && w > h);
    if (!this.phone) this.sheet = null;
  }
  // keyboard words mean nothing on a touch screen
  say(t2) {
    if (!this.app.touch) return t2;
    return t2.replace(/Select a building, then press U\./, "Tap a building, then Upgrade.").replace(/ \((?:M|P|Y)\)/g, "").replace(/ with M\b/g, " with Move").replace(/The wild book is B\./, "Then open the Wild book.").replace(/\bClick\b/g, "Tap").replace(/\bclick\b/g, "tap").replace("The number by the cursor", "The number while placing");
  }
  setSheet(n) {
    this.sheet = this.sheet === n ? null : n;
    this.render();
  }
  get g() {
    return this.app.g;
  }
  // helpers handed to expansions
  get kit() {
    return { esc, num: num2, span, bar, btn, D: data_exports };
  }
  exts() {
    return EXTS.filter((e) => !this.g.off[e.id]);
  }
  st(e) {
    return this.g.x[e.id];
  }
  gi(k) {
    return `<img class="i" src="${this.icons.g[k]}" alt="${G3[k].name}">`;
  }
  bi(k) {
    return `<img src="${this.icons.b[k]}" alt="">`;
  }
  set(sel, h) {
    const e = typeof sel === "string" ? $(sel) : sel;
    if (this.html.get(e) === h) return;
    const f = document.activeElement;
    if (this.down && e.contains(this.lastDown)) return;
    if (f && e.contains(f) && /INPUT|SELECT|TEXTAREA/.test(f.tagName) && f.type !== "checkbox") return;
    this.html.set(e, h);
    const s2 = [...e.querySelectorAll("[data-keep]")].map((x) => [x.dataset.keep, x.scrollLeft, x.scrollTop]), top = e.scrollTop, k = f && e.contains(f) && f.dataset.a ? [f.dataset.a, f.dataset.v] : null;
    e.innerHTML = h;
    e.scrollTop = top;
    for (const [n, l, t2] of s2) {
      const x = e.querySelector(`[data-keep="${n}"]`);
      if (x) {
        x.scrollLeft = l;
        x.scrollTop = t2;
      }
    }
    if (k) [...e.querySelectorAll(`[data-a="${k[0]}"]`)].find((x) => x.dataset.v === k[1])?.focus({ preventScroll: true });
  }
  cost(c, have2 = true) {
    const g2 = this.g;
    return `<span class="cost">${Object.keys(c).map((k) => {
      const ok = !have2 || (k === "coins" ? g2.coins : g2.stock(k)) >= c[k];
      return `<span class="${ok ? "" : "bad"}">${k === "coins" ? this.coin() : this.gi(k)} ${num2(c[k])}</span>`;
    }).join("") || "Free"}</span>`;
  }
  coin() {
    return '<svg width="17" height="17" viewBox="0 0 20 20" style="vertical-align:-3px" aria-label="Coins"><circle cx="10" cy="10" r="9" fill="#c98a24"/><circle cx="10" cy="10" r="7" fill="#ffc95c"/><path d="M10 5c2.4 2.4 3.2 4 3.2 5.6a3.2 3.2 0 0 1-6.4 0C6.8 9 7.6 7.400 10 5z" fill="#c98a24"/></svg>';
  }
  spark() {
    return '<svg width="19" height="19" viewBox="0 0 20 20" style="vertical-align:-4px" aria-label="Knowledge"><path d="M10 1l2.200 6.200L19 10l-6.800 2.300L10 19l-2.200-6.700L1 10l6.800-2.800z" fill="#8fd3ea"/></svg>';
  }
  render() {
    document.body.dataset.sheet = this.sheet || "";
    document.body.classList.toggle("busy", this.app.mode.k !== "none");
    document.body.classList.toggle("picked", !!this.app.sel);
    this.top();
    this.mini();
    this.docks();
    this.nav();
    this.left();
    this.shelf();
    this.side();
    this.eventCard();
    if (this.modal && this.modal.live) this.paintModal();
  }
  top() {
    const g2 = this.g, span2 = this.phone ? (n) => span(n).replace(" min", "m").replace(" s", "s") : span, s2 = g2.season(), p = g2.seasonLeft() / SEASON, colr = ["#9ccc65", "#ffd257", "#e98a43", "#dcebf0"][s2], fd = g2.foodDays(), sp = this.app.speed, wn = g2.foodRate(), ws = wn ? g2.stock("water") / wn * 60 : 999, h = Math.round(g2.happy ?? 60);
    this.set("#top", `<div class="city">${esc(g2.name)}</div><div class="yr" data-tip="season"><svg class="dial" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="none" stroke="#0f262c" stroke-width="6"/><circle cx="18" cy="18" r="15" fill="none" stroke="${colr}" stroke-width="6" stroke-dasharray="${((1 - p) * 94.25).toFixed(0)} 95" transform="rotate(-90 18 18)"/></svg><i class="sky">${this.exts().map((e) => e.badge?.(g2, this.st(e)) || "").join("")}</i><span><b>${SEASONS[s2]}</b><br>year ${g2.year()}</span></div>
<div class="st" data-tip="pop"><b class="${g2.idle > 4 ? "warn" : ""}">${g2.pop || 0}</b><small class="beds">/ ${g2.beds || 0}<span> people</span></small></div>
<div class="st" data-tip="happy"><b class="${h < 40 ? "bad" : h > 69 ? "good" : ""}">${h}%</b><small>happy</small></div>
<div class="st" data-tip="food">${this.gi("berries")}<b class="${fd < 45 ? "bad" : ""}">${fd > 900 ? this.phone ? "15m+" : "15+ min" : span2(fd)}</b><small class="o">of food</small></div>
<div class="st" data-tip="water">${this.gi("water")}<b class="${ws < 30 ? "bad" : ""}">${ws > 900 ? this.phone ? "15m+" : "15+ min" : span2(ws)}</b></div>
<div class="st" data-tip="coins">${this.coin()}<b>${num2(Math.floor(g2.coins))}</b><small class="o">+${num2(g2.taxRate || 0)}/min</small></div>
<div class="st" data-tip="know">${this.spark()}<b>${num2(g2.kpRate)}</b><small class="o">/min</small></div>
<div class="sp" role="group" aria-label="Speed">${[[0, "II"], [1, "1×"], [2, "2×"], [5, "5×"], [10, "10×"]].map(([v, l]) => btn("speed", v, l, sp === v ? "on" : "", `aria-label="${v ? `Speed ${v}` : "Pause"}"`)).join("")}</div>`);
  }
  // the whole valley in the corner. Press or drag on it to go there
  mini() {
    let e = this.mm;
    if (!e) {
      e = this.mm = document.createElement("div");
      e.id = "mini";
      e.innerHTML = '<canvas width="72" height="72"></canvas><i></i>';
      document.body.append(e);
      const go = (q) => {
        const r = e.getBoundingClientRect(), v = this.app.view;
        v.wx = Math.max(0, Math.min(1, (q.clientX - r.left) / r.width)) * 72 * 32;
        v.wy = Math.max(0, Math.min(1, (q.clientY - r.top) / r.height)) * 72 * 32;
      };
      e.addEventListener("pointerdown", (q) => {
        e.setPointerCapture(q.pointerId);
        e.on = 1;
        go(q);
      });
      e.addEventListener("pointermove", (q) => e.on && go(q));
      for (const k of ["pointerup", "pointercancel"]) e.addEventListener(k, () => e.on = 0);
    }
    const off = this.phone || this.app.opts.mini === false || !this.g.buildings.length;
    e.hidden = off;
    const g2 = this.g, v = this.app.view;
    if (off || !v?.g) return;
    const w = v.cv.width / v.z / 23.04, h = v.cv.height / v.z / 23.04, i = e.lastChild, st = `left:${(v.wx / 23.04 - w / 2).toFixed(1)}%;top:${(v.wy / 23.04 - h / 2).toFixed(1)}%;width:${w.toFixed(1)}%;height:${h.toFixed(1)}%`;
    if (i.style.cssText !== st) i.style.cssText = st;
    const key = `${g2.seed}|${g2.version}|${g2.mapVersion}|${g2.season()}|${g2.plans.length}`, now = performance.now();
    if (key === this.mk && now - this.mt < 2500) return;
    this.mk = key;
    this.mt = now;
    const x = e.firstChild.getContext("2d"), im = x.createImageData(72, 72), win = g2.season() === 3, land = [[50, 144, 176], [236, 209, 150], win ? [218, 231, 234] : g2.season() === 2 ? [176, 162, 66] : [105, 168, 54], win ? [120, 150, 150] : g2.season() === 2 ? [184, 98, 40] : [44, 110, 54], [140, 122, 100], [200, 104, 70], [201, 125, 60], [180, 200, 205], [141, 74, 60], [42, 45, 54], [130, 176, 50]], cats = { home: [255, 226, 150], food: [240, 110, 90], raw: [150, 90, 50], make: [230, 150, 60], move: [120, 200, 240], town: [230, 230, 250], decor: [240, 160, 200] };
    for (let k = 0; k < 5184; k++) {
      let c = land[g2.terrain[k]] || land[2];
      if (g2.road[k]) c = [214, 184, 130];
      const o = g2.occ[k] && g2.byId.get(g2.occ[k]);
      if (o) c = o.type === "hearth" ? [255, 120, 30] : cats[B4[o.type].cat] || [255, 255, 255];
      im.data.set([c[0], c[1], c[2], 255], k * 4);
    }
    // things worth a visit
    const dot = (a, b, c) => {
      for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) if (a + i < 72 && b + j < 72) im.data.set([...c, 255], ((b + j) * 72 + a + i) * 4);
    };
    for (const q of g2.x.digs?.sites || []) dot(q.x, q.y, [255, 240, 120]);
    for (const q of g2.x.folk?.open || []) {
      const b = g2.byId.get(q.home);
      if (b) dot(b.x, b.y, [255, 255, 255]);
    }
    for (const q of g2.x.skies?.fires || []) {
      const b = g2.byId.get(q.id);
      if (b) dot(b.x, b.y, [255, 60, 40]);
    }
    if (g2.x.skies?.star) dot(g2.x.skies.star.x, g2.x.skies.star.y, [255, 255, 200]);
    x.putImageData(im, 0, 0);
  }
  docks() {
    const g2 = this.g;
    if (!this.phone) {
      this.set(this.chip, "");
      this.set(this.dock, "");
      return;
    }
    const ic = (d) => `<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`, bad = g2.advice().filter((a) => a.sev > 1), any = this.books().some(([k, , , dot]) => dot && k !== "research");
    const b = (id, l, d, dot) => btn("sheet", id, `${ic(d)}<span>${l}${dot ? '<i class="dot">●</i>' : ""}</span>`, this.sheet === id ? "on" : "");
    this.set(this.dock, g2.buildings.length ? b("goals", "Goals", "M5 20V3h12l-3 4 3 4H5", bad.length) + b("build", "Build", "M3 11l8-7 8 7M6 10v9h10v-9M11 19v-5") + btn("open", "research", `${ic("M11 2v5M11 15v5M2 11h5M15 11h5M5 5l3 3M14 14l3 3M17 5l-3 3M8 14l-3 3")}<span>Research${!g2.research && g2.kpTotal > 0 ? '<i class="dot">●</i>' : ""}</span>`) + b("books", "Books", "M11 5c-2-2-5-2-8-1.500v14c3-.5 6-.5 8 1.500 2-2 5-2 8-1.500v-14C16 3 13 3 11 5zM11 5v14", any) + btn("open", "menu", `${ic("M3 5h16M3 11h16M3 17h16")}<span>Menu</span>`) : "");
    const q = g2.goals()[0], top = bad.find((a) => a.sev > 2);
    if (top) this.set(this.chip, btn("goto", top.b || "", esc(top.text), "alarm"));
    else if (q) {
      const [a, n] = g2.goalProgress(q);
      this.set(this.chip, btn("sheet", "goals", `${esc(q.text)}${n > 1 ? ` <span class="mute">${num2(a)}/${num2(n)}</span>` : ""}`));
    } else this.set(this.chip, "");
  }
  nav() {
    const n = this.books();
    this.set("#nav", this.app.sel && !this.phone ? "" : n.map(([a, l, k, dot]) => btn("open", a, `<span>${l}${dot ? ' <span class="dot">●</span>' : ""}</span><kbd>${k}</kbd>`)).join(""));
  }
  books() {
    const g2 = this.g, kp = Object.values(g2.keepers), docks = g2.buildings.some((b) => B4[b.type].chart);
    return [["research", "Research", "R", !g2.research && g2.kpTotal > 0], ["goods", "Goods", "G"], g2.done.trade && ["trade", "Trade", "T", g2.contracts.some((c) => g2.stock(c.good) >= c.amt)], g2.slots() > 0 && ["council", "Council", "C", g2.edicts.length < g2.slots()], docks && ["charts", "Charts", "V", !!g2.relicPick || g2.ships("sea") > 0], kp.length && ["keepers", "Keepers", "K", kp.some((k) => !k.at)], (g2.era >= 3 || g2.legacy.cities > 0) && ["legacy", "Legacy", "L"], ...this.exts().filter((e) => e.book && (!e.book.show || e.book.show(g2, this.st(e)))).map((e) => [e.id, e.book.label, e.book.key, !!e.book.dot?.(g2, this.st(e))]), ["views", "Views", "O"], ["menu", "Menu", "Esc"]].filter(Boolean);
  }
  left() {
    const g2 = this.g, t2 = g2.research && TECHS4[g2.research], adv = g2.advice(), goals2 = g2.goals();
    const r = g2.kpTotal > 0 || g2.research ? `<div class="slate rs" data-a="open" data-v="research" role="button" tabindex="0" aria-label="Open research"><h3>${t2 ? esc(t2.name) : "Nothing being studied"}</h3>${t2 ? `${bar(g2.rp / t2.cost, "s")}<small class="mute">${num2(g2.rp)} of ${num2(t2.cost)}${g2.kpRate > 1 ? `, about ${span((t2.cost - g2.rp) / g2.kpRate * 60)}` : ""}</small>` : `<small class="mute">${esc((() => {
      const w = Object.keys(TECHS4).find((k) => g2.techState(k) === "pop");
      return w ? `${TECHS4[w].name} needs ${TECHS4[w].pop} people.` : "Choose what to learn next.";
    })())}</small>`}</div>` : "";
    const head2 = (id, l, n) => `<button class="fold" data-a="fold" data-v="${id}" aria-expanded="${!this.fold[id]}"><h3>${l}${this.fold[id] && n ? ` <span class="mute">${n}</span>` : ""}</h3><i></i></button>`;
    this.set("#left", `<div class="slate">${head2("goals", "Goals", goals2.length)}${this.fold.goals && !this.phone ? "" : goals2.map((q) => {
      const [a, b] = g2.goalProgress(q);
      return `<div class="goal" data-a="aim" data-v="${q.id}" role="button" tabindex="0">${esc(q.text)}${b > 1 ? ` <span class="mute">${num2(Math.min(a, b))}/${num2(b)}</span>${bar(a / b)}` : ""}${q.hint ? `<small>${esc(this.say(q.hint))}</small>` : ""}</div>`;
    }).join("") || "Every goal is done."}</div>${r}${g2.plans.length ? `<button class="slate rs plan" data-a="open" data-v="plans"><b>${g2.plans.length} planned</b><small class="mute">${esc((() => {
      const q = g2.plans[0], m = g2.missing(g2.planCost(q))[0], n2 = q.id ? B4[g2.byId.get(q.id)?.type]?.name || "" : B4[q.type].name;
      return m ? `${n2} is short of ${num2(m[1])} ${m[0] === "coins" ? "coins" : G3[m[0]].name.toLowerCase()}` : `${n2} is next`;
    })())}</small></button>` : ""}${adv.length ? `<div class="slate">${head2("adv", "What needs you", adv.length)}${this.fold.adv && !this.phone ? "" : adv.map((a) => btn("goto", a.b || "", esc(a.text), `adv s${a.sev}`)).join("")}</div>` : ""}`);
  }
  shelf() {
    const g2 = this.g, m = this.app.mode, all = BCATS.map(([id, l]) => [id, l, Object.keys(B4).filter((k) => B4[k].cat === id && g2.unlocked(k) && !(k === "hearth" && g2.buildings.length) && !(B4[k].house && k !== "tent" && k !== "hearth"))]).filter(([id, , l]) => l.length || id === "move" && g2.roadLevel());
    if (!g2.buildings.length) {
      this.set("#bar", `<div class="shelf" data-keep="s">${this.tile("hearth")}</div>`);
      return;
    }
    if (!all.some(([id]) => id === this.cat)) this.cat = all[0][0];
    const list = all.find(([id]) => id === this.cat)[2], rl = g2.roadLevel();
    const tools = this.cat === "move" ? `${rl ? `<button class="bt ${m.k === "road" && m.lvl === 1 ? "on" : ""}" data-a="road" data-v="1" data-tip="road1">${this.roadIcon("#b89562")}Path</button>` : ""}${rl > 1 ? `<button class="bt ${m.k === "road" && m.lvl === 2 ? "on" : ""}" data-a="road" data-v="2" data-tip="road2">${this.roadIcon("#c9c6b8")}Paved road</button>` : ""}` : "";
    const xt = this.exts().flatMap((e) => (e.tools?.(g2, this.st(e)) || []).filter((q) => q.cat === this.cat).map((q) => `<button class="bt ${m.k === "ext" && m.id === e.id && m.tool === q.id ? "on" : ""}" data-a="tool" data-v="${e.id}:${q.id}" data-tip="x:${e.id}:${q.id}">${q.icon}${esc(q.label)}</button>`)).join("");
    this.set("#bar", `<div class="tabs">${all.map(([id, l, k]) => btn("cat", id, l + (k.some((x) => !this.seen.has(x)) ? ' <span class="warn">●</span>' : ""), id === this.cat ? "on" : "")).join("")}<span class="gap"></span>${btn("undo", "", "Undo", "tool", 'data-tip="undo"')}${btn("raze", "", "Remove", "tool" + (m.k === "raze" ? " on" : ""), 'data-tip="raze"')}</div><div class="shelf" data-keep="s${this.cat}">${tools}${xt}${list.map((k) => this.tile(k)).join("")}${this.cat === "home" ? `<p class="note">Better homes grow out of tents. ${this.app.touch ? "Tap" : "Click"} a tent, then Rebuild.${g2.unlocked("cottage") ? "" : " Cottages come with research in the Age of Clay."}</p>` : ""}</div>`);
  }
  roadIcon(c) {
    return `<svg width="60" height="56" viewBox="0 0 60 56"><path d="M8 40 L34 24 L52 34 L26 50z" fill="${c}"/><path d="M8 40 L26 50 L26 54 L8 44z M52 34 L52 38 L26 54 L26 50z" fill="#0004"/></svg>`;
  }
  // point at something for a few seconds
  point(k) {
    this.pulse = [k, performance.now() + 6e3];
  }
  pulsing(k) {
    return this.pulse?.[0] === k && performance.now() < this.pulse[1] ? " pulse" : "";
  }
  tile(k) {
    const g2 = this.g, ok = g2.canPay(B4[k].cost), m = this.app.mode, u = B4[k].unique && g2.buildings.some((b) => b.type === k);
    return `<button class="bt${this.pulsing(k)} ${ok && !u ? "" : "no"} ${m.k === "build" && m.type === k ? "on" : ""}" data-a="build" data-v="${k}" data-tip="b:${k}">${this.bi(k)}${esc(B4[k].name)}${this.seen.has(k) || k === "hearth" ? "" : '<span class="new">new</span>'}</button>`;
  }
  markSeen(k) {
    this.seen.add(k);
    localStorage.setItem("km-seen", JSON.stringify([...this.seen]));
  }
  /* ---------- inspector ---------- */
  side() {
    const g2 = this.g, b = this.app.sel, e = $("#side");
    if (!b || !g2.byId.has(b.id)) {
      e.hidden = true;
      return;
    }
    e.hidden = false;
    const d = B4[b.type], [sv, st] = g2.explain(b);
    let h = `<div class="hd">${this.bi(b.type)}<div><h3>${esc(d.name)}</h3><span class="mute">${g2.canUp(b) || b.lvl > 1 ? `Level ${b.lvl}${b.spec ? `, ${SPECS[b.spec].name.toLowerCase()}` : ""}` : d.house ? `${b.n} of ${d.house.cap} living here` : ""}</span></div>${g2.buildings.some((q) => q !== b && q.type === b.type) ? `<span class="steps">${btn("step", -1, "‹", "", 'aria-label="Previous one like this"')}${btn("step", 1, "›", "", 'aria-label="Next one like this"')}</span>` : ""}<button class="x" data-a="close" aria-label="Close">×</button></div><section><p class="say ${sv}">${esc(this.say(st))}</p></section>`;
    for (const e2 of this.exts()) if (e2.first && b.build <= 0) h += e2.first(this, g2, this.st(e2), b) || "";
    const same = g2.buildings.filter((q) => q.type === b.type), many = same.length > 1;
    if (d.house) {
      h += `<section><div class="row"><h3 class="grow">Happiness</h3><b>${Math.round(b.hap)}%</b></div>${bar(b.hap / 100, b.hap < 40 ? "b" : "m")}<div class="fx" style="margin-top:7px"><span class="mute">What people expect</span><span class="mute">${36 - 6 * Math.max(0, ["tent", "cottage", "townhouse", "apartment", "dome"].indexOf(b.type))}</span>${(b.why || []).map(([n, t2]) => `<span>${esc(t2)}</span><span class="${n > 0 ? "good" : "bad"}">${n > 0 ? "+" : "−"}${Math.abs(n)}</span>`).join("")}</div></section>`;
      const nx = d.next;
      if (nx) h += `<section>${g2.unlocked(nx) ? btn("homeup", b.id, `Rebuild as ${B4[nx].name}`, "go", g2.canPay(B4[nx].cost) && b.build <= 0 ? "" : "disabled") + `<p style="margin-top:6px">${this.cost(B4[nx].cost)}</p>${g2.canPay(B4[nx].cost) || b.build > 0 ? "" : this.later("planhome", b)}<p class="mute">Room for ${B4[nx].house.cap}. Wants ${B4[nx].house.needs.map((k) => G3[k].name.toLowerCase()).join(", ")}.</p>${many ? btn("homeall", b.id, `Rebuild every ${esc(d.name.toLowerCase().replace(/s$/, ""))} you can afford`, "wideb", g2.canPay(B4[nx].cost) ? "" : "disabled") : ""}` : `<span class="mute">Research ${B4[nx].name} to rebuild this as something better.</span>`}</section>`;
    }
    if (d.cycle && b.build <= 0) {
      const per = (n) => num2(n * 60 * (b.r || 0) / d.cycle), th = b.spec === "thrift";
      h += `<section><div class="row"><h3 class="grow">Work</h3><span>${d.workers ? `${b.staff}/${d.workers} workers` : "works by itself"}</span></div><div class="fx">${Object.keys(d.in || {}).map((k) => `<span>${this.gi(k)} uses</span><span>${per(d.in[k] * (th ? 0.7 : 1))}/min</span>`).join("")}${Object.keys(d.out || {}).map((k) => `<span>${this.gi(k)} makes</span><span class="good">${per(d.out[k] * (th && !d.in ? 1.25 : 1))}/min</span>`).join("")}${d.kp ? `<span>${this.spark()} knowledge</span><span class="good">${per(d.kp * (1 + g2.mods.know))}/min</span>` : ""}<span>Busy lately</span><span class="${b.eff < 0.5 ? "bad" : ""}">${Math.round(b.eff * 100)}%</span></div></section><section><details ${this.why ? "open" : ""} data-why><summary>Speed ${Math.round((b.r || 0) * 100)}%: see why</summary><div class="fx" style="margin-top:4px">${(b.f || []).map(([v, t2]) => `<span>${esc(t2)}</span><span class="${v >= 1 ? "good" : "bad"}">×${v.toFixed(2)}</span>`).join("")}</div></details></section>`;
    }
    const keys = d.store ? GOOD_IDS.filter((k) => (b.s[k] || 0) >= 1).sort((x, y) => b.s[y] - b.s[x]) : [.../* @__PURE__ */ new Set([...Object.keys(d.in || {}), ...Object.keys(d.out || {}), ...d.stages ? Object.keys(d.stages[b.stage || 0] || {}) : [], ...d.house ? ["water", ...FOODS4.filter((k) => b.s[k] > 0.5), ...g2.season() >= 2 ? ["wood"] : [], ...d.house.needs] : []])];
    if (keys.length && b.build <= 0) h += `<section><h3>In stock</h3><div class="stk">${keys.map((k) => `${this.gi(k)}${bar((b.s[k] || 0) / g2.cap(b, k), d.out?.[k] ? "" : "s")}<span class="r">${num2(Math.floor(b.s[k] || 0))}/${num2(g2.cap(b, k))}</span>`).join("")}</div></section>`;
    if (d.store && !d.chart && d.only?.length !== 0 && b.build <= 0) h += `<section><h3>Goods it collects</h3><div class="allow">${GOOD_IDS.filter((k) => (g2.made[k] || g2.stock(k) > 0 || b.deny?.[k]) && (!d.only || d.only.includes(G3[k].cat))).map((k) => btn("allow", k, this.gi(k), b.deny?.[k] ? "off" : "", `aria-pressed="${!b.deny?.[k]}" title="${G3[k].name}: ${b.deny?.[k] ? "not collected" : "collected"}"`)).join("")}</div></section>`;
    for (const e2 of this.exts()) if (e2.inspect && b.build <= 0) h += e2.inspect(this, g2, this.st(e2), b) || "";
    if (d.workers) h += `<section><h3>Priority for workers</h3><div class="seg">${[[0, "Off"], [1, "Low"], [2, "Normal"], [3, "High"]].map(([v, l]) => btn("prio", v, l, b.prio === v ? "on" : "")).join("")}</div>${many && same.some((q) => q.prio !== b.prio) ? btn("prioall", b.id, `Use this for all ${same.length}`, "wideb") : ""}</section>`;
    const kp = g2.keeperOf(b);
    if (kp) h += `<section>${esc(KEEPERS[kp.id].name)} works here: <span class="good">+${Math.round(g2.keeperBonus(kp, b.type) * 100)}%</span></section>`;
    if (b.lvl >= 3 && d.workers) h += `<section><h3>Specialty</h3><div class="menu">${Object.keys(SPECS).map((k) => btn("spec", k, `<b>${SPECS[k].name}</b>: ${SPECS[k].desc}`, b.spec === k ? "on" : "", 'style="text-align:left"')).join("")}</div></section>`;
    if (g2.canUp(b) && b.build <= 0) {
      const c = g2.upCost(b);
      h += `<section>${btn("up", b.id, `Upgrade to level ${b.lvl + 1}`, "go", g2.canPay(c) ? "" : "disabled")}<p style="margin-top:6px">${this.cost(c)}</p>${g2.canPay(c) ? "" : this.later("planup", b)}<p class="mute">${d.cycle ? `Work speed +${Math.round(0.25 / (1 + 0.25 * (b.lvl - 1)) * 100)}%, room +35%` : d.trade ? "Trades 50% faster" : d.only?.length === 0 ? "Room +35%" : "Room +35%, more carriers"}.${b.lvl === 2 && d.workers ? " Level 3 lets you pick a specialty." : ""}</p>${many && same.some((q) => q !== b && g2.canUp(q) && q.lvl <= b.lvl) ? btn("upall", b.id, "Upgrade every one you can afford", "wideb", g2.canPay(c) ? "" : "disabled") : ""}</section>`;
    }
    h += `<section class="acts"><div class="act">${btn("move", b.id, "Move")}${b.type === "hearth" || d.unique ? "" : btn("copy", b.type, "Copy")}${btn("rot", b.id, "Centre")}${b.type === "hearth" ? "" : btn("del", b.id, "Remove", "danger")}</div><p class="mute" style="margin-top:7px">Moving is free and keeps everything. Removing refunds all of it.</p></section>`;
    this.set(e, h);
    if (!e.dataset.w) {
      e.dataset.w = 1;
      e.addEventListener("toggle", (q) => {
        if (q.target.dataset.why !== void 0) this.why = q.target.open;
      }, true);
    }
  }
  later(a, b) {
    const on2 = this.g.plans.some((q) => q.id === b.id);
    return btn(a, b.id, on2 ? "Planned. Tap to cancel" : "Do it when the materials are in", "wideb" + (on2 ? " on" : ""));
  }
  m_plans() {
    const g2 = this.g;
    return this.book("Plans", g2.plans.length ? `<p class="mute" style="margin-bottom:10px">Each starts by itself as soon as the city can pay for it.</p><div class="menu">${g2.plans.map((q, i) => {
      const b = q.id && g2.byId.get(q.id), t2 = b ? b.type : q.type, m = g2.missing(g2.planCost(q));
      return `<div class="slot">${this.bi(t2).replace('alt=""', 'alt="" style="width:46px;height:42px;object-fit:contain"')}<div class="grow"><b>${esc(B4[t2]?.name || "")}</b> <span class="mute">${q.k === "home" ? "rebuild" : q.k === "up" ? `level ${q.lvl + 1}` : "new"}</span><br>${m.length ? `Short of ${this.cost(Object.fromEntries(m))}` : '<span class="good">Next</span>'}</div>${btn("unplan", i, "Cancel")}</div>`;
    }).join("")}</div>` : '<p>No plans. Place something you cannot afford yet, and it waits here until you can.</p>', { sm: 1 });
  }
  tabs(cur) {
    return `<span class="seg">${[["", "Stock"], ["work", "Workplaces"], ["hist", "History"]].map(([k, l]) => btn("tab", k, l, (cur || "") === k ? "on" : "")).join("")}</span>`;
  }
  // every kind of workplace at a glance
  work() {
    const g2 = this.g, by = {};
    for (const b of g2.buildings) if (B4[b.type].workers) (by[b.type] ||= []).push(b);
    const rows = Object.keys(B4).filter((k) => by[k]).map((k) => {
      const l = by[k], d = B4[k], run = l.filter((b) => b.build <= 0), eff = d.cycle && run.length ? run.reduce((a, b) => a + b.eff, 0) / run.length : null, staff = l.reduce((a, b) => a + (b.staff || 0), 0), w = [...run].sort((a, b) => a.eff - b.eff)[0], [sv, why] = w ? g2.explain(w) : ["build", "Being built."];
      return { k, eff: eff ?? 2, h: `<tr data-a="worst" data-v="${k}" class="tap"><td>${this.bi(k).replace('alt=""', 'alt="" class="ti"')} ${esc(d.name)}</td><td>${l.length}</td><td>${(l.reduce((a, b) => a + b.lvl, 0) / l.length).toFixed(1)}</td><td class="${staff < l.length * d.workers ? "warn" : ""}">${staff}/${l.length * d.workers}</td><td class="${eff === null ? "mute" : eff < 0.5 ? "bad" : eff > 0.85 ? "good" : ""}">${eff === null ? "" : Math.round(eff * 100) + "%"}</td><td class="why ${sv === "bad" ? "bad" : sv === "warn" ? "warn" : "mute"}">${esc(this.say(why))}</td></tr>` };
    }).sort((a, b) => a.eff - b.eff);
    return rows.length ? `<table><thead><tr><th>Least busy first</th><th>Have</th><th>Level</th><th>Workers</th><th>Busy</th><th style="text-align:left">Slowest one</th></tr></thead><tbody>${rows.map((r) => r.h).join("")}</tbody></table>` : "<p>No workplaces yet.</p>";
  }
  hist() {
    const l = this.g.hist;
    if (l.length < 3) return '<p>The city keeps one line a minute from now on. Come back in a few minutes.</p>';
    const t0 = l[0][0], t1 = l.at(-1)[0], one = (i, name, color, unit = "", min0 = true) => {
      const v = l.map((q) => q[i]), hi = Math.max(...v, 1), lo = min0 ? 0 : Math.min(...v), X = (t2) => ((t2 - t0) / Math.max(1, t1 - t0) * 300).toFixed(1), Y = (n) => (74 - (n - lo) / Math.max(1, hi - lo) * 66).toFixed(1), pts = l.map((q) => `${X(q[0])},${Y(q[i])}`).join(" ");
      let yr = "";
      for (let y = Math.ceil(t0 / (SEASON * 4)) * SEASON * 4; y < t1; y += SEASON * 4 * Math.max(1, Math.round((t1 - t0) / (SEASON * 40)))) yr += `<path d="M${X(y)} 4V78" stroke="#3a6a74" stroke-width="1" stroke-dasharray="2 3"/>`;
      return `<div class="card"><div class="row"><b class="grow">${name}</b><span>${num2(v.at(-1))}${unit}</span></div><svg viewBox="0 0 300 80" preserveAspectRatio="none" class="graph" role="img" aria-label="${name}, from ${num2(v[0])} to ${num2(v.at(-1))}">${yr}<path d="M0 74H300" stroke="#3a6a74"/><polygon points="0,74 ${pts} 300,74" fill="${color}" opacity=".18"/><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg><small class="mute">Highest ${num2(hi)}${unit}</small></div>`;
    };
    return `<p class="mute" style="margin-bottom:10px">The last ${span(t1 - t0)} of city time. Dotted lines mark new years.</p><div class="cards">${one(1, "People", "#ffb347")}${one(2, "Happiness", "#a6d46b", "%")}${one(3, "Food in store", "#ff8a6b")}${one(4, "Coins", "#ffd966")}${one(5, "Knowledge a minute", "#8fd3ea")}</div>`;
  }
  // one good: who makes it, who wants it
  m_good(k) {
    const g2 = this.g, d = G3[k], on2 = (t2) => !(B4[t2].ext && g2.off[B4[t2].ext]), n = (t2) => g2.buildings.filter((b) => b.type === t2).length, need = (t2) => Object.keys(TECHS4).find((q) => TECHS4[q].unlock?.includes(t2)), row2 = (t2, txt) => {
      const u = g2.unlocked(t2), q = need(t2), c = n(t2);
      return `<div class="slot">${this.bi(t2).replace('alt=""', 'alt="" class="ti big"')}<div class="grow"><b>${esc(B4[t2].name)}</b> <span class="mute">${c ? `you have ${c}` : u ? "none yet" : ""}</span><br>${txt}</div>${c ? btn("worst", t2, "Show") : u ? btn("build", t2, "Build", "go") : q ? btn("study", q, g2.research === q ? "Studying" : `Study ${esc(TECHS4[q].name)}`, "", g2.research === q ? "disabled" : "") : ""}</div>`;
    }, gs = (o) => Object.keys(o).map((x) => `${this.gi(x)}${o[x]}`).join(" ");
    const mk = Object.keys(B4).filter((t2) => on2(t2) && B4[t2].out?.[k]).map((t2) => row2(t2, `${Object.keys(B4[t2].in || {}).length ? `${gs(B4[t2].in)} become ` : ""}${gs(B4[t2].out)} every ${B4[t2].cycle} s`));
    const us = Object.keys(B4).filter((t2) => on2(t2) && B4[t2].in?.[k]).map((t2) => row2(t2, `Uses ${this.gi(k)}${B4[t2].in[k]} every ${B4[t2].cycle} s${B4[t2].out ? ` to make ${gs(B4[t2].out)}` : B4[t2].kp ? ` to make ${this.spark()}${B4[t2].kp}` : ""}`));
    const homes = Object.keys(B4).filter((t2) => B4[t2].house?.needs.includes(k)).map((t2) => B4[t2].name.toLowerCase()), built = Object.keys(B4).filter((t2) => on2(t2) && g2.unlocked(t2) && B4[t2].cost?.[k]).map((t2) => B4[t2].name.toLowerCase());
    const extra = [FOODS4.includes(k) && "Every home eats it. Each extra kind of food makes homes happier.", k === "water" && "Every home drinks it.", k === "wood" && "Homes burn it in winter.", homes.length && `Wanted in: ${homes.join(", ")}.`, d.cat === "tool" && "Carried to workplaces that use tools, where it speeds up the work.", built.length && `Needed to build: ${built.slice(0, 12).join(", ")}${built.length > 12 ? " and more" : ""}.`].filter(Boolean);
    return this.book(d.name, `<div class="two"><div class="menu"><h3>Made by</h3>${mk.join("") || '<p class="mute">Not made in workshops. It comes from trade, voyages or expansions.</p>'}</div><div class="menu"><h3>Used by</h3>${us.join("")}${extra.map((x) => `<p>${esc(x)}</p>`).join("") || (us.length ? "" : '<p class="mute">Nothing uses it but trade.</p>')}</div></div>`, { side: `<span>${this.gi(k)} <b>${num2(g2.stock(k))}</b> in store, <span class="${(g2.rates.made[k] || 0) >= (g2.rates.used[k] || 0) ? "good" : "bad"}">${num2((g2.rates.made[k] || 0) - (g2.rates.used[k] || 0))} a minute</span></span>${btn("open", "goods", "All goods")}` });
  }
  eventCard() {
    const g2 = this.g, e = $("#event");
    if (!g2.event || this.modal) {
      e.hidden = true;
      return;
    }
    e.hidden = false;
    const v = EVENTS.find((x) => x.id === g2.event.id), o = (k) => btn("answer", k, `<b>${esc(v[k][0])}</b>${esc(v[k][1])}`);
    this.set(e, `<h3>${esc(v.title)}</h3><p>${esc(v.text)}</p><div class="two">${o("a")}${o("b")}</div>${bar(Math.ceil((g2.event.until - g2.time) / 4) / 30)}`);
  }
  /* ---------- tips ---------- */
  tip(key) {
    const g2 = this.g;
    if (!key) return "";
    if (key.startsWith("x:")) {
      const [, id, t3] = key.split(":"), e = EXTS.find((q) => q.id === id);
      return e.tools(g2, this.st(e)).find((q) => q.id === t3)?.tip || "";
    }
    if (key.startsWith("b:")) {
      const k = key.slice(2), d = B4[k], n = g2.buildings.filter((b) => b.type === k).length;
      return `<b>${esc(d.name)}</b>${n ? ` <span class="mute">you have ${n}</span>` : ""}<p>${esc(d.desc)}</p>${d.out || d.kp ? `<p>${Object.keys(d.in || {}).map((x) => `${this.gi(x)}${d.in[x]}`).join(" ")}${d.in && Object.keys(d.in).length ? " become " : "Makes "}${d.kp ? `${this.spark()}${d.kp}` : Object.keys(d.out).map((x) => `${this.gi(x)}${d.out[x]}`).join(" ")} every ${d.cycle} s</p>` : ""}${d.workers ? `<p class="mute">${d.workers} worker${d.workers > 1 ? "s" : ""}</p>` : ""}${this.cost(d.cost)}${d.likes ? `<p class="mute">Works faster next to: ${d.likes.map((l) => B4[l].name.toLowerCase()).join(", ")}</p>` : ""}${d.noise ? '<p class="mute">Noisy: keep five tiles from homes.</p>' : ""}`;
    }
    const t2 = { season: () => `<b>${SEASONS[g2.season()]}</b>, ${span(g2.seasonLeft())} left<p>Farms now work at ${Math.round(g2.seasonMul("farm") * 100)}%, foragers at ${Math.round(g2.seasonMul("forage") * 100)}%. In winter homes also burn wood.</p>${this.exts().map((e) => e.seasonTip?.(g2, this.st(e)) || "").filter(Boolean).map((x) => `<p>${x}</p>`).join("")}`, pop: () => `<b>${g2.pop || 0} people, ${g2.jobs || 0} jobs, ${g2.beds || 0} beds</b><p>${esc(g2.settle?.why || (g2.settle?.every ? `A settler arrives about every ${Math.max(1, Math.round(g2.settle.every))} s.` : ""))}</p>${g2.idle ? `<p>${g2.idle} without a job.</p>` : ""}`, happy: () => `<b>Average happiness</b><p>Changes how fast everyone works (now ${Math.round((0.65 + 0.55 * (g2.happy ?? 60) / 100) * 100)}%), how much tax they pay and how fast settlers arrive. Expansions together can add 25 to a home at most. Pick a home to see why it feels the way it does.</p>`, food: () => `<b>Food in store</b><p>People eat ${num2(g2.foodRate())} a minute. You make ${num2(FOODS4.reduce((s2, f) => s2 + (g2.rates.made[f] || 0), 0))}.</p><p class="mute">Each extra kind of food makes homes happier. Nobody starves here, but hungry homes get unhappy and people leave.</p>`, water: () => `<b>Water in store</b><p>Homes drink ${num2(g2.foodRate())} a minute. You draw ${num2(g2.rates.made.water || 0)}.</p>`, coins: () => `<b>Coins</b><p>Homes pay ${num2(g2.taxRate || 0)} a minute. Better homes and happier people pay more. Spend coins on upgrades and trade.</p>`, know: () => `<b>Knowledge</b><p>${num2(g2.kpRate)} a minute from your places of learning.</p>`, road1: () => '<b>Path</b><p>Carriers walk twice as fast. Drag to draw. Works over water as a bridge.</p><p class="mute">1 wood a tile, 6 over water</p>', road2: () => '<b>Paved road</b><p>Three times walking speed. Can be laid straight over paths.</p><p class="mute">2 stone a tile</p>', undo: () => `Take back the last thing you built, moved, removed or drew. ${this.app.touch ? "" : '<span class="mute">Ctrl+Z</span>'}`, raze: () => 'Click or drag to remove. Everything is refunded. <span class="mute">X</span>' }[key];
    return t2 ? t2() : "";
  }
  toast(text, kind = "info") {
    const e = document.createElement("div");
    e.className = `toast ${kind}`;
    e.textContent = text;
    const t2 = $("#toasts");
    t2.prepend(e);
    while (t2.children.length > 4) t2.lastChild.remove();
    setTimeout(() => e.remove(), kind === "great" ? 9e3 : 5e3);
  }
  /* ---------- books ---------- */
  open(name, arg) {
    if (this.modal?.name === name && arg === void 0) {
      this.close();
      return;
    }
    this.sheet = null;
    this.modal = { name, arg, live: ["plans", "good", "research", "goods", "trade", "council", "charts", "keepers", "legacy"].includes(name) || EXTS.some((e) => e.id === name) };
    $("#modal").hidden = false;
    this.html.delete($("#modal"));
    this.paintModal();
    if (name === "research") {
      const e = $("#modal .pulse")?.closest(".era") || $('#modal [data-era="' + this.g.era + '"]');
      if (e) e.parentElement.parentElement.scrollLeft = e.offsetLeft - 30;
      $("#modal .pulse")?.scrollIntoView({ block: "center", inline: "nearest" });
    }
    $("#modal .x")?.focus({ preventScroll: true });
  }
  close() {
    if (this.modal?.lock) return;
    this.modal = null;
    $("#modal").hidden = true;
    this.html.delete($("#modal"));
  }
  paintModal() {
    const e = EXTS.find((q) => q.id === this.modal.name);
    this.set("#modal", e ? this.book(e.book.title || e.name, e.book.html(this, this.g, this.st(e), this.modal.arg), { side: e.book.side?.(this, this.g, this.st(e)) }) : this[`m_${this.modal.name}`](this.modal.arg));
  }
  book(title, body2, o = {}) {
    return `<div class="book ${o.sm ? "sm" : ""}" role="dialog" aria-label="${esc(title)}"><div class="hd"><h2>${esc(title)}</h2>${o.side || ""}${o.lock ? "" : '<button class="x" data-a="close-book" aria-label="Close">×</button>'}</div><div class="bd" data-keep="bd">${body2}</div></div>`;
  }
  m_research() {
    const g2 = this.g, hov = this.hov && TECHS4[this.hov] ? TECHS4[this.hov].req : [];
    const what = (t2) => t2.desc || (t2.unlock || []).map((u) => B4[u].name).join(", ");
    const cols = ERAS.map((e, i) => {
      if (i > g2.era + 1) return "";
      return `<div class="era" data-era="${i}"><h3>${e.name}</h3>${Object.keys(TECHS4).filter((k) => TECHS4[k].era === i && !(TECHS4[k].ext && g2.off[TECHS4[k].ext])).map((k) => {
        const t2 = TECHS4[k], s2 = g2.techState(k), q = g2.queue.indexOf(k), now = g2.research === k;
        return `<button class="tech${this.pulsing(k)} ${s2 === "pop" || s2 === "won" ? "locked" : s2} ${now ? "now" : ""} ${hov.includes(k) ? "req" : ""}" data-a="study" data-v="${k}" data-tech="${k}">${t2.unlock ? `<span class="ic">${t2.unlock.map((u) => this.bi(u)).join("")}</span>` : ""}<b>${esc(t2.name)}</b><small>${esc(what(t2))}</small>${s2 === "done" ? "" : `<small>${now ? `${num2(g2.rp)} of ` : ""}${num2(t2.cost)} ${s2 === "pop" ? `<span class="warn">needs ${t2.pop} people (best ${g2.peakPop})</span>` : s2 === "won" ? '<span class="warn">release the Skylantern first</span>' : ""}${q >= 0 ? `<span class="q">queued ${q + 1}</span>` : ""}</small>`}${now ? bar(g2.rp / t2.cost, "s") : ""}</button>`;
      }).join("")}</div>`;
    }).join("");
    return this.book("Research", `<div class="tree">${cols}</div>`, { side: `<span class="mute">${this.spark()} ${num2(g2.kpRate)} a minute. ${this.app.touch ? "Tap" : "Click"} anything to study it; what it needs is queued first.</span><span class="row">${(() => {
      const k = Object.keys(TECHS4).find((q) => TECHS4[q].age === g2.era + 1);
      return k && !g2.queue.includes(k) && g2.research !== k ? btn("study", k, `Head for the ${ERAS[g2.era + 1].name}`) : "";
    })()}${g2.queue.length ? btn("unqueue", "", `Clear queue (${g2.queue.length})`) : ""}</span>` });
  }
  m_goods(tab) {
    if (tab === "work" || tab === "hist") return this.book("Goods", this[tab](), { side: this.tabs(tab) });
    const g2 = this.g, s2 = g2.stocks(), rows = Object.keys(CATS).map((c) => {
      const l = GOOD_IDS.filter((k) => G3[k].cat === c && (g2.made[k] || s2[k] >= 1));
      if (!l.length) return "";
      return `<tr class="cat"><td colspan="6">${CATS[c]}</td></tr>${l.map((k) => {
        const m = g2.rates.made[k] || 0, u = g2.rates.used[k] || 0, n = m - u, h = s2[k] || 0;
        return `<tr data-a="good" data-v="${k}" class="tap"><td>${this.gi(k)} ${G3[k].name}</td><td>${num2(Math.floor(h))}</td><td>${num2(m)}</td><td>${num2(u)}</td><td class="${n < -0.05 ? "bad" : n > 0.05 ? "good" : ""}">${n > 0 ? "+" : ""}${num2(n)}</td><td class="mute">${n < -0.5 && h > 0 ? `gone in ${span(h / -n * 60)}` : ""}</td></tr>`;
      }).join("")}`;
    }).join("");
    return this.book("Goods", `<table><thead><tr><th>Per minute, averaged</th><th>In store</th><th>Made</th><th>Used</th><th>Net</th><th></th></tr></thead><tbody>${rows}</tbody></table>`, { side: this.tabs() });
  }
  m_trade() {
    const g2 = this.g, posts = g2.buildings.filter((b) => b.type === "tradepost" && b.build <= 0).length, l = GOOD_IDS.filter((k) => k !== "water" && (g2.made[k] || g2.stock(k) >= 1 || g2.orders[k] || GOODS[k].price < 30));
    return this.book("Trade", `<h3>Contracts</h3><div class="cards" style="margin:8px 0 18px">${g2.contracts.map((c) => {
      const h = g2.stock(c.good);
      return `<div class="card"><b>${esc(c.from)} wants ${this.gi(c.good)} ${c.amt} ${G3[c.good].name.toLowerCase()}</b><span>Pays ${this.coin()} ${num2(c.coins)}</span><span class="mute">${span(c.until - g2.time)} left. You have ${num2(h)}.</span>${btn("fulfil", c.id, "Deliver", "go", h >= c.amt ? "" : "disabled")}</div>`;
    }).join("") || '<p class="mute">No offers yet. Neighbours ask for things you already make.</p>'}</div>
<h3>Standing orders</h3><p class="mute" style="margin:3px 0 8px">${posts ? `${posts} trading post${posts > 1 ? "s" : ""} at work. Selling a lot of one thing lowers its price for a while.` : "Build a trading post to carry these out."}</p><table><thead><tr><th>Goods</th><th>In store</th><th>You get</th><th>You pay</th><th>Order</th><th>Limit</th></tr></thead><tbody>${l.map((k) => {
      const o = g2.orders[k], p = g2.prices[k];
      return `<tr><td>${this.gi(k)} ${G3[k].name}</td><td>${num2(g2.stock(k))}</td><td class="${p > 1.1 ? "good" : p < 0.75 ? "bad" : ""}">${g2.sellPrice(k).toFixed(1)}</td><td>${g2.buyPrice(k).toFixed(1)}</td><td><span class="seg" style="justify-content:flex-end">${[["", "None"], ["sell", "Sell"], ["buy", "Buy"]].map(([m, t2]) => btn("order", `${k}:${m}`, t2, (o?.mode || "") === m ? "on" : "", 'style="flex:none"')).join("")}</span></td><td>${o ? `${o.mode === "sell" ? "above" : "below"} <input type="number" min="0" step="10" value="${o.at}" data-c="limit" data-v="${k}" style="width:82px" aria-label="Limit for ${G3[k].name}">` : ""}</td></tr>`;
    }).join("")}</tbody></table>`);
  }
  m_council() {
    const g2 = this.g;
    return this.book("Council", `<div class="cards">${Object.keys(EDICTS).map((k) => {
      const e = EDICTS[k];
      return `<button class="card ${g2.edicts.includes(k) ? "on" : ""}" data-a="edict" data-v="${k}"><h3>${esc(e.name)}</h3><span class="good">${esc(e.good)}</span><span class="bad">${esc(e.bad)}</span></button>`;
    }).join("")}</div>`, { side: `<span class="mute">${g2.edicts.length} of ${g2.slots()} edicts in force. Change them whenever you like.</span>` });
  }
  m_charts() {
    const g2 = this.g, c = this.chart || "sea", sky = g2.era >= 6 || g2.buildings.some((b) => b.type === "stardock"), ids2 = Object.keys(SITES).filter((k) => SITES[k].chart === c);
    if (!ids2.includes(this.site)) this.site = ids2.find((k) => g2.siteState(k) === "open") || ids2[0];
    const id = this.site, s2 = SITES[id], st = g2.siteState(id), v = g2.voyages.find((q) => q.site === id), kind = { ruin: "Ruin: bring back one of three relics", town: `Town: prices ${Math.round((s2.trade || 0) * 100)}% better${s2.coins ? ` and ${num2(s2.coins)} coins` : ""}`, outpost: `Outpost: ${s2.stream ? Object.keys(s2.stream).map((k) => `${num2(s2.stream[k] * (1 + g2.mods.stream))} ${G3[k].name.toLowerCase()} a minute, for good`).join(", ") : ""}`, keeper: "Someone may want to come home with you", final: "The end of the story" }[s2.kind];
    const relic = g2.relicPick ? `<h3>Choose a relic to keep</h3><div class="cards" style="margin:8px 0 18px">${g2.relicPick[0].map((k) => `<button class="card" data-a="relic" data-v="${k}"><h3>${esc(RELICS[k].name)}</h3><span class="good">${esc(RELICS[k].desc)}</span></button>`).join("")}</div>` : "";
    const lines2 = ids2.flatMap((k) => (SITES[k].req.length ? SITES[k].req : [null]).map((r) => {
      const a = r ? SITES[r] : { x: 8, y: 50 }, b = SITES[k], on2 = g2.sites[k];
      return g2.siteState(k) === "hidden" ? "" : `<line x1="${a.x * 2}" y1="${a.y}" x2="${b.x * 2}" y2="${b.y}" stroke="${on2 ? "#a6d46b" : "#f3ecd9"}" stroke-width=".5" stroke-dasharray="${on2 ? "" : "1.500 1.500"}" opacity=".75"/>`;
    })).join("");
    const deco = c === "sea" ? Array.from({ length: 26 }, (_, i) => `<path d="M${i * 53 % 196} ${i * 37 % 96 + 3} q2 -1.600 4 0 t4 0" fill="none" stroke="#2f7088" stroke-width=".6"/>`).join("") : `<circle cx="120" cy="54" r="72" fill="#8d97a6"/>${Array.from({ length: 18 }, (_, i) => `<circle cx="${60 + i * 47 % 130}" cy="${i * 31 % 96}" r="${2 + i * 7 % 7}" fill="#7b8594"/>`).join("")}`;
    return this.book(c === "sea" ? "Sea chart" : "Moon chart", `${relic}<div class="chart ${c}"><svg viewBox="0 0 200 100" preserveAspectRatio="none">${deco}${lines2}<circle cx="16" cy="50" r="2.400" fill="#ffb347"/></svg>${ids2.map((k) => {
      const t2 = g2.siteState(k), q = SITES[k];
      return btn("site", k, t2 === "hidden" ? "Unknown" : esc(q.name), `site ${t2} ${k === id ? "sel" : ""}`, `style="left:${q.x}%;top:${q.y}%"`);
    }).join("")}</div>
<div class="two" style="margin-top:14px"><div>${st === "hidden" ? `<h3>Unknown waters</h3><p>Reach ${s2.req.filter((r) => !g2.sites[r]).map((r) => g2.siteState(r) === "hidden" ? "somewhere nearer" : SITES[r].name).join(" and ")} first.</p>` : `<h3>${esc(s2.name)}</h3><p>${esc(s2.text)}</p><p>${kind}</p>${v ? `<p style="margin-top:8px">Back in ${span(v.T - v.t)}</p>${bar(v.t / v.T)}` : st === "done" ? '<p class="good">Reached.</p>' : ""}`}</div>
<div>${st === "open" ? `<div class="menu">${[0, 1].map((r) => `<div><div class="row">${btn("sail", `${id}:${r}`, r ? "Send well stocked" : "Send", r ? "" : "go", g2.ships(c) > 0 && g2.canPay(g2.siteCost(id, r)) ? "" : "disabled")}<span>${span(g2.siteTime(id, r))}</span></div><p style="margin-top:4px">${this.cost(g2.siteCost(id, r))}</p></div>`).join("")}</div>` : ""}<p class="mute" style="margin-top:8px">${g2.ships(c)} ${c === "sea" ? `ship${g2.ships(c) === 1 ? "" : "s"}` : `rocket${g2.ships(c) === 1 ? "" : "s"}`} ready. Each ${c === "sea" ? "harbour" : "star dock"} adds one.</p>${g2.relics.length ? `<h3 style="margin-top:10px">Relics</h3>${g2.relics.map((k) => `<div>${esc(RELICS[k].name)}: <span class="good">${esc(RELICS[k].desc)}</span></div>`).join("")}` : ""}</div></div>`, { side: sky ? `<span class="seg">${btn("chart", "sea", "Sea", c === "sea" ? "on" : "")}${btn("chart", "sky", "Moon", c === "sky" ? "on" : "")}</span>` : "" });
  }
  m_keepers() {
    const g2 = this.g;
    return this.book("Keepers", `<div class="cards">${Object.keys(KEEPERS).map((id) => {
      const k = g2.keepers[id], q = KEEPERS[id];
      if (!k) return "";
      const b = g2.byId.get(k.at);
      return `<div class="card"><h3>${esc(q.name)}</h3><span class="mute">${esc(q.job)}, rank ${k.lvl}</span><span>Best at: ${esc(q.what)}</span>${k.lvl < 5 ? bar(k.xp / (k.lvl * 60), "s") : ""}<span>${b ? `At the ${B4[b.type].name.toLowerCase()}: <span class="good">+${Math.round(g2.keeperBonus(k, b.type) * 100)}% speed</span>` : '<span class="warn">Waiting for a workplace</span>'}</span>${btn("assign", id, b ? "Move to another workplace" : "Choose a workplace", b ? "" : "go")}</div>`;
    }).join("")}</div><p class="mute" style="margin-top:14px">Keepers join as the city grows, and some are found on voyages. They get better the longer they work.</p>`);
  }
  m_legacy() {
    const g2 = this.g, e = g2.embersNow(), L = g2.legacy;
    return this.book("Legacy", `<p style="max-width:68ch">Carry an ember from this hearth to new land. The new city starts small, but whatever you learn here stays with you. This city would send you off with <b class="warn">${e} embers</b>${e ? "" : ", once it reaches the Age of Iron"}.</p><h3 style="margin:16px 0 8px">What you carry (${L.embers} embers to spend)</h3><div class="cards">${Object.keys(PERKS).map((k) => {
      const p = PERKS[k], l = L.perks[k] || 0, c = p.cost * (l + 1), max = l >= p.max;
      return `<button class="card" data-a="perk" data-v="${k}" ${max || L.embers < c ? "disabled" : ""}><b>${esc(p.name)}</b><span>${esc(p.desc)}</span><span class="mute">${max ? "Fully learned" : `${c} ember${c > 1 ? "s" : ""}`}, ${l} of ${p.max}</span></button>`;
    }).join("")}</div>${g2.era >= 3 ? `<h3 style="margin:18px 0 8px">Found a new city</h3>${this.founding("found", "Carry the ember")}` : ""}`);
  }
  founding(a, label) {
    return `<div class="row found"><label for="cname">Name</label><input id="cname" maxlength="24" value="${esc(this.newName || "Kindlemark")}" class="grow"><label for="cseed">Map number</label><input id="cseed" placeholder="random" maxlength="9" style="width:104px" inputmode="numeric"></div><div class="cards">${Object.keys(LANDS).map((k) => `<div class="card"><h3>${LANDS[k].name}</h3><span class="grow">${esc(LANDS[k].desc)}</span>${btn(a, k, label, "go")}</div>`).join("")}</div><h3 style="margin:16px 0 8px">Expansions in this city</h3><div class="cards">${EXTS.filter((e) => !e.always).map((e) => `<label class="card" style="flex-direction:row;gap:10px"><input type="checkbox" data-c="ext" data-v="${e.id}" ${this.app.extOff[e.id] ? "" : "checked"}><span><b>${esc(e.name)}</b><br><span class="mute">${esc(e.blurb)}</span></span></label>`).join("")}</div>`;
  }
  m_new() {
    return this.book("Choose your land", `<p class="mute" style="margin-bottom:12px">Every land has water, trees and every ore within reach.</p>${this.founding("newgame", "Settle here")}`, { lock: !this.g.buildings.length && !this.app.hasCity });
  }
  m_menu() {
    const o = this.app.opts, tg = (k, l) => `<label for="o-${k}">${l}</label><input type="checkbox" id="o-${k}" data-c="opt" data-v="${k}" ${o[k] ? "checked" : ""}>`;
    return this.book("Menu", `<div class="two"><div class="menu"><h3>Cities</h3>${window.desk ? "" : `<p class="mute">${store.state || window.kmOffline || "Saved on this device only"}</p>`}${this.app.slots.map((s2) => `<div class="slot"><div class="grow"><b>${s2.meta ? esc(s2.meta.name) : "Empty"}</b><br><span class="mute">${s2.meta ? `${ERAS[s2.meta.era].name}, ${s2.meta.pop} people` : ""}</span></div>${s2.id === this.app.slot ? '<span class="good">playing</span>' : btn("slot", s2.id, s2.meta ? "Play" : "Start here")}</div>`).join("")}<div class="row" style="flex-wrap:wrap">${btn("open", "new", "New city in this slot")}${btn("export", "", "Export save")}${btn("import", "", "Import save")}${window.desk ? btn("saves", "", "Open saves folder") : ""}</div>${btn("open", "cityidle", "Bring in a City Idle save")}${window.kmUpdate ? btn("reload", "", "New version ready: reload now", "go") : ""}${this.app.spare() ? btn("unspare", "", `Bring back ${esc(this.app.spare().name)}, replaced earlier`) : ""}</div>
<div><h3>Settings</h3><div class="set" style="margin:8px 0 14px"><label for="v1">Music</label><input type="range" id="v1" min="0" max="1" step=".05" value="${o.music}" data-c="vol" data-v="music"><label for="v2">Effects</label><input type="range" id="v2" min="0" max="1" step=".05" value="${o.sfx}" data-c="vol" data-v="sfx">${tg("cycle", "Day and night")}${tg("weather", "Rain and snow")}${tg("events", "Visitors and events")}${tg("autoResearch", "Pick the next study when the queue is empty")}${tg("shadows", "Shadows")}</div>
${this.app.touch ? `<h3>Controls</h3><div class="fx mute" style="margin-top:6px"><span>Move the map</span><span>one finger</span><span>Zoom</span><span>pinch</span><span>Place a building</span><span>drag anywhere, then Place</span><span>Draw paths</span><span>one finger draws, two move</span><span>What a number means</span><span>tap it</span></div>` : `<h3>Keys</h3><div class="fx mute" style="margin-top:6px"><span>Move the camera</span><span>WASD or drag</span><span>Pause, speeds</span><span>Space, 1 to 4</span><span>Copy, move, remove</span><span>Z, M, X</span><span>Upgrade the selected building</span><span>U</span><span>Place several</span><span>hold Shift, or drag</span><span>Undo</span><span>Ctrl+Z</span><span>Turn a building while placing</span><span>F</span><span>Full screen</span><span>F11</span></div>`}</div></div>`);
  }
  m_views() {
    const v = this.app.view_;
    return this.book("Views", `<div class="cards">${[["", "Plain", "Just the city."], ["eff", "Work", "How busy each workplace has been. Green is busy, red is idle."], ["happy", "Mood", "How happy each home is."], ["reach", "Reach", "Ground covered by storehouses and markets."], ["land", "Land", "Rich soil, clay and every ore seam."], ["quiet", "Noise", "Where workshops make homes unhappy."]].map(([k, l, d]) => `<button class="card ${v === k ? "on" : ""}" data-a="view" data-v="${k}"><h3>${l}</h3><span>${d}</span></button>`).join("")}</div><h3 style="margin:16px 0 8px">More</h3><div class="row" style="flex-wrap:wrap">${this.phone ? "" : btn("mini", "", this.app.opts.mini === false ? "Show the small map" : "Hide the small map")}${btn("photo", "", "Hide everything but the city")}${btn("snap", "", "Save a picture")}</div>`, { side: this.app.touch ? "" : '<span class="mute">Press O to step through these.</span>' });
  }
  m_away(a) {
    return this.book(a.done ? "While you were away" : "Catching up", a.done ? `<p>You were gone ${span(a.r.gone)}. The city worked for ${span(a.r.simmed)} of it.</p><div class="cards" style="margin:14px 0">${a.r.pop ? `<div>${a.r.pop > 0 ? "+" : ""}${a.r.pop} people</div>` : ""}<div>${this.coin()} ${a.r.coins > 0 ? "+" : ""}${num2(a.r.coins)}</div>${a.r.goods.slice(0, 10).map(([k, n]) => `<div class="${n < 0 ? "bad" : ""}">${this.gi(k)} ${n > 0 ? "+" : ""}${num2(n)} ${G3[k].name.toLowerCase()}</div>`).join("")}</div>${a.r.notes.slice(0, 9).map((n) => `<p>${esc(n.text)}</p>`).join("")}<p style="margin-top:14px">${btn("close-book", "", "Back to the city", "go")}</p>` : `<p>The city kept working while you were gone. Playing it back now.</p><div style="margin:14px 0">${bar(a.p, "m")}</div>${btn("skipaway", "", "Stop here")}`, { sm: 1, lock: !a.done });
  }
  m_confirm(a) {
    return this.book(a.title, `<p>${esc(a.text)}</p><div class="row" style="margin-top:16px">${btn("yes", "", a.yes, "go")}${btn("close-book", "", "Cancel")}</div>`, { sm: 1 });
  }
  m_paste(a) {
    return this.book(a.title, `<p>${a.text}</p><textarea id="paste" rows="9" style="width:100%;margin:12px 0;user-select:text;resize:vertical" spellcheck="false" ${a.value ? "readonly" : ""}>${a.value ? esc(a.value) : ""}</textarea><div class="row">${a.value ? btn("copytext", "", "Copy", "go") : btn(a.act, "", a.label, "go")}${a.value ? (navigator.canShare && this.app.touch ? btn("sharesave", "", "Share as file") : "") + btn("download", "", "Save as file") : '<label class="grow mute">or choose a file <input type="file" id="pfile" data-c="file" accept=".txt,.json,.save" style="border:0;background:none"></label>'}</div>${a.act === "doimport" ? '<p class="mute" style="margin-top:9px">The city you replace is kept, and the menu can bring it back.</p>' : ""}<p id="perr" class="bad" style="margin-top:9px"></p>`, { sm: 1 });
  }
  m_cityidle(a = {}) {
    const lands = `<label for="ciland">Land</label><select id="ciland">${Object.keys(LANDS).map((k) => `<option value="${k}">${LANDS[k].name}</option>`).join("")}</select>`;
    if (a.r) {
      const r = a.r, l = (o) => Object.keys(o).map((k) => `${o[k]}× ${B4[k].name.toLowerCase()}`).join(", ");
      return this.book("Your City Idle city", `<p>Found ${num2(r.from.pop)} people, ${num2(r.from.buildings.length)} buildings and ${r.from.research.length} finished studies.</p><p style="margin-top:8px"><b>What you get here:</b> ${r.pop} people, ${ERAS[a.era].name}, ${r.techs} things already learned.</p><p class="mute" style="margin-top:6px">${l(r.made) || "No buildings to carry over yet"}.</p>${Object.keys(r.extra).length ? `<p class="mute" style="margin-top:6px">Added so everyone is housed and fed: ${l(r.extra)}.</p>` : ""}${r.fewer ? '<p class="mute" style="margin-top:6px">Only as many people come along as there is work for. More arrive as you build.</p>' : ""}${r.scaled ? '<p class="mute" style="margin-top:6px">Your city is bigger than this map, so every kind of building was scaled down evenly.</p>' : ""}${r.unmatched.length ? `<p class="mute" style="margin-top:6px">No match here: ${esc(r.unmatched.join(", "))}.</p>` : ""}<p style="margin-top:10px">Goods inside buildings are not readable, so you start with a stock that fits the city's size. The new city goes into ${a.slotName}. Your City Idle save is not changed.</p><div class="row" style="margin-top:16px">${btn("citake", "", "Move in", "go")}${btn("close-book", "", "Cancel")}</div>`, { sm: 1 });
    }
    return this.book("Bring in a City Idle save", `${window.desk ? `<p>Pull it straight from City Idle's cloud. City Idle uploads every 15 minutes, or right away with Settings, Save Main now.</p><div class="set" style="margin:12px 0">${a.key ? '<span>User key</span><span class="good">already saved on this PC</span>' : '<label for="cikey">User key, from City Idle under Settings</label><input id="cikey" type="password" autocomplete="off" style="width:190px">'}<label for="cislot">Slot</label><select id="cislot"><option value="Main">Main</option><option value="slot1">Slot 1</option><option value="slot2">Slot 2</option><option value="slot3">Slot 3</option></select>${lands}</div><div class="row">${btn("cipull", "", a.busy ? "Pulling…" : "Pull my save", "go", a.busy ? "disabled" : "")}</div>` : `<p>Pulling from the cloud works in the desktop app. Here you can paste a save.</p><div class="row" style="margin:10px 0">${lands}</div>`}<p id="cierr" class="bad" style="margin-top:9px">${esc(a.err || "")}</p><details style="margin-top:12px"><summary>Or paste a save</summary><textarea id="citext" rows="5" style="width:100%;margin:8px 0;user-select:text" spellcheck="false" aria-label="City Idle save text"></textarea>${btn("cipaste", "", "Read it")}</details>`, { sm: 1 });
  }
  m_ending(a) {
    return this.book(a.title, `<p style="max-width:60ch">${esc(a.text)}</p><p style="margin-top:14px">${btn("close-book", "", "Keep building", "go")}</p>`, { sm: 1 });
  }
};

// ../kindlemark-site-full/src/audio.js
var ctx;
var music;
var sfx;
var timer;
var on = false;
var step2 = 0;
var vol = { music: 0.35, sfx: 0.5 };
var mute = new URLSearchParams(location.search).has("mute");
var season2 = 0;
var night = 0;
var SCALE = [[0, 2, 4, 7, 9], [0, 2, 4, 7, 11], [0, 3, 5, 7, 10], [0, 2, 3, 7, 8]];
function start() {
  if (mute) return;
  if (on) {
    if (ctx.state !== "running") ctx.resume?.().catch(() => {
    });
    return;
  }
  try {
    ctx = new AudioContext();
  } catch {
    return;
  }
  on = true;
  music = ctx.createGain();
  sfx = ctx.createGain();
  music.connect(ctx.destination);
  sfx.connect(ctx.destination);
  setVol(vol);
  timer = setInterval(tick, 420);
}
function setVol(v) {
  vol = { ...vol, ...v };
  if (on) {
    music.gain.setTargetAtTime(vol.music * 0.5, ctx.currentTime, 0.2);
    sfx.gain.setTargetAtTime(vol.sfx * 0.6, ctx.currentTime, 0.05);
  }
}
function mood(s2, n) {
  season2 = s2;
  night = n;
}
function note(f, t2, len, g2, type, out, a = 0.01) {
  const o = ctx.createOscillator(), e = ctx.createGain(), l = ctx.createBiquadFilter();
  l.type = "lowpass";
  l.frequency.value = f * 4 + 300;
  o.type = type;
  o.frequency.value = f;
  e.gain.setValueAtTime(0, t2);
  e.gain.linearRampToValueAtTime(g2, t2 + a);
  e.gain.exponentialRampToValueAtTime(8e-4, t2 + len);
  o.connect(l).connect(e).connect(out);
  o.start(t2);
  o.stop(t2 + len + 0.05);
}
var hz = (n) => 196 * 2 ** (n / 12);
function tick() {
  if (!vol.music || document.hidden) return;
  const t2 = ctx.currentTime + 0.05, s2 = SCALE[season2], bar2 = Math.floor(step2 / 16), root = [0, -5, -3, -7][bar2 % 4];
  if (step2 % 16 === 0) for (const n of [0, 7]) note(hz(root + n - 12), t2, 7, 0.09, "triangle", music, 1.4);
  if (Math.random() < (night > 0.5 ? 0.24 : 0.42) && step2 % 2 === 0) {
    const n = s2[Math.random() * 5 | 0] + (Math.random() < 0.4 ? 12 : 0);
    note(hz(root / 1 + n), t2 + Math.random() * 0.03, 2.2, 0.11, "triangle", music);
    if (Math.random() < 0.3) note(hz(root + n + 12), t2 + 0.21, 1.5, 0.05, "sine", music);
  }
  step2++;
}
function play(k) {
  if (!on || !vol.sfx) return;
  const t2 = ctx.currentTime, n = (f, d, l, g2, w = "triangle") => note(f, t2 + d, l, g2, w, sfx);
  ({ place() {
    n(150, 0, 0.16, 0.5);
    n(95, 0.03, 0.2, 0.4);
  }, built() {
    n(523, 0, 0.35, 0.16);
    n(784, 0.08, 0.4, 0.13);
  }, click() {
    n(420, 0, 0.05, 0.12);
  }, bad() {
    n(170, 0, 0.18, 0.25, "square");
  }, road() {
    n(230 + Math.random() * 60, 0, 0.07, 0.2);
  }, raze() {
    n(120, 0, 0.3, 0.4, "sawtooth");
  }, tech() {
    [523, 659, 784, 1047].forEach((f, i) => n(f, i * 0.09, 0.7, 0.16));
  }, goal() {
    [392, 523, 659].forEach((f, i) => n(f, i * 0.1, 0.6, 0.18));
  }, era() {
    [262, 392, 523, 659, 784, 1047].forEach((f, i) => n(f, i * 0.14, 1.5, 0.2));
  }, thunder() {
    n(58, 0, 1.6, 0.5, "sawtooth");
    n(41, 0.12, 2.2, 0.5, "sawtooth");
  }, event() {
    n(659, 0, 0.8, 0.15);
    n(494, 0.16, 0.9, 0.13);
  } }[k] || (() => {
  }))();
}

// ../kindlemark-site-full/src/touch.js
function touch(app2, IDLE2) {
  const c = document.querySelector("#world"), bar2 = document.createElement("div");
  bar2.id = "hand";
  bar2.hidden = true;
  document.body.append(bar2);
  const pts = /* @__PURE__ */ new Map();
  let pinch = null, one = null, on2 = false, more2 = false;
  const enable = () => {
    if (on2) return;
    on2 = true;
    document.body.classList.add("touch");
    app2.touch = true;
    app2.ui.render();
  };
  if (matchMedia("(pointer: coarse)").matches) {
    on2 = true;
    document.body.classList.add("touch");
    app2.touch = true;
  }
  const placing = () => app2.mode.k === "build" || app2.mode.k === "move";
  // the card under the map while you place, draw or remove. It says what the pointer tip says on a PC
  app2.hand = () => {
    const m = app2.mode;
    if (!on2 || m.k === "none") {
      bar2.hidden = true;
      more2 = false;
      return;
    }
    bar2.hidden = false;
    const place = placing(), g2 = app2.g, ui = app2.ui, d = place && data_exports.BUILDINGS[m.type];
    let h;
    if (place) {
      const cost = m.k === "build" && Object.keys(d.cost).length ? ui.cost(d.cost) : "", turn = d.w !== d.h;
      h = `<div class="what"><b>${m.k === "move" ? "Move " : ""}${esc(d.name)}</b>${cost}${m.k === "build" && !d.unique ? '<button data-h="info" class="q" aria-label="What it does">?</button>' : ""}</div><div class="tip2">${app2.note || (d.desc && m.k === "build" ? `<span class="mute">${esc(d.desc)}</span>` : '<span class="mute">Drag anywhere to move it.</span>')}</div>${more2 ? `<div class="more">${ui.tip(`b:${m.type}`)}</div>` : ""}<div class="go2"><button data-h="done">Cancel</button>${turn ? '<button data-h="turn">Turn</button>' : ""}${m.k === "build" && !d.unique ? `<button data-h="more" ${app2.good ? "" : "disabled"}>Place more</button>` : ""}<button class="go" data-h="place" ${app2.good ? "" : "disabled"}>${m.k === "move" ? "Move here" : app2.good === "plan" ? "Plan it" : "Place"}</button></div>`;
    } else {
      const t2 = m.k === "road" ? `${m.lvl === 2 ? "Paved road" : "Path"}: one finger draws, two move the map` : m.k === "raze" ? "Tap or drag over what should go. All of it is refunded." : m.k === "assign" ? "Tap a workplace" : app2.note || "One finger works here, two move the map";
      h = `<div class="tip2">${t2}</div><div class="go2">${m.k === "road" || m.k === "raze" ? '<button data-h="undo">Undo</button>' : ""}<button class="go" data-h="done">Done</button></div>`;
    }
    if (bar2.dataset.k !== h) {
      bar2.dataset.k = h;
      bar2.innerHTML = h;
    }
  };
  bar2.addEventListener("click", (e) => {
    const b = e.target.closest("[data-h]"), h = b?.dataset.h;
    if (!h || b.disabled) return;
    if (h === "done") app2.setMode(IDLE2);
    else if (h === "undo") app2.do("undo");
    else if (h === "info") more2 = !more2;
    else if (h === "turn") {
      app2.rot = (app2.rot + 1) % 4;
      app2.hover();
    } else {
      const m = app2.mode, n = app2.g.buildings.length + app2.g.plans.length;
      app2.painting = h === "more";
      app2.act(h === "more");
      app2.painting = 0;
      if (h === "more" && app2.g.buildings.length + app2.g.plans.length > n) beside2(m);
    }
    app2.hand();
  });
  // after "Place more", step the outline to the nearest free spot next door
  const beside2 = (m) => {
    const g2 = app2.g, [w, h] = g2.size(data_exports.BUILDINGS[m.type], app2.rot), s2 = 32 * app2.view.z / app2.view.dpr;
    for (let k = 1; k < 4; k++) for (const [dx, dy] of [[w * k, 0], [0, h * k], [-w * k, 0], [0, -h * k]]) if (!g2.canPlace(m.type, m.x + dx, m.y + dy, app2.rot) && !g2.planAt(m.x + dx, m.y + dy, w, h)) {
      nudge(dx * s2, dy * s2);
      return;
    }
  };
  // move the outline by screen pixels; near the edge the map moves instead
  const nudge = (dx, dy) => {
    const M2 = app2.mouse, low = bar2.hidden ? innerHeight : bar2.getBoundingClientRect().top, x = M2.x + dx, y = M2.y + dy, X = Math.max(50, Math.min(innerWidth - 50, x)), Y = Math.max(110, Math.min(low - 40, y));
    M2.x = X;
    M2.y = Y;
    if (x !== X || y !== Y) app2.view.pan(X - x, Y - y);
    app2.hover();
  };
  const mid = () => {
    const [a, b] = [...pts.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) };
  };
  const stop = (e) => {
    e.stopImmediatePropagation();
    e.preventDefault();
  };
  c.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") return;
    enable();
    stop(e);
    try {
      c.setPointerCapture(e.pointerId);
    } catch {
    }
    document.activeElement?.blur?.();
    app2.view.held = 1;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size === 2) {
      pinch = mid();
      one = null;
      app2.lastT = null;
      return;
    }
    if (pts.size > 2) return;
    const k = app2.mode.k, paint = k === "road" || k === "raze" || k === "ext" && app2.paints();
    one = { x: e.clientX, y: e.clientY, moved: 0, paint, t: performance.now() };
    if (placing()) return;
    app2.mouse.x = e.clientX;
    app2.mouse.y = e.clientY;
    if (paint) {
      app2.lastT = null;
      app2.paid = 0;
      app2.razed = 0;
    } else if (k !== "none") app2.hover();
  }, true);
  c.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") return;
    stop(e);
    const p = pts.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    if (pinch && pts.size >= 2) {
      const m = mid();
      app2.view.pan(m.x - pinch.x, m.y - pinch.y);
      pinch.x = m.x;
      pinch.y = m.y;
      const r = m.d / pinch.d;
      if (r > 1.22 || r < 0.82) {
        app2.view.zoom(r > 1 ? 0.8 : 1.25, m.x, m.y);
        pinch.d = m.d;
      }
      if (placing()) app2.hover();
      return;
    }
    if (!one) return;
    one.moved += Math.abs(dx) + Math.abs(dy);
    // the outline follows the finger's movement, not its position, so your hand never hides it
    if (placing()) {
      if (one.moved > 8) nudge(dx, dy);
      return;
    }
    app2.mouse.x = e.clientX;
    app2.mouse.y = e.clientY;
    if (one.paint) {
      if (one.moved > 6) app2.paintTile();
      app2.hover();
    } else if (one.moved > 8) app2.view.pan(dx, dy);
  }, true);
  const up = (e) => {
    if (e.pointerType === "mouse") return;
    stop(e);
    pts.delete(e.pointerId);
    if (!pts.size) app2.view.held = 0;
    if (pinch) {
      if (pts.size < 2) pinch = null;
      one = null;
      app2.lastT = null;
      return;
    }
    const o = one;
    one = null;
    if (!o || e.type === "pointercancel") return;
    if (o.paint) {
      if (o.moved <= 6) {
        app2.lastT = null;
        app2.paintTile();
      }
      app2.lastT = null;
      app2.view.tile(0, 0, false);
      return;
    }
    if (o.moved > 10) return;
    if (placing()) {
      nudge(o.x - app2.mouse.x, o.y - app2.mouse.y);
      return;
    }
    // with a sheet open, a tap on the map puts it away
    if (app2.ui.sheet) return app2.ui.setSheet(null);
    app2.act(false);
  };
  c.addEventListener("pointerup", up, true);
  c.addEventListener("pointercancel", up, true);
  for (const t2 of ["gesturestart", "gesturechange", "dblclick"]) document.addEventListener(t2, (e) => e.preventDefault(), { passive: false });
}

// ../kindlemark-site-full/src/cityidle.js
init_data();
init_sim();
var { BUILDINGS: B5, TECHS: TECHS5, MAP: N9, GOODS: GOODS5 } = data_exports;
var Reader = class _Reader {
  constructor(bytes) {
    this.b = bytes;
    this.v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    this.o = 0;
  }
  need(n) {
    if (n < 0 || this.o + n > this.b.length) throw new Error("This City Idle save is cut short. Copy all of it and try again.");
  }
  u8() {
    this.need(1);
    return this.b[this.o++];
  }
  u16() {
    this.need(2);
    const n = this.v.getUint16(this.o);
    this.o += 2;
    return n;
  }
  u32() {
    this.need(4);
    const n = this.v.getUint32(this.o);
    this.o += 4;
    return n;
  }
  f64() {
    this.need(8);
    const n = this.v.getFloat64(this.o);
    this.o += 8;
    return n;
  }
  block() {
    const n = this.u32();
    this.need(n);
    const r = new _Reader(this.b.subarray(this.o, this.o + n));
    this.o += n;
    return r;
  }
  left() {
    return this.b.length - this.o;
  }
};
var COMP = { townHouse: 4, woodcutter: 5, bakery: 6, stoneMill: 7, tavern: 8, constructionMarket: 9, hut: 10, shelter: 11, wheatFarm: 14, brickMaker: 16, clayProducer: 17, foodMarket: 20, stoneQuarry: 21, sawMill: 22, taylor: 23, weavingHut: 24, sheepFarm: 25, goodsMarket: 27, marketStorage: 28, brewery: 29, maltHouse: 30, barleyFarm: 31, hopsFarm: 32, horseFarm: 35, wheelMaker: 37, wheelBarrowMaker: 38, toolMarket: 39, coalBurner: 40, generator: 41, battery: 42, stoneToolMaker: 44, freeThinkerRange: 45, constructionCompany: 46, transportCompany: 49, fishingHarbor: 50, paperMaker: 54, coolingTower: 55, cafe: 57, waterWorkerHut: 59, fishery: 62, berryPicker: 63, greatFire: 65, woodToolMaker: 67, cowFarm: 68, shipyard: 70, ironMine: 71, coffeeRoaster: 72, steelFurnace: 73, horseWagonMaker: 74, wheelbarrowGarage: 75, steelToolmaker: 76, harbour: 77, campus: 78, campusFieldStudy: 79, coalMine: 80, bronzeSmelter: 81, bronzeToolMaker: 82, pottery: 83, barrelMaker: 85, stables: 88, smallBoatMaker: 89, library: 90, clayTabletMaker: 91, memoryStone: 93, furnitureMaker: 94, bigHut: 95, copperMine: 97, tinMine: 98, miningOffice: 99, horseMill: 100, expansionOffice: 101, sugarCaneFarm: 105, sugarRefinery: 106, chocolateFactory: 107, cocoaFarm: 108, managerOffice: 109, university: 111, chipper: 112, sandMine: 113, glassMaker: 115, townHouse2: 116, granary: 118, waterPumpingStation: 119, pipeFactory: 120, coffeePlantation: 135, horseWagonGarage: 136, transformer: 138 };
var NAME = Object.fromEntries(Object.entries(COMP).map(([k, v]) => [v, k]));
var SITE = 2;
var CROSSING = 137;
var ROADS = /* @__PURE__ */ new Set([3, 12, 133]);
var RESEARCH = { 1: "woodCrafting", 2: "mathematics", 3: "stoneWorking", 4: "masonry", 5: "wheel", 6: "writing", 7: "trade", 8: "pottery", 9: "foraging", 10: "farming", 11: "animalHusbandry", 12: "horsebackRiding", 13: "clothing", 14: "beer", 15: "fishing", 16: "floatingDevices", 18: "plots", 19: "woodCrafting2", 20: "deepSeaFishing", 21: "astronomy", 22: "library", 23: "construction", 24: "bronzeWorking", 25: "coalMining", 26: "animalWelfare", 27: "horseMill", 28: "protoWriting", 29: "colonization", 30: "management", 31: "caravel", 32: "schooner", 33: "archimedesScrew", 34: "university", 35: "glass", 36: "steel", 37: "beerPipe", 38: "road3", 39: "coffee", 40: "horseWagons", 41: "tradeGraph", 42: "electricity" };
function components(r) {
  const asMap = r.u8() === 1, pos = r.block(), ids2 = r.block(), at3 = [];
  if (asMap) {
    const w = pos.u8(), n = pos.u16();
    let byte = 0;
    for (let i = 0; i < n; i++) {
      if (i % 8 === 0) byte = pos.u8();
      if (byte & 128 >> i % 8) at3.push([i % w, Math.floor(i / w)]);
    }
  } else {
    const n = pos.u16();
    for (let i = 0; i < n; i++) at3.push([pos.u8(), pos.u8()]);
  }
  return at3.map(([x, y]) => {
    let id = ids2.u8(), site2 = false;
    if (id === SITE) {
      id = ids2.u8();
      site2 = true;
    } else if (id === CROSSING) {
      ids2.u8();
      ids2.u8();
    }
    return { id, x, y, site: site2 };
  });
}
async function bytesOf(save) {
  const s2 = atob(save.data), b = Uint8Array.from(s2, (c) => c.charCodeAt(0));
  if (save.meta?.saveFormat !== 1) return b;
  return new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
}
async function readSave(input) {
  let s2 = input;
  if (typeof s2 === "string") {
    s2 = s2.trim();
    if (s2.startsWith("{")) s2 = JSON.parse(s2);
    else s2 = { data: s2 };
  }
  if (s2?.code === 0 && s2.data) s2 = s2.data;
  if (!s2 || typeof s2.data !== "string" || !s2.data) throw new Error("That does not look like a City Idle save.");
  let r;
  try {
    r = new Reader(await bytesOf(s2));
  } catch {
    throw new Error("That does not look like a City Idle save.");
  }
  const version = r.u16();
  if (version < 14 || version > 40) throw new Error(`This City Idle save uses format ${version}, which the importer does not know.`);
  r.u32();
  if (version < 26) {
    r.f64();
    r.f64();
  }
  r.block();
  const rs = r.block(), research = [];
  while (rs.left()) {
    const n = RESEARCH[rs.u8()];
    if (n) research.push(n);
  }
  r.block();
  const ticks = r.block().f64();
  r.block();
  const buildings2 = [], maps = r.u8();
  let pop = 0, roads = 0;
  for (let i = 0; i < maps; i++) {
    const map = r.u8(), f = r.block();
    if (f.u8() !== 1) continue;
    f.block();
    f.block();
    const c = f.block(), ground2 = components(c.block());
    f.block();
    f.block();
    const p = f.block();
    pop += p.left() >= 4 ? p.u32() : 0;
    for (const q of ground2) {
      if (ROADS.has(q.id)) roads++;
      else if (NAME[q.id]) buildings2.push({ type: NAME[q.id], x: q.x, y: q.y, site: q.site, map });
    }
  }
  return { version, ticks, pop, research, buildings: buildings2, roads, maps };
}
var TO = { shelter: "tent", hut: "tent", bigHut: "cottage", townHouse: "townhouse", townHouse2: "apartment", berryPicker: "forager", waterWorkerHut: "waterpost", waterPumpingStation: "well", fishery: "fishery", fishingHarbor: "fishery", woodcutter: "woodcutter", stoneQuarry: "quarry", sandMine: "quarry", clayProducer: "claypit", wheatFarm: "farm", barleyFarm: "farm", hopsFarm: "farm", bakery: "bakery", sheepFarm: "pasture", cowFarm: "pasture", horseFarm: "pasture", weavingHut: "weaver", taylor: "weaver", brewery: "brewery", tavern: "bathhouse", cafe: "bathhouse", pottery: "potter", brickMaker: "brickworks", clayTabletMaker: "storycircle", memoryStone: "storycircle", freeThinkerRange: "storycircle", campusFieldStudy: "storycircle", campus: "school", library: "library", university: "university", woodToolMaker: "toolmaker", stoneToolMaker: "toolmaker", bronzeToolMaker: "bronzesmith", steelToolmaker: "ironsmith", steelFurnace: "ironworks", sawMill: "sawmill", furnitureMaker: "sawmill", paperMaker: "papermill", chipper: "papermill", coalBurner: "charcoal", copperMine: "coppermine", tinMine: "tinmine", ironMine: "ironmine", coalMine: "coalmine", bronzeSmelter: "smelter", glassMaker: "glassworks", foodMarket: "market", goodsMarket: "market", constructionMarket: "storehouse", toolMarket: "storehouse", granary: "storehouse", marketStorage: "storehouse", transportCompany: "storehouse", harbour: "harbour", expansionOffice: "harbour", generator: "powerhouse" };
var LEARN = { stoneWorking: ["stonework", "stonetools"], masonry: ["brickmaking"], wheel: ["paths", "baskets"], writing: ["papermaking"], trade: ["trade"], pottery: ["pottery"], foraging: ["bushcraft"], farming: ["farming", "baking"], animalHusbandry: ["husbandry"], clothing: ["weaving"], beer: ["brewing"], fishing: ["fishing"], floatingDevices: ["seafaring"], woodCrafting2: ["carpentry"], library: ["libraries"], construction: ["cottages"], bronzeWorking: ["bronzetools"], coalMining: ["charcoal"], colonization: ["seafaring"], management: ["council"], caravel: ["navigation"], schooner: ["navigation"], archimedesScrew: ["irrigation"], university: ["universities"], glass: ["glass"], steel: ["irontools"], road3: ["paving"], horseWagons: ["wheels"], electricity: ["boilers"], tradeGraph: ["trade"], animalWelfare: ["almanac"], horsebackRiding: ["baskets"] };
var MAXB = 150;
var WORDS = (s2) => s2.replace(/([A-Z0-9]+)/g, " $1").toLowerCase();
function convert(save, o = {}) {
  const g2 = new Game({ seed: o.seed, land: o.land || "valley", name: o.name || "My old city", legacy: o.legacy });
  g2.quiet = true;
  g2.quietLog = [];
  const learn = (id) => {
    if (g2.done[id] || !TECHS5[id]) return;
    for (const r of TECHS5[id].req) learn(r);
    g2.done[id] = 1;
    if (TECHS5[id].age) g2.era = Math.max(g2.era, TECHS5[id].age);
  };
  for (const r of save.research) for (const t2 of LEARN[r] || []) learn(t2);
  const want = {}, unmatched = {};
  let cx = 0, cy = 0;
  const home = save.buildings.find((b) => b.type === "greatFire");
  const list = save.buildings.filter((b) => b.map === (home?.map ?? save.buildings[0]?.map));
  for (const b of list) {
    cx += b.x / list.length;
    cy += b.y / list.length;
  }
  if (home) {
    cx = home.x;
    cy = home.y;
  }
  for (const b of save.buildings) {
    const t2 = TO[b.type];
    if (!t2) {
      if (b.type !== "greatFire") unmatched[b.type] = (unmatched[b.type] || 0) + 1;
      continue;
    }
    (want[t2] ||= []).push(b);
    const via = Object.keys(TECHS5).find((k2) => TECHS5[k2].unlock?.includes(t2));
    if (via) learn(via);
  }
  if (Object.keys(want).length > 6) {
    learn("paths");
    learn("storage");
  }
  g2.unlockCache = null;
  g2.computeMods();
  g2.peakPop = Math.max(save.pop, ...Object.keys(g2.done).map((k2) => TECHS5[k2].pop || 0));
  const total = Object.values(want).reduce((s2, l) => s2 + l.length, 0), k = Math.min(1, MAXB / Math.max(1, total)), made = {};
  g2.place("hearth", N9 / 2 - 1, N9 / 2 - 1, 0, true);
  g2.buildings[0].n = Math.min(8, save.pop || 6);
  const reach = Math.max(12, ...list.map((b) => Math.hypot(b.x - cx, b.y - cy))), scale = Math.min(1, 22 / reach);
  const spot = (t2, wx, wy, far) => {
    let best2 = null, bs = -1e9;
    const d = B5[t2];
    for (let y = 2; y < N9 - 4; y++) for (let x = 2; x < N9 - 4; x++) {
      const away = Math.hypot(x - wx, y - wy), c = Math.hypot(x - N9 / 2, y - N9 / 2);
      if (away > far || c > (g2.unlocked("storehouse") ? 28 : 11) || !d.site && (x + y) % 2) continue;
      if (g2.canPlace(t2, x, y)) continue;
      let s2 = -away * 0.12 - c * 0.03;
      if (d.site) s2 += g2.siteYield(t2, x, y) * 5;
      else for (let j = -1; j <= d.h; j++) for (let i = -1; i <= d.w; i++) if ([3, 5, 10].includes(g2.terrain[(y + j) * N9 + x + i])) s2 -= 0.12;
      if (s2 > bs) {
        bs = s2;
        best2 = [x, y];
      }
    }
    return best2;
  };
  const put = (t2, wx, wy) => {
    const p = spot(t2, wx, wy, 14) || spot(t2, N9 / 2, N9 / 2, 28);
    if (!p) return false;
    const { b, err } = g2.place(t2, ...p, 0, true);
    if (err) return false;
    b.build = 0;
    made[t2] = (made[t2] || 0) + 1;
    return true;
  };
  const order2 = ["storehouse", "market", "coppermine", "tinmine", "ironmine", "coalmine", "claypit", "quarry", "waterpost", "well", "harbour", "fishery", "farm", "pasture", "woodcutter", "forager"], types = [...order2.filter((t2) => want[t2]), ...Object.keys(want).filter((t2) => !order2.includes(t2))];
  for (const t2 of types) {
    if (B5[t2].unique) continue;
    const n = Math.max(1, Math.round(want[t2].length * k));
    for (let i = 0; i < n; i++) {
      const b = want[t2][Math.floor(i * want[t2].length / n)];
      put(t2, N9 / 2 + (b.x - cx) * scale, N9 / 2 + (b.y - cy) * scale);
    }
  }
  const extra = {};
  const add = (t2) => {
    if (!g2.unlocked(t2) || !put(t2, N9 / 2, N9 / 2)) return false;
    extra[t2] = (extra[t2] || 0) + 1;
    return true;
  }, beds = () => g2.buildings.reduce((s2, b) => s2 + (B5[b.type].house?.cap || 0), 0), jobs = g2.buildings.reduce((s2, b) => s2 + (B5[b.type].workers || 0), 0), target = Math.min(save.pop || 6, 400, Math.max(24, Math.round(jobs * 1.7)));
  for (let i = 0; i < 30 && beds() < target; i++) if (!add("tent")) break;
  let left2 = Math.min(target, beds()) - g2.buildings[0].n;
  for (const b of g2.buildings) {
    const h = B5[b.type].house;
    if (!h || b.type === "hearth") continue;
    b.n = Math.max(0, Math.min(h.cap, left2));
    left2 -= b.n;
    b.s = { water: h.cap, berries: h.cap * 0.6 };
    for (const q of h.needs) {
      b.s[q] = h.cap * 0.3;
      b.sat[q] = 1;
    }
  }
  const pop = g2.buildings.reduce((s2, b) => s2 + b.n, 0);
  const flow = (goods) => g2.buildings.reduce((s2, b) => {
    const d = B5[b.type];
    for (const q of goods) if (d.out?.[q]) s2 += d.out[q] * 60 / d.cycle * (b.site ?? 1) * 0.85;
    return s2;
  }, 0), eat2 = pop * 60 / 45;
  for (let i = 0; i < 14 && flow(["water"]) < eat2 * 1.3; i++) if (!(add("waterpost") || add("well"))) break;
  for (let i = 0; i < 24 && flow(["berries", "fish", "bread", "meat"]) < eat2 * 1.3; i++) if (!(i % 3 === 2 && add("fishery") || add("forager"))) break;
  if (g2.unlocked("storehouse")) {
    const stores = () => g2.buildings.filter((b) => B5[b.type].store && !B5[b.type].chart), near = (b, r) => stores().some((q) => q !== b && Math.hypot(q.x - b.x, q.y - b.y) <= r && g2.path(q, b));
    for (const b of [...g2.buildings]) if ((B5[b.type].house && b.n || B5[b.type].out) && !near(b, 9) && stores().length < 16 && put("storehouse", b.x, b.y)) extra.storehouse = (extra.storehouse || 0) + 1;
  }
  const known = /* @__PURE__ */ new Set(["wood", "stone", "water", "berries"]);
  for (const t2 in B5) if (g2.unlocked(t2)) for (const q in B5[t2].out || {}) known.add(q);
  const stock = {};
  for (const q of known) stock[q] = Math.round(GOODS5[q].cat === "tool" ? 12 : 50 + pop * (GOODS5[q].cat === "food" ? 1.2 : 0.5));
  {
    const st = g2.buildings.filter((b) => B5[b.type].store && !B5[b.type].chart);
    for (const q in stock) {
      const l = st.filter((b) => g2.accepts(b, q));
      for (const b of l) b.s[q] = Math.min(g2.cap(b, q), (b.s[q] || 0) + Math.ceil(stock[q] / l.length));
    }
  }
  g2.coins = 60 + pop * 4;
  if (g2.done.paths) {
    const hub = g2.buildings[0];
    for (const b of g2.buildings.filter((q) => B5[q.type].store && q !== hub)) {
      const p = g2.path(hub, b);
      if (p && p.tiles.length < 30) {
        for (const t2 of p.tiles) if (!g2.occ[t2] && g2.terrain[t2] !== 0 && !SOLID.has(g2.terrain[t2])) g2.road[t2] = 1;
      }
    }
  }
  g2.undoStack = [];
  g2.touch();
  g2.sites_();
  g2.tickN = 1;
  g2.second();
  for (const q of GOALS) {
    const p = g2.goalProgress(q);
    if (p && p[0] >= p[1]) g2.goalsDone[q.id] = 1;
  }
  if (g2.era) for (const id of ["paths", "up", "pop20"]) g2.goalsDone[id] = 1;
  g2.kpTotal = 1;
  g2.quiet = false;
  g2.quietLog = null;
  g2.autoResearch();
  return { game: g2, report: { from: save, made, extra, pop, fewer: pop < save.pop, unmatched: Object.entries(unmatched).map(([t2, n]) => `${n} ${WORDS(t2)}`), scaled: k < 1, techs: Object.keys(g2.done).length } };
}

// ../kindlemark-site-full/src/main.js
init_ext();
var { MAP: N11, T: T7, TICK: TICK5, BUILDINGS: B7 } = data_exports;
var $2 = (s2) => document.querySelector(s2);
var Q = new URLSearchParams(location.search);
var SLOTS = ["city-1", "city-2", "city-3"];
var IDLE = { k: "none" };
var App = class {
  constructor() {
    this.extOff = JSON.parse(localStorage.getItem("km-extoff") || "{}");
    this.opts = { music: 0.35, sfx: 0.5, cycle: true, weather: true, events: true, autoResearch: true, shadows: true, sharp: true, ...JSON.parse(localStorage.getItem("km-opts") || "{}") };
    this.speed = 1;
    this.last = 1;
    this.mode = IDLE;
    this.rot = 0;
    this.sel = null;
    this.view_ = "";
    this.acc = 0;
    this.slot = localStorage.getItem("km-slot") || SLOTS[0];
    this.slots = SLOTS.map((id) => ({ id }));
    this.keys = /* @__PURE__ */ new Set();
    this.mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  }
  async boot() {
    this.g = new Game({});
    this.ui = new UI(this);
    this.view = new View($2("#world"));
    this.ui.icons = renderIcons(Object.keys(B7), GOOD_IDS);
    this.applyOpts();
    await store.init();
    store.onstate = () => this.ui.render();
    touch(this, IDLE);
    for (const s2 of this.slots) s2.meta = this.meta(await store.load(s2.id));
    if (Q.has("gallery")) return this.gallery();
    if (Q.has("demo")) return this.demo();
    const t2 = await store.load(this.slot);
    let ok = false;
    if (t2) try {
      this.adopt(Game.load(t2));
      ok = true;
    } catch (e) {
      console.error("load failed", e);
      this.badSave = t2;
      this.ui.toast("This save could not be read. Your file is untouched; pick another slot or a backup.", "bad");
    }
    if (ok) {
      const gone = (Date.now() - (JSON.parse(t2).savedAt || Date.now())) / 1e3;
      this.start();
      if (gone > 60 && this.g.buildings.length) this.away(gone);
    } else {
      this.adopt(new Game({}), true);
      this.start();
      this.ui.open("new");
    }
  }
  meta(t2) {
    try {
      const o = JSON.parse(t2);
      return o && { name: o.name, era: o.era, pop: o.pop || 0 };
    } catch {
      return null;
    }
  }
  adopt(g2, blank) {
    this.g = g2;
    this.hasCity = !blank;
    g2.pace = this.speed;
    Object.assign(g2.options, { events: this.opts.events, autoResearch: this.opts.autoResearch });
    g2.on((t2, d) => this.hear(t2, d));
    this.sel = null;
    this.mode = IDLE;
    this.view.setGame(g2);
    this.view.mark(null);
    this.view.ghost(null);
    this.setView(this.view_);
    if (!g2.buildings.length && !blank) this.setMode({ k: "build", type: "hearth" });
    this.ui.render();
  }
  start() {
    $2("#boot").classList.add("off");
    this.t = performance.now();
    if (!this.running) {
      this.running = 1;
      requestAnimationFrame((t2) => this.frame(t2));
      setInterval(() => {
        if (document.hidden && window.desk) this.sim((performance.now() - this.t) / 1e3, 60);
      }, 250);
      setInterval(() => this.save(), 2e4);
      setInterval(() => this.ui.render(), 250);
      this.input();
    }
  }
  save() {
    if (!this.g.buildings.length || this.g.quiet || Q.has("demo") || Q.has("gallery")) return;
    const o = this.g.toJSON();
    o.savedAt = Date.now();
    const ok = store.save(this.slot, JSON.stringify(o));
    if (!ok && !this.warned) {
      this.warned = 1;
      this.ui.toast("Saving failed. Export your save from the menu to be safe.", "bad");
    }
    this.slots.find((s2) => s2.id === this.slot).meta = { name: o.name, era: o.era, pop: o.pop || 0 };
  }
  hear(t2, d) {
    const v = this.view, g2 = this.g;
    if (t2 === "say") this.ui.toast(d.text, d.kind);
    if (t2 === "place") {
      v.addB(d);
      v.buildTrees();
      v.paint();
    }
    if (t2 === "remove") {
      v.dropB(d.id);
      if (this.sel === d) this.select(null);
    }
    if (t2 === "move") {
      v.addB(d);
      v.buildTrees();
    }
    if (t2 === "road") v.buildTrees();
    if (t2 === "plan" && !g2.quiet) this.ui.render();
    v.ext("on", t2, d);
    if (t2 === "retype") v.addB(d);
    if (t2 === "built") {
      v.bump(d.id);
      if (!g2.quiet) play("built");
    }
    if (t2 === "up") {
      v.bump(d.id);
      play("built");
    }
    if (t2 === "stage") v.bump(d.id);
    if (g2.quiet) {
      if (t2 === "won") v.fly(true);
      return;
    }
    if (t2 === "tech") play("tech");
    if (t2 === "goal") play("goal");
    if (t2 === "era") play("era");
    if (t2 === "event") play("event");
    if (t2 === "won") {
      v.fly();
      v.focus(d);
      play("era");
      setTimeout(() => this.ui.open("ending", { title: "The Skylantern is flying", text: `It took ${span(g2.time)} from one fire to this. The ember is above the clouds now, and it is still climbing. Study the Age of Stars to follow it.` }), 9e3);
    }
    if (t2 === "ended") this.ui.open("ending", { title: "The Second Hearth", text: `A small fire is burning on the moon, under a dome, with someone singing next to it. ${g2.peakPop} people at home can see the light. You have earned a larger share of embers for your next city.` });
  }
  /* ---------- time ---------- */
  frame(t2) {
    const dt = Math.min(0.1, Math.max(0, (t2 - this.t) / 1e3));
    this.t = t2;
    if (!this.busy) this.sim(dt, 14);
    this.camera(dt);
    this.owed = (this.owed || 0) + dt;
    if (document.hasFocus() || this.owed > 0.05) {
      this.view.frame(Math.min(0.1, this.owed), this.acc / TICK5);
      this.owed = 0;
    }
    mood(this.g.season(), this.view.night);
    requestAnimationFrame((x) => this.frame(x));
  }
  sim(dt, ms) {
    if (document.hidden) this.t = performance.now();
    if (this.busy) return;
    this.acc += Math.min(dt, 2) * this.speed;
    const end = performance.now() + ms;
    while (this.acc >= TICK5) {
      this.g.step();
      this.acc -= TICK5;
      if (performance.now() > end) {
        this.acc = 0;
        break;
      }
    }
  }
  setSpeed(s2) {
    if (s2) this.last = s2;
    this.speed = s2;
    this.g.pace = s2;
    this.ui.render();
  }
  away(secs) {
    const g2 = this.g;
    g2.startAway(secs);
    this.busy = true;
    if (secs < 600) {
      // a short break: no window, just a line about it
      const go2 = () => {
        if (this.g !== g2) {
          this.busy = false;
          return;
        }
        if (g2.runAway(12) < 1) return setTimeout(go2, 0);
        const r = g2.endAway();
        this.busy = false;
        this.view.treeV = -1;
        this.ui.toast(`Caught up ${span(r.gone)}.${r.pop > 0 ? ` +${r.pop} people.` : ""}`, "info");
        this.save();
      };
      return go2();
    }
    const m = { done: false, p: 0 };
    this.ui.open("away", m);
    const go = () => {
      m.p = g2.runAway(30);
      if (m.p >= 1 || this.stopAway) {
        this.stopAway = false;
        m.r = g2.endAway();
        m.done = true;
        this.busy = false;
        this.view.treeV = -1;
        this.ui.paintModal();
        this.save();
      } else {
        this.ui.paintModal();
        setTimeout(go, 0);
      }
    };
    setTimeout(go, 50);
  }
  /* ---------- modes ---------- */
  names(t2) {
    return B7[t2].name;
  }
  paints() {
    const e = EXTS.find((q) => q.id === this.mode.id);
    return !!e?.paint && this.mode.drag !== false;
  }
  setMode(m) {
    this.mode = m;
    if (m.k !== "none") this.ui.sheet = null;
    this.good = "";
    if (this.touch && (m.k === "build" || m.k === "move")) {
      const q = m.k === "move" && this.g.byId.get(m.id), p = q && this.view.px(q.x + q.w / 2, q.y + q.h / 2);
      this.mouse.x = innerWidth / 2;
      this.mouse.y = innerHeight * 0.42;
      this.view.settle();
      // a building you are moving starts where it stands
      if (p && p[0] > 30 && p[1] > 80 && p[0] < innerWidth - 30 && p[1] < innerHeight - 200) [this.mouse.x, this.mouse.y] = p;
      if (m.k === "build") this.offer(m.type);
    }
    this.view.ghost(null);
    this.view.tile(0, 0, false);
    if (m.k !== "none") this.select(null);
    if (m.k === "build" || m.k === "move") {
      this.landFor(m.type);
    } else this.setView(this.view_);
    this.hover();
    this.ui.render();
    this.hand?.();
  }
  // press a goal and it shows you where to begin
  aim(q) {
    const g2 = this.g, ui = this.ui;
    if (!q) return;
    ui.sheet = null;
    const shelf = (k) => {
      ui.point(k);
      ui.cat = B7[k].cat;
      this.setMode(IDLE);
      if (ui.phone) ui.setSheet("build");
      ui.render();
      setTimeout(() => $2("#bar .pulse")?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }), 60);
      setTimeout(() => ui.render(), 6100);
    }, study = (id) => {
      ui.point(id);
      ui.open("research");
    }, tech = (k) => Object.keys(data_exports.TECHS).find((t2) => data_exports.TECHS[t2].unlock?.includes(k)), build = (k) => {
      if (B7[k].house && k !== "tent" && k !== "hearth") {
        const from = g2.buildings.find((b) => B7[b.type].next === k);
        if (g2.unlocked(k) && from) {
          this.view.focus(from);
          return this.select(from);
        }
        return g2.unlocked(k) ? shelf("tent") : study(tech(k));
      }
      g2.unlocked(k) ? shelf(k) : study(tech(k));
    };
    if (q.has) return build(Object.keys(q.has)[0]);
    if (q.roads) {
      if (!g2.roadLevel()) return study("paths");
      ui.cat = "move";
      return this.setMode({ k: "road", lvl: 1 });
    }
    if (q.made) return ui.open("good", Object.keys(q.made)[0]);
    if (q.era) return study(Object.keys(data_exports.TECHS).find((k) => data_exports.TECHS[k].age === g2.era + 1));
    if (q.homes) return build(["tent", "cottage", "townhouse", "apartment"][q.homes.tier] || "tent");
    if (q.pop) return shelf("tent");
    if (q.level || q.spec) return ui.open("goods", "work");
    if (q.winter) return ui.open("good", "wood");
    if (q.edict) return g2.slots() ? ui.open("council") : study("council");
    if (q.trade) return g2.done.trade ? ui.open("trade") : study("trade");
    if (q.voyages) return g2.buildings.some((b) => B7[b.type].chart) ? ui.open("charts") : build("harbour");
    if (q.won) return build("skylantern");
    if (q.ended) return ui.open("charts");
    // an expansion's goal: the thing it names, or its own book
    const e = EXTS.find((x) => x.id === q.ext), words = q.text.toLowerCase(), k = e && Object.keys(e.content?.buildings || {}).find((id) => words.includes(B7[id].name.toLowerCase()));
    if (k) return build(k);
    if (e?.book && (!e.book.show || e.book.show(g2, g2.x[e.id]))) return ui.open(e.id);
    const t2 = e && Object.keys(e.content?.techs || {}).find((id) => !g2.done[id]);
    if (t2) return study(t2);
    const own2 = e && Object.keys(e.content?.buildings || {}).find((id) => g2.unlocked(id));
    if (own2) shelf(own2);
  }
  // on a touch screen the outline starts on the best free spot in sight, not on top of whatever is in the middle
  offer(type) {
    const g2 = this.g, d = B7[type], [w, h] = g2.size(d, this.rot), [, , mx, my] = this.view.at(this.mouse.x, this.mouse.y);
    let best2 = null, bs = -1e9;
    for (let y = Math.floor(my) - 14; y < my + 14; y++) for (let x = Math.floor(mx) - 18; x < mx + 18; x++) {
      const [px, py] = this.view.px(x + w / 2, y + h / 2);
      if (px < 60 || py < 130 || px > innerWidth - 60 || py > innerHeight - 230 || g2.canPlace(type, x, y, this.rot)) continue;
      const sc = (d.site ? Math.min(1, g2.siteYield(type, x, y, this.rot)) * 14 : 0) - Math.hypot(x + w / 2 - mx, y + h / 2 - my);
      if (sc > bs) {
        bs = sc;
        best2 = [px, py];
      }
    }
    if (!best2) {
      // nothing in sight: go and look at the nearest place that would do
      const hb = g2.buildings.find((b) => b.type === "hearth"), [cx, cy] = hb ? g2.center(hb) : [mx, my];
      for (let y = 1; y < N11 - 1; y++) for (let x = 1; x < N11 - 1; x++) {
        const far = Math.hypot(x + w / 2 - cx, y + h / 2 - cy);
        if (far > 26 || g2.canPlace(type, x, y, this.rot)) continue;
        const sc = (d.site ? Math.min(1, g2.siteYield(type, x, y, this.rot)) * 14 : 0) - far;
        if (sc > bs) {
          bs = sc;
          best2 = [x, y];
        }
      }
      if (!best2) return;
      this.view.focus({ x: best2[0], y: best2[1], w, h });
      this.view.pan(0, this.mouse.y - innerHeight / 2);
      best2 = this.view.px(best2[0] + w / 2, best2[1] + h / 2);
    }
    this.view.settle();
    [this.mouse.x, this.mouse.y] = best2;
  }
  select(b) {
    this.sel = b;
    this.view.mark(b);
    const r = b && (B7[b.type].carriers || B7[b.type].workers) ? this.g.range(b) : 0;
    this.view.ring(this.view.range, b ? b.x + b.w / 2 : 0, b ? b.y + b.h / 2 : 0, r);
    const a = b && (B7[b.type].aura?.r || B7[b.type].power?.r);
    this.view.ring(this.view.range2, b ? b.x + b.w / 2 : 0, b ? b.y + b.h / 2 : 0, a);
    $2("#side").scrollTop = 0;
    if (b) this.ui.sheet = null;
    this.ui.render();
    if (b && this.touch) this.clear(b);
  }
  // slide the map so the picked building is not under its own panel
  clear(b) {
    const r = $2("#side").getBoundingClientRect(), [x, y] = this.view.px(b.x + b.w / 2, b.y + b.h / 2), top = $2("#top").offsetHeight + 60;
    if (!r.width) return;
    if (r.left < 20 && r.width > innerWidth - 40) {
      if (y > r.top - 40) this.view.pan(0, (top + r.top) / 2 - y);
    } else if (x > r.left - 50 && y > r.top - 20 && y < r.bottom + 20) this.view.pan(r.left - 90 - x, 0);
  }
  try(err, okSound) {
    if (err && err !== "same") {
      this.ui.toast(err, "bad");
      play("bad");
      return false;
    }
    if (okSound && err !== "same") play(okSound);
    this.ui.render();
    return true;
  }
  landFor(type) {
    const s2 = B7[type].site;
    if (!s2) {
      this.setView(this.view_);
      return;
    }
    const g2 = this.g;
    this.view.overlay((i) => {
      const w = s2.t[g2.terrain[i]];
      return w ? [150, 255, 120, 30 + w * 85] : null;
    });
  }
  setView(k) {
    this.view_ = k;
    const g2 = this.g, heat = (f2) => [Math.round(255 * Math.min(1, 2 - 2 * f2)), Math.round(225 * Math.min(1, 2 * f2)), 70, 165], by = (fn) => {
      const m = /* @__PURE__ */ new Map();
      for (const b of g2.buildings) {
        const c = fn(b);
        if (c) m.set(b.id, c);
      }
      return (i) => m.get(g2.occ[i]);
    };
    let f = null;
    if (k === "eff") f = by((b) => B7[b.type].cycle && b.build <= 0 && heat(b.eff));
    if (k === "happy") f = by((b) => B7[b.type].house && b.n && heat(b.hap / 100));
    const disc = (l, c) => (i) => {
      const x = i % N11 + 0.5, y = Math.floor(i / N11) + 0.5;
      let n = 0;
      for (const [cx, cy, r] of l) if (Math.hypot(x - cx, y - cy) < r) n++;
      return n ? [...c, Math.min(170, 50 + n * 35)] : null;
    };
    if (k === "reach") f = disc(g2.buildings.filter((b) => B7[b.type].store && b.build <= 0).map((b) => [...g2.center(b), g2.range(b)]), [143, 211, 234]);
    if (k === "quiet") f = disc(g2.buildings.filter((b) => B7[b.type].noise).map((b) => [...g2.center(b), 5]), [255, 110, 80]);
    if (k === "land") {
      const C2 = { [T7.FERTILE]: [190, 230, 80], [T7.CLAY]: [235, 110, 70], [T7.COPPER]: [255, 150, 60], [T7.TIN]: [230, 245, 255], [T7.IRON]: [210, 60, 50], [T7.COAL]: [20, 20, 25] };
      f = (i) => C2[g2.terrain[i]] && [...C2[g2.terrain[i]], 175];
    }
    this.view.overlay(f);
  }
  /* ---------- pointer and keys ---------- */
  hover() {
    const m = this.mode, g2 = this.g, at3 = this.view.at(this.mouse.x, this.mouse.y), tip = $2("#tip");
    if (!at3 || this.ui.modal) return;
    if (m.k === "build" || m.k === "move") {
      const [w, h] = g2.size(B7[m.type], this.rot), x = Math.round(at3[2] - w / 2), y = Math.round(at3[3] - h / 2), err = g2.canPlace(m.type, x, y, this.rot, m.id || 0) || (m.k === "build" && !g2.canPay(B7[m.type].cost) ? "missing" : null);
      m.x = x;
      m.y = y;
      const d = B7[m.type];
      this.view.ghost(m.type, x, y, this.rot, !err || err === "missing", d.aura?.r || d.power?.r || (d.site ? d.site.r + Math.max(w, h) / 2 : d.store ? d.range : 0));
      let t2 = "";
      if (err === "missing") t2 = m.type === "hearth" ? "" : `Short of ${this.ui.cost(Object.fromEntries(g2.missing(d.cost)))}<br>Plan it here, and it starts when they come in.`;
      else if (err) t2 = `<span class="bad">${err}</span>`;
      else if (d.site) {
        const q = g2.siteYield(m.type, x, y, this.rot);
        t2 = `This spot: <b class="${q > 0.8 ? "good" : q > 0.5 ? "warn" : "bad"}">${Math.round(q * 100)}%</b>`;
      } else if (d.likes) {
        const n = g2.buildings.filter((b) => d.likes.includes(b.type) && Math.hypot(b.x + b.w / 2 - x - w / 2, b.y + b.h / 2 - y - h / 2) <= 5.5).length;
        if (n) t2 = `<span class="good">Good neighbours: +${Math.min(2, n) * 12}%</span>`;
      }
      if (!err && d.house) {
        const n = g2.buildings.filter((b) => B7[b.type].noise && Math.hypot(b.x - x, b.y - y) < 5).length;
        if (n) t2 = '<span class="warn">Noisy here</span>';
      }
      this.good = !err ? "ok" : err === "missing" ? "plan" : "";
      this.showTip(t2);
      this.hand?.();
    } else if (m.k === "road" || m.k === "raze") this.view.tile(at3[0], at3[1], true, m.k === "raze" ? 16747115 : 16765562);
    else if (m.k === "ext") {
      const e = EXTS.find((q) => q.id === m.id);
      this.view.tile(at3[0], at3[1], true, 16765562);
      this.showTip(e.hover?.(this, g2, g2.x[m.id], m, at3) || "");
    } else if (m.k === "assign") this.showTip(`Click a workplace for ${KEEPERS[m.id].name}`);
    else if (this.tipEl === "world") {
      tip.hidden = true;
      this.tipEl = null;
    }
  }
  showTip(h) {
    this.note = h;
    const t2 = $2("#tip");
    t2.classList.remove("pin");
    t2.hidden = !h;
    if (h) {
      t2.innerHTML = h;
      this.tipEl = "world";
      t2.style.left = Math.min(innerWidth - 310, this.mouse.x + 18) + "px";
      t2.style.top = Math.min(innerHeight - 70, this.mouse.y + 18) + "px";
    }
  }
  act(shift) {
    if (document.body.classList.contains("photo")) return document.body.classList.remove("photo");
    const m = this.mode, g2 = this.g, at3 = this.view.at(this.mouse.x, this.mouse.y);
    if (!at3) return;
    if (m.k === "build") {
      if (m.type !== "hearth" && !g2.canPay(B7[m.type].cost) && !g2.canPlace(m.type, m.x, m.y, this.rot)) {
        const e2 = g2.plan({ type: m.type, x: m.x, y: m.y, rot: this.rot });
        if (!this.try(e2, "place")) return;
        this.ui.markSeen(m.type);
        if (!shift && !this.painting) this.setMode(IDLE);
        this.ui.toast(`${B7[m.type].name} planned. It starts when the materials are in.`, "info");
        this.hover();
        return;
      }
      const r = g2.place(m.type, m.x, m.y, this.rot);
      if (r.err) return this.try(r.err);
      play(m.type === "hearth" ? "era" : "place");
      this.hasCity = true;
      this.ui.markSeen(m.type);
      if (!shift && !this.painting) this.setMode(IDLE);
      this.ui.render();
      this.hover();
      if (m.type === "hearth") this.save();
    } else if (m.k === "move") {
      if (this.try(g2.move(m.id, m.x, m.y, this.rot), "place")) {
        const b = g2.byId.get(m.id);
        this.setMode(IDLE);
        this.select(b);
      }
    } else if (m.k === "assign") {
      const b = this.view.pickB(this.mouse.x, this.mouse.y);
      if (b && B7[b.type].cycle) {
        g2.assignKeeper(m.id, b.id);
        this.setMode(IDLE);
        this.select(b);
        play("goal");
      } else this.ui.toast("Choose a building that people work in.", "bad");
    } else if (m.k === "ext") {
      const e = EXTS.find((q) => q.id === m.id);
      if (e.click) this.try(e.click(this, g2, g2.x[m.id], m, at3, this.view.pickB(this.mouse.x, this.mouse.y)), "place");
    } else if (m.k === "none" && !EXTS.some((e) => e.pick && !g2.off[e.id] && e.pick(this, g2, g2.x[e.id], at3))) {
      const b = this.view.pickB(this.mouse.x, this.mouse.y);
      if (!b && g2.planAt(at3[0], at3[1])) return this.ui.open("plans");
      this.select(b);
    }
  }
  paintTile() {
    const m = this.mode, at3 = this.view.at(this.mouse.x, this.mouse.y);
    if (!at3) return;
    const [x, y] = at3, a = this.lastT || [x, y], n = Math.max(Math.abs(x - a[0]), Math.abs(y - a[1]), 1);
    if (this.lastT && a[0] === x && a[1] === y) return;
    let cx = a[0], cy = a[1];
    const visit = (X, Y) => {
      if (m.k === "ext") {
        const e = EXTS.find((q) => q.id === m.id), r = e.paint(this, this.g, this.g.x[m.id], m, X, Y);
        if (!r) play("road");
        else if (r !== "same" && !this.paid) {
          this.paid = 1;
          this.try(r);
        }
      } else if (m.k === "road") {
        const e = this.g.setRoad(X, Y, m.lvl);
        if (!e) play("road");
        else if (e.startsWith("Not enough") && !this.paid) {
          this.paid = 1;
          this.try(e);
        }
      } else {
        const id = this.g.occ[Y * N11 + X], pl = this.g.planAt(X, Y);
        if (pl) {
          this.g.unplan(pl);
          play("raze");
        } else if (id) {
          const b = this.g.byId.get(id);
          if (b.type !== "hearth" && !(this.razed && b.id === this.razed)) {
            this.razed = b.id;
            if (!this.try(this.g.remove(id), "raze")) return;
          }
        } else if (this.g.road[Y * N11 + X]) {
          this.g.setRoad(X, Y, 0);
          play("road");
        }
      }
    };
    if (!this.lastT) visit(x, y);
    else for (let i = 0; i < n * 2 && (cx !== x || cy !== y); i++) {
      if (Math.abs(x - cx) >= Math.abs(y - cy)) cx += Math.sign(x - cx);
      else cy += Math.sign(y - cy);
      visit(cx, cy);
    }
    this.lastT = [x, y];
  }
  camera(dt) {
    if (this.ui.modal) return;
    const k = this.keys, s2 = dt * 900;
    let x = 0, y = 0;
    if (k.has("a") || k.has("arrowleft")) x += s2;
    if (k.has("d") || k.has("arrowright")) x -= s2;
    if (k.has("w") || k.has("arrowup")) y += s2;
    if (k.has("s") || k.has("arrowdown")) y -= s2;
    if (x || y) {
      this.view.pan(x, y);
      this.hover();
    }
  }
  input() {
    const c = $2("#world"), M2 = this.mouse;
    let drag = null;
    c.addEventListener("contextmenu", (e) => e.preventDefault());
    c.addEventListener("pointerdown", (e) => {
      c.setPointerCapture(e.pointerId);
      document.activeElement?.blur?.();
      M2.x = e.clientX;
      M2.y = e.clientY;
      this.hover();
      const paint = e.button === 0 && (this.mode.k === "road" || this.mode.k === "raze" || this.mode.k === "ext" && !!EXTS.find((q) => q.id === this.mode.id).paint && this.mode.drag !== false);
      drag = { b: e.button, x: e.clientX, y: e.clientY, moved: 0, paint };
      if (paint) {
        this.lastT = null;
        this.paid = 0;
        this.razed = 0;
        this.paintTile();
      }
      if (this.mode.k === "build" && e.button === 0) drag.build = 1;
    });
    c.addEventListener("pointermove", (e) => {
      const dx = e.clientX - M2.x, dy = e.clientY - M2.y;
      M2.x = e.clientX;
      M2.y = e.clientY;
      if (drag) {
        drag.moved += Math.abs(dx) + Math.abs(dy);
        if (drag.paint) this.paintTile();
        else if (drag.build) {
          const m = this.mode;
          if (drag.moved > 14 && m.k === "build") {
            const p = [m.x, m.y];
            if (!drag.at) {
              this.painting = 1;
              drag.at = p;
              this.act(true);
            }
            this.hover();
            if ((m.x !== drag.at[0] || m.y !== drag.at[1]) && !this.g.canPlace(m.type, m.x, m.y, this.rot) && this.g.canPay(B7[m.type].cost)) {
              drag.at = [m.x, m.y];
              this.act(true);
            }
            return;
          }
        } else if (drag.moved > 5) this.view.pan(dx, dy);
      }
      this.hover();
    });
    c.addEventListener("pointerup", (e) => {
      const d = drag;
      drag = null;
      if (!d) return;
      if (d.b === 0 && !d.paint && !d.at && (d.moved <= 5 || d.build)) this.act(e.shiftKey);
      if (d.b === 2 && d.moved <= 5) {
        if (this.mode.k !== "none") this.setMode(IDLE);
        else this.select(null);
      }
      this.painting = 0;
      this.lastT = null;
    });
    c.addEventListener("pointercancel", () => {
      drag = null;
      this.painting = 0;
    });
    c.addEventListener("wheel", (e) => {
      e.preventDefault();
      this.view.zoom(Math.exp(Math.sign(e.deltaY) * 0.14), e.clientX, e.clientY);
    }, { passive: false });
    $2("#bar").addEventListener("wheel", (e) => {
      const l = e.target.closest(".shelf");
      if (l && !e.shiftKey && Math.abs(e.deltaY) > Math.abs(e.deltaX)) l.scrollLeft += e.deltaY;
    }, { passive: true });
    addEventListener("pointerdown", (e) => {
      if (this.tipEl === "pin") {
        $2("#tip").hidden = true;
        this.tipEl = null;
      }
      this.ui.lastDown = e.target;
      start();
      setVol({ music: this.opts.music, sfx: this.opts.sfx });
    }, true);
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-a]");
      if (b && !b.disabled) {
        this.do(b.dataset.a, b.dataset.v, e);
        if (e.detail && !this.ui.modal && document.activeElement?.tagName === "BUTTON") document.activeElement.blur();
        return;
      }
      const st = this.touch && e.target.closest(".st,.yr");
      if (st) {
        const tip = $2("#tip"), r = st.getBoundingClientRect();
        tip.innerHTML = this.ui.tip(st.dataset.tip);
        tip.hidden = false;
        tip.classList.add("pin");
        this.tipEl = "pin";
        tip.style.left = Math.max(6, Math.min(innerWidth - tip.offsetWidth - 8, r.left)) + "px";
        tip.style.top = r.bottom + 10 + "px";
      }
      if (e.target.id === "modal") this.ui.close();
    });
    document.addEventListener("change", (e) => {
      const t2 = e.target;
      if (t2.dataset.c) this.change(t2);
    });
    document.addEventListener("input", (e) => {
      if (e.target.dataset.c === "vol") this.change(e.target);
      if (e.target.id === "cname") this.ui.newName = e.target.value;
    });
    document.addEventListener("mousemove", (e) => {
      const t2 = e.target.closest?.("[data-tip]"), tip = $2("#tip");
      if (t2) {
        const k = t2.dataset.tip;
        tip.innerHTML = this.ui.tip(k);
        tip.hidden = false;
        this.tipEl = "ui";
        const r = t2.getBoundingClientRect();
        tip.style.left = Math.max(6, Math.min(innerWidth - tip.offsetWidth - 8, r.left)) + "px";
        tip.style.top = (r.top > innerHeight / 2 ? r.top - tip.offsetHeight - 8 : r.bottom + 10) + "px";
        if (k.startsWith("b:") && !this.ui.seen.has(k.slice(2))) this.ui.markSeen(k.slice(2));
      } else if (this.tipEl === "ui" || this.tipEl === "world" && e.target.id !== "world") {
        tip.hidden = true;
        this.tipEl = null;
      }
      const q = e.target.closest?.("[data-tech]"), id = q?.dataset.tech || null;
      if (id !== this.ui.hov) {
        this.ui.hov = id;
        if (this.ui.modal?.name === "research") this.ui.paintModal();
      }
    });
    addEventListener("keydown", (e) => this.key(e));
    addEventListener("keyup", (e) => this.keys.delete(e.key.toLowerCase()));
    addEventListener("blur", () => this.keys.clear());
    addEventListener("beforeunload", () => this.save());
    addEventListener("km-update", () => this.ui.toast("A new version is ready. It loads the next time you open the game, or from the menu.", "good"));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        this.save();
        this.leftAt = Date.now();
        if (store.online) store.push(this.slot, true);
      } else {
        this.t = performance.now();
        const gone = (Date.now() - (this.leftAt || Date.now())) / 1e3;
        if (!window.desk && gone > 60 && this.g.buildings.length && !this.busy) this.away(gone);
      }
    });
    addEventListener("pagehide", () => {
      this.save();
      if (store.online) store.push(this.slot, true);
    });
  }
  key(e) {
    const k = e.key.toLowerCase();
    if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) && e.target.type !== "checkbox" && k !== "escape") return;
    if ((e.ctrlKey || e.metaKey) && k === "z") {
      e.preventDefault();
      return this.do("undo");
    }
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (k === "escape") {
      if (document.body.classList.contains("photo")) document.body.classList.remove("photo");
      else if (this.ui.modal) this.ui.close();
      else if (this.mode.k !== "none") this.setMode(IDLE);
      else if (this.sel) this.select(null);
      else this.ui.open("menu");
      return;
    }
    if (k === " " && e.target.tagName !== "BUTTON") {
      e.preventDefault();
      return this.setSpeed(this.speed ? 0 : this.last);
    }
    if (e.repeat && !"wasd".includes(k) && !k.startsWith("arrow")) return;
    const books = { r: "research", g: "goods", t: "trade", c: "council", v: "charts", k: "keepers", l: "legacy" };
    if (books[k] && [...document.querySelectorAll("#nav button")].some((b) => b.dataset.v === books[k])) {
      return this.ui.open(books[k]);
    }
    if (books[k] && (this.sel || this.ui.modal)) {
      const g2 = this.g;
      if (k === "r" || k === "g" || k === "t" && g2.done.trade || k === "c" && g2.slots() || k === "k" && Object.keys(g2.keepers).length || k === "v" && g2.buildings.some((b) => B7[b.type].chart) || k === "l" && (g2.era >= 3 || g2.legacy.cities)) return this.ui.open(books[k]);
    }
    if (!e.repeat) {
      for (const x of this.ui.exts()) if (x.book?.key && x.book.key.toLowerCase() === k && (!x.book.show || x.book.show(this.g, this.g.x[x.id]))) return this.ui.open(x.id);
    }
    if (this.ui.modal) return;
    if ("1234".includes(k)) return this.setSpeed([1, 2, 5, 10][k - 1]);
    if (k === "f") {
      this.rot = (this.rot + 1) % 4;
      return this.hover();
    }
    if (k === "x") return this.do("raze");
    if (k === "o") {
      const l = ["", "eff", "happy", "reach", "land", "quiet"], n = l[(l.indexOf(this.view_) + 1) % l.length];
      this.setView(n);
      this.ui.toast(`View: ${{ "": "plain", eff: "work", happy: "mood", reach: "reach", land: "land", quiet: "noise" }[n]}`);
      return;
    }
    if (this.sel) {
      if (k === "u") return this.do("up", this.sel.id, e);
      if (k === "m") return this.do("move", this.sel.id);
      if (k === "z") return this.do("copy", this.sel.type);
      if (k === "delete") return this.do("del", this.sel.id);
    } else if (k === "z") {
      const b = this.view.pickB(this.mouse.x, this.mouse.y);
      if (b) return this.do("copy", b.type);
    }
    this.keys.add(k);
  }
  change(t2) {
    const { c, v } = t2.dataset, g2 = this.g;
    if (c === "vol") {
      this.opts[v] = +t2.value;
      setVol({ [v]: +t2.value });
      this.applyOpts();
    }
    if (c === "opt") {
      this.opts[v] = t2.checked;
      this.applyOpts();
    }
    if (c === "ext") {
      if (t2.checked) delete this.extOff[v];
      else this.extOff[v] = 1;
      localStorage.setItem("km-extoff", JSON.stringify(this.extOff));
    }
    if (c.startsWith("x-")) {
      const e = EXTS.find((q) => q.id === c.slice(2));
      e?.change?.(this, g2, g2.x[e.id], v, t2);
      this.ui.paintModal && this.ui.modal && this.ui.paintModal();
    }
    if (c === "limit" && g2.orders[v]) g2.orders[v].at = Math.max(0, Math.round(+t2.value) || 0);
    if (c === "file" && t2.files[0]) t2.files[0].text().then((x) => {
      $2("#paste").value = x;
    });
  }
  applyOpts() {
    localStorage.setItem("km-opts", JSON.stringify(this.opts));
    const o = this.opts;
    this.view.opts.cycle = o.cycle;
    this.view.opts.weather = o.weather;
    this.view.opts.shadows = o.shadows;
    Object.assign(this.g.options, { events: o.events, autoResearch: o.autoResearch });
  }
  async cityIdle(how) {
    const ui = this.ui, land = $2("#ciland")?.value || "valley", key = $2("#cikey")?.value, text = $2("#citext")?.value, slot = $2("#cislot")?.value || "Main", has3 = !!ui.modal?.arg?.key;
    let err;
    try {
      let raw = text;
      if (how === "cipull") {
        ui.open("cityidle", { key: has3, busy: 1 });
        const r = await window.desk.cityIdlePull(slot, key || "");
        if (r.error) throw new Error(r.error);
        raw = r.save;
      }
      const s2 = await readSave(raw), c = convert(s2, { land, legacy: this.g.legacy }), free = this.slots.find((q) => !q.meta) || this.slots.find((q) => q.id === this.slot);
      this.ci = { game: c.game, slot: free.id };
      const n = SLOTS.indexOf(free.id) + 1;
      return ui.open("cityidle", { r: c.report, era: c.game.era, slotName: free.meta ? `city slot ${n}, replacing ${free.meta.name}` : `empty city slot ${n}` });
    } catch (e) {
      err = e.message;
    }
    ui.open("cityidle", { key: has3, err });
  }
  spare() {
    if (this.spareM === void 0) this.spareM = this.meta(this.spareT ||= (() => {
      try {
        return localStorage.getItem("km-replaced");
      } catch {
        return null;
      }
    })());
    return this.spareM;
  }
  keepSpare() {
    if (!this.g.buildings.length || this.g.quiet) return;
    const o = this.g.toJSON();
    o.savedAt = Date.now();
    this.spareT = JSON.stringify(o);
    this.spareM = void 0;
    try {
      localStorage.setItem("km-replaced", this.spareT);
    } catch {
    }
  }
  startCity(o) {
    const free = this.slots.find((s2) => !s2.meta && s2.id !== this.slot);
    if (this.hasCity) {
      if (!free) return "All three city slots are in use. Export one and start over in its slot first.";
      this.save();
      this.slot = free.id;
      localStorage.setItem("km-slot", free.id);
    }
    this.adopt(new Game({ off: { ...this.extOff }, ...o }));
    this.ui.modal = null;
    $2("#modal").hidden = true;
    this.setSpeed(1);
  }
  // for expansions
  ask(title, text, yes, fn) {
    this.yes = fn;
    this.ui.open("confirm", { title, text, yes });
  }
  async do(a, v, e) {
    const g2 = this.g, ui = this.ui, b = this.sel;
    if (a.startsWith("x-")) {
      const x = EXTS.find((q) => q.id === a.slice(2));
      if (!x || g2.off[x.id]) return;
      const [act, ...rest] = v.split(":"), r = x.actions[act](this, g2, g2.x[x.id], ...rest);
      this.try(typeof r === "string" ? r : null, "click");
      if (ui.modal) ui.paintModal();
      return;
    }
    if (a === "tool") {
      const [id, t2] = v.split(":"), x = EXTS.find((q) => q.id === id);
      if (this.mode.k === "ext" && this.mode.id === id && this.mode.tool === t2) return this.setMode(IDLE);
      return this.setMode({ k: "ext", id, tool: t2, ...x.tools(g2, g2.x[id]).find((q) => q.id === t2).mode || {} });
    }
    switch (a) {
      case "speed":
        return this.setSpeed(+v);
      case "open":
        if (v === "cityidle") return ui.open(v, { key: window.desk ? await window.desk.cityIdleHasKey() : false });
        return ui.open(v);
      case "close-book":
        return ui.close();
      case "close":
        return this.select(null);
      case "cat":
        // you have looked at this shelf, so nothing on it is new any more
        if (v !== ui.cat || this.touch) for (const k of Object.keys(B7)) if (B7[k].cat === ui.cat && g2.unlocked(k) && !ui.seen.has(k)) ui.markSeen(k);
        ui.cat = v;
        return ui.render();
      case "build":
        ui.markSeen(v);
        if (ui.modal) ui.close();
        return this.setMode(this.mode.k === "build" && this.mode.type === v ? IDLE : { k: "build", type: v });
      case "road":
        return this.setMode(this.mode.k === "road" && this.mode.lvl === +v ? IDLE : { k: "road", lvl: +v });
      case "raze":
        return this.setMode(this.mode.k === "raze" ? IDLE : { k: "raze" });
      case "undo":
        return this.try(g2.undo(), "click");
      case "goto": {
        ui.sheet = null;
        if (!v) ui.render();
        if (v) {
          const q = g2.byId.get(+v);
          if (q) {
            this.view.focus(q);
            this.select(q);
          }
        }
        return;
      }
      case "rot":
        return this.view.focus(b);
      case "move": {
        const q = g2.byId.get(+v);
        this.rot = q.rot;
        return this.setMode({ k: "move", id: q.id, type: q.type });
      }
      case "copy": {
        if (!g2.unlocked(v) && !B7[v].house) return;
        return this.setMode({ k: "build", type: B7[v].house ? "tent" : v });
      }
      case "del":
        return this.try(g2.remove(+v), "raze");
      case "up": {
        if (!b) return;
        if (e?.shiftKey) {
          let n = 0;
          for (const q of g2.buildings.filter((x) => x.type === b.type && x.lvl <= b.lvl)) if (g2.canUp(q) && !g2.upgrade(q.id)) n++;
          ui.toast(`Upgraded ${n}.`, "good");
          return ui.render();
        }
        return this.try(g2.upgrade(+v));
      }
      case "homeup": {
        if (e?.shiftKey) {
          let n = 0;
          for (const q of g2.buildings.filter((x) => x.type === b.type)) if (!g2.upgradeHome(q.id)) n++;
          ui.toast(`Rebuilding ${n} homes.`, "good");
          return ui.render();
        }
        return this.try(g2.upgradeHome(+v), "place");
      }
      case "spec":
        return this.try(g2.setSpec(b.id, v), "goal");
      case "prio": {
        const l = e?.shiftKey ? g2.buildings.filter((x) => x.type === b.type) : [b];
        for (const q of l) q.prio = +v;
        return ui.render();
      }
      case "allow": {
        b.deny ||= {};
        if (b.deny[v]) delete b.deny[v];
        else b.deny[v] = 1;
        return ui.render();
      }
      case "answer":
        return this.try(g2.answer(v), "click");
      case "study":
        if (g2.techState(v) === "done") return;
        if (g2.queue.includes(v)) g2.queue = g2.queue.filter((q) => q !== v);
        else g2.setResearch(v);
        play("click");
        return ui.paintModal();
      case "edict":
        this.try(g2.setEdict(v), "click");
        return ui.paintModal();
      case "order": {
        const [k, m] = v.split(":");
        g2.setOrder(k, m ? { mode: m, at: g2.orders[k]?.at ?? (m === "sell" ? Math.max(20, Math.round(g2.stock(k) / 20) * 10) : 30) } : null);
        return ui.paintModal();
      }
      case "fulfil":
        this.try(g2.fulfil(+v), "goal");
        return ui.paintModal();
      case "chart":
        ui.chart = v;
        return ui.paintModal();
      case "site":
        ui.site = v;
        return ui.paintModal();
      case "sail": {
        const [k, r] = v.split(":");
        this.try(g2.sail(k, +r), "place");
        return ui.paintModal();
      }
      case "relic":
        g2.takeRelic(v);
        play("goal");
        return ui.paintModal();
      case "assign":
        ui.close();
        return this.setMode({ k: "assign", id: v });
      case "perk":
        this.try(g2.buyPerk(v), "goal");
        return ui.paintModal();
      case "view":
        this.setView(v);
        return ui.close();
      case "newgame":
      case "found": {
        const name = ($2("#cname")?.value || "").trim() || "Kindlemark", sd = parseInt($2("#cseed")?.value, 10), go = () => {
          if (this.hasCity) this.keepSpare();
          const legacy = a === "found" ? g2.nextLegacy() : g2.buildings.length ? g2.legacy : void 0;
          this.adopt(new Game({ name, land: v, legacy, seed: sd > 0 ? sd : void 0, off: { ...this.extOff } }));
          ui.modal = null;
          $2("#modal").hidden = true;
          this.setSpeed(1);
          this.view.zoom(1);
          if (!this.g.buildings.length) this.setMode({ k: "build", type: "hearth" });
        };
        if (!this.hasCity) return go();
        return this.ask(a === "found" ? "Leave this city?" : "Start over in this slot?", a === "found" ? `You take ${g2.embersNow()} embers with you. ${g2.name} is replaced in this slot, so export it first if you want to visit.` : `${g2.name} is replaced. The menu can bring back the last city you replaced.`, a === "found" ? "Carry the ember" : "Start over", go);
      }
      case "yes": {
        const f = this.yes;
        this.yes = null;
        ui.close();
        return f?.();
      }
      case "slot": {
        this.save();
        const t2 = await store.load(v);
        this.slot = v;
        localStorage.setItem("km-slot", v);
        ui.close();
        if (t2) {
          try {
            this.adopt(Game.load(t2));
          } catch {
            return ui.toast("That save could not be read.", "bad");
          }
          const gone = (Date.now() - (JSON.parse(t2).savedAt || Date.now())) / 1e3;
          if (gone > 60) this.away(gone);
        } else {
          this.adopt(new Game({}), true);
          ui.open("new");
        }
        return;
      }
      case "export": {
        const o = g2.toJSON();
        o.savedAt = Date.now();
        return ui.open("paste", { title: "Export save", text: "This is your whole city as text.", value: JSON.stringify(o) });
      }
      case "import":
        return ui.open("paste", { title: "Import save", text: "Paste a Kindlemark save. It replaces the city in this slot.", act: "doimport", label: "Import" });
      case "copytext": {
        $2("#paste").select();
        document.execCommand("copy");
        return ui.toast("Copied.", "good");
      }
      case "download": {
        const u = URL.createObjectURL(new Blob([$2("#paste").value], { type: "application/json" })), l = document.createElement("a");
        l.href = u;
        l.download = `${g2.name.replace(/[^\w-]+/g, "_")}.json`;
        l.click();
        return setTimeout(() => URL.revokeObjectURL(u), 1e3);
      }
      case "unplan":
        g2.unplan(g2.plans[+v]);
        ui.paintModal();
        return ui.render();
      case "planup":
      case "planhome": {
        const q = g2.plans.find((o) => o.id === b.id);
        if (q) g2.unplan(q);
        else this.try(g2.plan(a === "planhome" ? { k: "home", id: b.id, from: b.type } : { k: "up", id: b.id, lvl: b.lvl }), "click");
        return ui.render();
      }
      case "aim":
        return this.aim(GOALS.find((q) => q.id === v));
      case "unqueue":
        g2.queue = [];
        return ui.paintModal();
      case "step": {
        const l = g2.buildings.filter((q) => q.type === b.type), n = l[(l.indexOf(b) + +v + l.length) % l.length];
        this.view.focus(n);
        return this.select(n);
      }
      case "mini":
        this.opts.mini = this.opts.mini === false;
        this.applyOpts();
        ui.render();
        return ui.close();
      case "photo": {
        ui.close();
        this.select(null);
        document.body.classList.add("photo");
        ui.toast(this.touch ? "Tap the city to bring everything back." : "Click the city or press Escape to bring everything back.", "info");
        return;
      }
      case "snap": {
        ui.close();
        this.select(null);
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const blob = await new Promise((r) => $2("#world").toBlob(r, "image/png")), f = new File([blob], `${g2.name.replace(/[^\w-]+/g, "_")}.png`, { type: "image/png" });
        if (this.touch && navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] }).catch(() => {
        });
        const u = URL.createObjectURL(blob), l = document.createElement("a");
        l.href = u;
        l.download = f.name;
        l.click();
        return setTimeout(() => URL.revokeObjectURL(u), 1e3);
      }
      case "tab":
        ui.modal.arg = v;
        return ui.paintModal();
      case "good":
        return ui.open("good", v);
      case "worst": {
        // the one that needs you most; again for the next
        const l = g2.buildings.filter((q) => q.type === v).sort((x, y) => (x.eff ?? 1) - (y.eff ?? 1) || x.id - y.id), i = this.sel ? l.indexOf(this.sel) : -1, q = l[(i + 1) % l.length];
        ui.close();
        this.view.focus(q);
        return this.select(q);
      }
      case "saves":
        return window.desk?.openSaves();
      case "sharesave": {
        const f = new File([$2("#paste").value], `${g2.name.replace(/[^\w-]+/g, "_")}.json`, { type: "application/json" });
        if (!navigator.canShare({ files: [f] })) return this.do("download");
        return navigator.share({ files: [f] }).catch(() => {
        });
      }
      case "unspare": {
        const t2 = this.spareT;
        if (!this.spare()) return;
        return this.ask(`Bring back ${this.spare().name}?`, this.hasCity ? `It takes this slot. ${g2.name} is kept the same way, so you can swap back.` : "It takes this slot.", "Bring it back", () => {
          const back = Game.load(t2);
          this.keepSpare();
          this.adopt(back);
          this.save();
        });
      }
      case "reload":
        this.save();
        return location.reload();
      case "sheet":
        this.select(null);
        return ui.setSheet(v);
      case "fold":
        if (ui.phone) return;
        ui.fold[v] = ui.fold[v] ? 0 : 1;
        localStorage.setItem("km-fold", JSON.stringify(ui.fold));
        return ui.render();
      case "upall":
        return this.do("up", v, { shiftKey: true });
      case "homeall":
        return this.do("homeup", v, { shiftKey: true });
      case "prioall": {
        for (const q of g2.buildings) if (q.type === b.type) q.prio = b.prio;
        ui.toast("Set for all of them.", "good");
        return ui.render();
      }
      case "doimport":
        try {
          {
            const next2 = Game.load($2("#paste").value.trim());
            this.keepSpare();
            this.adopt(next2);
          }
          ui.close();
          this.save();
          return ui.toast("Save imported.", "good");
        } catch (x) {
          $2("#perr").textContent = x instanceof SyntaxError ? "That is not a complete save. Copy all of it and try again." : x.message;
          return;
        }
      case "cipull":
      case "cipaste":
        return this.cityIdle(a);
      case "citake": {
        const c = this.ci;
        this.ci = null;
        if (!c) return ui.close();
        this.save();
        this.slot = c.slot;
        localStorage.setItem("km-slot", c.slot);
        ui.close();
        this.adopt(c.game);
        this.setSpeed(1);
        this.save();
        return ui.toast("Welcome home.", "great");
      }
      case "skipaway":
        this.stopAway = true;
        return;
    }
  }
  gallery() {
    const g2 = new Game({ seed: 1 }), q = Q.get("gallery"), l = q === "all" ? Object.keys(B7) : q.split(","), wide = Math.ceil(Math.sqrt(l.length * 1.7));
    g2.terrain.fill(T7.GRASS);
    g2.options.events = false;
    l.forEach((type, i) => {
      const d = B7[type];
      g2.attach({ id: g2.nextId++, type, x: 36 + i % wide * 4 - wide * 2, y: 36 + Math.floor(i / wide) * 7 - Math.ceil(l.length / wide) * 3, w: d.w, h: d.h, rot: 0, s: {}, build: 0, lvl: 1, prio: 2, staff: 0, p: 0, eff: 0, st: "ok", on: true, agents: [], hap: 60, n: d.house ? 1 : 0, sat: {}, stage: +(Q.get("stage") || 0) });
    });
    if (Q.has("season")) g2.time = SEASON * +Q.get("season") + 1;
    g2.step = () => {
    };
    this.adopt(g2);
    this.view.focus({ x: 35, y: 35, w: 1, h: 1 }, true);
    this.view.dayT = +(Q.get("day") || 0.25);
    this.view.dist = this.view.wdist = +(Q.get("zoom") || Math.max(9, wide * 5));
    document.querySelectorAll("header,nav,aside,footer").forEach((e) => e.style.display = "none");
    this.start();
  }
  async demo() {
    const { makeBot: makeBot2 } = await Promise.resolve().then(() => (init_bot(), bot_exports)).catch(() => ({}));
    const g2 = new Game({ seed: +(Q.get("seed") || 12345), land: Q.get("land") || "valley", name: "Kindlemark" });
    if (makeBot2) {
      const act = makeBot2(g2);
      g2.quiet = true;
      g2.quietLog = [];
      const n = +Q.get("demo") * 7200;
      for (let i = 0; i < n; i++) {
        g2.step();
        if (i % 8 === 0) act();
      }
      g2.quiet = false;
    }
    if (Q.has("setup")) {
      const e = EXTS.find((x) => x.id === Q.get("setup"));
      e.demo?.(g2, g2.x[e.id]);
    }
    this.adopt(g2);
    this.view.dayT = +(Q.get("day") || 0.3);
    this.view.opts.cycle = !Q.has("day");
    if (Q.has("day")) {
      this.view.opts.cycle = true;
    }
    if (Q.has("zoom")) this.view.dist = this.view.wdist = +Q.get("zoom");
    if (Q.has("sel")) {
      const b = g2.buildings.find((x) => x.type === Q.get("sel"));
      if (b) {
        this.view.focus(b, true);
        this.select(b);
      }
    }
    this.start();
    if (Q.has("open")) this.ui.open(Q.get("open"));
    if (Q.has("view")) this.setView(Q.get("view"));
  }
};
var app = new App();
window.__report = () => ({ time: app.g.time, pop: app.g.pop, buildings: app.g.buildings.length, zoom: app.view.z });
if (Q.has("demo") || Q.has("test")) window.__app = app;
app.boot().catch((e) => {
  console.error(e);
  $2("#boot").innerHTML = "<p>Kindlemark could not start. Your saved cities are untouched. Reload to try again.</p>";
});
