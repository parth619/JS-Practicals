
let allProducts = []; 
fetch('products.json')
  .then(response => response.json())
  .then(data => {
    allProducts = data;
    showTable(data, "fetchTable"); 
    loadCategories(data);          
  })
  .catch(error => console.log("Error loading JSON:", error));
$.getJSON('products.json', function(data) {
  showTable(data, "jqueryTable");
});

function showTable(data, tableId) {
  let tbody = document.getElementById(tableId).querySelector("tbody");
  tbody.innerHTML = ""; 
  data.forEach(item => {
    let row = document.createElement("tr");
    if (item.stock < 5) {
      row.classList.add("low-stock");
    }
    row.innerHTML = `
      <td>${item.id}</td>
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td>${item.price}</td>
      <td>${item.stock}</td>
    `;
    tbody.appendChild(row);
  });
  console.log(`Displayed items in ${tableId}: ${data.length}`);
}
function loadCategories(data) {
  let dropdown = document.getElementById("filterCategory");
  let uniqueCategories = ["all", ...new Set(data.map(p => p.category))];
  uniqueCategories.forEach(cat => {
    let option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    dropdown.appendChild(option);
  });
}


document.getElementById("filterCategory").addEventListener("change", function() {
  let selected = this.value;
  let filtered = allProducts;

  if (selected !== "all") {
    filtered = allProducts.filter(p => p.category === selected);
  }

  showTable(filtered, "fetchTable");
});


document.getElementById("searchName").addEventListener("input", function() {
  let keyword = this.value.toLowerCase();

  let filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(keyword)
  );

  showTable(filtered, "fetchTable");
});
