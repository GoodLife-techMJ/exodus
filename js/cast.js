// 出埃及記的人物：頭髮、頭帶的顏色（w 女、nb 沒有鬍子、eg 埃及人的項圈）
import { WHO } from './art.js';
Object.assign(WHO, {
  shiphrah: { w: 1, hair: 'grey', band: '#f0c890' }, puah: { w: 1, hair: 'brown', band: '#a8e0d0' }, overseer: { hair: 'black', nb: 1, eg: 1, band: '#c03a2a' },
  amram: { hair: 'dark', band: '#a0c8f0' }, jochebed: { w: 1, hair: 'dark', band: '#a0c8f0' }, miriam: { w: 1, hair: 'auburn', band: '#ffd070' }, princess: { w: 1, hair: 'black', eg: 1, crown: '#58c0c8' },
  mosesboy: { hair: 'dark', nb: 1, eg: 1, band: '#ffd24a' }, mosesyoung: { hair: 'dark', nb: 1, eg: 1, band: '#ffd24a' }, mosesmid: { hair: 'dark', band: '#f4e2a8' }, moses: { hair: 'grey', band: '#f4e2a8' }, aaron: { hair: 'white', band: '#7ab8f0' },
  zipporah: { w: 1, hair: 'black', band: '#f0905a' }, jethro: { hair: 'white', band: '#e8a040' }, gershom: { hair: 'black', nb: 1, band: '#f0c070' }, eliezer: { hair: 'dark', nb: 1, band: '#90d0b0' },
  joshua: { hair: 'dark', band: '#e8604c' }, hur: { hair: 'grey', band: '#c8a8e8' },
});
