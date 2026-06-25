fetch("./data.json")
    .then(function (res) {
        return res.json();
    })
    .then(function (data) {

        let c = document.getElementById("product-list");
        c.innerHTML = "";

        for (let i = 0; i < data.length; i++) {
            let item = data[i];
            let card = document.createElement("div");

            card.className =
                "cursor-pointer hover:scale-105 transition";
            card.innerHTML = `
        <a href="detail.html?id=${item.id}&from=landing">
            <div class="bg-white border border-stone-100 p-3">
                <div class="h-56 flex items-center justify-center bg-stone-50 mb-4">
                    <img src="${item.image}"
                    class="h-full w-auto object-contain">
                </div>

                <h3 class="text-xs tracking-widest mb-2">
                    ${item.title.slice(0, 35)}
                </h3>
                <p class="text-sm">
                    Rp ${item.price}
                </p>
            </div>
        </a>
        `;
            c.appendChild(card);
        }
    })

    .catch(console.log);