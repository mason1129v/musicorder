let order = document.getElementById("order-btn");
order.addEventListener("click", Order);

let count = 0;
let sumPrice = 0;

function Order() {
    let total = 0;

    let nums = document.getElementsByClassName("num");
    let priceInt = document.getElementsByName("price-int");

    // 負数がある場合
    for (let i = 0; i < nums.length; i++) {
        if (Number(nums[i].value) < 0) {
            window.alert("個数の指定が不正です。");

            for (let num of nums) {
                num.style.backgroundColor = "pink";
                num.value = 0;
            }
            return;
        }

        total += Number(nums[i].value) *Number(priceInt[i].textContent);
    }

    // 個数が全部0の場合
    if (total === 0) {
        window.alert("すべての注文個数が0です。");

        //背景色を変更する
        for (let num of nums) {
            num.style.backgroundColor = "pink";
        }

        return;
    }

    //背景色を変更する
    for (let num of nums) {
        num.style.backgroundColor = "white";
    }

    //注文確認
    let orderCheck =window.confirm("注文します。よろしいですか？");

    if (!orderCheck) {
        for (let num of nums) {
            num.value = 0;
        }
        return;
    }

    window.alert("合計金額は " + total + " 円です。");

    //注文履歴への追加する
    let tbody = document.querySelector("tbody");
    let last = document.querySelector(".last-tr");

    let newTr = document.createElement("tr");

    tbody.insertBefore(newTr, last);

    let tdCount = document.createElement("td");
    tdCount.textContent = (++count) + "回目";
    newTr.appendChild(tdCount);

    for (let i = 0; i < nums.length; i++) {
        let td = document.createElement("td");
        td.textContent = nums[i].value;
        newTr.appendChild(td);
    }

    //全合計金額を追加する
    let tdTotal = document.createElement("td");

    let span1 = document.createElement("span");
    span1.textContent = total;

    let span2 = document.createElement("span");
    span2.textContent = "円";

    tdTotal.append(span1, span2);

    newTr.appendChild(tdTotal);

    sumPrice += total;

    document.getElementById("defaultYen").textContent =sumPrice + "円";

    // 入力欄を0に戻す
    for (let num of nums) {
        num.value = 0;
    }
}