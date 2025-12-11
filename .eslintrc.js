module.exports = {
  root: true,
  env: {
    node: true,
  },
  extends: ["plugin:vue/vue3-essential", "eslint:recommended"],
  extends: ["plugin:vue/vue3-recommended", "@vue/eslint-config-prettier"],
  parserOptions: {
    parser: "@babel/eslint-parser",
  },
  rules: {
    'vue/multi-word-component-names': 'off',
    "no-console": process.env.NODE_ENV === "production" ? "warn" : "off",
    "no-debugger": process.env.NODE_ENV === "production" ? "warn" : "off",
    "vue/multi-word-component-names": [
      "error",
      {
        ignores: ["Login", "Register", "Home", "Checkout", "CheckoutSuccess", "CheckoutError"],
      },
    ],
  },
};
