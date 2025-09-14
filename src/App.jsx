import React from "react";
import RandomDataTable from "./components/ReuseTable";

function App() {
  return (
    <>
      <h1 className="text-2xl text-black text-center p-5 m-3 bg-blue-300 border-2">
        Hello This is my React table component
      </h1>
      <RandomDataTable />
    </>
  );
}

export default App;
