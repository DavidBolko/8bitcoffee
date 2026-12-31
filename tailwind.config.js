module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        canvas: "#F5EFE4",
        sand: "#ECE3D2",
        paper: "#FBF8F3",
        arcade: {
          DEFAULT: "#10151E",
          raised: "#192230",
        },
        rgbRed: {
          DEFAULT: "#FF4D5A",
          dark: "#C41E30",
          hover: "#A91727",
        },
        rgbGreen: {
          DEFAULT: "#2AD682",
          dark: "#146B41",
          hover: "#0F5533",
        },
        rgbBlue: {
          DEFAULT: "#5BA0FF",
          dark: "#1B55B8",
          hover: "#144396",
        },
        ink: {
          DEFAULT: "#16181D",
          muted: "#4E525B",
          light: "#F5EFE4",
          lightMuted: "#C9D1DC",
        },
        hairline: {
          DEFAULT: "#D8CEBE",
          dark: "rgba(245, 239, 228, 0.2)",
        },
      },
      fontFamily: {
        display: ['"Jersey 15"', "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        pixel: ['"Silkscreen"', "monospace"],
      },
    },
  },
  plugins: [],
};
