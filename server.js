const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Static файлуудыг serve хийх
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json({ limit: '10mb' })); // зураг том байж болно

// Бүх бараануудыг харуулах
app.get('/products', (req, res) => {
    fs.readFile('products.json', 'utf8', (err, data) => {
        if (err) return res.status(500).send('Server error');
        res.json(JSON.parse(data));
    });
});

// Admin-аар шинэ бараа нэмэх
app.post('/products', (req, res) => {
    const newProduct = req.body; // {name, price, images[]}
    fs.readFile('products.json', 'utf8', (err, data) => {
        if (err) return res.status(500).send('Server error');
        const products = JSON.parse(data);
        products.push(newProduct);
        fs.writeFile('products.json', JSON.stringify(products, null, 2), err => {
            if (err) return res.status(500).send('Server error');
            res.json({message: 'Амжилттай нэмэгдлээ'});
        });
    });
});

// Admin-аар бараа устгах
app.delete('/products/:index', (req, res) => {
    const index = parseInt(req.params.index);
    fs.readFile('products.json', 'utf8', (err, data) => {
        if (err) return res.status(500).send('Server error');
        const products = JSON.parse(data);
        if(index >=0 && index < products.length) {
            products.splice(index,1);
            fs.writeFile('products.json', JSON.stringify(products,null,2), err=>{
                if(err) return res.status(500).send('Server error');
                res.json({message:'Устгагдлаа'});
            });
        } else {
            res.status(400).send('Алдаа');
        }
    });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
