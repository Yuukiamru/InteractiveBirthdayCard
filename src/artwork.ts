type Box = readonly [x: number, y: number, width: number, height: number]
type Sprite = {
  image: string
  mask?: string
  inset?: string
  clip?: string
  rotation?: number
  innerSize?: readonly [number, number]
}

export const assetRoot = `${import.meta.env.BASE_URL}assets/`
export const sheetImage = '91023d721a2cae3c.png'
export const sprites = {
  banner: { image: '0884296b0012d365.png', mask: '181c18ce5c42dc1f.svg', inset: '0 .25% .43% .06%' },
  back: { image: 'bcccf9dcbc8913b1.png', mask: '3e933df176d9b9b9.svg' },
  front: { image: 'bcccf9dcbc8913b1.png', mask: '34c7754b78a17588.svg', clip: '17a0f475d6c7e889.svg' },
  paper: { image: sheetImage, mask: '420588cce16a478f.svg', inset: '0 .17% .07% .03%' },
  good: { image: 'cc1aa83b3d7742d1.png', mask: 'ce223b3972e50b5e.svg', inset: '0 .11% .27% 0' },
  photo: { image: '5ca57f8c5e61e3e5.png' },
  photoFrame: { image: '2a9e5a51417ad0db.png', mask: 'b14345d7b1a188c6.svg', inset: '0 .14% .15% .01%' },
  star: { image: '34d15c598eb090c0.png', mask: '190620e226dd1e83.svg', inset: '.03% .27% .24% 0' },
  flower: { image: '8f3c08b8589e5a09.png', mask: 'c8b16f95cd5fafbd.svg', inset: '0 .15% .18% .03%' },
  cat: { image: '8596ba4137361a45.png', mask: '16d7c37ba654131d.svg', inset: '0 .27% .27% 0' },
  bigCat: { image: '8596ba4137361a45.png', mask: '803f4d5543815abf.svg', inset: '0 .27% .27% 0' },
  starTilt: { image: '1d4e405e1f505044.png', mask: '9f51eaa579e2e398.svg', inset: '0 .27% .27% 0', rotation: -14.88 },
  cake: { image: '5dedcac530091359.png', mask: '72afa79b61283d56.svg', inset: '-48.99% -15.09% -28.8% -15.99%', rotation: 13.65 },
  goose: { image: '4fa967afcedf87a6.png', mask: 'abe656826282e1c9.svg', inset: '.05% .27% .21% 0' },
  bigGoose: { image: '4fa967afcedf87a6.png', mask: '5960e34e51eb80b0.svg', inset: '.05% .27% .21% 0' },
  hat: { image: '600c42a3dc5fa559.png', mask: 'e0495a06752427f8.svg', inset: '0 .23% .05% .02%' },
  camera: { image: '6fc928728339fe80.png', mask: '7a60155f67640631.svg', inset: '.05% .36% .24% 0' },
  balloons: { image: '9b589bb14da768f9.png', mask: 'df3c69aba96d96a1.svg', inset: '0 .28% .32% .03%' },
  dog: { image: '0e97a1e28f043dd7.png', mask: 'f10d8173dc6083ae.svg', inset: '0 .05% .05% 0' },
  confetti: { image: '861b9ef65051534f.png', mask: '4a1192e4aae4e5f0.svg', inset: '0 .27% .27% 0' },
  sign: { image: '3c08eba537d4ec8f.png', mask: '7e77c860abd5fe9a.svg', inset: '.05% .27% .24% 0' },
  date: { image: '951f2b9c35512bfe.png', mask: '95c397b4c4f15eb5.svg', rotation: -17.39, innerSize: [401.638, 348.955] },
  character: { image: '29cc5f3474f57c06.png', mask: '7c332db5a63041ca.svg' },
  thanks: { image: '6039e78998ced506.png', mask: '7af6d289af979739.svg' },
  crossing: { image: '6cb84167714a9fd8.png', mask: '78e6359ddc921715.svg' },
} satisfies Record<string, Sprite>

type SpriteName = keyof typeof sprites
export type Stage = 'envelope' | 'lift' | 'letter' | 'return'
export type Layer = { key: string; sprite: Sprite; box: Box; opacity: number; depth: number }

const envelope: Box = [351.9, 1031.9, 1216.1, 1216.1]
const flap: Box = [351.9, 1031.9, 1214.4, 1214.4]
const frontSheet: Box = [421, 1434.9, 1077.74, 718]
const polaroid: Box = [716, 1485.9, 486, 667]
const offstage = {
  balloons: [1461, 1080.9, 1390.379, 1322],
  dog: [1854.9, 996.9, 527, 527.1],
  confetti: [-488.1, 1435, 503, 502.8],
  date: [-495, 1056, 487.586, 453.061],
} satisfies Record<string, Box>

function move(box: Box, y: number): Box {
  return [box[0], y, box[2], box[3]]
}

export function getLayers(stage: Stage): Layer[] {
  const lifted = stage === 'lift' || stage === 'return'
  const revealed = stage === 'letter'
  const photo = lifted ? move(polaroid, 902) : polaroid
  const layer = (key: string, art: SpriteName, box: Box, depth: number, opacity = 1): Layer =>
    ({ key, sprite: sprites[art], box, depth, opacity })

  return [
    layer('banner', 'banner', [307, 157, 1306, 734.978], 1),
    layer('character', 'character', stage === 'lift' ? [630.9, 1395.1, 655.7, 691.7] :
      stage === 'return' ? [600, 1360.2, 655.7, 691.7] : [92.9, 2568, 655.7, 691.7], revealed ? 30 : 0, stage === 'envelope' ? 0 : 1),
    layer('envelope', 'back', lifted ? move(envelope, 1031) : envelope, 2),
    layer('paper-middle', 'paper', move(frontSheet, revealed ? 1869.9 : lifted ? 849 : 1432.9), 4),
    layer('paper-bottom', 'paper', move(frontSheet, revealed ? 2384.1 : lifted ? 821 : 1404.9), 5),
    layer('paper-top', 'paper', lifted ? move(frontSheet, 851) : frontSheet, 6),
    layer('good', 'good', [600, revealed ? 2102.1 : lifted ? 1656 : 1831.9, 243.1, 257.9], 7, revealed ? 1 : 0),
    layer('photo', 'photo', [photo[0] + 69, photo[1] + 94, 368, 368], 8),
    layer('photo-frame', 'photoFrame', photo, 9),
    layer('star', 'star', [802, lifted ? 1093.9 : 1677.9, 157, 160.861], 10),
    layer('flower', 'flower', [1071, lifted ? 1065 : 1648.8, 42, 54.1], 11),
    layer('cat', revealed ? 'bigCat' : 'cat', revealed ? [959, 1270.1, 621.9, 622.1] :
      [959, lifted ? 875.1 : 1459, 433, 433.2], 12),
    layer('star-tilt', 'starTilt', [843.1, lifted ? 961 : 1545.2, 172.4, 172.4], 13),
    layer('cake', 'cake', [942, lifted ? 1354 : 1937.8, 135.9, 138.7], 14),
    layer('goose', revealed ? 'bigGoose' : 'goose', revealed ? [442, 1616.1, 447.7, 454.9] :
      [573.9, lifted ? 1031.9 : 1616.1, 315.8, 320.8], 15),
    layer('hat', 'hat', [991, lifted ? 914 : 1497.9, 98.521, 153], 16),
    layer('camera', 'camera', [982.1, lifted ? 902 : 1485.9, 462, 693], 17),
    layer('balloons', 'balloons', revealed ? [991, 1080.9, 1390.379, 1322] : offstage.balloons, 18),
    layer('dog', 'dog', revealed ? [1175, 996.9, 527, 527.1] : offstage.dog, 19),
    layer('confetti', 'confetti', revealed ? [32.1, 1435, 502.8, 502.8] : offstage.confetti, 20),
    layer('sign', 'sign', revealed ? [1009.9, 1914.8, 622.1, 524.2] : [993, lifted ? 1570.1 : 1746, 418.9, 352.8], 21, revealed ? 1 : 0),
    layer('date', 'date', revealed ? [108, 1056, 487.586, 453.061] : offstage.date, 22),
    layer('flap', 'front', lifted ? move(flap, 1031) : flap, revealed ? 3 : 25),
  ]
}
