const name = document.querySelector("#name");
const price = document.querySelector("#price");
const img = document.querySelector("#img");
const btn = document.querySelector("#btn");
const container = document.querySelector(".container");

//! CRUD

//! create

btn.addEventListener("click", () => {
  const obj = {
    name: name.value,
    price: price.value,
    img: img.value,
    id: Date.now(),
  };
  let data = JSON.parse(localStorage.getItem("contact")) || [];
  data.push(obj);
  localStorage.setItem("contact", JSON.stringify(data));
  name.value = "";
  price.value = "";
  img.value = "";
  readProduct();
});

//! read

function readProduct() {
  container.innerHTML = "";
  let data = JSON.parse(localStorage.getItem("contact")) || [];
  data.forEach((el) => {
    let h1 = document.createElement("h1");
    let h2 = document.createElement("h2");
    let img = document.createElement("img");
    let deleit = document.createElement("button");
    let div = document.createElement("div");

    h1.textContent = el.name;
    h2.textContent = el.price;
    img.src = el.img;
    deleit.innerText = "delete";

    div.append(h1, h2, img, deleit);
    container.append(div);

    editBtn.addEventListener("click", () => {
      editProduct(el.id);
    });

    deleit.addEventListener("click", () => {
      deleteProduct(el.id);
    });
  });
}

//! edit
function editProduct(id) {
  let data = JSON.parse(localStorage.getItem("contact")) || [];
  const el = data.find((item) => item.id === id);
  name.value = el.name;
  deleteProduct(el.id);
}

//! delete

function deleteProduct(id) {
  let data = JSON.parse(localStorage.getItem("contact")) || [];
  data = data.filter((el) => el.id !== id);
  localStorage.setItem("contact", JSON.stringify(data));
  readProduct();
}

readProduct();

