// server.js
const express = require("express");
const React = require("react");
const { renderToString } = require("react-dom/server");
const App = require("./App.jsx").default;

const app = express();

app.get("/", (req, res) => {
  // 1. Convert the React component tree into a static HTML string
  const appHtml = renderToString(React.createElement(App));

  // 2. Inject that string into a standard HTML template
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
      </body>
    </html>
  `;

  // 3. Send the fully formed HTML to the browser
  res.send(htmlTemplate);
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
