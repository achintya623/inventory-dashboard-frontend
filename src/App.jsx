import { useState } from "react";
import InventoryPage from "./pages/InventoryPage";
import { ConfirmProvider } from "./context/ConfirmContext";

function App() {
  return (
    <ConfirmProvider>
      <InventoryPage />
    </ConfirmProvider>
  );
}

export default App;
