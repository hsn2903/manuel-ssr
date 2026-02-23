// server.js
const express = require("express");
const React = require("react");
const { renderToString } = require("react-dom/server");
const App = require("./App.jsx").default;

const app = express();

// 1. Tell Express to serve static files (like our bundle) from the 'public' directory
app.use(express.static("public"));

app.get("/", (req, res) => {
  const appHtml = renderToString(React.createElement(App));

  const htmlTemplate = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Manual SSR Experiment</title>
      </head>
      <body>
        <div id="root">${appHtml}</div>
        
        <script src="/bundle.js"></script>
      </body>
    </html>
  `;

  res.send(htmlTemplate);
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
