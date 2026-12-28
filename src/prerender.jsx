// Used only at build time: turns one URL into HTML.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

export const render = (url) =>
  renderToString(<StaticRouter location={url}><App /></StaticRouter>);
export { pageData } from "./page-data";
export { default as mods } from "./pages/Mods/catalog";
