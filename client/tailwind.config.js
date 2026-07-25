export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#2D3436', secondary: '#636E72', accent: '#6C5CE7',
        background: '#FAFAFA', card: '#FFFFFF', mbti: '#00B894', depression: '#74B9FF'
      },
      fontFamily: { sans: ['Inter', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'] }
    }
  },
  plugins: []
}
