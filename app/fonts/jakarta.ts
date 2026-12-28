import localFont from "next/font/local";

export const jakarta = localFont({
  src: [
    {
      path: "./plus-jakarta-sans/PlusJakartaSans-VariableFont_wght.ttf",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "./plus-jakarta-sans/PlusJakartaSans-Italic-VariableFont_wght.ttf",
      weight: "200 800",
      style: "italic",
    },
  ],
  display: "swap",
});
