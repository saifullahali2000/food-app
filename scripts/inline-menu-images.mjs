import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const filePath = path.join(__dirname, '../src/data/initialMenuData.js')

let s = fs.readFileSync(filePath, 'utf8')

const BASE =
  'https://nxtwave-website-media-files.s3.ap-south-1.amazonaws.com/placement-happenings/webcoding-gifApril14/'
const mainFiles = [
  'pexels-drmkhawarnazir-34341986.jpg',
  'pexels-valeriya-18058366.jpg',
  'pexels-valeriya-18058364.jpg',
  'pexels-mohamed9380-36984983.jpg',
  'pexels-jonathanborba-34298926.jpg',
  'pexels-lucaluperto-17237180.jpg',
  'pexels-vovkapanda-6213707.jpg',
  'pexels-shameel-mukkath-3421394-5638535.jpg',
  'pexels-valeriya-25390126.jpg',
  'pexels-huzaifabukhari-16845479.jpg',
  'pexels-shameel-mukkath-3421394-5638540.jpg',
  'pexels-luisbecerrafotografo-15671371.jpg',
  'pexels-valeriya-25390122.jpg',
  'pexels-campbell-downie-3549547-5317239.jpg',
  'pexels-mohamed9380-36829357.jpg',
]
const MAIN = mainFiles.map(f => `${BASE}${f}`)

const STARTER = [
  `${BASE}pexels-luis-yanez-464803945-26076240.jpg`,
  `${BASE}pexels-valeriya-27294707.jpg`,
  `${BASE}pexels-rsapmech-11485207.jpg`,
  `${BASE}pexels-kunal-lakhotia-781256899-29173085.jpg`,
  `${BASE}pexels-kunal-lakhotia-781256899-29173104.jpg`,
  `${BASE}pexels-mohamed9380-36593617.jpg`,
]

const desertFiles = [
  'pexels-murat-bilgin-2160976514-37331036.jpg',
  'pexels-jonathanborba-25916379.jpg',
  'pexels-eden-fc-620771246-33731579.jpg',
  'pexels-nadin-sh-78971847-18416956.jpg',
  'pexels-marceloverfe-18784859.jpg',
  'pexels-evgeniya-davydova-35773675-14766281.jpg',
  'pexels-bernhard-hagen-45078018-16544183.jpg',
]
const DESERT = desertFiles.map(f => `${BASE}${f}`)

const sidesFiles = [
  'pexels-makafood-82669418-9348461.jpg',
  'pexels-makafood-82669418-8994863.jpg',
  'pexels-makafood-82669418-8952662.jpg',
  'pexels-makafood-82669418-8954381.jpg',
]
const SIDES = sidesFiles.map(f => `${BASE}${f}`)

s = s.replace(/mainCategoryPhoto\((\d+)\)/g, (_, i) =>
  q(MAIN[Number(i) % MAIN.length]),
)
s = s.replace(/starterCategoryPhoto\((\d+)\)/g, (_, i) =>
  q(STARTER[Number(i) % STARTER.length]),
)
s = s.replace(/dishPhoto\((\d+)\)/g, (_, id) =>
  q(`https://picsum.photos/seed/party-menu-${id}/400/400`),
)

const header = `export const CATEGORIES = [
  {id: 'starter', label: 'Starter'},
  {id: 'main', label: 'Main Course'},
  {id: 'desert', label: 'Desert'},
  {id: 'sides', label: 'Sides'},
]

/**
 * URL pools for APIs or seed scripts — each dish uses a literal \`image\` string below.
 * Pools: starters, mains, desserts (\`desert\`), sides.
 */
export const STARTER_MENU_IMAGE_URLS = [
${STARTER.map(u => `  '${u}',`).join('\n')}
]

export const MAIN_MENU_IMAGE_URLS = [
${MAIN.map(u => `  '${u}',`).join('\n')}
]

export const DESERT_MENU_IMAGE_URLS = [
${DESERT.map(u => `  '${u}',`).join('\n')}
]

export const SIDES_MENU_IMAGE_URLS = [
${SIDES.map(u => `  '${u}',`).join('\n')}
]
`

s = s.replace(
  /^export const CATEGORIES = [\s\S]*?^export const initialMenuDishes = \[/m,
  `${header}\n\nexport const initialMenuDishes = [`,
)

fs.writeFileSync(filePath, s)
console.log('Wrote', filePath)
