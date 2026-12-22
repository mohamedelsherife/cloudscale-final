const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>CloudScale</title></head>
      <body style="font-family: Arial; text-align: center; margin-top: 50px;">
        <h1>Hello from Mohamed, Issa and Ramadan!</h1>
        <p>Container running on Azure Kubernetes Service</p>
        <p>Pod: ${require('os').hostname()}</p>
      </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy' });
});

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});