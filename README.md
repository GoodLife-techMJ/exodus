# 出埃及記：走出為奴之家

走進出埃及記的像素體驗遊戲（HD-2D 風格）。你是一位旅人，一章一章走過經文裡的地方，經文會隨著畫面逐句亮起。

**開始玩：https://goodlife-techmj.github.io/exodus/**

![遊戲畫面](cover.jpg)

上一卷：[創世記](https://goodlife-techmj.github.io/genesis/)

## 操作

- 手機：在畫面上拖曳
- 電腦：方向鍵或 WASD
- 進度存在自己的瀏覽器裡

## 目前的章節

- 第一章「苦工」
- 第二章「蒲草箱」
- 第三章「燒不壞的荊棘」
- 第四章「手裡的杖」
- 第五章「不給草」
- 第六章「我是耶和華」
- 第七章「水變作血」
- 第八章「青蛙、虱子、蒼蠅」
- 第九章「瘟疫、瘡、冰雹」
- 第十章「蝗蟲和黑暗」
- 第十一章「半夜」
- 第十二章「逾越」
- 第十三章「雲柱火柱」
- 第十四章「海中走乾地」
- 第十五章「海邊的歌」
- 第十六章「嗎哪」
- 第十七章「磐石出水」
- 第十八章「葉忒羅」
- 第十九章「西奈山」
- 第二十章「十誡」
- 第二十一章「典章」
- 第二十二章「賠還」
- 第二十三章「一年三次」
- 第二十四章「立約」

其他章節陸續製作中。

## 程式怎麼分

- `js/engine.js`、`world.js`、`hero.js`：畫面、地形、旅人
- `js/kit.js`、`stagecraft.js`、`troupe.js`、`egypt.js`、`signs.js`：各章共用的舞台零件
- `js/art.js`、`scenery.js`、`props.js`、`cast.js`、`places.js`：像素圖、人物、地方
- `js/scriptureNN.js`、`js/chNN.js`：每一章的經文和劇本

## 在自己的電腦上執行

不需要安裝或編譯，用任何靜態網頁伺服器打開這個資料夾就可以，例如：

```
python3 -m http.server 8000
```

再用瀏覽器開啟 http://localhost:8000

## 出處與授權

- 經文：FHL和合本，取自[信望愛站](https://bible.fhl.net/index.html)
- 3D 程式庫：[three.js](https://threejs.org/)（MIT）
- 字型：俐方體 11 號（Cubic 11）、思源宋體（Noto Serif CJK TC，SIL OFL 1.1）

授權全文放在 `licenses/`。
