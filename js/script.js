
// 1. Variables and Scope

var college = "Try Mama Canteen";
let students = 50;
const gstRate = 5;

function showVariables() {
    let message = "Function scope example";

    if (true) {
        let blockMessage = "Block scope example";

        document.getElementById("variableResult").innerHTML =
            "Global: " + college +
            "<br>Function: " + message +
            "<br>Block: " + blockMessage +
            "<br>Students: " + students +
            "<br>GST: " + gstRate + "%";
    }
}

// Lexical Scope
function outerFunction() {
    let text = "Lexical scope example";

    function innerFunction() {
        return text;
    }

    return innerFunction();
}


// 2. Functions

// Function Declaration
function addNumbers(a, b) {
    return a + b;
}

// Function Expression
const greet = function() {
    return "Welcome to our canteen!";
};

// Arrow Function
const discountRate = () => 10;

// Anonymous Function
const anonymousExample = function() {
    return "Anonymous function executed!";
};

// IIFE
(function() {
    console.log("IIFE executed");
})();

function showFunction() {
    document.getElementById("functionResult").innerHTML =
        "Addition: " + addNumbers(10, 20) +
        "<br>" + greet() +
        "<br>" + anonymousExample() +
        "<br>Discount: " + discountRate() + "%" +
        "<br>" + outerFunction();
}


// 3. Events

const eventButton = document.getElementById("eventButton");

function buttonMessage() {
    document.getElementById("eventResult").innerHTML =
        "Click event is working!";
}

eventButton.addEventListener("click", buttonMessage);

eventButton.addEventListener("dblclick", function() {
    document.getElementById("eventResult").innerHTML =
        "Double click event is working!";
});

eventButton.addEventListener("mouseover", function() {
    eventButton.style.backgroundColor = "#344B3A";
});

eventButton.addEventListener("mouseout", function() {
    eventButton.style.backgroundColor = "#607D68";
});

const nameInput = document.getElementById("nameInput");

nameInput.addEventListener("input", function() {
    document.getElementById("inputResult").innerHTML =
        "You typed: " + nameInput.value;
});

nameInput.addEventListener("keydown", function() {
    console.log("Key pressed");
});

nameInput.addEventListener("keyup", function() {
    console.log("Key released");
});

nameInput.addEventListener("focus", function() {
    nameInput.style.backgroundColor = "#E8EBDD";
});

nameInput.addEventListener("blur", function() {
    nameInput.style.backgroundColor = "white";
});

document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("studentName").value;

    document.getElementById("formResult").innerHTML =
        "Hello " + name + "! Form submitted successfully.";
});


// 4. Event Triggers

function triggerEvents() {
    eventButton.click();

    let customEvent = new CustomEvent("canteenEvent", {
        detail: "Custom event triggered successfully!"
    });

    eventButton.dispatchEvent(customEvent);
}

eventButton.addEventListener("canteenEvent", function(event) {
    document.getElementById("triggerResult").innerHTML =
        event.detail;
});

eventButton.oncontextmenu = function(event) {
    event.preventDefault();

    document.getElementById("eventResult").innerHTML =
        "Right click event is working!";
};

function removeEvent() {
    eventButton.removeEventListener("click", buttonMessage);

    document.getElementById("triggerResult").innerHTML =
        "Click event listener removed!";
}


// 5. Popup Boxes

function showAlert() {
    alert("Welcome to Try Mama Canteen!");
}

function showConfirm() {
    let answer = confirm("Do you want to continue?");

    if (answer) {
        alert("You selected OK!");
    } else {
        alert("You selected Cancel!");
    }
}

function showPrompt() {
    let name = prompt("Enter your name:");

    if (name !== null && name.trim() !== "") {
        alert("Welcome " + name + "!");
    }
}


// 6. Shopping Cart

let cart = [];

function addFood(name, price) {
    let item = cart.find(food => food.name === name);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}

function increaseQuantity(index) {
    cart[index].quantity++;
    displayCart();
}

function decreaseQuantity(index) {
    cart[index].quantity--;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

function removeFood(index) {
    cart.splice(index, 1);
    displayCart();
}

// Discount Calculation
const calculateDiscount = total =>
    total * discountRate() / 100;


// Display Cart
function displayCart() {
    let cartList = document.getElementById("cartList");
    cartList.innerHTML = "";

    let subtotal = 0;

    cart.forEach(function(item, index) {
        subtotal += item.price * item.quantity;

        let li = document.createElement("li");

        li.textContent =
            item.name + " - ₹" + item.price +
            " x " + item.quantity +
            " = ₹" + (item.price * item.quantity);

        let minus = document.createElement("button");
        minus.textContent = "-";
        minus.onclick = function() {
            decreaseQuantity(index);
        };

        let plus = document.createElement("button");
        plus.textContent = "+";
        plus.onclick = function() {
            increaseQuantity(index);
        };

        let remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = function() {
            removeFood(index);
        };

        li.appendChild(minus);
        li.appendChild(plus);
        li.appendChild(remove);

        cartList.appendChild(li);
    });

    let discount = calculateDiscount(subtotal);
    let taxableAmount = subtotal - discount;
    let gst = taxableAmount * gstRate / 100;
    let finalTotal = taxableAmount + gst;

    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        discount.toFixed(2);

    document.getElementById("gst").textContent =
        gst.toFixed(2);

    document.getElementById("finalTotal").textContent =
        finalTotal.toFixed(2);
}


// Place Order
function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty! Add food first.");
        return;
    }

    let answer = confirm("Do you want to place your order?");

    if (answer) {
        let customerName = prompt("Enter your name:");

        if (customerName === null || customerName.trim() === "") {
            alert("Please enter a valid name. Order not placed.");
            return;
        }

        let total = document.getElementById("finalTotal").textContent;

        alert(
            "Thank you " + customerName +
            "! Your order has been placed successfully.\n" +
            "Final Amount: ₹" + total
        );

        cart = [];
        displayCart();
    }
}
