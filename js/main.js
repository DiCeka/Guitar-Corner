const burger = document.querySelector(".burger-button");
const nav = document.querySelector(".index-nav");

burger.addEventListener("click", function()
{
    nav.classList.toggle("open");

    const isOpen = nav.classList.contains("open");
    burger.setAttribute("aria-expanded", String(isOpen));
    burger.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
});

const brandFilter = document.querySelector("#brand-filter");
const typeFilter = document.querySelector("#type-filter");
const priceFilter = document.querySelector("#price-filter");

const resetButton = document.querySelector("#reset-filters");
const categoryButtons = document.querySelectorAll(".category-button");

const productCards = document.querySelectorAll(".product-card");

if (brandFilter && typeFilter && priceFilter)
{
    function updateFilters() {
        filterProducts();
        updateTypeOptions();
        updateBrandOptions();
        updatePriceOptions();
    }

    function filterProducts()
    {
        const selectedBrand = brandFilter.value;
        const selectedType = typeFilter.value;
        const selectedPrice = priceFilter.value;

        console.log(selectedBrand, selectedType, selectedPrice);

        productCards.forEach(function(card) {
            const brand = card.dataset.brand;
            const type = card.dataset.type;
            const price = Number(card.dataset.price);

            const brandMatches =
                selectedBrand === "all" || selectedBrand === brand;
            const typeMatches =
                selectedType === "all" || selectedType === type;
            let priceMatches = true;

            if (selectedPrice === "low") {
                priceMatches = price < 30000;
            }
            else if (selectedPrice === "medium") {
                priceMatches = price >= 30000 && price <= 100000;
            }
            else if (selectedPrice === "high") {
                priceMatches = price > 100000;
            }

            if (brandMatches && typeMatches && priceMatches) {
                card.style.display = "";
            }
            else {
                card.style.display = "none";
            }
        });
    }

    function updateTypeOptions() {

        const selectedBrand = brandFilter.value;
        const selectedPrice = priceFilter.value;

        const typeOptions = typeFilter.querySelectorAll("option");

        typeOptions.forEach(function(option) {

            if (option.value === "all") {
                return;
            }

            const hasProducts = Array.from(productCards).some(function(card)
            {
                const brand = card.dataset.brand;
                const type = card.dataset.type;
                const price = Number(card.dataset.price);

                // СОБИРАЕМ СОВПАДЕНИЯ:

                // ФИРМА
                const brandMatches =
                    selectedBrand === "all" || selectedBrand === brand;
                // ТИП ИНСТРУМЕНТА
                const typeMatches = option.value === type;
                // ЦЕНА
                let priceMatches = true;

                if (selectedPrice === "low") {
                    priceMatches = price < 30000;
                }
                else if (selectedPrice === "medium") {
                    priceMatches = price >= 30000 && price <= 100000;
                }
                else if (selectedPrice === "high") {
                    priceMatches = price > 100000;
                }
                // ========

                return brandMatches && typeMatches && priceMatches;
            });

            option.disabled = !hasProducts;

        });
    }

    function updateBrandOptions() {

        const selectedType = typeFilter.value;
        const selectedPrice = priceFilter.value;

        const brandOptions = brandFilter.querySelectorAll("option");

        brandOptions.forEach(function(option) {

            if (option.value === "all") {
                return;
            }

            const hasProducts = Array.from(productCards).some(function(card) {

                const brand = card.dataset.brand;
                const type = card.dataset.type;
                const price = Number(card.dataset.price);

                const brandMatches = option.value === brand;

                const typeMatches =
                    selectedType === "all" || selectedType === type;

                let priceMatches = true;

                if (selectedPrice === "low") {
                    priceMatches = price < 30000;
                }
                else if (selectedPrice === "medium") {
                    priceMatches = price >= 30000 && price <= 100000;
                }
                else if (selectedPrice === "high") {
                    priceMatches = price > 100000;
                }

                return brandMatches && typeMatches && priceMatches;
            });

            option.disabled = !hasProducts;
        });
    }

    function updatePriceOptions() {

        const selectedBrand = brandFilter.value;
        const selectedType = typeFilter.value;

        const priceOptions = priceFilter.querySelectorAll("option");

        priceOptions.forEach(function(option) {

            if (option.value === "all") {
                return;
            }

            const hasProducts = Array.from(productCards).some(function(card) {

                const brand = card.dataset.brand;
                const type = card.dataset.type;
                const price = Number(card.dataset.price);

                const brandMatches =
                    selectedBrand === "all" || selectedBrand === brand;

                const typeMatches =
                    selectedType === "all" || selectedType === type;

                let priceMatches = false;

                if (option.value === "low") {
                    priceMatches = price < 30000;
                }
                else if (option.value === "medium") {
                    priceMatches = price >= 30000 && price <= 100000;
                }
                else if (option.value === "high") {
                    priceMatches = price > 100000;
                }

                return brandMatches && typeMatches && priceMatches;
            });

            option.disabled = !hasProducts;
        });
    }

    brandFilter.addEventListener("change", updateFilters);
    typeFilter.addEventListener("change", updateFilters);
    priceFilter.addEventListener("change", updateFilters);

    resetButton.addEventListener("click", function() {

        brandFilter.value = "all";
        typeFilter.value = "all";
        priceFilter.value = "all";

        updateFilters();
    });

    categoryButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            brandFilter.value = "all";
            priceFilter.value = "all";

            typeFilter.value = button.dataset.category;

            updateFilters();

            document.querySelector("#products").scrollIntoView({
                behavior: "smooth"
            });

        });

    });

    updateTypeOptions();
    updateBrandOptions();
    updateFilters();
}