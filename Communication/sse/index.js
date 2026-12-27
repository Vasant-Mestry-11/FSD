

const express = require('express')
const app = express()

app.get('/sse', (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('Cache-Control', 'no-cache');

  res.write('data: Welcome to Server sent event \n\n');

  const intervalId = setInterval(() => {
    res.write(`data: Server Time ${new Date().toLocaleDateString()} \n\n`);
  }, 5000)


  req.on('close', () => {
    clearInterval(intervalId)
  })
})

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html')
})


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`)
})