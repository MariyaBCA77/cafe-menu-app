const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/order', (req, res) => {
  console.log("Order received:", req.body);
  res.send("Order successful!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});