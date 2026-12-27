
const characters = [
{ name: "苺郎",  reading: "いちごろう", rarity: "R", image: "images/cards/1.png", description: "素直で優しい。碧苺の妹。" },
  { name: "ララ桜桃",  reading: "さくらんぼ", rarity: "R", image: "images/cards/2.png" , description: "元気な居候。細かいこと気にしない。" },
  { name: "碧苺",   reading: "アオイ",rarity: "R", image: "images/cards/3.png", description: "ツンデレヤンキー。苺郎の兄。"  },
  { name: "ましゅまろ", rarity: "SSR", image: "images/cards/11.png", description: "超レア猫人外。碧苺のペット。"  },
  { name: "にゅーとん", rarity: "R", image: "images/cards/4.png" , description: "リンゴ大好き。不老不死。" },
  { name: "キュルビス", rarity: "R", image: "images/cards/5.png" , description: "ハロウィン大好き。方向音痴。"},
  { name: "美月",   reading: "みつき",rarity: "R", image: "images/cards/6.png", description: "コミュ力おばけ。自称キュルビスの親友。" },
  { name: "オズワルド", rarity: "SR", image: "images/cards/7.png", description: "女尊男卑の遊び人。凄腕魔法使い。" },
  { name: "ロッティ", rarity: "R", image: "images/cards/8.png" , description: "ドジっ子見習い魔法使い。オズワルドの弟子。"},
  { name: "イノセント", rarity: "SR", image: "images/cards/9.png" , description: "仕事人間。オズワルドの同僚。"},
  { name: "フィオナ", rarity: "R", image: "images/cards/10.png" , description: "真面目で努力家。イノセントの弟子。"},
  { name: "ウィルバート", rarity: "SR", image: "images/cards/12.png" , description: "歴史好きの自由人。オズワルドの兄。"},
  { name: "モモ", rarity: "SR", image: "images/cards/13.png" , description: "愛称はモモちゃん。ララの親友。"},
  { name: "海桜",   reading: "メイオウ",rarity: "SR", image: "images/cards/14.png" , description: "頼れる兄貴肌。ララの兄弟子。"},
  { name: "橘秋",   reading: "キシュウ",rarity: "R", image: "images/cards/15.png" , description: "自称海桜の舎弟。アニキマジリスペクト。"},
  { name: "柚子葉",   reading: "ユズハ",rarity: "SR", image: "images/cards/16.png" , description: "吸血鬼絶対殺すマン。イノセントのお隣さん。"},
  { name: "レイモンド", rarity: "SR", image: "images/cards/17.png", description: "好戦的な吸血鬼。愛称はレモンくん。" },
  { name: "忌忌妖",   reading: "イミキヨ",rarity: "R", image: "images/cards/18.png" , description: "好燕の主人。歩くの嫌い。"},
  { name: "好燕",   reading: "コーエン",rarity: "R", image: "images/cards/19.png" , description: "忌忌妖の従者。パシリ属性。"},
  { name: "灼桐",   reading: "シャクドウ",rarity: "SR", image: "images/cards/33.png" , description: "子悪党組織のリーダー。利己主義下衆野郎。"},
  { name: "クリスタル", rarity: "SR", image: "images/cards/25.png" , description: "癇癪持ち吸血鬼。女王気質。"},
  { name: "風烏雀",   reading: "フウジャク",rarity: "R", image: "images/cards/22.png" , description: "噓つきギャンブラー。灼桐のスパイ。"},
  { name: "ノーゼン", rarity: "SR", image: "images/cards/24.png", description: "脳筋人狼。灼桐の用心棒。" },
  { name: "オクト", rarity: "R", image: "images/cards/23.png", description: "天才生意気少年。子悪党組織の機械担当。"  },
  { name: "如蘭",   reading: "ゆら",rarity: "SR", image: "images/cards/28.png" , description: "刀使いお姉さん。食いしん坊。" },
  { name: "キョウゲツ", rarity: "R", image: "images/cards/31.png" , description: "闇属性人外。ましゅまろの協力者。" },
  { name: "リアム", rarity: "R", image: "images/cards/32.png" , description: "慈善活動家人外。自称暴力反対主義者。" },
  { name: "ロロア", rarity: "R", image: "images/cards/26.png" , description: "目玉大好き魔女。リアム事務所所属。" },
  { name: "イシュラ", rarity: "SSR", image: "images/cards/27.png" , description: "腕力最強牛人外。リアム事務所所属。" },
  { name: "マトル", rarity: "R", image: "images/cards/34.png" , description: "弱虫臆病人外。リアム事務所所属。" },
  { name: "ルミルティーナ", rarity: "R", image: "images/cards/36.png" , description: "人形大好き魔女。ロロアの犯罪者仲間。" },
  { name: "アリアシェンテ", rarity: "R", image: "images/cards/37.png" , description: "ルミルティーナの操り人形。意識はない。" },
  { name: "キャラメル", rarity: "R", image: "images/cards/20.png" , description: "うざかわ猫人外。フィオナのペット。" },
  { name: "マリアン", rarity: "R", image: "images/cards/29.png" , description: "ゆめかわ見習い魔法使い。ロッティの友達。" },
  { name: "ベルツァリオーネ", rarity: "R", image: "images/cards/40.png" , description: "アイドル系ピエロ。読書好き。" },
  { name: "ローズメリア", rarity: "SR", image: "images/cards/21.png" , description: "仲間想いの人狼。ましゅまろの知り合い。" },
  { name: "鈴音",   reading: "すずね",rarity: "R", image: "images/cards/30.png" , description: "幽霊系女子。恋愛脳。" },
  { name: "ジユ", rarity: "SR", image: "images/cards/35.png" , description: "人外マスコット。アウレリウス作。" },
  { name: "シノユキ", rarity: "SSR", image: "images/cards/39.png", description: "人間絶対殺すマン。アウレリウスの協力者。"  },
  { name: "アウレリウス", rarity: "SSR", image: "images/cards/38.png", description: "長生き頑固お爺ちゃん。大魔法使い。"  },
  { name: "いちごろう", rarity: "SSR", image: "images/cards/41.png" , description: "皆には優しいけどアオイには塩対応。" },
  { name: "ララ", rarity: "SSR", image: "images/cards/42.png" , description: "ましゅまろの名付け親。未だにラムネマロと迷っている。"},
  { name: "アオイ", rarity: "SSR", image: "images/cards/43.png", description: "可愛いと言うと怒る。アオイちゃんと呼んでも怒る。" },
  { name: "イチゴロウ", rarity: "R", image: "images/cards/0.png" , description: "謎の生き物。苺郎のペット。"  }
];

// カード裏面を先読み
["R", "SR", "SSR"].forEach(function(rarity) {
  const img = new Image();
  img.src = "images/cards/back-" + rarity + ".png";
});

// 入手済みキャラクターの記録
let collected = JSON.parse(localStorage.getItem("collected")) || [];
// NEW!が付いているキャラクター
let newCharacters = JSON.parse(localStorage.getItem("newCharacters")) || [];

const button = document.getElementById("gacha-button");
button.classList.add("title-button");

button.disabled = true;

if (document.readyState === "complete") {
  button.disabled = false;
} else {
  window.addEventListener("load", function() {
    button.disabled = false;
  });
}

const card = document.getElementById("gacha-card");
const character = document.getElementById("character");
const characterImage = document.getElementById("character-image");
const rarity = document.getElementById("rarity");
const message = document.getElementById("message");
const cardInner = document.getElementById("card-inner");
const backRarity = document.getElementById("back-rarity");
// レアリティ抽選
function drawRarity() {
  const random = Math.random() * 100;

  if (random < 5) {
    return "SSR";
  } else if (random < 30) {
    return "SR";
  } else {
    return "R";
  }
}

// ガチャを回す
button.addEventListener("click", function() {
  document.getElementById("gacha-logo").style.display = "none";
button.disabled = true;
  const selectedRarity = drawRarity();

  const candidates = characters.filter(
    item => item.rarity === selectedRarity
  );

  const index = Math.floor(Math.random() * candidates.length);
  const selected = candidates[index];
 // 初めて引いたキャラか判定
const isNew = !collected.includes(selected.name);

// 入手済みに追加（重複は記録しない）
if (isNew) {
  collected.push(selected.name);
  localStorage.setItem("collected", JSON.stringify(collected));

  newCharacters.push(selected.name);
  localStorage.setItem("newCharacters", JSON.stringify(newCharacters));
}

// NEW!表示
const gachaNew = document.getElementById("gacha-new");

if (isNew) {
  gachaNew.style.display = "block";
} else {
  gachaNew.style.display = "none";
}
// キャラクター表示
characterImage.src = selected.image;
characterImage.alt = selected.name;
document.getElementById("character-name").textContent = selected.name;
const outsideName = document.getElementById("outside-name");
outsideName.textContent = selected.name;
outsideName.classList.remove("name-show");

const stars = {
  R: "★★★",
  SR: "★★★★",
  SSR: "★★★★★"
};

rarity.textContent = selected.rarity + stars[selected.rarity];
message.textContent = "";

card.style.display = "block";

// レアリティ設定
card.className = "card " + selected.rarity.toLowerCase();
// レアリティに合わせてカード裏を変更
const backImage = document.querySelector("#card-back img");
backImage.src = "images/cards/back-" + selected.rarity + ".png";

// カードを裏向きに戻す
cardInner.classList.add("no-transition");
cardInner.classList.remove("flipped");
void cardInner.offsetWidth;
cardInner.classList.remove("no-transition");
// SSRが出たら画面を光らせる
if (selected.rarity === "SSR") {
  const flash = document.getElementById("ssr-flash");
  flash.classList.remove("active");
  void flash.offsetWidth;
  flash.classList.add("active");
}
// 裏面を下からふわっと登場
card.classList.remove("show", "pop", "new-glow");
void card.offsetWidth;
card.classList.add("show");

// 0.8秒後にカードをめくる
setTimeout(function() {
  cardInner.classList.add("flipped");

 // めくり終わってからポンッ！
setTimeout(function() {
  card.classList.remove("pop");
  void card.offsetWidth;
  card.classList.add("pop");

setTimeout(function() {
  button.disabled = false;

  outsideName.classList.remove("name-show");
  void outsideName.offsetWidth;
  outsideName.classList.add("name-show");

}, 600);

// NEWなら一瞬だけ周囲を光らせる
cardInner.classList.remove("new-glow");
void cardInner.offsetWidth;

if (isNew) {
  cardInner.classList.add("new-glow");
}

// SSRだけカード周囲のふわーっ
if (selected.rarity === "SSR") {
  card.classList.remove("glow");
  void card.offsetWidth;
  card.classList.add("glow");
}

    // SSR・SRは表面のラミネート
    if (selected.rarity === "SSR" || selected.rarity === "SR") {
      const front = document.getElementById("card-front");
      front.classList.remove("sheen");
      void front.offsetWidth;
      front.classList.add("sheen");
    }

  }, 800);
}, 800);
button.classList.remove("title-button");
button.textContent = "もう一回！";
document.getElementById("title-back").style.display = "block";
});
// タイトルに戻る
const titleBack = document.getElementById("title-back");

titleBack.addEventListener("click", function() {
  card.style.display = "none";
  document.getElementById("collection-screen").style.display = "none";

const outsideName = document.getElementById("outside-name");
outsideName.textContent = "";
outsideName.classList.remove("name-show");

  button.textContent = "ガチャを回す！";
  button.disabled = false;
  button.classList.add("title-button");

  button.style.display = "block";
  collectionOpen.style.display = "block";
  titleBack.style.display = "none";

  document.getElementById("gacha-logo").style.display = "block";
});

// コレクション画面
const collectionOpen = document.getElementById("collection-open");
const collectionBack = document.getElementById("collection-back");
const collectionScreen = document.getElementById("collection-screen");
const collectionList = document.getElementById("collection-list");
const collectionCount = document.getElementById("collection-count");

// カード一覧を表示する関数
function showCollection(sortedCharacters) {
  collectionList.innerHTML = "";

  sortedCharacters.forEach(function(item) {
    const isCollected = collected.includes(item.name);

    const cardItem = document.createElement("div");
    cardItem.className = "collection-card"; 
    const number = item.name === "イチゴロウ"
  ? "0"
  : String(characters.indexOf(item) + 1).padStart(2, "0");
    const no = document.createElement("div");
    no.className = "collection-number";
    no.textContent = "No." + number;
    cardItem.appendChild(no);
  if (isCollected) {
  const imageBox = document.createElement("div");
  imageBox.className = "collection-image-box";

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.name;
  imageBox.appendChild(img);

  if (newCharacters.includes(item.name)) {
    const newBadge = document.createElement("div");
    newBadge.className = "new-badge";
    newBadge.textContent = "NEW!";
    imageBox.appendChild(newBadge);
  }

  cardItem.appendChild(imageBox);

  img.addEventListener("click", function() {
    // NEW!を消す
newCharacters = newCharacters.filter(function(name) {
  return name !== item.name;
});

localStorage.setItem("newCharacters", JSON.stringify(newCharacters));

// NEW!バッジを画面から消す
const badge = imageBox.querySelector(".new-badge");
if (badge) {
  badge.remove();
}
    const modal = document.getElementById("card-modal");
    const modalImage = document.getElementById("modal-image");

    modalImage.src = item.image;
    document.getElementById("modal-number").textContent =
      "No." + String(characters.indexOf(item) + 1).padStart(2, "0");
document.getElementById("modal-reading").textContent =
  item.reading || "";
const modalName = document.getElementById("modal-name");
const modalReading = document.getElementById("modal-reading");

if (item.name === "ララ桜桃") {
  modalReading.textContent = "";
  modalName.innerHTML = 'ララ<ruby>桜桃<rt>さくらんぼ</rt></ruby>';
} else {
  modalReading.textContent = item.reading || "";
  modalName.textContent = item.name;
}
    document.getElementById("modal-description").textContent =
  item.description || "";
    modal.style.display = "flex";
  });

} else {
  const unknown = document.createElement("div");
  unknown.className = "collection-unknown";
  unknown.textContent = "?";
  cardItem.appendChild(unknown);
}


const name = document.createElement("p");
name.className = "collection-name";
    name.textContent = isCollected ? item.name : "？？？";
    cardItem.appendChild(name);

    collectionList.appendChild(cardItem);
  });
}

// コレクションを開く
collectionOpen.addEventListener("click", function() {
  card.style.display = "none";
  button.style.display = "none";
  collectionOpen.style.display = "none";
  collectionScreen.style.display = "block";
    document.getElementById("title-back").style.display = "none";
  document.getElementById("gacha-logo").style.display = "none";

const count = characters.filter(function(item) {
  return collected.includes(item.name);
}).length;

const progress = count / characters.length * 100;
document.getElementById("collection-progress-bar").style.width = progress + "%";

if (count >= characters.length) {
  collectionCount.textContent = "COMPLETE!!";
  collectionCount.classList.add("complete");
} else {
  collectionCount.textContent = count + " / " + characters.length + " GET!";
  collectionCount.classList.remove("complete");
}
  // 最初はNo.順
  showCollection(characters);
});

// ガチャに戻る
collectionBack.addEventListener("click", function() {
  collectionScreen.style.display = "none";
  button.style.display = "inline-block";
  collectionOpen.style.display = "block";
  document.getElementById("gacha-logo").style.display = "block";
});

// 拡大表示を閉じる
const cardModal = document.getElementById("card-modal");

cardModal.addEventListener("click", function() {
  cardModal.style.display = "none";
});

// 並び替えタブ
const sortTabs = document.querySelectorAll(".sort-tab");

sortTabs.forEach(function(tab) {
  tab.addEventListener("click", function() {

    sortTabs.forEach(function(t) {
      t.classList.remove("active");
    });

    tab.classList.add("active");

    let sortedCharacters = [...characters];

    // レアリティ順
    if (tab.dataset.sort === "rarity") {
      const order = { SSR: 0, SR: 1, R: 2 };

      sortedCharacters.sort(function(a, b) {
        return order[a.rarity] - order[b.rarity];
      });
    }

    // 入手済み優先
    if (tab.dataset.sort === "collected") {
      sortedCharacters.sort(function(a, b) {
        return collected.includes(b.name) - collected.includes(a.name);
      });
    }

    showCollection(sortedCharacters);
  });
});
// データリセット
const resetButton = document.getElementById("reset-button");

resetButton.addEventListener("click", function() {
  const answer = confirm("入手したキャラクターをすべてリセットしますか？");

  if (answer) {
    localStorage.removeItem("collected");
    localStorage.removeItem("newCharacters");
    location.reload();
  }
});