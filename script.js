
const characters = [
  { name: "いちごろう", rarity: "R", image: "images/cards/1.png" },
  { name: "ララ桜桃", rarity: "R", image: "images/cards/2.png" },
  { name: "アオイ", rarity: "R", image: "images/cards/3.png" },
  { name: "にゅーとん", rarity: "R", image: "images/cards/4.png" },
  { name: "キュルビス", rarity: "R", image: "images/cards/5.png" },
  { name: "美月", rarity: "R", image: "images/cards/6.png" },
  { name: "オズワルド", rarity: "SR", image: "images/cards/7.png" },
  { name: "ロッティ", rarity: "R", image: "images/cards/8.png" },
  { name: "イノセント", rarity: "SR", image: "images/cards/9.png" },
  { name: "フィオナ", rarity: "R", image: "images/cards/10.png" },
  { name: "ましゅまろ", rarity: "SSR", image: "images/cards/11.png" },
  { name: "ウィルバート", rarity: "SR", image: "images/cards/12.png" },
  { name: "モモ", rarity: "SR", image: "images/cards/13.png" },
  { name: "海桜", rarity: "SR", image: "images/cards/14.png" },
  { name: "橘秋", rarity: "R", image: "images/cards/15.png" },
  { name: "柚子葉", rarity: "SR", image: "images/cards/16.png" },
  { name: "レイモンド", rarity: "SR", image: "images/cards/17.png" },
  { name: "忌忌妖", rarity: "R", image: "images/cards/18.png" },
  { name: "好燕", rarity: "R", image: "images/cards/19.png" },
  { name: "キャラメル", rarity: "R", image: "images/cards/20.png" },
  { name: "ローズメリア", rarity: "SR", image: "images/cards/21.png" },
  { name: "風烏雀", rarity: "R", image: "images/cards/22.png" },
  { name: "オクト", rarity: "R", image: "images/cards/23.png" },
  { name: "ノーゼン", rarity: "SR", image: "images/cards/24.png" },
  { name: "クリスタル", rarity: "SR", image: "images/cards/25.png" },
  { name: "ロロア", rarity: "R", image: "images/cards/26.png" },
  { name: "イシュラ", rarity: "SSR", image: "images/cards/27.png" },
  { name: "如蘭", rarity: "SR", image: "images/cards/28.png" },
  { name: "マリアン", rarity: "R", image: "images/cards/29.png" },
  { name: "鈴音", rarity: "R", image: "images/cards/30.png" },
  { name: "キョウゲツ", rarity: "R", image: "images/cards/31.png" },
  { name: "リアム", rarity: "R", image: "images/cards/32.png" },
  { name: "灼桐", rarity: "SR", image: "images/cards/33.png" },
  { name: "マトル", rarity: "R", image: "images/cards/34.png" },
  { name: "ジユ", rarity: "SR", image: "images/cards/35.png" },
  { name: "ルミルティーナ", rarity: "R", image: "images/cards/36.png" },
  { name: "アリアシェンテ", rarity: "R", image: "images/cards/37.png" },
  { name: "アウレリウス", rarity: "SSR", image: "images/cards/38.png" },
  { name: "シノユキ", rarity: "SSR", image: "images/cards/39.png" },
  { name: "ベルツァリオーネ", rarity: "R", image: "images/cards/40.png" }
];
// 入手済みキャラクターの記録
let collected = JSON.parse(localStorage.getItem("collected")) || [];
// NEW!が付いているキャラクター
let newCharacters = JSON.parse(localStorage.getItem("newCharacters")) || [];

const button = document.getElementById("gacha-button");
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
  }, 600);
    
// NEWなら一瞬だけ周囲を光らせる
card.classList.remove("new-glow");

if (isNew) {
  card.classList.add("new-glow");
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

button.textContent = "もう一回！";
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
    const number = String(characters.indexOf(item) + 1).padStart(2, "0");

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

    document.getElementById("modal-name").textContent = item.name;
    modal.style.display = "flex";
  });

} else {
  const unknown = document.createElement("div");
  unknown.className = "collection-unknown";
  unknown.textContent = "?";
  cardItem.appendChild(unknown);
}


    const name = document.createElement("p");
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

  collectionCount.textContent = collected.length + " / 40 GET!";
  const progress = collected.length / characters.length * 100;
  document.getElementById("collection-progress-bar").style.width = progress + "%";

  // 最初はNo.順
  showCollection(characters);
});

// ガチャに戻る
collectionBack.addEventListener("click", function() {
  collectionScreen.style.display = "none";
  button.style.display = "inline-block";
  collectionOpen.style.display = "block";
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