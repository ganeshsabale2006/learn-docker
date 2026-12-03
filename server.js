import express from 'express'
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('server is running')
})
app.get('/api', (req, res) => {
  res.send('Hello from the API!')
})

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})