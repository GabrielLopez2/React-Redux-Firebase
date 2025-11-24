import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PublicPage from "./components/PublicPage";
import PrivatePage from "./components/PrivatePage";
import Restricted from "./components/Restricted";
import PrivateRoute from "./routes/PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PublicPage />} />
        <Route
          path="/privado"
          element={
            <PrivateRoute>
              <PrivatePage />
            </PrivateRoute>
          }
        />
        <Route path="/acceso-restringido" element={<Restricted />} />
      </Routes>
    </Router>
  );
}

export default App;
