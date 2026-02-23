// index.js
// Tell Babel to compile our code on the fly
require("@babel/register")({
  presets: [
    "@babel/preset-env",
    ["@babel/preset-react", { runtime: "automatic" }],
  ],
});

// Now that Babel is active, load the actual server code
require("./server.js");
