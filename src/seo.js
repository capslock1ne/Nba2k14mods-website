export const SITE = "https://nba2k14mods-website.vercel.app";

// Creates the <head> tag if needed, then sets its value.
export function setTag(tag, key, keyValue, attr, value) {
  let el = document.head.querySelector(`${tag}[${key}="${keyValue}"]`);
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(key, keyValue);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}
