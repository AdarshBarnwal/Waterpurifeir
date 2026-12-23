import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Dashboard from "./Admin/Dashboard";
import Home from "../components/Home";


function App() {
  return (
    <>
      <Routes>
        {/* User Routes */}
        <Route path="/*" element={<Home />} />

        {/* Admin Routes */}
        <Route path="/admin/*" element={<Dashboard />} />
      </Routes>
      <ToastContainer />
    </>
  );
}

export default App;
