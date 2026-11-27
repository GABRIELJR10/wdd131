
const reviewCountElement = document.querySelector("#reviewCount");
const confirmationMessage = document.querySelector("#confirmationMessage");

// Read the submitted form information from the URL.
const params = new URLSearchParams(window.location.search);

const productName = params.get("productName");
const rating = params.get("rating");
const installDate = params.get("installDate");

// Check whether the required form information was submitted.
if (productName && rating && installDate) {

    // Get the previous review count from localStorage.
    let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

    // Increase the counter by one.
    reviewCount++;

    // Save the new count.
    localStorage.setItem("reviewCount", reviewCount);

    // Display the count.
    reviewCountElement.textContent = reviewCount;

} else {

    confirmationMessage.textContent =
        "No review was submitted. Please complete the product review form.";

    reviewCountElement.textContent =
        localStorage.getItem("reviewCount") || 0;
}
document.querySelector("#lastModified").textContent =
    document.lastModified;
