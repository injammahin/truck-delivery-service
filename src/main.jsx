import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import AOS from "aos"
import "./index.css"
import App from "./App.jsx"

AOS.init({ duration: 700, once: true, easing: "ease-out-cubic" })

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
)
