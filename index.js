 let cartCount = 0;
let total = 0;

function addToCart(name, price) {
    cartCount++;
    total += price;

    document.getElementById("cartCount").innerText = cartCount;
    document.getElementById("totalPrice").innerText = total;

    let li = document.createElement("li");
    li.innerText = name + " - ₹" + price;

    let removeBtn = document.createElement("button");
    removeBtn.innerText = "Remove";
    removeBtn.style.marginLeft = "10px";

    removeBtn.onclick = function () {
        cartCount--;
        total -= price;
        li.remove();

        document.getElementById("cartCount").innerText = cartCount;
        document.getElementById("totalPrice").innerText = total;
    };

    li.appendChild(removeBtn);
    document.getElementById("cartList").appendChild(li);
}