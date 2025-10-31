const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

// middle-ware
app.use(cors());
app.use(express.json());

// simpleDBUser
// 9dabx2My0Fa99NEz
const uri = "mongodb+srv://simpleDBUser:9dabx2My0Fa99NEz@cluster0.w0v9pwr.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/', (req, res) => {
    res.send('Simple crud server is running!');
});

async function run() {
    try {
        await client.connect();

        const usersDB = client.db("usersDB");
        const usersCollection = usersDB.collection('users');

        // Get User
        app.get('/users', async (req, res) => {
          const cursor = usersCollection.find();
          const result = await cursor.toArray();
          res.send(result);
        });

        app.get('/users/:id', async (req, res) => {
          const id = req.params.id;
          console.log('Need user id', id);
          const query = { _id: new ObjectId(id) };
          const result = await usersCollection.findOne(query);
          res.send(result);
        });

        // Add database related api
        app.post('/users', async (req, res) => {
          const newUser = req.body;
          console.log('user info:', newUser);
          const result = await usersCollection.insertOne(newUser);
          res.send(result);
        });

        // Update
        app.patch('/users/:id', async (req, res) => {
          const id = req.params.id;
          const updateUser = req.body;
          const query = { _id : new ObjectId(id) };
          const update = {
            $set: {
              name: updateUser.name,
              email: updateUser.email
            }
          }
          const options = {};
          const result = await usersCollection.updateOne(query, update, options);
          res.send(result);
        });
        
        // Delete 
        app.delete('/users/:id', async (req, res) => {
          const id = req.params.id;
          const query = { _id : new ObjectId(id) };
          const result = await usersCollection.deleteOne(query);
          res.send(result);
        });




        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally {

    }
}
run().catch(console.dir);



app.listen(port, () => {
    console.log(`Simple crud server is running on: ${port}`);
});