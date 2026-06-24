const buttons = document.querySelectorAll(".btn");
const products = document.querySelectorAll(".box");
const searchBox = document.getElementById("searchBox");

// Category Filter
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        products.forEach(product => {
            const category = product.dataset.category;

            if (filter === "all" || category === filter) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }
        });
    });
});

// Search Filter
searchBox.addEventListener("input", () => {
    const searchValue = searchBox.value.toLowerCase();

    products.forEach(product => {
        const category = product.dataset.category.toLowerCase();

        if (category.includes(searchValue)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
});