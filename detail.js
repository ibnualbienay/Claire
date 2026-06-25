let container = document.getElementById("detail-produk");

let params = new URLSearchParams(location.search);

let id = params.get("id");

let from = params.get("from");


document.getElementById("product").onclick = function () {

    if (from == "landing") {

        location.href = "landing.html#produk";

    }
    else {

        location.href = "home.html#produk";

    }

};

function tambahKeKeranjang(produk) {

    if (from == "landing") {

        alert("Login dulu untuk memasukkan keranjang!");

        location.href = "login.html";

        return;

    }



    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];



    let ada = cart.find(
        item => item.id == produk.id
    );


    if (ada) {

        ada.qty++;

    }
    else {

        produk.qty = 1;

        cart.push(produk);

    }



    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    alert("Barang masuk ke keranjang!");

}





function beliProduk() {

    if (from == "landing") {

        alert("Login dulu untuk membeli!");

        location.href = "login.html";

        return;

    }


    alert("Pembelian berhasil!");

}




fetch("./data.json")

    .then(function (res) {

        return res.json();

    })


    .then(function (data) {


        let produk = data.find(function (item) {

            return item.id == id;

        });



        container.innerHTML = `


    <div class="grid grid-cols-2 gap-16 items-center">


        <div class="bg-stone-50 p-10 flex justify-center">


            <img src="${produk.image}"

            class="h-96 object-contain">


        </div>




        <div>


            <h1 class="text-2xl font-serif tracking-widest mb-4">

            ${produk.title}

            </h1>




            <p class="text-stone-500 mb-4">

            ${produk.category}

            </p>




            <p class="text-lg mb-6">

            Rp ${produk.price}

            </p>




            <p class="text-sm text-stone-600 mb-10">

            ${produk.description}

            </p>




            <button id="buy"

            class="bg-black text-white px-5 py-2 text-xs mr-3">

            BUY NOW

            </button>





            <button id="add-cart"

            class="border border-black px-5 py-2 text-xs">

            ADD TO CART

            </button>




            <button id="back"

            class="block mt-10 text-xs text-stone-500">

            BACK

            </button>

        </div>

    </div>

    `;

        let produkSerupa = data.filter(function (item) {

            return item.category == produk.category
                && item.id != produk.id;

        });


        let html = `

<h2 class="text-xs tracking-widest mt-20 mb-8">
SIMILAR PRODUCTS
</h2>

<div class="grid grid-cols-4 gap-6">

`;




        document.getElementById("buy").onclick = function () {

            beliProduk();

        };



        document.getElementById("add-cart").onclick = function () {

            tambahKeKeranjang(produk);

        };



        document.getElementById("back").onclick = function () {
            if (from == "landing") {

                location.href = "landing.html";

            }
            else {

                location.href = "home.html";

            }


        };



    })



    .catch(function (err) {

        console.log(err);

    });