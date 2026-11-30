import { createRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "@fontsource/mukta/600.css";
import App from "./App.tsx";
import "./index.css";
import "./site.css";

createRoot(document.getElementById("root")!).render(<App />);
