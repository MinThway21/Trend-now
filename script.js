"use strict";

/* =================================

   1. PRODUCT DATA

================================= */

const PRODUCTS = [

    // SMARTPHONE

    {

        id: "phone-iphone17",

        category: "smartphone",

        categoryLabel: "スマホ",

        brand: "Apple",

        name: "iPhone 17",

        tag: "SMARTPHONE",

        description: "Appleのスマートフォン。カメラや操作性をチェック。",

        detail: "iOS / Apple製スマートフォン。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800",

        official: "https://www.apple.com/jp/iphone/"

    },

    {

        id: "phone-pixel",

        category: "smartphone",

        categoryLabel: "スマホ",

        brand: "Google",

        name: "Google Pixel シリーズ",

        tag: "SMARTPHONE",

        description: "GoogleのAndroidスマートフォン。",

        detail: "Android / Google製スマートフォン。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800",

        official: "https://store.google.com/jp/category/phones"

    },

    {

        id: "phone-galaxy",

        category: "smartphone",

        categoryLabel: "スマホ",

        brand: "Samsung",

        name: "Galaxy S シリーズ",

        tag: "SMARTPHONE",

        description: "SamsungのAndroidスマートフォン。",

        detail: "Android / Samsung製スマートフォン。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800",

        official: "https://www.samsung.com/jp/smartphones/"

    },

    {

        id: "phone-aquos",

        category: "smartphone",

        categoryLabel: "スマホ",

        brand: "SHARP",

        name: "AQUOS sense シリーズ",

        tag: "SMARTPHONE",

        description: "日常使いに便利なSHARPのスマートフォン。",

        detail: "Android / SHARP製スマートフォン。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",

        official: "https://www.sharp.co.jp/k-tai/"

    },


    // FASHION

    {

        id: "fashion-zara",

        category: "fashion",

        categoryLabel: "ファッション",

        brand: "ZARA",

        name: "ZARA",

        tag: "FASHION",

        description: "トレンドを取り入れたファッションアイテム。",

        detail: "スペイン発のファッションブランド。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800",

        official: "https://www.zara.com/jp/"

    },

    {

        id: "fashion-uniqlo",

        category: "fashion",

        categoryLabel: "ファッション",

        brand: "UNIQLO",

        name: "UNIQLO",

        tag: "FASHION",

        description: "シンプルで日常に使いやすい服。",

        detail: "日本発のアパレルブランド。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",

        official: "https://www.uniqlo.com/jp/ja/"

    },

    {

        id: "fashion-beams",

        category: "fashion",

        categoryLabel: "ファッション",

        brand: "BEAMS",

        name: "BEAMS",

        tag: "FASHION",

        description: "国内外のブランドやスタイルを提案。",

        detail: "日本のセレクトショップ。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800",

        official: "https://www.beams.co.jp/"

    },

    {

        id: "fashion-stussy",

        category: "fashion",

        categoryLabel: "ファッション",

        brand: "STUSSY",

        name: "STUSSY",

        tag: "FASHION",

        description: "ストリートスタイルで知られるブランド。",

        detail: "アメリカ発のストリートウェアブランド。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800",

        official: "https://www.stussy.jp/"

    },


    // SHOES

    {

        id: "shoes-mexico66",

        category: "shoes",

        categoryLabel: "シューズ",

        brand: "Onitsuka Tiger",

        name: "MEXICO 66",

        tag: "SHOES",

        description: "細身のシルエットとレトロなデザイン。",

        detail: "Onitsuka Tigerの定番モデル。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",

        official: "https://www.onitsukatiger.com/jp/ja-jp/"

    },

    {

        id: "shoes-newbalance",

        category: "shoes",

        categoryLabel: "シューズ",

        brand: "New Balance",

        name: "574",

        tag: "SHOES",

        description: "幅広いコーディネートに合わせやすいモデル。",

        detail: "New Balanceの定番スニーカー。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=800",

        official: "https://shop.newbalance.jp/"

    },

    {

        id: "shoes-adidas",

        category: "shoes",

        categoryLabel: "シューズ",

        brand: "adidas",

        name: "Samba",

        tag: "SHOES",

        description: "クラシックなデザインのスニーカー。",

        detail: "adidasの定番モデル。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800",

        official: "https://www.adidas.jp/"

    },

    {

        id: "shoes-asics",

        category: "shoes",

        categoryLabel: "シューズ",

        brand: "ASICS",

        name: "GEL-KAYANO シリーズ",

        tag: "SHOES",

        description: "ランニング向けの機能性を備えたシリーズ。",

        detail: "ASICSのランニングシューズ。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800",

        official: "https://www.asics.com/jp/ja-jp/"

    },

    {

        id: "shoes-nike",

        category: "shoes",

        categoryLabel: "シューズ",

        brand: "NIKE",

        name: "Air Max シリーズ",

        tag: "SHOES",

        description: "エアクッションを取り入れたスニーカー。",

        detail: "Nikeのスニーカーシリーズ。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=800",

        official: "https://www.nike.com/jp/"

    },

    {

        id: "shoes-salomon",

        category: "shoes",

        categoryLabel: "シューズ",

        brand: "Salomon",

        name: "XT-6",

        tag: "SHOES",

        description: "アウトドア由来のデザインが特徴。",

        detail: "Salomonの人気シリーズ。",

        priceLabel: "価格は公式サイトで確認",

        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800",

        official: "https://salomon.jp/"

    }

];


/* =================================

   2. LOCAL STORAGE

================================= */

const STORAGE_KEYS = {

    favorites: "trendNow:favorites",

    compare: "trendNow:compare"

};

function readList(key) {

    try {

        const data = JSON.parse(

            localStorage.getItem(key) || "[]"

        );

        return Array.isArray(data) ? data : [];

    } catch (error) {

        return [];

    }

}

function saveList(key, list) {

    localStorage.setItem(

        key,

        JSON.stringify(list)

    );

}

function getProduct(id) {

    return PRODUCTS.find(

        product => product.id === id

    );

}


/* =================================

   3. HTML ESCAPE

================================= */

function escapeHTML(value) {

    return String(value).replace(

        /[&<>"']/g,

        character => ({

            "&": "&amp;",

            "<": "&lt;",

            ">": "&gt;",

            '"': "&quot;",

            "'": "&#39;"

        })[character]

    );

}


/* =================================

   4. HEADER COUNT

================================= */

function updateHeaderCounts() {

    const favoriteCount =

        readList(STORAGE_KEYS.favorites).length;

    const compareCount =

        readList(STORAGE_KEYS.compare).length;

    document.querySelectorAll("#favoriteCount")

        .forEach(element => {

            element.textContent = favoriteCount;

        });

    document.querySelectorAll("#compareCount")

        .forEach(element => {

            element.textContent = compareCount;

        });

}


/* =================================

   5. PRODUCT CARD

================================= */

function productCard(product) {

    const favorites = readList(STORAGE_KEYS.favorites);

    const compare = readList(STORAGE_KEYS.compare);

    const liked = favorites.includes(product.id);

    const selected = compare.includes(product.id);

    return `
<article class="product-card">
<div class="product-image-wrap">
<span class="product-tag">

                    ${escapeHTML(product.tag)}
</span>
<img

                    src="${escapeHTML(product.image)}"

                    alt="${escapeHTML(product.name)}"

                    loading="lazy"

                    onerror="this.style.display='none'"
>
</div>
<p class="product-category">

                ${escapeHTML(product.categoryLabel)}

                /

                ${escapeHTML(product.brand)}
</p>
<h3>

                ${escapeHTML(product.name)}
</h3>
<p class="product-brand">

                ${escapeHTML(product.brand)}
</p>
<p class="product-description">

                ${escapeHTML(product.description)}
</p>
<p class="product-meta">

                ${escapeHTML(product.priceLabel)}
</p>
<div class="product-actions">
<button

                    class="small-button favorite ${liked ? "selected" : ""}"

                    data-action="favorite"

                    data-id="${product.id}"
>

                    ${liked ? "♥ お気に入り済み" : "♡ お気に入り"}
</button>
<button

                    class="small-button ${selected ? "selected" : ""}"

                    data-action="compare"

                    data-id="${product.id}"
>

                    ${selected ? "✓ 比較中" : "⇄ 比較に追加"}
</button>
<a

                    class="small-button"

                    href="${escapeHTML(product.official)}"

                    target="_blank"

                    rel="noopener noreferrer"
>

                    公式サイト ↗
</a>
</div>
</article>

    `;

}


/* =================================

   6. DISPLAY PRODUCTS

================================= */

function renderProducts(container, products) {

    if (!container) return;

    container.innerHTML = products

        .map(productCard)

        .join("");

    const emptyState =

        document.getElementById("emptyState");

    if (emptyState) {

        emptyState.classList.toggle(

            "hidden",

            products.length !== 0

        );

    }

    const resultCount =

        document.getElementById("resultCount");

    if (resultCount) {

        resultCount.textContent =

            `${products.length} 件の商品`;

    }

}


/* =================================

   7. FAVORITE FUNCTION

================================= */

function toggleFavorite(id) {

    let favorites =

        readList(STORAGE_KEYS.favorites);

    if (favorites.includes(id)) {

        favorites = favorites.filter(

            item => item !== id

        );

    } else {

        favorites.push(id);

    }

    saveList(

        STORAGE_KEYS.favorites,

        favorites

    );

    updateHeaderCounts();

}


/* =================================

   8. COMPARE FUNCTION

================================= */

function toggleCompare(id) {

    let compare =

        readList(STORAGE_KEYS.compare);

    if (compare.includes(id)) {

        compare = compare.filter(

            item => item !== id

        );

    } else {

        if (compare.length >= 3) {

            alert(

                "比較できる商品は最大3つまでです。"

            );

            return;

        }

        compare.push(id);

    }

    saveList(

        STORAGE_KEYS.compare,

        compare

    );

    updateHeaderCounts();

}


/* =================================

   9. BUTTON EVENTS

================================= */

document.addEventListener("click", event => {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = button.dataset.id;

    if (button.dataset.action === "favorite") {

        toggleFavorite(id);

        refreshCurrentPage();

    }

    if (button.dataset.action === "compare") {

        toggleCompare(id);

        refreshCurrentPage();

    }

});


/* =================================

   10. REFRESH CURRENT PAGE

================================= */

function refreshCurrentPage() {

    const page = document.body.dataset.page;

    if (page === "home") {

        renderProducts(

            document.getElementById("featuredProducts"),

            PRODUCTS.slice(0, 6)

        );

    }

    if (page === "category") {

        applyCategoryFilters();

    }

    if (page === "search") {

        runGlobalSearch(

            document.getElementById("globalSearchInput")?.value || ""

        );

    }

    if (page === "favorites") {

        renderFavorites();

    }

    if (page === "compare") {

        renderComparison();

    }

}


/* =================================

   11. CATEGORY SEARCH AND FILTER

================================= */

function applyCategoryFilters() {

    const category =

        document.body.dataset.category;

    const query = (

        document.getElementById("pageSearch")?.value || ""

    ).trim().toLowerCase();

    const brand =

        document.getElementById("brandFilter")?.value || "";

    const sort =

        document.getElementById("sortSelect")?.value || "recommended";

    let products = PRODUCTS.filter(

        product => product.category === category

    );

    // Search

    if (query) {

        products = products.filter(product => {

            const text = (

                product.name + " " +

                product.brand + " " +

                product.description

            ).toLowerCase();

            return text.includes(query);

        });

    }

    // Brand Filter

    if (brand) {

        products = products.filter(

            product => product.brand === brand

        );

    }

    // Sorting

    if (sort === "name") {

        products.sort((a, b) =>

            a.name.localeCompare(b.name, "ja")

        );

    }

    if (sort === "likes") {

        const favorites =

            readList(STORAGE_KEYS.favorites);

        products.sort((a, b) =>

            favorites.includes(b.id) -

            favorites.includes(a.id)

        );

    }

    renderProducts(

        document.getElementById("productList"),

        products

    );

}


/* =================================

   12. CATEGORY PAGE SETUP

================================= */

function setupCategoryPage() {

    const category =

        document.body.dataset.category;

    const brands = [

        ...new Set(

            PRODUCTS

                .filter(product => product.category === category)

                .map(product => product.brand)

        )

    ];

    const select =

        document.getElementById("brandFilter");

    if (select) {

        brands.forEach(brand => {

            const option =

                document.createElement("option");

            option.value = brand;

            option.textContent = brand;

            select.appendChild(option);

        });

    }

    document.getElementById("pageSearch")

        ?.addEventListener("input", applyCategoryFilters);

    document.getElementById("brandFilter")

        ?.addEventListener("change", applyCategoryFilters);

    document.getElementById("sortSelect")

        ?.addEventListener("change", applyCategoryFilters);

    applyCategoryFilters();

}


/* =================================

   13. GLOBAL SEARCH

================================= */

function runGlobalSearch(query) {

    const keyword =

        (query || "").trim().toLowerCase();

    let products = PRODUCTS;

    if (keyword) {

        products = PRODUCTS.filter(product => {

            const text = (

                product.name + " " +

                product.brand + " " +

                product.categoryLabel + " " +

                product.description

            ).toLowerCase();

            return text.includes(keyword);

        });

    }

    renderProducts(

        document.getElementById("productList"),

        products

    );

}


function setupSearchPage() {

    const input =

        document.getElementById("globalSearchInput");

    const params =

        new URLSearchParams(location.search);

    const keyword =

        params.get("q") || "";

    if (input) {

        input.value = keyword;

    }

    runGlobalSearch(keyword);

    document.getElementById("globalSearchForm")

        ?.addEventListener("submit", event => {

            event.preventDefault();

            const value = input.value.trim();

            history.replaceState(

                null,

                "",

                "search.html?q=" + encodeURIComponent(value)

            );

            runGlobalSearch(value);

        });

}


/* =================================

   14. FAVORITE PAGE

================================= */

function renderFavorites() {

    const ids =

        readList(STORAGE_KEYS.favorites);

    const products = ids

        .map(getProduct)

        .filter(Boolean);

    renderProducts(

        document.getElementById("productList"),

        products

    );

}


/* =================================

   15. COMPARE PAGE

================================= */

function renderComparison() {

    const ids =

        readList(STORAGE_KEYS.compare);

    const products = ids

        .map(getProduct)

        .filter(Boolean);

    const area =

        document.getElementById("comparisonArea");

    const empty =

        document.getElementById("emptyState");

    if (empty) {

        empty.classList.toggle(

            "hidden",

            products.length !== 0

        );

    }

    if (!area) return;

    if (products.length === 0) {

        area.innerHTML = "";

        return;

    }

    const rows = [

        ["商品名", product => product.name],

        ["ブランド", product => product.brand],

        ["カテゴリー", product => product.categoryLabel],

        ["特徴", product => product.description],

        ["詳細", product => product.detail],

        ["価格", product => product.priceLabel]

    ];

    area.innerHTML = `
<div class="comparison-wrap">
<table class="comparison-table">
<tbody>
<tr>
<th>比較項目</th>

                        ${products.map(product => `
<td class="comparison-product">
<img

                                    src="${escapeHTML(product.image)}"

                                    alt="${escapeHTML(product.name)}"
>
<strong>

                                    ${escapeHTML(product.name)}
</strong>
<button

                                    class="small-button"

                                    data-action="compare"

                                    data-id="${product.id}"
>

                                    比較から削除
</button>
</td>

                        `).join("")}
</tr>

                    ${rows.map(([label, getValue]) => `
<tr>
<th>${label}</th>

                            ${products.map(product => `
<td>

                                    ${escapeHTML(getValue(product))}
</td>

                            `).join("")}
</tr>

                    `).join("")}
<tr>
<th>公式サイト</th>

                        ${products.map(product => `
<td>
<a

                                    class="text-link"

                                    href="${escapeHTML(product.official)}"

                                    target="_blank"

                                    rel="noopener noreferrer"
>

                                    公式サイト ↗
</a>
</td>

                        `).join("")}
</tr>
</tbody>
</table>
</div>

    `;

}


/* =================================

   16. MOBILE MENU

================================= */

function setupMenu() {

    const toggle =

        document.getElementById("menuToggle");

    const nav =

        document.querySelector(".main-nav");

    toggle?.addEventListener("click", () => {

        const open =

            nav.classList.toggle("open");

        toggle.setAttribute(

            "aria-expanded",

            String(open)

        );

    });

}


/* =================================

   17. CLEAR BUTTONS

================================= */

function setupClearButtons() {

    const clearFavorites =

        document.getElementById("clearFavorites");

    clearFavorites?.addEventListener("click", () => {

        if (confirm("お気に入りをすべて削除しますか？")) {

            saveList(STORAGE_KEYS.favorites, []);

            updateHeaderCounts();

            renderFavorites();

        }

    });


    const clearCompare =

        document.getElementById("clearCompare");

    clearCompare?.addEventListener("click", () => {

        saveList(STORAGE_KEYS.compare, []);

        updateHeaderCounts();

        renderComparison();

    });

}


/* =================================

   18. START WEBSITE

================================= */

document.addEventListener("DOMContentLoaded", () => {

    updateHeaderCounts();

    setupMenu();

    setupClearButtons();

    const page =

        document.body.dataset.page;

    if (page === "home") {

        renderProducts(

            document.getElementById("featuredProducts"),

            PRODUCTS.slice(0, 6)

        );

    }

    if (page === "category") {

        setupCategoryPage();

    }

    if (page === "search") {

        setupSearchPage();

    }

    if (page === "favorites") {

        renderFavorites();

    }

    if (page === "compare") {

        renderComparison();

    }

});
 