import React from "react";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/SideBar";
import AppRoutes from "./AppRoutes";

function App() {
  return (
    <>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <Navbar />
        <div style={{ display: "flex", flex: 1 }}>
          <Sidebar />
          <main className="flex-grow-1 p-3">
            <AppRoutes />
          </main>
        </div>
      </div>
    </>
  );
}

export default App;
