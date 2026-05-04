@import "tailwindcss";

@theme {
  --font-inter: "Inter", sans-serif;
  --font-poppins: "Poppins", sans-serif;
  --color-primary: #0A2540;
  --color-secondary: #00C2FF;
  --color-accent: #7C3AED;
}

@layer base {
  body {
    font-family: var(--font-inter);
    background-color: white;
    color: #0A2540;
    overflow-x: hidden;
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: var(--font-poppins);
  }
}

@layer utilities {
  .glass {
    background-color: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  .text-gradient {
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
    background-image: linear-gradient(to right, #00C2FF, #7C3AED, #00C2FF);
  }
  .bg-gradient-premium {
    background-image: linear-gradient(to bottom right, #0A2540, #1a365d, #0A2540);
  }
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}
