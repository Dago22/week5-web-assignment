
// Part 1: Variables and Conditionals
let storeOpen = true;
let stock = 10;

if (storeOpen && stock > 0) {
  console.log("Store is open and items are in stock.");
}

// Part 2: Custom Functions
function addItem() {
  const item = document.getElementById("itemInput").value;
  if (item !== "") {
    displayOrder(item);
  } else {
    alert("Please enter an item.");
  }
}

function displayOrder(item) {
  let list = document.getElementById("orderList");
  let listItem = document.createElement("li");
  listItem.textContent = `Ordered: item`;
  list.appendChild(listItem);


// Part 3: Loops
for (let i = 1; i <= 3; i++) 
  console.log(`Promotion item{i}`);
}

// Part 4: DOM Interactions
document.getElementById("itemInput").addEventListener("click", () => {
  console.log("User is entering an item.");
});