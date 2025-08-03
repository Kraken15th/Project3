
const categories = [
    {
        name: "Fruits",
        image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Fresh, organic fruits bursting with natural sweetness and vital nutrients"
    },
    {
        name: "Vegetables",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Crisp, farm-fresh vegetables grown with care and sustainable practices"
    },
    {
        name: "Herbs",
        image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Aromatic herbs that add flavor and medicinal benefits to your meals"
    },
    {
        name: "Oil Plants",
        image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Premium oil-producing plants for healthy cooking and nutrition"
    },
    {
        name: "Flowers",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Beautiful edible flowers that enhance both taste and presentation"
    },
    {
        name: "Small Trees",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        description: "Compact fruit and nut trees perfect for vertical farming systems"
    }
];

const products = [

    { name: "Organic Strawberries", category: "fruits", price: 12, image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Sweet, juicy strawberries packed with vitamin C and antioxidants." },
    { name: "Fresh Blueberries", category: "fruits", price: 15, image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Antioxidant-rich blueberries perfect for smoothies and desserts." },
    { name: "Organic Apples", category: "fruits", price: 8, image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Crisp, naturally sweet apples grown without pesticides." },
    { name: "Premium Cherries", category: "fruits", price: 18, image: "https://images.unsplash.com/photo-1528821128474-27f963b062bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Sweet, tart cherries rich in anti-inflammatory compounds." },
    { name: "Organic Grapes", category: "fruits", price: 14, image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Seedless grapes perfect for snacking or wine making." },


    { name: "Fresh Kale", category: "vegetables", price: 10, image: "https://images.unsplash.com/photo-1515023115689-589c33041d3c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Nutrient-dense superfood perfect for salads and smoothies." },
    { name: "Organic Carrots", category: "vegetables", price: 7, image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Sweet, crunchy carrots rich in beta-carotene." },
    { name: "Fresh Spinach", category: "vegetables", price: 9, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Iron-rich spinach leaves perfect for salads and cooking." },
    { name: "Organic Broccoli", category: "vegetables", price: 11, image: "https://images.unsplash.com/photo-1459411621453-7b69ccf3e0f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Fresh broccoli crowns packed with vitamins and minerals." },
    { name: "Bell Peppers", category: "vegetables", price: 13, image: "https://images.unsplash.com/photo-1525607551316-4a8e16d1f9ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Colorful bell peppers rich in vitamin C and flavor." },


    { name: "Fresh Basil", category: "herbs", price: 6, image: "https://images.unsplash.com/photo-1618375569909-3c8616cf849d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Aromatic basil leaves perfect for Italian cuisine." },
    { name: "Organic Rosemary", category: "herbs", price: 8, image: "https://images.unsplash.com/photo-1565600346375-d9bbc4d65e3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Fragrant rosemary for seasoning and aromatherapy." },
    { name: "Fresh Mint", category: "herbs", price: 5, image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Refreshing mint leaves for teas and cocktails." },
    { name: "Organic Thyme", category: "herbs", price: 7, image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Delicate thyme with earthy, minty flavor." },
    { name: "Fresh Cilantro", category: "herbs", price: 4, image: "https://images.unsplash.com/photo-1583588461516-b2603beeff52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Vibrant cilantro leaves for Mexican and Asian dishes." },


    { name: "Sunflower Seeds", category: "oil-plants", price: 16, image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Premium sunflower seeds for oil extraction and snacking." },
    { name: "Sesame Plants", category: "oil-plants", price: 20, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "High-quality sesame plants for tahini and oil production." },
    { name: "Flax Seeds", category: "oil-plants", price: 22, image: "https://images.unsplash.com/photo-1577003833619-76bbd8f82948?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Omega-3 rich flax seeds for healthy oil production." },
    { name: "Olive Saplings", category: "oil-plants", price: 35, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Young olive trees for premium olive oil production." },
    { name: "Avocado Trees", category: "oil-plants", price: 45, image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Avocado trees producing nutrient-rich fruits and oils." },


    { name: "Edible Pansies", category: "flowers", price: 12, image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Beautiful, edible pansies for garnishing and salads." },
    { name: "Nasturtiums", category: "flowers", price: 10, image: "https://images.unsplash.com/photo-1469908708726-626e2fa1b44e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Peppery nasturtium flowers with vibrant colors." },
    { name: "Lavender", category: "flowers", price: 15, image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Aromatic lavender flowers for culinary and therapeutic use." },
    { name: "Calendula", category: "flowers", price: 9, image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Healing calendula flowers with anti-inflammatory properties." },
    { name: "Rose Petals", category: "flowers", price: 18, image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Organic rose petals for teas, desserts, and aromatherapy." },


    { name: "Dwarf Lemon Tree", category: "small-trees", price: 65, image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Compact lemon tree perfect for indoor growing." },
    { name: "Mini Orange Tree", category: "small-trees", price: 70, image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Small orange tree producing sweet, juicy fruits." },
    { name: "Dwarf Apple Tree", category: "small-trees", price: 60, image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Space-saving apple tree with full-sized fruits." },
    { name: "Fig Sapling", category: "small-trees", price: 55, image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Young fig tree producing sweet, nutritious fruits." },
    { name: "Pomegranate Tree", category: "small-trees", price: 75, image: "https://images.unsplash.com/photo-1541423263182-6c847042d614?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", description: "Antioxidant-rich pomegranate tree for vertical farming." }
];

let cartCount = 0;
let pendingProduct = null;


function loadCategories() {
    const container = document.getElementById("categoriesGrid");
    if (!container) return;

    container.innerHTML = "";
    categories.forEach(category => {
        const card = document.createElement("div");
        card.className = "category-card";
        card.innerHTML = `
            <img src="${category.image}" alt="${category.name}" onerror="this.src='https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'">
            <div class="category-card-content">
                <h4>${category.name}</h4>
                <p>${category.description}</p>
            </div>
        `;
        card.onclick = () => {
            window.location.href = `products.html?category=${category.name.toLowerCase().replace(' ', '-')}`;
        };
        container.appendChild(card);
    });
}


function loadProducts(filteredList = products) {
    const container = document.getElementById("productsContainer");
    if (!container) return;

    container.innerHTML = "";
    filteredList.forEach((product, index) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'">
                    <div class="card-content">
                        <h4>${product.name}</h4>
                        <div class="price">$${product.price}</div>
                    </div>
                </div>
                <div class="card-back">
                    <h4>${product.name}</h4>
                    <p>${product.description}</p>
                    <button class="add-to-cart-btn" onclick="addToCart('${product.name}')">Add to Cart</button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}


function addToCart(productName) {
    const signedIn = localStorage.getItem("signedIn");
    if (!signedIn) {

        localStorage.setItem("pendingProduct", productName);
        alert("Kindly sign in first");
        window.location.href = "signin.html";
        return;
    }

    const product = products.find(p => p.name === productName);
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(p => p.name === productName);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();


    if (event && event.target) {
        const button = event.target;
        const originalBackground = button.style.background;
        const originalText = button.textContent;
        button.style.background = 'linear-gradient(45deg, #4caf50, #2e7d32)';
        button.textContent = 'Added!';
        setTimeout(() => {
            button.style.background = originalBackground;
            button.textContent = originalText;
        }, 1000);
    }
}


function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById("cart-count");
    if (cartCountElement) {
        cartCountElement.textContent = count;
    }
}


function filterProducts() {
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const priceRange = document.getElementById("priceRange");

    if (!searchInput || !categoryFilter || !priceRange) return;

    const keyword = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const maxPrice = parseFloat(priceRange.value);

    const filtered = products.filter((product) => {
        return (
            (category === "all" || product.category === category) &&
            product.price <= maxPrice &&
            product.name.toLowerCase().includes(keyword)
        );
    });

    loadProducts(filtered);
}


function initializeFilters() {
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const priceRange = document.getElementById("priceRange");
    const priceValue = document.getElementById("priceValue");

    if (searchInput) searchInput.addEventListener("input", filterProducts);
    if (categoryFilter) categoryFilter.addEventListener("change", filterProducts);
    if (priceRange) {
        priceRange.addEventListener("input", () => {
            if (priceValue) priceValue.textContent = "Max: $" + priceRange.value;
            filterProducts();
        });
    }


    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam && categoryFilter) {
        categoryFilter.value = categoryParam;
        filterProducts();
    }
}


function checkPendingProduct() {
    const pendingProduct = localStorage.getItem("pendingProduct");
    const justSignedIn = localStorage.getItem("justSignedIn");

    if (pendingProduct && justSignedIn) {
        localStorage.removeItem("pendingProduct");
        localStorage.removeItem("justSignedIn");
        setTimeout(() => {
            addToCart(pendingProduct);
        }, 500);
    }
}