export type Garment = {
  slug: string
  index: number
  title: [string, string]
  copy: string
  material: string
  color: string
  sizes: string
  img: string
  aspect: number
  hookX: number
  hookY: number
  heightScale: number
  onBody: string
  fabric: string
}

export type Accessory = {
  slug: string
  index: number
  label: string
  title: string
  copy: string
  material: string
  color: string
  img: string
  aspect: number
  /** placement on the flat-lay tile, in % of the tile box */
  x: number
  y: number
  size: number
  rotate: number
}

type Row = {
  title: [string, string]
  copy: string
  material: string
  color: string
  sizes: string
  img: keyof typeof SHOTS
  heightScale: number
  onBody: 'shirt' | 'shirt-dark' | 'coat' | 'blouson'
  fabric: 'black' | 'light' | 'greige'
}

// cutout dimensions + hanger anchor, measured from the generated assets
const SHOTS = {
  'shirt-black': { aspect: 857 / 1100, hookX: 0.4968, hookY: 0.002 },
  'coat-black': { aspect: 497 / 1100, hookX: 0.5, hookY: 0.0036 },
  'shell-black': { aspect: 771 / 857, hookX: 0.4994, hookY: 0.0047 },
  'coat-charcoal': { aspect: 577 / 1100, hookX: 0.5, hookY: 0.0035 },
  'blazer-black': { aspect: 629 / 1090, hookX: 0.5, hookY: 0.0037 },
  'shirt-offwhite': { aspect: 713 / 1032, hookX: 0.4993, hookY: 0.0039 },
  'shirt-pale': { aspect: 673 / 1021, hookX: 0.4621, hookY: 0.0039 },
  'shirt-linen': { aspect: 738 / 928, hookX: 0.4986, hookY: 0.0043 },
  'shirt-grey': { aspect: 725 / 1100, hookX: 0.4959, hookY: 0.0036 },
  'blouson-greige': { aspect: 723 / 796, hookX: 0.5021, hookY: 0.005 },
  'blouson-grey': { aspect: 764 / 777, hookX: 0.5, hookY: 0.0051 },
  'jacket-grey': { aspect: 697 / 789, hookX: 0.5, hookY: 0.0051 },
} as const

const ROWS: Row[] = [
  {
    title: ['OVERSIZED', 'SHIRT'],
    copy: '余白のあるシルエットと、上質なコットンの質感が際立つORZRの定番シャツ。',
    material: 'COTTON 100%',
    color: 'BLACK / WHITE / GREIGE',
    sizes: '1 / 2 / 3',
    img: 'shirt-black',
    heightScale: 0.95,
    onBody: 'shirt-dark',
    fabric: 'black',
  },
  {
    title: ['LONG WOOL', 'COAT'],
    copy: '落ち感のあるウール地と、肩からまっすぐ落ちるラインが静かな存在感を生む。',
    material: 'WOOL 90% / CASHMERE 10%',
    color: 'BLACK',
    sizes: '1 / 2',
    img: 'coat-black',
    heightScale: 1.0,
    onBody: 'coat',
    fabric: 'black',
  },
  {
    title: ['SHELL', 'JACKET'],
    copy: '軽量ナイロンのマットな表情と、余分を削ぎ落としたフードの造形。',
    material: 'NYLON 100%',
    color: 'BLACK',
    sizes: '1 / 2 / 3',
    img: 'shell-black',
    heightScale: 0.8,
    onBody: 'blouson',
    fabric: 'black',
  },
  {
    title: ['VOLUME', 'BLOUSON'],
    copy: '丸みのあるボリュームと、袖口のリブが生む静かなリズム。',
    material: 'NYLON 100%',
    color: 'GREY',
    sizes: '1 / 2',
    img: 'blouson-grey',
    heightScale: 0.78,
    onBody: 'blouson',
    fabric: 'greige',
  },
  {
    title: ['OFF OVER', 'SHIRT'],
    copy: '生成りのような柔らかな白と、ゆったりとした身幅のバランス。',
    material: 'COTTON 100%',
    color: 'OFF WHITE',
    sizes: '1 / 2',
    img: 'shirt-offwhite',
    heightScale: 0.95,
    onBody: 'shirt',
    fabric: 'light',
  },
  {
    title: ['AIR', 'SHELL'],
    copy: '薄いグレージュのナイロンが、光を受けて静かに表情を変える。',
    material: 'NYLON 100%',
    color: 'GREIGE',
    sizes: '1 / 2',
    img: 'blouson-greige',
    heightScale: 0.8,
    onBody: 'blouson',
    fabric: 'greige',
  },
  {
    title: ['TAILORED', 'COAT'],
    copy: '直線的なラペルと、膝下までの長さが描く縦のライン。',
    material: 'WOOL 80% / POLYESTER 20%',
    color: 'BLACK',
    sizes: '1 / 2',
    img: 'blazer-black',
    heightScale: 0.98,
    onBody: 'coat',
    fabric: 'black',
  },
  {
    title: ['PALE GREY', 'SHIRT'],
    copy: '淡いグレーの階調と、肌から離れる大きなシルエット。',
    material: 'COTTON 100%',
    color: 'PALE GREY',
    sizes: '1 / 2',
    img: 'shirt-grey',
    heightScale: 0.95,
    onBody: 'shirt',
    fabric: 'light',
  },
  {
    title: ['CHARCOAL', 'COAT'],
    copy: 'チャコールの深い色と、落ち感のあるウールの質感が重なる。',
    material: 'WOOL 90% / NYLON 10%',
    color: 'CHARCOAL',
    sizes: '1 / 2',
    img: 'coat-charcoal',
    heightScale: 1.0,
    onBody: 'coat',
    fabric: 'black',
  },
  {
    title: ['PALE OVER', 'SHIRT'],
    copy: '薄いグレージュの階調と、肌から離れる大きなシルエットを楽しむ一枚。',
    material: 'COTTON 94% / SILK 6%',
    color: 'PALE GREY',
    sizes: '1 / 2',
    img: 'shirt-pale',
    heightScale: 0.95,
    onBody: 'shirt',
    fabric: 'light',
  },
  {
    title: ['LINEN', 'SHIRT'],
    copy: '洗いこまれたリネンの表情と、風を通す軽やかさ。',
    material: 'LINEN 100%',
    color: 'OFF WHITE',
    sizes: '1 / 2',
    img: 'shirt-linen',
    heightScale: 0.95,
    onBody: 'shirt',
    fabric: 'light',
  },
  {
    title: ['GREY NYLON', 'JACKET'],
    copy: 'マットなグレーのナイロンと、無駄のないフロントの構成。',
    material: 'NYLON 100%',
    color: 'GREY',
    sizes: '1 / 2 / 3',
    img: 'jacket-grey',
    heightScale: 0.78,
    onBody: 'blouson',
    fabric: 'greige',
  },
  {
    title: ['OVERSIZED', 'SHIRT'],
    copy: '生成りに近いグレージュと、肩の落ちたシルエット。',
    material: 'COTTON 100%',
    color: 'GREIGE',
    sizes: '1 / 2 / 3',
    img: 'shirt-offwhite',
    heightScale: 0.95,
    onBody: 'shirt',
    fabric: 'light',
  },
  {
    title: ['LONG', 'COAT'],
    copy: '肩線を立てずに落とすことで生まれる、静かな縦の流れ。',
    material: 'WOOL 90% / CASHMERE 10%',
    color: 'BLACK',
    sizes: '1 / 2',
    img: 'coat-black',
    heightScale: 1.0,
    onBody: 'coat',
    fabric: 'black',
  },
  {
    title: ['VOLUME', 'BLOUSON'],
    copy: '軽いナイロンに丸みを持たせ、肩の力を抜いた一着。',
    material: 'NYLON 100%',
    color: 'GREIGE',
    sizes: '1 / 2',
    img: 'blouson-greige',
    heightScale: 0.8,
    onBody: 'blouson',
    fabric: 'greige',
  },
  {
    title: ['PALE', 'SHIRT'],
    copy: '淡い色と薄い生地が、光の中で輪郭をゆるめる。',
    material: 'COTTON 94% / SILK 6%',
    color: 'PALE GREY',
    sizes: '1 / 2',
    img: 'shirt-pale',
    heightScale: 0.95,
    onBody: 'shirt',
    fabric: 'light',
  },
  {
    title: ['SHELL', 'JACKET'],
    copy: '雨をはじくマットな質感と、余白のある身幅。',
    material: 'NYLON 100%',
    color: 'GREY',
    sizes: '1 / 2 / 3',
    img: 'blouson-grey',
    heightScale: 0.78,
    onBody: 'blouson',
    fabric: 'greige',
  },
  {
    title: ['LINEN OVER', 'SHIRT'],
    copy: '生成りのリネンを、あえて大きめに仕立てた一枚。',
    material: 'LINEN 100%',
    color: 'OFF WHITE',
    sizes: '1 / 2',
    img: 'shirt-linen',
    heightScale: 0.95,
    onBody: 'shirt',
    fabric: 'light',
  },
  {
    title: ['TAILORED', 'COAT'],
    copy: 'チャコールの落ち着いた色と、直線的なラペル。',
    material: 'WOOL 80% / POLYESTER 20%',
    color: 'CHARCOAL',
    sizes: '1 / 2',
    img: 'coat-charcoal',
    heightScale: 0.98,
    onBody: 'coat',
    fabric: 'black',
  },
  {
    title: ['OVERSIZED', 'SHIRT'],
    copy: '柔らかな白と、ゆとりのある身幅のバランス。',
    material: 'COTTON 100%',
    color: 'OFF WHITE',
    sizes: '1 / 2 / 3',
    img: 'shirt-offwhite',
    heightScale: 0.95,
    onBody: 'shirt',
    fabric: 'light',
  },
  {
    title: ['AIR', 'SHELL'],
    copy: '光の角度で表情を変える、薄手のナイロンシェル。',
    material: 'NYLON 100%',
    color: 'GREY',
    sizes: '1 / 2',
    img: 'jacket-grey',
    heightScale: 0.8,
    onBody: 'blouson',
    fabric: 'greige',
  },
  {
    title: ['WOOL', 'COAT'],
    copy: '落ち感のあるウールと、肩からまっすぐ落ちるライン。',
    material: 'WOOL 90% / CASHMERE 10%',
    color: 'BLACK',
    sizes: '1 / 2',
    img: 'coat-black',
    heightScale: 1.0,
    onBody: 'coat',
    fabric: 'black',
  },
  {
    title: ['NYLON', 'JACKET'],
    copy: '軽さと静けさを両立させた、日常のためのナイロン。',
    material: 'NYLON 100%',
    color: 'GREIGE',
    sizes: '1 / 2 / 3',
    img: 'blouson-greige',
    heightScale: 0.8,
    onBody: 'blouson',
    fabric: 'greige',
  },
  {
    title: ['PALE OVER', 'SHIRT'],
    copy: '淡いグレージュの階調を、より軽やかに仕立てた一枚。',
    material: 'COTTON 94% / SILK 6%',
    color: 'PALE GREY',
    sizes: '1 / 2',
    img: 'shirt-grey',
    heightScale: 0.95,
    onBody: 'shirt',
    fabric: 'light',
  },
]

const slugify = (title: string[], index: number) =>
  title.join('-').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + String(index + 1).padStart(2, '0')

export const GARMENTS: Garment[] = ROWS.map((row, i) => {
  const shot = SHOTS[row.img]
  return {
    slug: slugify(row.title, i),
    index: i,
    title: row.title,
    copy: row.copy,
    material: row.material,
    color: row.color,
    sizes: row.sizes,
    img: `/assets/garments/${row.img}.webp`,
    aspect: shot.aspect,
    hookX: shot.hookX,
    hookY: shot.hookY,
    heightScale: row.heightScale,
    onBody: `/assets/detail/onbody-${row.onBody}.jpg`,
    fabric: `/assets/detail/fabric-${row.fabric}.jpg`,
  }
})

export const garmentBySlug = (slug: string) => GARMENTS.find((g) => g.slug === slug)

export const ACCESSORIES: Accessory[] = [
  {
    slug: 'form-ring',
    index: 0,
    label: 'RING',
    title: 'FORM RING',
    copy: 'ゆるやかな起伏と、輪郭に残した揺らぎ。光を受ける角度によって、表情が静かに変わるリング。',
    material: 'SILVER 925',
    color: 'POLISHED SILVER',
    img: '/assets/accessory/acc-form-ring.webp',
    aspect: 533 / 528,
    x: 22,
    y: 27,
    size: 25,
    rotate: -12,
  },
  {
    slug: 'curb-bracelet',
    index: 1,
    label: 'BRACELET',
    title: 'CURB CHAIN',
    copy: '平らに叩かれたリンクが連なり、手首の動きに合わせて柔らかく光を返す。',
    material: 'SILVER 925',
    color: 'POLISHED SILVER',
    img: '/assets/accessory/acc-curb-bracelet.webp',
    aspect: 729 / 646,
    x: 50,
    y: 20,
    size: 27,
    rotate: 8,
  },
  {
    slug: 'cuff-ring',
    index: 2,
    label: 'RING',
    title: 'OPEN CUFF',
    copy: '閉じない円の余白が、指の線をそのままに受けとめる。',
    material: 'SILVER 925',
    color: 'BRUSHED SILVER',
    img: '/assets/accessory/acc-cuff-ring.webp',
    aspect: 463 / 304,
    x: 77,
    y: 31,
    size: 22,
    rotate: -6,
  },
  {
    slug: 'thick-chain',
    index: 3,
    label: 'BRACELET',
    title: 'THICK CHAIN',
    copy: '丸みのある太いリンクを、静かな間隔でつないだ一本。',
    material: 'SILVER 925',
    color: 'POLISHED SILVER',
    img: '/assets/accessory/acc-thick-chain.webp',
    aspect: 629 / 700,
    x: 30,
    y: 72,
    size: 28,
    rotate: 14,
  },
  {
    slug: 'pendant',
    index: 4,
    label: 'NECKLACE',
    title: 'FINE PENDANT',
    copy: '細いチェーンの先に、小さな有機のかたち。鎖骨の上で静かに揺れる。',
    material: 'SILVER 925',
    color: 'POLISHED SILVER',
    img: '/assets/accessory/acc-pendant.webp',
    aspect: 429 / 700,
    x: 57,
    y: 68,
    size: 33,
    rotate: -4,
  },
  {
    slug: 'signet-ring',
    index: 5,
    label: 'RING',
    title: 'SIGNET RING',
    copy: '平らな面と、丸みのある腕。削ぎ落とした形が指に馴染む。',
    material: 'SILVER 925',
    color: 'POLISHED SILVER',
    img: '/assets/accessory/acc-signet-ring.webp',
    aspect: 650 / 520,
    x: 81,
    y: 70,
    size: 24,
    rotate: 6,
  },
]

export const pad2 = (n: number) => String(n).padStart(2, '0')
