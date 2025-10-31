import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { 
  LayoutDashboard, 
  Pill, 
  Building2, 
  Users, 
  Search, 
  Eye, 
  UserCircle,
  LogIn,
  UserPlus,
  Lock,
  Server,
  Laptop
} from "lucide-react";

interface NavigationDashboardProps {
  onNavigate: (page: string) => void;
  currentUser: { name: string; email: string; role: string } | null;
}

export default function NavigationDashboard({ onNavigate, currentUser }: NavigationDashboardProps) {
  const adminPages = [
    { id: "admin-dashboard", label: "Admin Dashboard", icon: LayoutDashboard, description: "Overview & statistics" },
    { id: "admin-medicines", label: "Medicine Management", icon: Pill, description: "Add, edit, delete medicines" },
    { id: "admin-pharmacies", label: "Pharmacy Management", icon: Building2, description: "Manage pharmacy locations" },
    { id: "admin-users", label: "User Management", icon: Users, description: "Manage platform users" },
  ];

  const userPages = [
    { id: "user-dashboard", label: "User Dashboard", icon: LayoutDashboard, description: "Find medicines easily" },
    { id: "medicine-availability", label: "Medicine Search", icon: Search, description: "Search & filter medicines" },
    { id: "medicine-details", label: "Medicine Details", icon: Eye, description: "View detailed information" },
    { id: "user-profile", label: "User Profile", icon: UserCircle, description: "Manage your account" },
  ];

  const authPages = [
    { id: "login", label: "Login", icon: LogIn, description: "Access your account" },
    { id: "signup", label: "Sign Up", icon: UserPlus, description: "Create new account" },
    { id: "change-password", label: "Change Password", icon: Lock, description: "Update password" },
  ];

  return (
    <div className="min-h-screen p-6" style={{ backgroundColor: '#F8FAFC' }}>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl">MEDICONNECT Navigation</h1>
          <p className="text-gray-600">
            {currentUser 
              ? `Welcome, ${currentUser.name} (${currentUser.role === 'admin' ? 'Admin' : 'User'})`
              : 'Select a page to navigate'
            }
          </p>
        </div>

        {/* Admin Section */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#1A73E8' }}>
              <Server className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2>Server / Admin Pages</h2>
              <p className="text-sm text-gray-600">Administrative controls and management</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {adminPages.map((page) => {
              const Icon = page.icon;
              return (
                <Card 
                  key={page.id} 
                  className="hover:shadow-lg transition-all cursor-pointer group"
                  onClick={() => onNavigate(page.id)}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform"
                        style={{ backgroundColor: '#1A73E820' }}
                      >
                        <Icon className="w-6 h-6" style={{ color: '#1A73E8' }} />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-base">{page.label}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{page.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Client Section */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#00C853' }}>
              <Laptop className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2>Client / User Pages</h2>
              <p className="text-sm text-gray-600">User-facing features and services</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {userPages.map((page) => {
              const Icon = page.icon;
              return (
                <Card 
                  key={page.id} 
                  className="hover:shadow-lg transition-all cursor-pointer group"
                  onClick={() => onNavigate(page.id)}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform"
                        style={{ backgroundColor: '#00C85320' }}
                      >
                        <Icon className="w-6 h-6" style={{ color: '#00C853' }} />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-base">{page.label}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{page.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Auth Section */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#9C27B0' }}>
              <Lock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2>Authentication Pages</h2>
              <p className="text-sm text-gray-600">Login, signup, and security</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {authPages.map((page) => {
              const Icon = page.icon;
              return (
                <Card 
                  key={page.id} 
                  className="hover:shadow-lg transition-all cursor-pointer group"
                  onClick={() => onNavigate(page.id)}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform"
                        style={{ backgroundColor: '#9C27B020' }}
                      >
                        <Icon className="w-6 h-6" style={{ color: '#9C27B0' }} />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-base">{page.label}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{page.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Action */}
        <Card className="border-2" style={{ borderColor: '#1A73E8' }}>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3>Testing the Platform</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Use emails with "admin" to login as admin, others will be users
                </p>
              </div>
              <div className="flex gap-2">
                <Button 
                  style={{ backgroundColor: '#1A73E8' }}
                  onClick={() => onNavigate('login')}
                >
                  Get Started
                </Button>
                <Button 
                  variant="outline"
                  style={{ borderColor: '#00C853', color: '#00C853' }}
                  onClick={() => onNavigate('signup')}
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
