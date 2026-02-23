// webpack.config.js
const path = require("path");

module.exports = {
  mode: "development",
  entry: "./client.jsx", // Point Webpack to our new client file
  output: {
    path: path.resolve(__dirname, "public"), // Where to save the bundled file
    filename: "bundle.js",
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              // 'modules: false' prevents Babel from transforming imports,
              // letting Webpack do its job correctly.
              ["@babel/preset-env", { modules: false }],
              ["@babel/preset-react", { runtime: "automatic" }],
            ],
          },
        },
      },
    ],
  },
  resolve: {
    extensions: [".js", ".jsx"], // Automatically resolve these extensions
  },
};
