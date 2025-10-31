import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Shield, User, Heart, MapPin, Pill, Users } from "lucide-react";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8FAFC' }}>
      {/* Header */}
      <div className="py-6 px-4" style={{ backgroundColor: '#1A73E8' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white">
              <Heart className="w-6 h-6" style={{ color: '#1A73E8' }} />
            </div>
            <h1 className="text-white">MEDICONNECT</h1>
          </div>
          <p className="text-white mt-2 opacity-90">Your Trusted Pharmacy Medicine Availability Platform</p>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="mb-4">Welcome to MEDICONNECT</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find medicine availability across nearby pharmacies instantly. Admins can manage inventory, 
            pharmacies, and users efficiently.
          </p>
        </div>

        {/* Login Options */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {/* User Login Card */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#1A73E8' }}>
                  <User className="w-8 h-8 text-white" />
                </div>
              </div>
              <CardTitle className="text-center">User Portal</CardTitle>
              <CardDescription className="text-center">
                Search for medicine availability in nearby pharmacies
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" style={{ color: '#1A73E8' }} />
                  <span>Find nearby pharmacies</span>
                </div>
                <div className="flex items-center gap-2">
                  <Pill className="w-4 h-4" style={{ color: '#1A73E8' }} />
                  <span>Check medicine availability</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4" style={{ color: '#1A73E8' }} />
                  <span>Save your favorite medicines</span>
                </div>
              </div>
              <Button 
                className="w-full" 
                style={{ backgroundColor: '#1A73E8' }}
                onClick={() => onNavigate("user-login")}
              >
                User Login
              </Button>
              <p className="text-center text-sm text-gray-600">
                New user?{" "}
                <button
                  onClick={() => onNavigate("signup")}
                  className="hover:underline"
                  style={{ color: '#1A73E8' }}
                >
                  Sign up here
                </button>
              </p>
            </CardContent>
          </Card>

          {/* Admin Login Card */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#00C853' }}>
                  <Shield className="w-8 h-8 text-white" />
                </div>
              </div>
              <CardTitle className="text-center">Admin Portal</CardTitle>
              <CardDescription className="text-center">
                Manage medicines, pharmacies, and user accounts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Pill className="w-4 h-4" style={{ color: '#00C853' }} />
                  <span>Manage medicine inventory</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" style={{ color: '#00C853' }} />
                  <span>Control pharmacy listings</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" style={{ color: '#00C853' }} />
                  <span>User management access</span>
                </div>
              </div>
              <Button 
                className="w-full" 
                style={{ backgroundColor: '#00C853' }}
                onClick={() => onNavigate("admin-login")}
              >
                Admin Login
              </Button>
              <p className="text-center text-sm text-gray-600">
                Authorized personnel only
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Features Section */}
        <div className="mt-16">
          <h3 className="text-center mb-8">Platform Features</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#1A73E8' }}>
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h4 className="mb-2">Location-Based Search</h4>
              <p className="text-sm text-gray-600">
                Find pharmacies near you with real-time medicine availability
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#00C853' }}>
                <Pill className="w-6 h-6 text-white" />
              </div>
              <h4 className="mb-2">Medicine Database</h4>
              <p className="text-sm text-gray-600">
                Comprehensive database of medicines with detailed information
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#1A73E8' }}>
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h4 className="mb-2">Easy Management</h4>
              <p className="text-sm text-gray-600">
                Intuitive interface for both users and administrators
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16 py-6 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-sm text-gray-600">
            © 2025 MEDICONNECT. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
