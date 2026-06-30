let express=require('express')
let app=express()
let path=require('path')
let PORT=4444;
app.use(express.urlencoded({extended:true}))
const { MongoClient } = require('mongodb');
//or const MongoDB = require('mongodb');
// or as an es module:
// import { MongoClient } from 'mongodb'

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url); //to extract from url
//const client =new MongoDB.mongoClient(url)
// Database Name
const dbName = 'testDB'; // Agar DB exist karta hai toh select krega, else create krega new DB
client.connect().then(() => {
    console.log("NODEJS successfully connected to mongoDB");

    const db = client.db(dbName); //Database select karna
    const users = db.collection('users'); //Collection select karna
    //db() → MongoClient class ke prototype mein.
    //collection() → Db class ke prototype mein.
    users.find({
        name: 'Aman'
    }).toArray()
        .then((data) => {
            console.log(data);
        })
        .catch(err => {
            console.log(err);
        })
    /*
    users.find({}).toArray()
        .then((data) => {
            console.log(data);
        })
        .catch(err => {
            console.log(err);
        })
    */
    
    //  users.insertOne({
    //      name: 'Vaibhav',
    //      email: 'vaibhav@amazon.com',
    //      age: 21
    //  })
    
    //  users.insertOne({
    //     name: 'Vaibhav',
    //     email: 'vaibhav@amazon.com',
    //     age: 21
    // })
})

app.listen(PORT,()=>{
    console.log(`http://localhost`+PORT)
})