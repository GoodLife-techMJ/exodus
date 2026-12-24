// 出埃及記的人物：頭髮、頭帶的顏色（w 女、nb 沒有鬍子、eg 埃及人的項圈）
import { GARB, HAIR, WHO } from './art.js';
Object.assign(WHO, {
  shiphrah: { w: 1, hair: 'grey', band: '#f0c890' }, puah: { w: 1, hair: 'brown', band: '#a8e0d0' }, overseer: { hair: 'black', nb: 1, eg: 1, band: '#c03a2a' },
  amram: { hair: 'dark', band: '#a0c8f0' }, jochebed: { w: 1, hair: 'dark', band: '#a0c8f0' }, miriam: { w: 1, hair: 'auburn', band: '#ffd070' }, princess: { w: 1, hair: 'black', eg: 1, crown: '#58c0c8' },
  mosesboy: { hair: 'dark', nb: 1, eg: 1, band: '#ffd24a' }, mosesyoung: { hair: 'dark', nb: 1, eg: 1, band: '#ffd24a' }, mosesmid: { hair: 'dark', band: '#f4e2a8' }, moses: { hair: 'grey', band: '#f4e2a8' }, aaron: { hair: 'white', band: '#7ab8f0' },
  zipporah: { w: 1, hair: 'black', band: '#f0905a' }, jethro: { hair: 'white', band: '#e8a040' }, gershom: { hair: 'black', nb: 1, band: '#f0c070' }, eliezer: { hair: 'dark', nb: 1, band: '#90d0b0' },
  joshua: { hair: 'dark', band: '#e8604c' }, hur: { hair: 'grey', band: '#c8a8e8' },
});
// 祭司：亞倫和他四個兒子。名字後面加 Robed 就是穿上聖衣以後的樣子（頭髮換成細麻布的冠冕、裹頭巾）
HAIR.turban = ['#a89c84', '#d0c6ae', '#f0e8d4', '#fffcf0']; GARB.linen = ['#9c9078', '#ccc2aa', '#f0e8d4', '#fffcf0']; GARB.azure = ['#142454', '#24448c', '#3c70c0', '#7cacec'];
Object.assign(WHO, {
  nadab: { hair: 'black', band: '#a0c8f0' }, abihu: { hair: 'auburn', band: '#f0c860' }, eleazar: { hair: 'dark', nb: 1, band: '#9fe0a0' }, ithamar: { hair: 'brown', nb: 1, band: '#f0b0b8' }, bezalel: { hair: 'dark', band: '#f0c040' }, oholiab: { hair: 'auburn', band: '#80c8d8' },
  aaronRobed: { hair: 'turban', band: '#f0c040', vest: 2 }, nadabRobed: { hair: 'turban', nb: 1, band: '#d0c6ae', vest: 1 }, abihuRobed: { hair: 'turban', nb: 1, band: '#d0c6ae', vest: 1 }, eleazarRobed: { hair: 'turban', nb: 1, band: '#d0c6ae', vest: 1 }, ithamarRobed: { hair: 'turban', nb: 1, band: '#d0c6ae', vest: 1 },
});
// 摩西從西奈山下來，面皮發光；用帕子蒙上臉
Object.assign(WHO, { mosesRadiant: { hair: 'grey', band: '#fff0b0', face: 'radiant' }, mosesVeiled: { hair: 'grey', band: '#f4e2a8', face: 'veiled' } });
