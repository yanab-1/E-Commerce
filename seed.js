const mongoose = require('mongoose');

const Product = require('./models/Product');


const products = [
    {
        name:"Iphone 14pro",
        img:"https://images.unsplash.com/photo-1680687688158-e9165395ff00?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" ,
        price: 130000,
        desc: "very costly, aukaat ke bahar" 
    },
    {
        name:"Macbook m2 pro",
        img:"https://images.unsplash.com/photo-1659135890064-d57187f0946c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1hY2Jvb2slMjBtMiUyMHByb3xlbnwwfHwwfHx8MA%3D%3D",
        price: 250000 , 
        desc:"ye to bilkul hi aukaatke bahar"
    },
    {
        name:"Iwatch",
        price:51000,
        img:"https://images.unsplash.com/photo-1517420879524-86d64ac2f339?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aXdhdGNofGVufDB8fDB8fHww",
        desc:"ye sasta hai lelo"
    },
    {
        name:"iPad Pro", 
        img: "https://images.unsplash.com/photo-1627405016867-4d59bd6b4747?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aXBhZCUyMHByb3xlbnwwfHwwfHx8MA%3D%3D", 
        price: 237900, 
        desc: "life mein kuch cheese sirf dekhne ke liye hota hai"
    },
    {
        name:"airpods" , 
        img:"https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YWlycG9kc3xlbnwwfHwwfHx8MA%3D%3D" , 
        price: 25000 ,
        desc: "badiya hai kamao kamao"
    }
]

async function seedDB(){
    await Product.insertMany(products);
    console.log("data seeded successfully");
}

module.exports = seedDB;