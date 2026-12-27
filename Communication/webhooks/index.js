

const express = require('express')
const bodyParser = require('body-parser');

const app = express()
app.use(bodyParser.json());


const PORT = process.env.PORT || 3000;


app.post('/webhook', (req, res) => {
  const payload = req.body;
  console.log("Received webhook payload: ", payload);
  
  res.status(200).send("Webhook received successfully")
})

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`)
})