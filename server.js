const express = require("express");

const app = express()

app.use(express.json());

let products = [];
let nextId = 1;

//Create a product

app.post('/products', (req, res) => {
    const { name, price, description } = req.body;

    let newProduct = {
        id: nextId++,
        name: name,
        price: price,
        description: description,
    };

    products.push(newProduct);

    res.status(201).json({
    message: "Product created successfully",
    product: newProduct
    });
});

//Get all Products

app.get('/products', (req, res)=>{
    res.json({
        message: "Products retrieved successfully",
        products
    });
});

//Get Product by ID

app.get('/products/:id', (req, res)=>{
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);
    if (!product) {
        res.status(404).json({
            message: "Not Found"
        });
     } else {
        res.status(200).json({
            message: "Product retrieved successfully",
            product: product
        });
     };
});

//Update a Product

app.put('/products/:id', (req, res)=>{
    const id = Number(req.params.id);
    const productIndex = products.findIndex(p => p.id === id)
    if (productIndex === -1) {
       return res.status(404).json({
        message: "Not Found"
       })
    };

    const { name, price, description } = req.body;
    
    if (name !== undefined) products[productIndex].name = name;
    if (price !== undefined) products[productIndex].price = price;
    if (description !== undefined) products[productIndex].description = description;

    res.status(200).json({
        message: "Here is updated product",
        product: products[productIndex]
    });
})

// Delete a Product

app.delete('/products/:id', (req, res)=>{
    const id = Number(req.params.id);
    const productIndex = products.findIndex(p => p.id === id)
    if (productIndex === -1) {
       return res.status(404).json({
        message: "Not Found"
       })
    };

    products.splice(productIndex, 1);
    res.status(200).json({
        message: "Product deleted successfully"
    });
});

app.listen(3000, () =>{
    console.log("server is running")
});
