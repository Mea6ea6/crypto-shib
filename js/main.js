setInterval(function func(){
    var num = Number(document.getElementById("num").value);
    var result = num * 5;
    if (num < 0){
        result = 0;
    }
    else {
        document.getElementById("result").innerHTML = parseFloat(result.toFixed(16));
    }
    }, 500)