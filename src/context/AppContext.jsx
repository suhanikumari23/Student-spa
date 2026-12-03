import { createContext, useState } from "react";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [studentName, setStudentName] = useState("Student");

  return (
    <AppContext.Provider value={{ studentName, setStudentName }}>
      {children}
    </AppContext.Provider>
  );
};