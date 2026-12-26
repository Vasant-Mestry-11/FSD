

const express = require('express')
const app = express()

let data = 'this is sample response'

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html')
})

app.get('/getData', (req, res) => {
  
})


app.get('/updateData', (req, res) => {
  
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`)
})