const vegetables = [
    { name: "Tomato", price: 30, image: "images/tomato.jpg" },
    { name: "Brinjal", price: 40, image: "images/brinjal.jpg" },
    { name: "Chili", price: 50, image: "images/chili.jpg" },
    { name: "Cabbage", price: 25, image: "images/cabbage.jpg" }
];

// Generate Product Cards
const container = document.getElementById("productsContainer");

vegetables.forEach(veg => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
        <img src="${veg.image}" alt="${veg.name}">
        <p>${veg.name} - ₹${veg.price}/kg</p>
        <input type="number" class="qty" data-name="${veg.name}" data-price="${veg.price}" placeholder="kg" min="0">
    `;
    container.appendChild(div);
});

// Live total calculation
const totalSpan = document.getElementById("total");

container.addEventListener("input", () => {
    let total = 0;

    document.querySelectorAll(".qty").forEach(input => {
        const qty = Number(input.value);
        const price = Number(input.getAttribute("data-price"));

        if (qty > 0) total += qty * price;
    });

    totalSpan.textContent = total;
});

// WhatsApp Order Function (NO PAYMENT)
document.getElementById("orderForm").addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const address = document.getElementById("address").value.trim();
    const deliveryNote = document.getElementById("deliveryNote").value.trim();

    let orderMessage = `Hello, my name is ${name}.\nPhone: ${phone}\nAddress: ${address}\nOrder:\n`;

    let total = 0;
    let hasOrder = false;

    document.querySelectorAll(".qty").forEach(input => {
        const qty = Number(input.value);
        const vegName = input.getAttribute("data-name");
        const price = Number(input.getAttribute("data-price"));

        if(qty > 0){
            orderMessage += `${vegName}: ${qty} kg (₹${qty * price})\n`;
            total += qty * price;
            hasOrder = true;
        }
    });

    if(!hasOrder){
        alert("Please select at least one vegetable.");
        return;
    }

    orderMessage += `Total Price: ₹${total}\n`;

    if(deliveryNote){
        orderMessage += `Delivery Instructions: ${deliveryNote}\n`;
    }

    const waNumber = "917396228452";
    const url = "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(orderMessage);

    window.open(url, "_blank");
});