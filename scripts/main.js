// ❶ 画面の中の「画像（imgタグ）」を丸ごと捕まえて、myImageという箱に入れる
const myImage = document.querySelector("img");

// ❷ 画像に「クリックトラップ」を仕掛けるよ！
myImage.onclick = () => {
  // ❸ 今、表示されている画像の「ファイル名（居場所）」を調べて、mySrcという箱に入れる
  const mySrc = myImage.getAttribute("src");

  // ❹【もしも】今表示されているのが「最初のバッファ君」なら…
  if (mySrc === "images/b_14769401.jpg") {
    // 🌟2枚目の画像（buffaloes2.jpg）に変えなさい！
    myImage.setAttribute("src", "images/buffaloes2.jpg");
  } else {
    // 💀そうじゃない（すでに2枚目になっている）なら、最初のバッファ君に戻しなさい！
    myImage.setAttribute("src", "images/b_14769401.jpg");
  }
};

// ❶ 画面の中の「ボタン」と「タイトル（h1）」を捕まえて、箱に入れる
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

// ❷ 名前を入力させて、ブラウザの記憶に刻む「ジューサー（関数）」
// ❷ 名前を入力させて、ブラウザの記憶に刻む「ジューサー（関数）」【安全ガード付き！】
function setUserName() {
  // ポップアップを出して名前を入力してもらい、myNameという箱に入れる
  const myName = prompt("あなたの名前を入力してください。");

  // 🚨【もしも】名前の箱が「空っぽ（!myName）」だったら…
  if (!myName) {
    // 容赦なく、もう一度最初からこの関数（自分自身）をやり直しなさい！
    setUserName();
  } else {
    // ⭕️ ちゃんと名前が入っていたら、今まで通り保存してタイトルを書き換える
    localStorage.setItem("name", myName);
    myHeading.textContent = `バファローズは最高や、${myName} さん！`;
  }
}

// ❸ ページを開いた瞬間に動く「イエスノー診断（初期化コード）」
// もしも、ブラウザのメモ帳に「name」が登録されて【いない（!）】なら…
if (!localStorage.getItem("name")) {
  setUserName(); // 👉 名前を入力するポップアップを出してね！
} else {
  // すでに名前が保存されているなら、メモ帳から名前を取り出して「storedName」に入れる
  const storedName = localStorage.getItem("name");
  // その名前を使って、タイトルを書き換えてね！
  myHeading.textContent = `バファローズは最高や、${storedName} さん！`;
}

// ❹ ボタンをクリックしたときも、名前変更のポップアップを動かすトラップ
myButton.onclick = () => {
  setUserName();
};
