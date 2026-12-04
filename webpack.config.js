const path = require("path");
const webpack = require("webpack");
const HtmlWebpackPlugin = require("html-webpack-plugin");

// 本地默认部署在根路径；GitHub Pages 部署时由 deploy.yml 传入 /<repo>/ 子路径
const publicPath = process.env.PUBLIC_PATH || "/";
const basePath = process.env.BASE_PATH || "/";

module.exports = {
  entry: "./src/main.jsx",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "assets/[name].[contenthash].js",
    clean: true,
    publicPath
  },
  resolve: { extensions: [".js", ".jsx"] },
  module: {
    rules: [{
      test: /\.jsx?$/,
      exclude: /node_modules/,
      use: { loader: "babel-loader", options: { presets: ["@babel/preset-env", ["@babel/preset-react", { runtime: "automatic" }]] } }
    }, {
      // 图片走资源模块，输出到 assets/ 并带上 publicPath 前缀
      test: /\.(png|jpe?g|gif|svg|webp|avif)$/i,
      type: "asset/resource",
      generator: { filename: "assets/[name].[hash:8][ext]" }
    }, {
      test: /\.css$/,
      use: [
        "style-loader",
        {
          loader: "css-loader",
          options: {
            url: { filter: (url) => !url.startsWith("/") }
          }
        },
        "postcss-loader"
      ]
    }]
  },
  plugins: [
    new HtmlWebpackPlugin({ template: "./public/index.html" }),
    // 路由 basename 与 publicPath 保持一致，避免部署到子路径后刷新 404
    new webpack.DefinePlugin({ __BASE_PATH__: JSON.stringify(basePath) })
  ],
  devServer: { historyApiFallback: true, port: 3000, open: true }
};
