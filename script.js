function addToCart(productName) {
    alert(productName + " added to cart");
}

function searchProduct() {
    let searchValue = document.getElementById("searchBox").value;

    if (searchValue === "") {
        alert("Please enter product name");
    } else {
        alert("Searching for: " + searchValue);
    }
}