function convertTemp() {
    let input = document.getElementById("inputTemp").value;
    const unit = document.getElementById("unitFrom").value;
    const resultDiv = document.getElementById("result");

    if (input === "" || isNaN(input)) {
        resultDiv.innerHTML = "❌ Please enter a valid numeric value.";
        return;
    }

    input = parseFloat(input);
    let result = "";

    if (unit === "C") {
        result = `
            <strong>${input}°C</strong> =
            <br> 🌡️ ${(input * 9/5 + 32).toFixed(2)} °F
            <br> 🔥 ${(input + 273.15).toFixed(2)} K
        `;
    } 
    else if (unit === "F") {
        result = `
            <strong>${input}°F</strong> =
            <br> 🌡️ ${((input - 32) * 5/9).toFixed(2)} °C
            <br> 🔥 ${(((input - 32) * 5/9) + 273.15).toFixed(2)} K
        `;
    } 
    else {
        result = `
            <strong>${input}K</strong> =
            <br> 🌡️ ${(input - 273.15).toFixed(2)} °C
            <br> 🔥 ${(((input - 273.15) * 9/5) + 32).toFixed(2)} °F
        `;
    }

    resultDiv.innerHTML = result;
}




// ⭐ Review System
function addReview() {
    const name = document.getElementById("reviewName").value;
    const text = document.getElementById("reviewText").value;
    const list = document.getElementById("reviewList");

    if (name.trim() === "" || text.trim() === "") {
        alert("Please enter both name and review.");
        return;
    }

    const reviewItem = document.createElement("div");
    reviewItem.classList.add("review-item");

    reviewItem.innerHTML = `
        <strong>${name}</strong><br>
        <p>${text}</p>
    `;

    list.appendChild(reviewItem);

    document.getElementById("reviewName").value = "";
    document.getElementById("reviewText").value = "";
}
