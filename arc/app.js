const productsDatabase = [
    {
        id: 1,
        original: "Plastic Toothbrush",
        alternative: "Bamboo Toothbrush",
        score: "9.5",
        image: "assets/bamboo_toothbrush.png",
        metrics: [
            { icon: "fa-leaf", title: "Biodegradability", text: "100% compostable handle, reducing landfill waste." },
            { icon: "fa-cloud", title: "Carbon Footprint", text: "Saves approximately 1.5kg of CO2 emissions per year." }
        ],
        keywords: ["toothbrush", "teeth", "dental", "brush", "plastic", "mouth"]
    },
    {
        id: 2,
        original: "Plastic Cling Wrap",
        alternative: "Beeswax Wraps / Silicone Stretch Lids",
        score: "8.8",
        image: "assets/beeswax_wraps.png",
        metrics: [
            { icon: "fa-recycle", title: "Reusability", text: "Washable and reusable for up to a year or more." },
            { icon: "fa-trash-can", title: "Waste Reduction", text: "Replaces 100s of meters of single-use plastic wrap." }
        ],
        keywords: ["wrap", "cling film", "saran", "plastic wrap", "food storage", "foil", "silicone"]
    },
    {
        id: 3,
        original: "Paper Towels",
        alternative: "Swedish Dishcloths",
        score: "9.2",
        image: "assets/swedish_dishcloths.png",
        metrics: [
            { icon: "fa-droplet", title: "Absorbency", text: "Absorbs 20x its weight in liquid." },
            { icon: "fa-tree", title: "Resource Savings", text: "One cloth replaces up to 17 rolls of paper towels." }
        ],
        keywords: ["paper towel", "towel", "napkin", "cleaning", "wipes", "tissue"]
    },
    {
        id: 4,
        original: "Liquid Body Wash",
        alternative: "Natural Soap Bars",
        score: "9.0",
        image: "assets/natural_soap_bars.png",
        metrics: [
            { icon: "fa-bottle-water", title: "Plastic-Free", text: "Eliminates the need for plastic bottle packaging." },
            { icon: "fa-truck-fast", title: "Transport Efficiency", text: "Lighter and requires less water to ship, lowering emissions." }
        ],
        keywords: ["body wash", "shower gel", "liquid soap", "shampoo", "bath"]
    },
    {
        id: 5,
        original: "Plastic Grocery Bags",
        alternative: "Reusable Canvas Totes",
        score: "9.8",
        image: "assets/canvas_tote_bag.png",
        metrics: [
            { icon: "fa-earth-americas", title: "Ocean Protection", text: "Prevents microplastics from entering marine ecosystems." },
            { icon: "fa-bag-shopping", title: "Durability", text: "One bag can replace over 500 single-use plastic bags." }
        ],
        keywords: ["bag", "grocery bag", "plastic bag", "shopping bag", "tote"]
    },
    {
        id: 6,
        original: "Disposable Coffee Cups",
        alternative: "Reusable Bamboo / Steel Travel Mugs",
        score: "9.4",
        image: "https://m.media-amazon.com/images/I/71y8+vjtAeL._SL1500_.jpg",
        metrics: [
            { icon: "fa-mug-hot", title: "Heat Retention", text: "Keeps drinks hot for hours while preventing burns." },
            { icon: "fa-trash", title: "Landfill Diversion", text: "Saves ~260 lined paper cups per year for a daily drinker." }
        ],
        keywords: ["coffee cup", "cup", "starbucks", "paper cup", "mug", "drink", "bamboo", "steel"]
    },
    {
        id: 7,
        original: "Plastic Straws",
        alternative: "Stainless Steel Straws",
        score: "8.5",
        metrics: [
            { icon: "fa-fish", title: "Wildlife Safety", text: "Drastically reduces harm to sea turtles and marine life." },
            { icon: "fa-arrows-rotate", title: "Infinite Lifespan", text: "Extremely durable, rust-proof, and easily recyclable." }
        ],
        keywords: ["straw", "plastic straw", "drink", "drinking"]
    },
    {
        id: 8,
        original: "Disposable Razors",
        alternative: "Safety Razor",
        score: "9.6",
        metrics: [
            { icon: "fa-coins", title: "Cost Effective", text: "Replacement blades cost pennies compared to cartridges." },
            { icon: "fa-recycle", title: "Zero Waste", text: "Steel blades are 100% recyclable, unlike mixed-material heads." }
        ],
        keywords: ["razor", "shaving", "disposable razor", "shaver", "gillette"]
    },
    {
        id: 9,
        original: "Plastic Water Bottle",
        alternative: "Stainless Steel / Glass Bottle",
        score: "9.7",
        image: "assets/reusable_water_bottle.png",
        metrics: [
            { icon: "fa-bottle-water", title: "Healthier Choice", text: "Zero microplastics leaching into your drinking water." },
            { icon: "fa-temperature-half", title: "Insulation", text: "Steel bottles can keep water cold for up to 24 hours." }
        ],
        keywords: ["water bottle", "bottle", "plastic bottle", "drinkware", "hydroflask", "glass"]
    },
    {
        id: 10,
        original: "Plastic Food Containers",
        alternative: "Glass Jars / Stainless Steel Lunch Boxes",
        score: "9.3",
        metrics: [
            { icon: "fa-bowl-food", title: "Toxin-Free", text: "No BPA or other chemicals leaching into heated food." },
            { icon: "fa-arrows-rotate", title: "Longevity", text: "Glass and steel won't stain or hold odors, lasting much longer." }
        ],
        keywords: ["tupperware", "container", "food container", "plastic container", "lunch box", "glass jar", "storage"]
    }
];

const elements = {
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    autocompleteDropdown: document.getElementById('autocompleteDropdown'),
    resultsGrid: document.getElementById('resultsGrid'),
    resultsInfo: document.getElementById('resultsInfo'),
    searchQueryDisplay: document.getElementById('searchQueryDisplay'),
    clearSearch: document.getElementById('clearSearch'),
    noResults: document.getElementById('noResults'),
    suggestForm: document.getElementById('suggestForm'),
    suggestOriginalInput: document.getElementById('suggestOriginalInput'),
    suggestAlternativeInput: document.getElementById('suggestAlternativeInput'),
    recentSuggestionsList: document.getElementById('recentSuggestionsList'),
    emptySuggestions: document.getElementById('emptySuggestions'),
    
    // AI Suggestion Panel DOM Elements
    aiSuggestPanel: document.getElementById('aiSuggestPanel'),
    aiSuggestLoading: document.getElementById('aiSuggestLoading'),
    aiSuggestContent: document.getElementById('aiSuggestContent'),
    aiSuggestScore: document.getElementById('aiSuggestScore'),
    aiSuggestAlternative: document.getElementById('aiSuggestAlternative'),
    aiSuggestTip: document.getElementById('aiSuggestTip'),
    aiSuggestApplyBtn: document.getElementById('aiSuggestApplyBtn'),
    aiSuggestDeclineBtn: document.getElementById('aiSuggestDeclineBtn'),
    aiSuggestSuccess: document.getElementById('aiSuggestSuccess'),
    
    // Secure Eco-Checkout Modal Elements
    checkoutModal: document.getElementById('checkoutModal'),
    checkoutBackdrop: document.getElementById('checkoutBackdrop'),
    checkoutContent: document.getElementById('checkoutContent'),
    closeCheckoutBtn: document.getElementById('closeCheckoutBtn'),
    checkoutActiveState: document.getElementById('checkoutActiveState'),
    checkoutSuccessState: document.getElementById('checkoutSuccessState'),
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutItemName: document.getElementById('checkoutItemName'),
    checkoutItemPrice: document.getElementById('checkoutItemPrice'),
    btnTotalPrice: document.getElementById('btnTotalPrice'),
    calcSubtotal: document.getElementById('calcSubtotal'),
    calcTotal: document.getElementById('calcTotal'),
    checkoutEcoImpactText: document.getElementById('checkoutEcoImpactText'),
    orderConfirmNumber: document.getElementById('orderConfirmNumber'),
    successImpactDetails: document.getElementById('successImpactDetails'),
    closeSuccessBtn: document.getElementById('closeSuccessBtn'),
    paymentCardNumber: document.getElementById('paymentCardNumber'),
    paymentCardExpiry: document.getElementById('paymentCardExpiry'),
    paymentCardCvv: document.getElementById('paymentCardCvv'),
    
    // Dashboard Stats Elements
    co2Counter: document.getElementById('co2Counter'),
    plasticCounter: document.getElementById('plasticCounter'),
    purchaseSavingsCounter: document.getElementById('purchaseSavingsCounter'),
    membersCounter: document.getElementById('membersCounter')
};

// Initialization
function init() {
    renderProducts(productsDatabase);
    setupEventListeners();
}

// Event Listeners
function setupEventListeners() {
    elements.searchBtn.addEventListener('click', handleSearch);
    elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    
    // Live search & Autocomplete (debounced)
    let timeout = null;
    elements.searchInput.addEventListener('input', () => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            const query = elements.searchInput.value.trim().toLowerCase();
            handleSearch();
            updateAutocomplete(query);
        }, 300);
    });

    // Hide autocomplete when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            elements.autocompleteDropdown.classList.add('hidden');
        }
    });

    elements.clearSearch.addEventListener('click', clearSearch);
    
    elements.suggestForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const original = elements.suggestOriginalInput.value.trim();
        const alternative = elements.suggestAlternativeInput.value.trim();
        
        if (original && alternative) {
            // Remove empty state if it exists
            if (elements.emptySuggestions) {
                elements.emptySuggestions.style.display = 'none';
            }
            
            // Create new suggestion item
            const item = document.createElement('div');
            item.className = 'recent-item';
            item.innerHTML = `
                <div class="recent-item-icon">
                    <i class="fa-solid fa-leaf"></i>
                </div>
                <div class="recent-item-details">
                    <div class="recent-item-original">Instead of: ${original}</div>
                    <div class="recent-item-alternative">${alternative}</div>
                </div>
                <i class="fa-solid fa-check" style="color: var(--accent); margin-left: auto;"></i>
            `;
            
            // Add to top of list
            elements.recentSuggestionsList.insertBefore(item, elements.recentSuggestionsList.firstChild);
            
            elements.suggestForm.reset();

            // Hide and reset AI suggestion panel state
            if (elements.aiSuggestPanel) {
                elements.aiSuggestPanel.classList.add('hidden');
                elements.aiSuggestLoading.classList.add('hidden');
                elements.aiSuggestContent.classList.add('hidden');
                elements.aiSuggestSuccess.classList.add('hidden');
                lastAiQuery = "";
                activeAiSuggestion = null;
            }
        }
    });

    // --- AI Suggestion Interactions ---
    let aiDebounceTimeout = null;
    let lastAiQuery = "";
    let activeAiSuggestion = null;

    elements.suggestOriginalInput.addEventListener('input', () => {
        const query = elements.suggestOriginalInput.value.trim();
        
        // Hide panel immediately if input is cleared or too short
        if (query.length < 3) {
            clearTimeout(aiDebounceTimeout);
            elements.aiSuggestPanel.classList.add('hidden');
            return;
        }

        // Avoid re-running for the same input
        if (query.toLowerCase() === lastAiQuery.toLowerCase()) {
            return;
        }

        clearTimeout(aiDebounceTimeout);

        // Show loading state
        elements.aiSuggestPanel.classList.remove('hidden');
        elements.aiSuggestLoading.classList.remove('hidden');
        elements.aiSuggestContent.classList.add('hidden');
        elements.aiSuggestSuccess.classList.add('hidden');

        aiDebounceTimeout = setTimeout(() => {
            lastAiQuery = query;
            const match = findEcoAlternative(query);
            activeAiSuggestion = match;

            if (match) {
                // Populate content
                elements.aiSuggestScore.textContent = match.score;
                elements.aiSuggestAlternative.textContent = match.alternative;
                elements.aiSuggestTip.textContent = match.tip;

                // Toggle visibility states
                elements.aiSuggestLoading.classList.add('hidden');
                elements.aiSuggestContent.classList.remove('hidden');
            } else {
                elements.aiSuggestPanel.classList.add('hidden');
            }
        }, 550); // Simulate realistic "AI thinking" duration for high premium feel
    });

    // Handle "Fill Eco-Alternative" click
    elements.aiSuggestApplyBtn.addEventListener('click', () => {
        if (activeAiSuggestion) {
            // Fill target input
            elements.suggestAlternativeInput.value = activeAiSuggestion.alternative;
            
            // Trigger visual feedback success glow
            elements.suggestAlternativeInput.classList.add('input-glow-success');
            
            // Toggle to success state inside panel
            elements.aiSuggestContent.classList.add('hidden');
            elements.aiSuggestSuccess.classList.remove('hidden');
            
            setTimeout(() => {
                elements.suggestAlternativeInput.classList.remove('input-glow-success');
            }, 1000);

            // Close the panel beautifully after 1.5 seconds
            setTimeout(() => {
                elements.aiSuggestPanel.classList.add('hidden');
            }, 1600);
        }
    });

    // Handle "No, write my own" or Dismiss click
    elements.aiSuggestDeclineBtn.addEventListener('click', () => {
        elements.aiSuggestPanel.classList.add('hidden');
    });

    // --- Secure Eco-Checkout Modal Interactions ---
    let activeProductToBuy = null;

    // Delegate click for "Buy Eco-Alternative" button inside resultsGrid
    elements.resultsGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.open-checkout-btn');
        if (btn) {
            const productId = parseInt(btn.getAttribute('data-product-id'), 10);
            const product = productsDatabase.find(p => p.id === productId);
            if (product) {
                activeProductToBuy = product;
                openCheckoutModal(product);
            }
        }
    });

    // Formatting card number: format as (0000 0000 0000 0000)
    elements.paymentCardNumber.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        let formatted = '';
        for (let i = 0; i < value.length && i < 16; i++) {
            if (i > 0 && i % 4 === 0) {
                formatted += ' ';
            }
            formatted += value[i];
        }
        e.target.value = formatted;
    });

    // Formatting expiry date: format as (MM/YY)
    elements.paymentCardExpiry.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        let formatted = '';
        if (value.length > 0) {
            formatted = value.substring(0, 2);
            if (value.length > 2) {
                formatted += '/' + value.substring(2, 4);
            }
        }
        e.target.value = formatted;
    });

    // CVV restriction
    elements.paymentCardCvv.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').substring(0, 3);
    });

    // Close Modal button click
    elements.closeCheckoutBtn.addEventListener('click', () => {
        elements.checkoutModal.classList.add('hidden');
    });

    // Backdrop click to close modal
    elements.checkoutBackdrop.addEventListener('click', () => {
        elements.checkoutModal.classList.add('hidden');
    });

    // Form Submit Handler
    elements.checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const placeBtn = document.getElementById('placeOrderBtn');
        const originalText = placeBtn.innerHTML;
        
        // Disable form inputs and show loading state
        placeBtn.disabled = true;
        placeBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Securely Processing Payment...`;
        
        setTimeout(() => {
            placeBtn.innerHTML = `<i class="fa-solid fa-truck-ramp-box fa-bounce"></i> Preparing Shipping Label...`;
            
            setTimeout(() => {
                // Animate Dynamic Stats Counter
                incrementCommunityStats();
                
                // Generate secure confirmation code
                const randomRef = 'EF-' + Math.floor(100000 + Math.random() * 900000);
                elements.orderConfirmNumber.textContent = randomRef;
                
                // Calculate impact text details for success page
                const kgSaved = (1.5 + (activeProductToBuy ? activeProductToBuy.id * 0.2 : 0.5)).toFixed(1);
                elements.successImpactDetails.textContent = `You prevented single-use packaging and saved ${kgSaved}kg of carbon emissions this year!`;
                
                // Toggle states inside modal
                elements.checkoutActiveState.classList.add('hidden');
                elements.checkoutSuccessState.classList.remove('hidden');
                
                // Reset button
                placeBtn.disabled = false;
                placeBtn.innerHTML = originalText;
                elements.checkoutForm.reset();
            }, 1200);
        }, 1200);
    });

    // Close Success Screen Button
    elements.closeSuccessBtn.addEventListener('click', () => {
        elements.checkoutModal.classList.add('hidden');
    });
}

// Autocomplete Logic
function updateAutocomplete(query) {
    if (!query) {
        elements.autocompleteDropdown.classList.add('hidden');
        return;
    }

    const filtered = productsDatabase.filter(product => {
        const inTitle = product.original.toLowerCase().includes(query);
        const inKeywords = product.keywords.some(kw => kw.toLowerCase().includes(query));
        return inTitle || inKeywords;
    });

    if (filtered.length === 0) {
        elements.autocompleteDropdown.classList.add('hidden');
        return;
    }

    elements.autocompleteDropdown.innerHTML = '';
    filtered.forEach(product => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.innerHTML = `
            <i class="fa-solid fa-leaf"></i>
            <div>
                <span style="color: var(--text-muted); font-size: 0.9rem;">${product.original}</span>
                <span style="color: var(--accent); margin-left: 0.5rem; font-weight: 600;">➔ ${product.alternative}</span>
            </div>
        `;
        item.addEventListener('click', () => {
            elements.searchInput.value = product.original;
            elements.autocompleteDropdown.classList.add('hidden');
            handleSearch();
        });
        elements.autocompleteDropdown.appendChild(item);
    });
    
    elements.autocompleteDropdown.classList.remove('hidden');
}

// Search Logic
function handleSearch() {
    const query = elements.searchInput.value.trim().toLowerCase();
    
    if (!query) {
        clearSearch();
        return;
    }

    const filtered = productsDatabase.filter(product => {
        const inTitle = product.original.toLowerCase().includes(query);
        const inKeywords = product.keywords.some(kw => kw.toLowerCase().includes(query));
        return inTitle || inKeywords;
    });

    displayResults(filtered, query);
}

// UI Updates
function clearSearch() {
    elements.searchInput.value = '';
    elements.resultsInfo.classList.add('hidden');
    elements.noResults.classList.add('hidden');
    renderProducts(productsDatabase);
}

function displayResults(products, query) {
    elements.searchQueryDisplay.textContent = query;
    elements.resultsInfo.classList.remove('hidden');
    
    if (products.length === 0) {
        elements.resultsGrid.innerHTML = '';
        elements.noResults.classList.remove('hidden');
    } else {
        elements.noResults.classList.add('hidden');
        renderProducts(products);
    }
}

function renderProducts(products) {
    elements.resultsGrid.innerHTML = '';
    
    products.forEach((product, index) => {
        const delay = index * 0.1;
        
        // Mock review generation based on ID
        const reviews = [
            { rating: 4.8, count: 124, text: "Totally changed my routine! Highly recommend.", author: "Sarah T." },
            { rating: 4.9, count: 342, text: "A must-have for any eco-conscious kitchen.", author: "Mike R." },
            { rating: 4.7, count: 89, text: "Great quality, will never go back to the old way.", author: "Emma W." },
            { rating: 4.6, count: 215, text: "Works perfectly and feels so much better to use.", author: "David L." },
            { rating: 4.9, count: 560, text: "Simply the best alternative out there.", author: "Olivia P." }
        ];
        const review = reviews[product.id % reviews.length];
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${delay}s`;
        
        let metricsHtml = '';
        product.metrics.forEach(metric => {
            metricsHtml += `
                <div class="metric">
                    <i class="fa-solid ${metric.icon}"></i>
                    <div class="metric-text">
                        <h4>${metric.title}</h4>
                        <p>${metric.text}</p>
                    </div>
                </div>
            `;
        });

        card.innerHTML = `
            <div class="comparison-container">
                <div class="compare-item negative">
                    <div class="compare-icon"><i class="fa-solid fa-xmark"></i></div>
                    <span>${product.original}</span>
                </div>
                <div class="vs-badge">VS</div>
                <div class="compare-item positive">
                    <div class="compare-icon"><i class="fa-solid fa-check"></i></div>
                    <span>${product.alternative}</span>
                </div>
            </div>
            
            ${product.image ? `
            <div class="product-photo-container">
                <img src="${product.image}" alt="${product.alternative}" class="product-photo-img">
            </div>
            ` : ''}

            <div class="card-header" style="justify-content: space-between; margin-top: 1.5rem; margin-bottom: 0;">
                <h4 style="color: var(--text-secondary); font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px;">Environmental Impact</h4>
                <div class="eco-score">
                    <i class="fa-solid fa-leaf"></i> Score: ${product.score}
                </div>
            </div>
            
            <div class="impact-metrics">
                ${metricsHtml}
            </div>
            
            <div class="user-review-section" style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.05);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                    <div style="color: #fbbf24; font-size: 0.9rem;">
                        <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star-half-stroke"></i>
                        <span style="color: var(--text-primary); font-weight: 600; margin-left: 0.2rem;">${review.rating}</span>
                        <span style="color: var(--text-muted); font-size: 0.8rem; margin-left: 0.2rem;">(${review.count} reviews)</span>
                    </div>
                </div>
                <p style="font-size: 0.85rem; color: #cbd5e1; font-style: italic; line-height: 1.4;">"${review.text}"</p>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.3rem;">- ${review.author}</div>
            </div>
            
            <div class="card-actions">
                <button type="button" class="btn btn-primary btn-small open-checkout-btn" data-product-id="${product.id}" style="width: 100%; margin-top: 1rem; text-align: center; display: flex; justify-content: center; align-items: center; gap: 0.5rem; border: none; cursor: pointer; padding: 0.75rem 1rem;">
                    <i class="fa-solid fa-cart-shopping"></i> Buy Eco-Alternative
                </button>
            </div>
        `;
        
        elements.resultsGrid.appendChild(card);
    });
}

// Boot up
document.addEventListener('DOMContentLoaded', init);

// --- AI Suggestion Dictionary and Matching Engine ---
const aiAlternativesDict = [
    {
        keywords: ["plate", "plates", "dish", "dishes", "bowl", "bowls"],
        original: "Plastic/Paper Plates",
        alternative: "Biodegradable Palm Leaf / Bamboo Plates",
        score: "9.3",
        tip: "Palm leaf plates are made from naturally fallen leaves, 100% backyard compostable, and extremely sturdy compared to paper or plastic."
    },
    {
        keywords: ["straw", "straws"],
        original: "Plastic Straws",
        alternative: "Stainless Steel / Bamboo Straws",
        score: "8.8",
        tip: "Stainless steel straws last forever, are easily cleaned with a brush, and prevent ocean pollution."
    },
    {
        keywords: ["toothbrush", "toothbrushes", "brush", "brushes"],
        original: "Plastic Toothbrush",
        alternative: "Bamboo Toothbrush",
        score: "9.5",
        tip: "Bamboo handles are fully compostable. Just snip off the nylon bristles before composting to keep 4.7 billion plastic brushes out of landfills!"
    },
    {
        keywords: ["cling", "wrap", "film", "saran", "foil"],
        original: "Plastic Cling Wrap",
        alternative: "Beeswax Food Wraps / Silicone Lids",
        score: "8.9",
        tip: "Beeswax wraps are washable, reusable for up to a year, compostable, and keep food fresh naturally with organic properties."
    },
    {
        keywords: ["towel", "towels", "napkin", "napkins", "wipes", "wipe", "tissue", "tissues"],
        original: "Paper Towels / Kitchen Wipes",
        alternative: "Swedish Dishcloths / Reusable Microfiber Cloths",
        score: "9.2",
        tip: "One Swedish dishcloth absorbs 20x its weight and replaces up to 17 rolls of disposable paper towels."
    },
    {
        keywords: ["bag", "bags", "grocery", "shopping", "tote", "totes"],
        original: "Plastic Shopping Bags",
        alternative: "Reusable Organic Cotton Canvas Totes",
        score: "9.8",
        tip: "Canvas bags are washable, heavy-duty, and save over 500 single-use bags annually per person."
    },
    {
        keywords: ["bottle", "bottles", "flask", "water bottle"],
        original: "Single-use Plastic Water Bottle",
        alternative: "Stainless Steel / Borosilicate Glass Bottle",
        score: "9.7",
        tip: "Reusable bottles eliminate toxic microplastics leaching into your drinking water and keep beverages insulated hot or cold!"
    },
    {
        keywords: ["cup", "cups", "mug", "mugs", "starbucks", "tumbler"],
        original: "Disposable Coffee Cups",
        alternative: "Reusable Stainless Steel / Ceramic Travel Mug",
        score: "9.4",
        tip: "Most disposable cups are lined with plastic film, making them non-recyclable. Travel mugs keep drinks hot and last for years!"
    },
    {
        keywords: ["razor", "razors", "shave", "shaving", "blade", "blades"],
        original: "Disposable Plastic Razors",
        alternative: "Double-Edge Safety Razor",
        score: "9.6",
        tip: "Safety razors are made of durable metal, last a lifetime, and use 100% recyclable steel blades costing only pennies."
    },
    {
        keywords: ["container", "containers", "tupperware", "box", "boxes", "lunchbox", "lunchboxes", "jar", "jars"],
        original: "Plastic Food Containers",
        alternative: "Borosilicate Glass Jars / Stainless Steel Bento Boxes",
        score: "9.3",
        tip: "Glass and steel are highly durable, food-safe, non-leaching, and won't retain stubborn food stains or odors."
    },
    {
        keywords: ["cutlery", "fork", "forks", "spoon", "spoons", "knife", "knives", "utensil", "utensils"],
        original: "Plastic Utensils / Cutlery",
        alternative: "Reusable Bamboo / Stainless Steel Cutlery Travel Set",
        score: "9.0",
        tip: "Having a travel cutlery set in your bag prevents hundreds of single-use forks and spoons from landing in landfills."
    },
    {
        keywords: ["diaper", "diapers", "nappy", "nappies"],
        original: "Disposable Diapers",
        alternative: "Reusable Cloth Diapers",
        score: "8.5",
        tip: "Cloth diapers are chemical-free, save thousands of dollars, and prevent tons of non-biodegradable diaper waste."
    },
    {
        keywords: ["pad", "pads", "round", "rounds", "cotton pad", "makeup", "wipe", "wipes"],
        original: "Single-use Cotton Pads / Makeup Wipes",
        alternative: "Reusable Bamboo Cotton Makeup Remover Rounds",
        score: "9.1",
        tip: "These soft pads are washable and reusable hundreds of times, saving energy and water from cotton harvesting."
    },
    {
        keywords: ["sponge", "sponges", "scrubber", "scrubbers"],
        original: "Synthetic Plastic Sponge",
        alternative: "Natural Loofah / Coconut Fiber Scrubber",
        score: "9.0",
        tip: "Synthetic sponges shed millions of microplastics down the drain. Natural loofahs are plant-derived and 100% backyard compostable."
    },
    {
        keywords: ["soap", "shampoo", "bodywash", "gel", "shower gel"],
        original: "Liquid Shampoo / Soap in Plastic Bottles",
        alternative: "Concentrated Shampoo & Body Soap Bars",
        score: "9.2",
        tip: "Concentrated bar cosmetics reduce plastic packaging, require less carbon to transport, and use zero plastic!"
    },
    {
        keywords: ["detergent", "laundry", "jug", "jugs", "pods", "pod"],
        original: "Plastic Laundry Detergent Jugs",
        alternative: "Dehydrated Laundry Detergent Sheets",
        score: "9.4",
        tip: "Laundry sheets are lightweight, packaged in compostable cardboard, and dissolve completely in water without heavy liquid shipping emissions."
    },
    {
        keywords: ["styrofoam", "polystyrene", "takeaway"],
        original: "Styrofoam Food Containers",
        alternative: "Compostable Sugarcane Bagasse / Mushroom Packaging",
        score: "9.5",
        tip: "Styrofoam is non-biodegradable and releases carcinogens when heated. Sugarcane bagasse is made from sugar refining leftovers and breaks down in 90 days."
    },
    {
        keywords: ["trash", "bin", "garbage", "trash bag", "trash bags", "liner", "liners"],
        original: "Plastic Trash Bags",
        alternative: "Certified Compostable Plant-Starch Bags",
        score: "8.7",
        tip: "Compostable bags are made from corn starch and vegetable oils, breaking down naturally without releasing microplastics."
    },
    {
        keywords: ["ziploc", "ziplock", "baggie", "baggies", "sandwich bag"],
        original: "Plastic Ziploc Bags",
        alternative: "Reusable Food-grade Silicone Pouches",
        score: "9.0",
        tip: "Silicone pouches are dishwasher and microwave safe, airtight, leakproof, and reusable for many years."
    },
    {
        keywords: ["balloon", "balloons"],
        original: "Latex / Foil Balloons",
        alternative: "Paper Pinwheels / Colorful Fabric Garlands",
        score: "8.9",
        tip: "Balloons are extremely dangerous to birds and marine life when released. Fabric garlands look festive and are reusable indefinitely."
    },
    {
        keywords: ["glitter"],
        original: "Microplastic Craft Glitter",
        alternative: "Biodegradable Plant-Cellulose Glitter",
        score: "9.2",
        tip: "Traditional glitter is made of microplastics that pollute waterways forever. Bio-glitter is made of eucalyptus cellulose and dissolves naturally."
    },
    {
        keywords: ["hanger", "hangers"],
        original: "Plastic Clothes Hangers",
        alternative: "FSC-Certified Wooden / Recycled Steel Hangers",
        score: "8.8",
        tip: "Metal and wooden hangers are more durable, hold heavier garments without bending, and are 100% recyclable."
    },
    {
        keywords: ["lighter", "lighters"],
        original: "Disposable Plastic Lighters",
        alternative: "Refillable Metal Lighter / USB Arc Lighter",
        score: "8.9",
        tip: "Over 350 million disposable lighters are thrown away each year. USB arc lighters are rechargeable, windproof, and use zero fuel."
    },
    {
        keywords: ["tea", "teabag", "teabags"],
        original: "Plastic-sealed Teabags",
        alternative: "Loose Leaf Tea with Stainless Steel Infuser",
        score: "9.4",
        tip: "Many commercial teabags contain plastic sealants, releasing billions of microplastics into your hot cup. Loose leaf tea is cleaner and richer."
    },
    {
        keywords: ["pen", "pens", "marker", "markers"],
        original: "Disposable Plastic Pens",
        alternative: "Refillable Bamboo / Metal Fountain Pens",
        score: "8.6",
        tip: "Refillable pens reduce massive plastic waste and create a premium, smooth writing experience that lasts a lifetime."
    },
    {
        keywords: ["wrap", "giftwrap", "wrapping paper"],
        original: "Plastic-coated Gift Wrap",
        alternative: "Furoshiki Fabric Wraps / Recycled Kraft Paper",
        score: "9.0",
        tip: "Furoshiki is a Japanese method of using beautiful cloth wraps that are reusable forever. Standard shiny wrapping paper is plastic-coated and non-recyclable."
    },
    {
        keywords: ["poop", "dog bag", "pet waste"],
        original: "Plastic Pet Waste Bags",
        alternative: "Compostable Cornstarch Dog Waste Bags",
        score: "8.7",
        tip: "Certified home-compostable poop bags break down safely in soil without breaking down into microplastics."
    },
    {
        keywords: ["ear", "q-tips", "qtips", "cotton buds", "cotton bud"],
        original: "Plastic Cotton Swabs",
        alternative: "Bamboo / Organic Cotton Swabs",
        score: "9.1",
        tip: "Bamboo cotton swabs are 100% compostable and can be thrown directly in your green waste or compost bin."
    }
];

function findEcoAlternative(inputStr) {
    if (!inputStr) return null;
    
    // Normalize inputStr
    let clean = inputStr.toLowerCase().trim();
    
    // Remove common prefixes/fillers
    const prefixes = ["plastic", "plastics", "paper", "styrofoam", "disposable", "single-use", "single use", "cling", "saran", "wooden", "metal", "disposables"];
    prefixes.forEach(p => {
        const regex = new RegExp(`\\b${p}\\b`, "g");
        clean = clean.replace(regex, "");
    });
    
    clean = clean.replace(/\s+/g, ' ').trim();
    
    if (clean.length < 2) return null;

    // First try: exact keyword match
    for (const item of aiAlternativesDict) {
        if (item.keywords.includes(clean)) {
            return item;
        }
    }
    
    // Second try: partial string matches on keywords
    for (const item of aiAlternativesDict) {
        for (const kw of item.keywords) {
            if (clean.includes(kw) || kw.includes(clean)) {
                return item;
            }
        }
    }
    
    // Third try: check if any keyword is a substring of clean (or clean is a substring of any keyword)
    const words = clean.split(' ');
    for (const word of words) {
        if (word.length < 3) continue;
        for (const item of aiAlternativesDict) {
            if (item.keywords.some(kw => kw.includes(word) || word.includes(kw))) {
                return item;
            }
        }
    }
    
    // Fallback: smart default recommendation!
    // Capitalize first letters of words in clean
    const capitalized = clean.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    
    return {
        original: inputStr,
        alternative: `Reusable / Eco-Friendly ${capitalized || 'Alternative'}`,
        score: "8.5",
        tip: `Switch to a plastic-free, reusable version of ${capitalized || 'this item'} made from renewable materials like Bamboo, Stainless Steel, Glass, or Organic Cotton.`
    };
}

// --- Secure Checkout Modal Actions ---
function openCheckoutModal(product) {
    if (!product) return;
    
    // Calculate realistic price based on product ID
    const price = (9.99 + (product.id * 1.5)).toFixed(2);
    
    // Populate product card preview in modal
    elements.checkoutItemName.textContent = product.alternative;
    elements.checkoutItemPrice.textContent = `$${price}`;
    elements.calcSubtotal.textContent = `$${price}`;
    elements.calcTotal.textContent = `$${price}`;
    elements.btnTotalPrice.textContent = `$${price}`;
    
    // Set customized impact tips based on product metrics
    const metricText = product.metrics && product.metrics.length > 0 ? product.metrics[0].text : 'Saves resource footprint and avoids landfills.';
    elements.checkoutEcoImpactText.textContent = metricText;
    
    // Show active state, hide success state, and unhide modal
    elements.checkoutActiveState.classList.remove('hidden');
    elements.checkoutSuccessState.classList.add('hidden');
    elements.checkoutModal.classList.remove('hidden');
}

function incrementCommunityStats() {
    // 1. CO2 Counter (increment by 1.8kg)
    const co2El = elements.co2Counter;
    if (co2El) {
        let currentCo2 = parseFloat(co2El.textContent.replace(/,/g, ''));
        let targetCo2 = currentCo2 + 1.8;
        animateNumber(co2El, currentCo2, targetCo2, 1000, 1);
    }
    
    // 2. Plastic Counter (increment by 4 items)
    const plasticEl = elements.plasticCounter;
    if (plasticEl) {
        let currentPlastic = parseInt(plasticEl.textContent.replace(/,/g, ''), 10);
        let targetPlastic = currentPlastic + 4;
        animateNumber(plasticEl, currentPlastic, targetPlastic, 1000, 0);
    }

    // 3. Website Purchase Savings Counter (increment by 0.45kg)
    const purchaseEl = elements.purchaseSavingsCounter;
    if (purchaseEl) {
        let currentPurchase = parseFloat(purchaseEl.textContent.replace(/,/g, ''));
        let targetPurchase = currentPurchase + 0.45;
        animateNumber(purchaseEl, currentPurchase, targetPurchase, 1000, 2);
    }
}

function animateNumber(element, start, end, duration, decimals = 0) {
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1); // 0 to 1
        
        // Ease out quadratic progression
        const easeProgress = progress * (2 - progress);
        
        const currentVal = start + (end - start) * easeProgress;
        
        // Format with comma separators
        element.textContent = currentVal.toLocaleString(undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        });
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}
