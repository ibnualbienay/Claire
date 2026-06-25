let allProducts = [];

fetch("./data.json")
    .then(function (res) {
        return res.json();
    })
    .then(function (data) {
        allProducts = data;
        render(data);
    })
    .catch(console.log);

function addToCart(item) {
    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];
    let ada = false;
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id == item.id) {
            cart[i].qty++;
            ada = true;
        }
    }

    if (!ada) {
        item.qty = 1;
        cart.push(item);
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
    alert("Barang dimasukkan ke keranjang!");
}

function render(data) {
    let c =
        document.getElementById("product-list");
    c.innerHTML = "";

    for (let i = 0; i < data.length; i++) {
        let item = data[i];
        let card =
            document.createElement("div");
        card.className =
            "cursor-pointer hover:scale-105 transition";

        card.innerHTML = `
        <div class="bg-white border border-stone-100 p-3">
            <a href="detail.html?id=${item.id}&from=home">
                <div class="h-56 flex items-center justify-center bg-stone-50 mb-4">
                    <img src="${item.image}"

                    class="h-full w-auto object-contain">
                </div>
                <h3 class="text-xs tracking-widest mb-2">
                ${item.title.slice(0, 35)}
                </h3>
                <p class="text-sm mb-3">
                Rp ${item.price}
                </p>
            </a>
            <button class="btn text-xs border px-3 py-2">
            ADD TO CART
            </button>
        </div>
        `;

        let btn =
            card.querySelector(".btn");
        btn.onclick = function (e) {
            e.preventDefault();
            addToCart(item);
        };
        c.appendChild(card);
    }
}

document.getElementById("search").oninput = function () {

    let cari =
        this.value.toLowerCase();
    let hasil =
        allProducts.filter(function (item) {
            return item.title
                .toLowerCase()
                .includes(cari);
        });
    render(hasil);
}