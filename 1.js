const express = require('express');
const app = express();

app.use((req, res, next) => {
  console.log("primer middleware");
  next();
}); 


app.use((req, res, next) => {
  console.log("segundo middleware");
  next();
});         

app.get('/usuarios', (req, res) => {
  res.end("final");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`http://localhost: ${PORT}`);
});