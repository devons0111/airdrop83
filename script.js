document.addEventListener('DOMContentLoaded', () => {
    const products = [
        {
            name: 'Instagram Account',
            image: 'images/instagram.png',
            followers: '15k',
            posts: 500,
            price: 120,
            description: 'High-engagement account perfect for fashion influencers.'
        },
        {
            name: 'TikTok Account',
            image: 'images/tiktok.png',
            followers: '50k',
            videos: 100,
            price: 300,
            description: 'Viral potential with a young and active audience.'
        },
        {
            name: 'YouTube Channel',
            image: 'images/youtube.png',
            subscribers: '5k',
            videos: 50,
            price: 500,
            description: 'Monetized channel in the gaming niche.'
        },
        {
            name: 'Twitter Account',
            image: 'images/twitter.png',
            followers: '25k',
            tweets: 2000,
            price: 200,
            description: 'Great for news and tech enthusiasts.'
        },
        {
            name: 'Facebook Page',
            image: 'images/facebook.png',
            likes: '100k',
            posts: 1000,
            price: 400,
            description: 'Established page for a local business or community.'
        },
        // Add 5 more products to make it 10
        {
            name: 'Instagram Account',
            image: 'images/instagram.png',
            followers: '5k',
            posts: 200,
            price: 80,
            description: 'A starter account with a loyal following.'
        },
        {
            name: 'TikTok Account',
            image: 'images/tiktok.png',
            followers: '100k',
            videos: 250,
            price: 500,
            description: 'Premium account with a massive reach.'
        },
        {
            name: 'YouTube Channel',
            image: 'images/youtube.png',
            subscribers: '1k',
            videos: 20,
            price: 150,
            description: 'Perfect for a new creator to get a head start.'
        },
        {
            name: 'Twitter Account',
            image: 'images/twitter.png',
            followers: '10k',
            tweets: 1000,
            price: 150,
            description: 'Active account with a focus on marketing.'
        },
        {
            name: 'Facebook Page',
            image: 'images/facebook.png',
            likes: '50k',
            posts: 500,
            price: 250,
            description: 'Well-managed page with high engagement rates.'
        }
    ];

    const productGrid = document.querySelector('.product-grid');
    const searchInput = document.querySelector('.filter-search input[type="text"]');
    const priceRange = document.querySelector('.filter-search input[type="range"]');
    const searchButton = document.querySelector('.filter-search button');

    function createProductCard(product) {
        return `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.followers} Followers</p>
                <p>${product.posts || product.videos || product.tweets || product.likes} Posts</p>
                <p class="price">$${product.price}</p>
                <p class="description">${product.description}</p>
                <button class="buy-now">Buy Now</button>
            </div>
        `;
    }

    function renderProducts(productsToRender) {
        productGrid.innerHTML = productsToRender.map(createProductCard).join('');
    }

    function filterProducts() {
        const searchTerm = searchInput.value.toLowerCase();
        const maxPrice = parseInt(priceRange.value);

        const filteredProducts = products.filter(product => {
            const nameMatch = product.name.toLowerCase().includes(searchTerm);
            const priceMatch = product.price <= maxPrice;
            return nameMatch && priceMatch;
        });

        renderProducts(filteredProducts);
    }

    searchButton.addEventListener('click', filterProducts);
    searchInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            filterProducts();
        }
    });

    renderProducts(products);
});
