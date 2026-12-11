
const calculateButton = document.getElementById("calculate");
const resetButton = document.getElementById("reset");

calculateButton.addEventListener("click", () => {
  const l = Number(document.getElementById("l").value);
  const n = Number(document.getElementById("n").value);
  const t = Number(document.getElementById("t").value);
  const N = Number(document.getElementById("N").value);

  const inputs = ["l", "n", "t", "N"];

  for (const id of inputs) {
    const element = document.getElementById(id);

    if (element.value === "" || !Number.isFinite(Number(element.value))) {
      alert("4つの値をすべて入力してください。");
      element.focus();
      return;
    }

    if (Number(element.value) < 0) {
      alert("負の値は入力できません。");
      element.focus();
      return;
    }
  }

  let result = 100 * Math.log2(l + 1) * ((Math.sqrt(8*n + 1) - 1) / 2) * 2*(Math.log(t) / Math.log(60)) * (4 - 2*Math.log10(N) / 3) / 64;
  result = Math.round(result * 1000) / 1000;

  if (result === null) {
    document.getElementById("result").textContent =
      "計算式を設定してください";
    return;
  }

  document.getElementById("result").textContent = result;
});

resetButton.addEventListener("click", () => {
  ["l", "n", "t", "N"].forEach(id => {
    document.getElementById(id).value = "";
  });

  document.getElementById("result").textContent =
    "　";
});


if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then(() => {
        console.log("オフライン対応が有効になりました");
      })
      .catch(error => {
        console.error("登録エラー:", error);
      });
  });
}
