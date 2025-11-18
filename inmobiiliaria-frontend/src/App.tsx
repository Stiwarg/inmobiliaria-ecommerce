import "./App.css";
import { Header } from "./components/header/Header";
import { BrowserRouter as Router } from "react-router-dom";
import { AuthProvider } from "./context/provider/AuthProvider";

import { AppRoutes } from "./routes/AppRoutes";
import { SidebarProvider } from "./context/provider/SidebarProvider";

function App() {
  return (
    <Router>
      {/* Proveedor del contexto de autenticación */}
      <AuthProvider>
        <SidebarProvider>
          {/* Header global (siempre visible) */}
          <Header />
          <AppRoutes />
        </SidebarProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
