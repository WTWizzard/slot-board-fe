const config = require("@slotboard/tailwind-config/tailwind.config");

module.exports = {
  ...config,
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "../../packages/ui/src/**/*.{ts,tsx}"
  ],
};

