const express = require("express") ; 
const app = express() ; 
const port = 3000;
app.use(express.json()) ;

const products = [
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Mouse', price: 25 },
    { id: 3, name: 'Keyboard', price: 75 },
    { id: 4, name: 'Monitor', price: 200 }
];

app.get('/products' , (req,res) => {
      res.json(products) ;
})


app.post('/cart' , (req,res) => {
      const {product_id , quantity} = req.body  ;

      const product = products.find( p => p.id == product_id);

      if(!product)
      {
            return res.status(404).json({error : 'Products not found'}) ;
      }

      if(!quantity || quantity <= 0)
      {
            return res.status(400).json({error : 'Invalid quantity'}) ; 
      }

      const total = product.price * quantity ; 

      res.json({
        productId,
        productName: product.name,
        quantity,
        unitPrice: product.price,
        totalPrice: total
    });
});


app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});