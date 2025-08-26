/////////// Select inputs /////////////
var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescriptionInput = document.getElementById("productDescription");
var productImageInput = document.getElementById("productImage");
var searchInput = document.getElementById("searchInput");
var addButton = document.getElementById("addBtn");
var saveButton = document.getElementById("saveBtn");
var rowData = document.getElementById("rowData");
///////////////////////////////////////

////////////// global /////////////////
if (localStorage.getItem("productList") != null) {
  productList = JSON.parse(localStorage.getItem("productList"));
  displayProduct(productList);
} else {
  productList = [];
}

function clearForm() {
  productNameInput.value = null;
  productPriceInput.value = null;
  productCategoryInput.value = null;
  productDescriptionInput.value = null;
  productImageInput.value = null;
}
///////////////////////////////////////

////////////// Create /////////////////
function addProduct() {
  var imgName;
  if (productImageInput.files.length > 0) {
    imgName = productImageInput.files[0].name;
  } else {
    imgName = "noimage.png";
  }

  var product = {
    name: productNameInput.value,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    description: productDescriptionInput.value,
    imageName: imgName,
    image: "images/" + imgName,
  };
  productList.push(product);
  localStorage.setItem("productList", JSON.stringify(productList));
  displayProduct(productList);
  clearForm();
}
///////////////////////////////////////

//////////// Read/display /////////////
function displayProduct(arr) {
  var box = ``;
  for (var i = 0; i < arr.length; i++) {
    box += `
        <div class="col-lg-4 col-md-6">
            <div class="card rounded-top-0 shadow border-0">
                <a href=""><img src="${arr[i].image}" class="card-img-top w-100 rounded-0" alt=""></a>
                <div class="card-body position-relative">
                    <span class="badge bg-primary text-white position-absolute top-0 start-50 translate-middle py-2 px-3 rounded-1 text-uppercase fw-medium">${arr[i].category}</span>
                    <div class="mt-2 mb-4 fs-5"><span class="fw-bold">${arr[i].price}</span> L.E</div>
                    <h5 class="card-title fs-6 mt-2 text-dark">${arr[i].name}</h5>
                    <p class="card-text mb-3">${arr[i].description}</p>
                    <hr/>
                    <div class="d-flex flex-wrap justify-content-around">
                        <button class="btn btn-outline-warning" onclick="setFormForUpdate(${i})">Update</button>
                        <button class="btn btn-outline-danger" onclick="deleteProduct(${i})">Delete</button>
                    </div>
                </div>
            </div>
        </div>
    `;
  }
  rowData.innerHTML = box;
}
///////////////////////////////////////

///////// set form for update /////////
var updateIdx;
function setFormForUpdate(updateIndex) {
  productNameInput.value = productList[updateIndex].name;
  productPriceInput.value = productList[updateIndex].price;
  productCategoryInput.value = productList[updateIndex].category;
  productDescriptionInput.value = productList[updateIndex].description;
  addButton.classList.add("d-none");
  saveButton.classList.remove("d-none");
  updateIdx = updateIndex;
}

//////////// save changes /////////////
function saveChanges() {
  productList[updateIdx].name = productNameInput.value;
  productList[updateIdx].price = productPriceInput.value;
  productList[updateIdx].category = productCategoryInput.value;
  productList[updateIdx].description = productDescriptionInput.value;
  if (productImageInput.files.length > 0) {
    if (productImageInput.files[0].name !== productList[updateIdx].imageName) {
      productList[updateIdx].image = "images/" + productImageInput.files[0].name;
      productList[updateIdx].imageName = productImageInput.files[0].name;
    }
  }
  localStorage.setItem("productList", JSON.stringify(productList));
  displayProduct(productList);
  clearForm();
  addButton.classList.remove("d-none");
  saveButton.classList.add("d-none");
}
///////////////////////////////////////

////////////// Delete /////////////////
function deleteProduct(deleteIndex) {
  productList.splice(deleteIndex, 1);
  localStorage.setItem("productList", JSON.stringify(productList));
  displayProduct(productList);
}
///////////////////////////////////////

////////////// Search /////////////////
function searchProduct() {
  searchResult = [];
  for (var i = 0; i < productList.length; i++) {
    if (
      productList[i].name
        .toUpperCase()
        .includes(searchInput.value.toUpperCase())
    ) {
      searchResult.push(productList[i]);
    }
  }
  displayProduct(searchResult);
}
///////////////////////////////////////
