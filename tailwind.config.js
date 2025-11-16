/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Include all files in the `src` folder
  ],
  theme: {
    extend: {
      fontFamily: {
        transducer: ['"Transducer"', 'sans-serif'], // Add your font family
        
      },
      animation: {
        marquee: "marquee 20s linear infinite",
        floating: "floating 3s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        floating: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
      scrollbarWidth: {
        none: 'none',
      },
     
     
    },
  },
  plugins: [],
};


