require('dotenv').config();  // Load .env at the top

const express = require('express');
const app = express();
const PORT = 4000;

app.get('/', (req, res) => {
  res.send('Hello from Express 5!');
});

app.get('/twitter',(req,res)=>{
    res.send("abhijidotcom");
})

app.get('/login', (req,res)=>{
    res.send("<h1>Please login at chai & backend ");
})

app.get('/youtube',(req,res)=>{
    res.send("<h2>chai aur code");
})

app.listen(process.env.PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
