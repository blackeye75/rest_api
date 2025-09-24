const express = require('express')
const users = require('./MOCK_DATA.json')

const app = express()

const PORT = 8000;

//routes


//get all user in json for mobile application(Hybrid server)
app.get("/api/users", (req, res) => {
  return res.json(users)
})

//get all user render in browser

app.get('/users', (req, res) => {
  const html = `
  <ul>
  ${users.map(users => `<li> ${users.first_name} </li>`).join("") } 
  </ul>
  `
  res.send(html)
})


app.listen(PORT, () => {
  console.log(`Server is listening on PORT:${PORT}`);

})