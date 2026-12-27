

const express = require('express')
const app = express()

app.get('/sse', (req, res) => {
})

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html')
})


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`)
})