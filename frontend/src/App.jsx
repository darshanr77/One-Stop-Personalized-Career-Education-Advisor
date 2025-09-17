import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
// import Navbar here
import { Toaster } from "react-hot-toast";
import Signin from './pages/Signin';
import Signup from './pages/Signup'

const App = () => {
  
  return (
    <BrowserRouter>
      {/* Move Navbar here so it appears on all pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      <Toaster position="top-center" reverseOrder={false} />
    </BrowserRouter>
  );
};

export default App;
