import { useState } from "react";
// import Login from "./Login";
// import Signup from "./Signup";
import Landingpage from "./Landingpage";
// import AdminPanel from "./components/AdminPanel";
// import Navbar from "./components/Navbar";

function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  return (
    <>
      {/* <Login /> */}
      {/* <Signup /> */}
      <Landingpage />
      {/* <Navbar setCurrentView={setCurrentView} />
      <AdminPanel currentView={currentView} /> */}
    </>
  );
}

export default App;