import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { LanguageProvider } from "./i18n";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  /* __BASE_PATH__ 由 webpack DefinePlugin 注入：本地 "/"，GitHub Pages 下为 /<repo>/ */
  <React.StrictMode><BrowserRouter basename={__BASE_PATH__}><LanguageProvider><App /></LanguageProvider></BrowserRouter></React.StrictMode>
);
