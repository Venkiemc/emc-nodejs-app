const http = require('node:http');

const port = Number(process.env.PORT) || 3000;

const htmlResponse = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Jenkins CI/CD Pipeline</title>
  <style>
    body {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
      font-family: Arial, sans-serif;
      background-color: #f4f6f8;
    }
    h1 {
      font-size: 36px;
      color: #1f2937;
    }
  </style>
</head>
<body>
  <h1>Hello from Jenkins Pipeline CI/CD!</h1>
</body>
</html>`;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(htmlResponse);
});

if (require.main === module) {
  server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
  });
}

module.exports = server;
