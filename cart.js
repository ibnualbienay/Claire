let cart = JSON.parse(localStorage.getItem("cart")) || [];
let container = document.getElementById("cart-list");

function saveCart() {
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
}

function tampilCart() {
    container.innerHTML = "";

    if (cart.length == 0) {
        container.innerHTML =
            "<p class='text-sm'>Cart masih kosong</p>";
        return;
    }

    cart.forEach(function (item, index) {
        let card = document.createElement("div");

        card.className =
            "flex items-center justify-between border border-stone-100 p-5 hover:shadow-sm";
        card.innerHTML = `
        <div class="flex items-center gap-6">
            <a href="detail.html?id=${item.id}">
                <img src="${item.image}"
                class="h-32 w-28 object-contain bg-stone-50 cursor-pointer">
            </a>

            <div>
                <a href="detail.html?id=${item.id}">
                    <h3 class="text-xs tracking-widest mb-3 cursor-pointer">
                        ${item.title.slice(0, 35)}
                    </h3>
                </a>
                <p class="text-sm mb-3">
                        $ ${item.price}
                </p>
            </div>
        </div>

        <div class="flex items-center gap-4">
            <button class="minus border px-2">
                -
            </button>
            <span>
                ${item.qty || 1}
            </span>
            <button class="plus border px-2">
                +
            </button>
            <button class="remove border px-3 py-2 text-xs">
                REMOVE
            </button>
            <input type="checkbox"
            class="select"
            data-id="${item.id}">
        </div>
        `;

        card.querySelector(".plus")
            .onclick = function () {
                item.qty = (item.qty || 1) + 1;
                saveCart();
                tampilCart();
            };

        card.querySelector(".minus")
            .onclick = function () {
                if (item.qty > 1) {
                    item.qty--;
                    saveCart();
                    tampilCart();
                }
            };

        card.querySelector(".remove")
            .onclick = function () {
                cart.splice(index, 1);
                saveCart();
                tampilCart();
                alert("Barang dihapus");
            };
        container.appendChild(card);
    });
}

tampilCart();

document
    .getElementById("delete-selected")
    .onclick = function () {

        let checked =
            document.querySelectorAll(".select:checked");
        checked.forEach(function (box) {
            cart = cart.filter(function (item) {
                return item.id != box.dataset.id;
            });
        });

        saveCart();
        tampilCart();

    };