const express = require("express")
const db = require("../db")
const multer = require("multer")

const router = express.Router()

// konfigurasi upload
const storage = multer.diskStorage({

destination: (req,file,cb)=>{
cb(null,"public/uploads")
},

filename: (req,file,cb)=>{
cb(null, Date.now() + "-" + file.originalname)
}

})

const upload = multer({storage:storage})


// GET semua produk
router.get("/", (req,res)=>{

db.query("SELECT * FROM products",(err,result)=>{

if(err) return res.json(err)

res.json(result)

})

})


// TAMBAH produk + gambar
router.post("/", upload.single("image"), (req,res)=>{

const {name,brand,price} = req.body

const image = req.file
? "/uploads/" + req.file.filename
: null

db.query(

"INSERT INTO products(name,brand,price,image) VALUES (?,?,?,?)",

[name,brand,price,image],

(err,result)=>{

if(err) return res.json(err)

res.json({message:"Produk berhasil ditambah"})

}

)

})


// DELETE
router.delete("/:id",(req,res)=>{

db.query(

"DELETE FROM products WHERE id=?",

[req.params.id],

(err,result)=>{

if(err) return res.json(err)

res.json({message:"Produk dihapus"})

}

)

})


// UPDATE
router.put("/:id",(req,res)=>{

const {name,brand,price} = req.body

db.query(

"UPDATE products SET name=?,brand=?,price=? WHERE id=?",

[name,brand,price,req.params.id],

(err,result)=>{

if(err) return res.json(err)

res.json({message:"Produk diupdate"})

}

)

})

module.exports = router