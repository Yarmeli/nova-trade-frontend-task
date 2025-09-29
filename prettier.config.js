/** @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions} */
export default {
  jsxSingleQuote: false,
  singleQuote: false,
  trailingComma: "all",
  arrowParens: "always",
  printWidth: 120,
  tabWidth: 2,
  semi: false,

  plugins: ["prettier-plugin-tailwindcss"],
}
