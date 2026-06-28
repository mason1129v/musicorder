let check = document.getElementById("check-btn");
check.addEventListener("click", Check);
let tbody=document.getElementsByTagName("tbody")[0];

function Check(){
    //注文履歴があるかどうかを確認する
    if(count==0){
        window.alert("注文履歴がありません。");
        return;
    }

    let checkCheck =window.confirm("会計を行いますか？");

    if (!checkCheck) {
        return;
    }

    //合計金額をアラートで表示
    window.alert("合計で"+sumPrice+"円でした。");
    let rmTr=tbody.children;
    
    //注文履歴をクリアする
    for(let i=count-1;i>=0;i--){
        tbody.removeChild(rmTr[i]);
    }

    document.getElementById("defaultYen").textContent ="円";
    sumPrice=0
    count=0

    let nums = document.getElementsByClassName("num");
    for (let num of nums) {
        num.style.backgroundColor = "white";
    }
}