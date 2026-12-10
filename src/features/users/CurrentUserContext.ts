import { createContext, useContext } from "react";
import type { User } from "./users";

type CurrentUserValue = {
  user: User; // quién soy
  changeUser: (id: string) => void; // para cambiar de usuario
};

// El contexto. Empieza en null: "nadie lo ha provisto"
export const CurrentUserContext = createContext<CurrentUserValue | null>(null);

// Atajo para leer el contexto desde cualquier componente
export function useCurrentUser() {
  const context = useContext(CurrentUserContext);
  if (context === null) {
    throw new Error("useCurrentUser tiene que estar dentro de <CurrentUserProvider>");
  }
  return context;
}
