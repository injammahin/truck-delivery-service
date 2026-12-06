import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import AOS from "aos"
import "./index.css"
import App from "./App.jsx"
import ErrorBoundary from "./components/site/ErrorBoundary"

AOS.init({ duration: 700, once: true, easing: "ease-out-cubic" })

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary
      fallback={
        <div className="grid min-h-screen place-items-center bg-cream px-6 text-center text-ink">
          <div className="max-w-md rounded-2xl bg-white p-8 shadow-lg ring-1 ring-ink/10">
            <h1 className="text-xl font-semibold">Beyond Borders &amp; Cargo LLC</h1>
            <p className="mt-2 text-sm text-ink/60">Something unexpected interrupted this page. Please reload to continue.</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-2"
            >
              Reload page
            </button>
          </div>
        </div>
      }
    >
      <App />
    </ErrorBoundary>
  </StrictMode>
)
