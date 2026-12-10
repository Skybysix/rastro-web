import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { CurrentUserProvider } from "./features/users/CurrentUserProvider";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* todo lo de dentro puede usar el store */}
    <Provider store={store}>
      {/* y saber quién es el usuario actual */}
      <CurrentUserProvider>
        <App />
      </CurrentUserProvider>
    </Provider>
  </StrictMode>,
);
