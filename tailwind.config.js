module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        canvas: "#F5EFE4",
        sand: "#ECE3D2",
        paper: "#FBF8F3",
        pine: {
          DEFAULT: "#0F2920",
          raised: "#163A2E",
        },
        emeraldBrand: {
          DEFAULT: "#1A5F43",
          hover: "#144A34",
        },
        amberBrand: {
          DEFAULT: "#C98A3A",
          hover: "#B5782C",
          text: "#8C5A18",
        },
        ink: {
          DEFAULT: "#1A1714",
          muted: "#52493F",
          light: "#F5EFE4",
          lightMuted: "#C7D6CE",
        },
        hairline: {
          DEFAULT: "#D8CEBE",
          dark: "rgba(245, 239, 228, 0.16)",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        pixel: ['"VT323"', "monospace"],
      },
    },
  },
  plugins: [],
};
