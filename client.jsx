// client.jsx
import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App.jsx";

// Hydrate the existing server-rendered HTML instead of building from scratch
hydrateRoot(document.getElementById("root"), <App />);
