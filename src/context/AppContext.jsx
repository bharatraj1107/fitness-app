import { createContext, useReducer, useEffect } from "react";
import reducer from "./AppReducer";

export const AppContext = createContext();

const initialState = {
  activities: []
};

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    console.log("FETCH RUNNING");

    fetch("https://t4e-testserver.onrender.com/api/activities", {
      headers: {
        Authorization: "Bearer 370642"
      }
    })
      .then(res => res.json())
      .then(data => {
        console.log("API DATA:", data);
        dispatch({ type: "SET_DATA", payload: data });
      })
      .catch(err => console.log("ERROR:", err));
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};