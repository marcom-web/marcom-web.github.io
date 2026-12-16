// Very coarse world outlines for the dot globe. No dependencies, so it adds almost nothing to the bundle.
// [lon, lat] polygons; enough for a dot globe
const LAND = [
 [[-168,66],[-140,70],[-95,72],[-80,63],[-64,60],[-55,52],[-66,44],[-76,35],[-81,25],[-81,31],[-90,29],[-97,26],[-105,20],[-95,16],[-84,10],[-79,8],[-87,14],[-105,22],[-112,30],[-118,33],[-124,40],[-124,48],[-133,56],[-150,60],[-165,60]],
 [[-80,9],[-72,12],[-61,10],[-50,0],[-35,-6],[-40,-22],[-48,-28],[-58,-38],[-65,-55],[-72,-50],[-75,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-5],[-78,2]],
 [[-55,60],[-45,60],[-20,70],[-22,82],[-60,82],[-70,76]],
 [[-10,36],[-9,43],[-2,48],[-5,58],[5,62],[10,58],[12,54],[20,55],[25,65],[30,70],[45,68],[60,70],[80,73],[110,76],[140,72],[170,70],[180,66],[160,60],[142,52],[135,43],[122,40],[121,30],[110,20],[105,10],[100,14],[98,8],[92,22],[80,15],[77,8],[72,20],[67,25],[57,25],[52,28],[48,30],[56,26],[44,12],[35,28],[34,31],[27,37],[22,40],[15,38],[12,44],[3,43]],
 [[-17,21],[-12,28],[-8,34],[10,37],[22,33],[32,31],[35,28],[43,12],[51,11],[42,-2],[40,-12],[35,-24],[27,-34],[18,-34],[12,-18],[12,-5],[9,4],[-8,4],[-17,14]],
 [[114,-22],[122,-18],[132,-11],[137,-12],[142,-11],[146,-19],[153,-27],[150,-37],[140,-38],[132,-32],[115,-34]],
 [[-6,50],[-5,58],[-2,58],[2,52],[0,50]],[[-10,52],[-6,55],[-6,51]],[[166,-46],[174,-41],[178,-38],[172,-34],[168,-44]],
 [[46,-14],[50,-16],[47,-25],[44,-22]],[[130,33],[136,35],[142,40],[141,45],[140,36]],[[95,5],[105,-6],[120,-9],[140,-4],[150,-9],[130,-2],[118,2],[110,2]]
];
const inPoly = (x, y, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
export const isLand = (lat, lon) => LAND.some((p) => inPoly(lon, lat, p));
/**
 * Dots on land, about `step` degrees apart, as [lat, lon]. Scanline fill: for each row of latitude,
 * find where every outline crosses it once, then keep the dots between pairs of crossings.
 * (~40x faster than testing every dot against every polygon.)
 */
export const landGrid = (step = 1.3) => {
  const out = [];
  for (let lat = -58; lat <= 82; lat += step) {
    const spans = [];
    for (const p of LAND) {
      const xs = [];
      for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const [xi, yi] = p[i], [xj, yj] = p[j];
        if ((yi > lat) !== (yj > lat)) xs.push((xj - xi) * (lat - yi) / (yj - yi) + xi);
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) spans.push([xs[k], xs[k + 1]]);
    }
    if (!spans.length) continue;
    const s = step / Math.max(0.2, Math.cos(lat * Math.PI / 180));
    for (let lon = -180; lon < 180; lon += s) if (spans.some(([a, b]) => lon > a && lon < b)) out.push([lat, lon]);
  }
  return out;
};
