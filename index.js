const express = require('express');
const cors = require('cors')
const app = express();
const port = process.env.PORT || 3000;

// Midleware
app.use(cors());
app.use(express.json());


// Routes
app.get('/', (req, res) => {
    res.send("The Server Is Alive!!");
});

// create users

const users = [
    {
        _id: 1,
        name: "Junaid Jewel",
        email: "mdjunaijewell@gmail.com"
    },
    {
        _id: 2,
        name: "Mohammad Mohsin",
        email: "mdmohsin@gmail.com"
    },
    {
        _id: 3,
        name: "Fazle Rabbi",
        email: "fazlerabbi@gmail.com"
    },
    {
        _id: 4,
        name: "Md Hasan ALi",
        email: "mdhasanAli@gmail.com"
    },
];

app.get('/users', (req, res) => {
    res.send(users);
})

// post
app.post('/users', (req, res) => {
    console.log('Post Method Called', req.body);
})

// Start the Server
app.listen(port, () => {
    console.log(`The Server is running Port is ${port}`);
})