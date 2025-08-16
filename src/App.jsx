// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar"
import Navbar from "./components/Navbar";
import DashboardHome from "./components/DashboardHome";
import Engines from "./components/Engines";
import Reservations from "./components/Reservation";
import Users from "./components/Users";
import Reports from "./components/Reports";
import Maintenance from "./components/Maintenance";
import Payment from "./components/Payement";

// pour les utilisateurs
// Composants User
// import UserSidebar from "./components/user/UserSidebar";
// import UserNavbar from "./components/user/Layout";
// import UserEngines from "./components/user/Userengin";
// import UserReservations from "./components/user/Commande";
// import UserPayment from "./components/user/Payement";
// import UserProfile from "./components/user/EditProfile";

export default function App() {
  return (
    <Router>
      <div className="flex">
        <Sidebar />
        {/* <UserSidebar /> */}
        <div className="flex-1">
          {/* <Navbar role='User'/>  */}

          {/* pour l admin */}
          <Navbar role='admin'/> 
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/engines" element={<Engines />} />
            <Route path="/reservations" element={<Reservations />} />
            <Route path="/users" element={<Users />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/maintenance" element={<Maintenance />} />
            <Route path="/payment" element={<Payment />} />
          </Routes>

{/* <Routes>
  <Route path="/" element={<UserEngines />} />
  <Route path="/reservations" element={<UserReservations />} />
  <Route path="/payment" element={<UserPayment />} />
  <Route path="/profile" element={<UserProfile />} />
</Routes> */}
        </div>
      </div>
    </Router>
  );
}
