const API = "/products"

let productsData = []
let editId = null

document.addEventListener("DOMContentLoaded", () => {
    getProducts()
})

// =========================
// GET PRODUK
// =========================
async function getProducts(){

const res = await fetch(API)
const products = await res.json()

productsData = products

const container = document.getElementById("product-list")
container.innerHTML = ""

products.forEach(p => {

container.innerHTML += `

<div class="product-card">

<img class="product-image" src="${p.image ? p.image : '/img/noimage.png'}">

<h3>${p.name}</h3>

<p>${p.brand}</p>

<b class="price">Rp ${Number(p.price).toLocaleString("id-ID")}</b>

<br><br>

<button onclick="editProduct(${p.id})">Edit</button>

<button onclick="deleteProduct(${p.id})">Delete</button>

</div>

`
})

}

// =========================
// EDIT PRODUK
// =========================
function editProduct(id){

const product = productsData.find(p => p.id == id)

document.getElementById("edit-name").value = product.name
document.getElementById("edit-brand").value = product.brand
document.getElementById("edit-price").value = product.price

document.getElementById("edit-card").style.display = "block"

editId = id
}

// =========================
// UPDATE PRODUK
// =========================
async function updateProduct(){

const name = document.getElementById("edit-name").value
const brand = document.getElementById("edit-brand").value
const price = document.getElementById("edit-price").value

await fetch(API+"/"+editId,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({name,brand,price})
})

document.getElementById("edit-card").style.display = "none"

getProducts()

}

// =========================
// TUTUP EDIT CARD
// =========================
function closeEdit(){
document.getElementById("edit-card").style.display = "none"
}

// =========================
// ADD PRODUK
// =========================
async function addProduct(){

let name = document.getElementById("name").value
let brand = document.getElementById("brand").value
let price = document.getElementById("price").value

await fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({name,brand,price})
})

document.getElementById("name").value=""
document.getElementById("brand").value=""
document.getElementById("price").value=""

getProducts()

}

// =========================
// DELETE PRODUK
// =========================
async function deleteProduct(id){

if(!confirm("Hapus produk?")) return

await fetch(API+"/"+id,{
method:"DELETE"
})

getProducts()

}