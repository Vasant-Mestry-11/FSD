const client = require('./client')

const path = require('path');

const express = require('express');

const bodyParser = require('body-parser');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));


app.get('/', (req, res) => {
  client.getAll(null, (err, data) => {
    if (!err) {
      res.send(data.customers)
    }
  })
});

app.post('/create', (req, res) => {

});

app.post('/update', (req, res) => {

});

app.delete('/delete', (req, res) => {

})


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('Server running at port %d', PORT)
})