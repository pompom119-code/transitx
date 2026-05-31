export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: ["selector", ".night"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "Segoe UI",
          "Microsoft JhengHei",
          "sans-serif",
        ],
      },
      boxShadow: {
        air: "0 24px 70px rgba(80, 120, 180, 0.16)",
        glass: "0 18px 46px rgba(80, 120, 180, 0.14)",
        lift: "0 28px 70px rgba(80, 120, 180, 0.22)",
        glow: "0 0 42px rgba(66, 153, 225, 0.32)",
      },
      transitionTimingFunction: {
        apple: "cubic-bezier(.2,.8,.2,1)",
      },
    },
  },
  plugins: [
    function ({ addVariant }) {
      addVariant("night", ".night &");
    },
  ],
};
