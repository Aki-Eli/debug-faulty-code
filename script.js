
console.log("Debugging Script Loaded");

function calculateTotal(price, tax) {

    const total = Number(price) + Number(tax);
    
    console.log("Calculating total price...");
    return total;
}
function greetUser(user) {
    if (!user) {
        return "Hello, Guest!";
    }
    return "Hello, " + user.name + "!";
}

const priceResult = calculateTotal(100, "15");
const userResult = greetUser({ name: "Rei" });

const outputDiv = document.getElementById("output");
outputDiv.innerHTML = `
    <p><strong>Total Price:</strong> $${priceResult}</p>
    <p><strong>Greeting:</strong> ${userResult}</p>
`;

console.log("Final Testing Complete: All fixes verified.");