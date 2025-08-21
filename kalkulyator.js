
document.body.style.backgroundColor = "yellow";

document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.alignItems = "center";
document.body.style.justifyContent = "center";
document.body.style.height = "100vh";


let inputs = document.querySelectorAll("input");
inputs.forEach(input => {
    input.style.width = "150px";
    input.style.padding = "10px";
    input.style.margin = "10px";
    input.style.borderRadius = "5px";
    input.style.border = "1px solid #000";
    input.style.fontSize = "16px";
    input.style.textAlign = "center";
});


let buttons = document.querySelectorAll("button");
buttons.forEach(btn => {
    btn.style.backgroundColor = "red";   // qırmızı düymə
    btn.style.color = "black";           // qara yazı
    btn.style.border = "none";
    btn.style.padding = "10px 20px";
    btn.style.margin = "5px";
    btn.style.borderRadius = "8px";
    btn.style.fontSize = "16px";
    btn.style.cursor = "pointer";

    btn.addEventListener("mouseover", () => {
        btn.style.opacity = "0.8";
    });
    btn.addEventListener("mouseout", () => {
        btn.style.opacity = "1";
    });
});


let resultBox = document.getElementById("result");
resultBox.style.marginTop = "20px";
resultBox.style.fontSize = "20px";
resultBox.style.fontWeight = "bold";
resultBox.style.color = "black";


function calculate(operation) {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let result;

    if (isNaN(num1) || isNaN(num2)) {
        resultBox.innerText = "Zəhmət olmasa ədədləri daxil edin!";
        return;
    }

    if (operation === "plus") {
        result = num1 + num2;
    } else if (operation === "minus") {
        result = num1 - num2;
    } else if (operation === "mult") {
        result = num1 * num2;
    } else if (operation === "divide") {
        
            result = num1 / num2;
        
    }

    resultBox.innerText = "Nəticə: " + result;
}



document.getElementById("plus").onclick = () => calculate("plus");
document.getElementById("minus").onclick = () => calculate("minus");
document.getElementById("mult").onclick = () => calculate("mult");
document.getElementById("divide").onclick = () => calculate("divide");
