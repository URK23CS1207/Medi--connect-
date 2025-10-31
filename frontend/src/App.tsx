import { useState } from "react";
import { Toaster } from "./components/ui/sonner";

// Home Page
import HomePage from "./components/HomePage";

// Auth Components
import SignUp from "./components/auth/SignUp";
import Login from "./components/auth/Login";
import AdminLogin from "./components/auth/AdminLogin";
import UserLogin from "./components/auth/UserLogin";
import ChangePassword from "./components/auth/ChangePassword";

// Admin Components
import AdminDashboard from "./components/admin/AdminDashboard";
import MedicineManagement from "./components/admin/MedicineManagement";
import PharmacyManagement from "./components/admin/PharmacyManagement";
import UserManagement from "./components/admin/UserManagement";

// User Components
import UserDashboard from "./components/user/UserDashboard";
import MedicineAvailability from "./components/user/MedicineAvailability";
import MedicineDetails from "./components/user/MedicineDetails";
import Profile from "./components/user/Profile";

// Shared Components
import Navbar from "./components/shared/Navbar";
import Sidebar from "./components/shared/Sidebar";

type Page = 
  | "home"
  | "signup" 
  | "login"
  | "admin-login"
  | "user-login"
  | "change-password"
  | "admin-dashboard"
  | "admin-medicines"
  | "admin-pharmacies"
  | "admin-users"
  | "user-dashboard"
  | "medicine-availability"
  | "medicine-details"
  | "user-profile";

interface User {
  name: string;
  email: string;
  role: "admin" | "user";
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedMedicineId, setSelectedMedicineId] = useState<number | undefined>();

  const handleSignUp = (name: string, email: string, password: string, role: string) => {
    const newUser: User = {
      name,
      email,
      role: role as "admin" | "user"
    };
    setUser(newUser);
    
    if (role === "admin") {
      setCurrentPage("admin-dashboard");
    } else {
      setCurrentPage("user-dashboard");
    }
  };

  const handleAdminLogin = (email: string, password: string) => {
    // Mock admin login - in production, validate against backend
    const loggedInUser: User = {
      name: "Admin User",
      email,
      role: "admin"
    };
    
    setUser(loggedInUser);
    setCurrentPage("admin-dashboard");
  };

  const handleUserLogin = (email: string, password: string) => {
    // Mock user login - in production, validate against backend
    const loggedInUser: User = {
      name: "John Doe",
      email,
      role: "user"
    };
    
    setUser(loggedInUser);
    setCurrentPage("user-dashboard");
  };

  const handleLogin = (email: string, password: string) => {
    // Generic login handler (kept for backward compatibility)
    // For demo: admin@example.com -> admin, others -> user
    const isAdmin = email.toLowerCase().includes("admin");
    
    const loggedInUser: User = {
      name: isAdmin ? "Admin User" : "John Doe",
      email,
      role: isAdmin ? "admin" : "user"
    };
    
    setUser(loggedInUser);
    
    if (isAdmin) {
      setCurrentPage("admin-dashboard");
    } else {
      setCurrentPage("user-dashboard");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage("home");
    setSidebarOpen(false);
  };

  const handleNavigate = (page: string, medicineId?: number) => {
    setCurrentPage(page as Page);
    if (medicineId) {
      setSelectedMedicineId(medicineId);
    }
    setSidebarOpen(false);
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Render authentication pages
  if (!user) {
    return (
      <>
        {currentPage === "home" && (
          <HomePage onNavigate={handleNavigate} />
        )}
        {currentPage === "signup" && (
          <SignUp onNavigate={handleNavigate} onSignUp={handleSignUp} />
        )}
        {currentPage === "login" && (
          <Login onNavigate={handleNavigate} onLogin={handleLogin} />
        )}
        {currentPage === "admin-login" && (
          <AdminLogin onNavigate={handleNavigate} onLogin={handleAdminLogin} />
        )}
        {currentPage === "user-login" && (
          <UserLogin onNavigate={handleNavigate} onLogin={handleUserLogin} />
        )}
        {currentPage === "change-password" && (
          <ChangePassword onNavigate={handleNavigate} />
        )}
        <Toaster />
      </>
    );
  }

  // Render admin dashboard
  if (user.role === "admin") {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#F8FAFC' }}>
        <Navbar
          userRole={user.role}
          userName={user.name}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
          toggleSidebar={toggleSidebar}
        />
        <Sidebar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <div className="md:ml-64">
          {currentPage === "admin-dashboard" && (
            <AdminDashboard onNavigate={handleNavigate} />
          )}
          {currentPage === "admin-medicines" && <MedicineManagement />}
          {currentPage === "admin-pharmacies" && <PharmacyManagement />}
          {currentPage === "admin-users" && <UserManagement />}
        </div>
        <Toaster />
      </div>
    );
  }

  // Render user dashboard
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8FAFC' }}>
      <Navbar
        userRole={user.role}
        userName={user.name}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      />
      <div>
        {currentPage === "user-dashboard" && (
          <UserDashboard onNavigate={handleNavigate} />
        )}
        {currentPage === "medicine-availability" && (
          <MedicineAvailability onNavigate={handleNavigate} />
        )}
        {currentPage === "medicine-details" && (
          <MedicineDetails 
            medicineId={selectedMedicineId} 
            onNavigate={handleNavigate} 
          />
        )}
        {currentPage === "user-profile" && (
          <Profile
            userName={user.name}
            userEmail={user.email}
            onNavigate={handleNavigate}
          />
        )}
      </div>
      <Toaster />
    </div>
  );
}
