
document.addEventListener("DOMContentLoaded", function () {

  // CONTACT FORM
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const data = new FormData(form);

      const subject = encodeURIComponent(data.get("subject"));

      const body = encodeURIComponent(
        `Name: ${data.get("name")}
Email: ${data.get("email")}

${data.get("message")}`
      );

      window.location.href =
        `mailto:theyarntale@gmail.com?subject=${subject}&body=${body}`;
    });
  }


  // PRODUCT CATEGORY FILTERS
  const filterButtons = document.querySelectorAll(".filter-btn");

  const products = document.querySelectorAll(".product-card");

  const productCount = document.getElementById("product-count");


  // Update product count
  function updateProductCount() {
    const visibleProducts = Array.from(products).filter(function (product) {
      return product.style.display !== "none";
    });

    if (productCount) {
      productCount.textContent =
        visibleProducts.length + " handmade pieces";
    }
  }


  // Filter products when a button is clicked
  filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

      const selectedCategory = button.dataset.filter;


      // Update active button
      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });

      button.classList.add("active");


      // Show or hide products
      products.forEach(function (product) {

        const category = product.dataset.category;

        if (
          selectedCategory === "all" ||
          category === selectedCategory
        ) {
          product.style.display = "";
        } else {
          product.style.display = "none";
        }

      });


      // Update count
      updateProductCount();

    });

  });

});
