const purgecss = [
  "@fullhuman/postcss-purgecss",
  {
    content: [
      "./src/**/*.{js,jsx,ts,tsx}",
      "./node_modules/antd/**/*.css",
      "./node_modules/react-phone-number-input/**/*.css",
      "./node_modules/swiper/**/*.css", // Swiper CSS
      "./node_modules/@stream-io/video-react-sdk/dist/css/**/*.css", // Video React SDK CSS
    ],
    defaultExtractor: (content) =>
      content.match(/([A-Za-z0-9-_:/]+(?=\s|\{))/g) || [],
    safelist: {
      standard: [
        "html",
        "body",
        /^ant-/,
        /^PhoneInput-/,
        /^swiper-/,
        /^str-chat-/,
        /^--/, // Custom properties or CSS variables
      ],
      deep: [
        /^swiper-/, // Keep all Swiper-related classes
        /^str-chat-/, // Keep all Stream Chat-related classes
      ],
    },
  },
];

module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
    ...(process.env.NODE_ENV === "production"
      ? { [purgecss[0]]: purgecss[1] }
      : {}),
  },
};
