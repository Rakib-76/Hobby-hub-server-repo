const express = require('express');
const cors = require('cors');
require('dotenv').config()
const app = express();
const port = process.env.PORT || 3000;
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');


app.use(cors());
app.use(express.json());





const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.mrsp38p.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
// const uri = "mongodb+srv://<db_username>:<db_password>@cluster0.mrsp38p.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        await client.connect();

        const groupsCollection = client.db('groupDB').collection('groups');
        app.get('/', (req, res) => {
            res.send('HobbyHub server is ready')
        })
        app.get('/groups', async (req, res) => {
            const groups = await groupsCollection.find().toArray();
            res.send(groups);
        });
        app.get('/groups/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result = await groupsCollection.findOne(query);
            res.send(result);
        });

        // Example Express.js API
        app.get('/groups', (req, res) => {
            const email = req.query.email;
            db.query("SELECT * FROM groups WHERE creatorEmail = ?", [email], (err, results) => {
                if (err) return res.status(500).send("Server error");
                res.json(results);
            });
        });



        app.get('/featured-groups', async (req, res) => {
            const now = new Date();
            const groups = await groupsCollection.find().toArray();
            res.send(groups);
        });


        app.post('/groups', async (req, res) => {
            const newGroup = req.body;
            console.log(newGroup);
            const result = await groupsCollection.insertOne(newGroup);
            res.send(result);
        });

             app.put('/coffees/:id',async(req,res) =>{
            // const id = req.params.id;
            const filter = {_id: new ObjectId(id)};
            const options = {upsert:true};
            const updatedCoffee = req.body;
            const updatedDoc = {
                $set:updatedCoffee
                // Here i want to change all form update but we can update a specific things like 
                // const updatedDoc = {
                // $set:{
                //     name:updatedCoffee.name,
                //     suppplier:updatedCoffee.supplier,
                // }
                // }
            }
            const result = await coffeesCollection.updateOne(filter,updatedDoc,options);
            res.send(result);

        })


           app.delete('/groups/:id',async(req,res) =>{
            const id = req.params.id;
            const  query = {_id:new ObjectId(id)}
            const result = await groupsCollection.deleteOne(query);
            res.send(result)
        });


        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);









app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

