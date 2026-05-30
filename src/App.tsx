import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Routing from "./components/Routing/Routing";
import "react-toastify/dist/ReactToastify.css";
import type { JwtDEtails } from "./types/types";
import LoggedContext from "./contexts/LoggedContext";

function App() {
  const [loggedDetails, setLoggedDetails] = useState<JwtDEtails | null>(null);
  return (
    <div className="app">
      <LoggedContext.Provider value={{ loggedDetails, setLoggedDetails }}>
        <Navbar />
        <main>
          <ToastContainer position="bottom-right" />
          <Routing />
        </main>
      </LoggedContext.Provider>
    </div>
  );
}

export default App;
