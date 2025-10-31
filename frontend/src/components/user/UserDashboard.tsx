import { useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Search, MapPin, Phone, CheckCircle, XCircle, Clock } from "lucide-react";
import { Badge } from "../ui/badge";

interface UserDashboardProps {
  onNavigate: (page: string, medicineId?: number) => void;
}

export default function UserDashboard({ onNavigate }: UserDashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const pharmacies = [
    {
      id: 1,
      name: "HealthPlus Pharmacy",
      location: "123 Main St, Downtown",
      phone: "+1 234-567-8901",
      distance: "0.5 km",
      availability: "High",
      medicinesCount: 150
    },
    {
      id: 2,
      name: "MediCare Center",
      location: "456 Oak Ave, Midtown",
      phone: "+1 234-567-8902",
      distance: "1.2 km",
      availability: "Medium",
      medicinesCount: 75
    },
    {
      id: 3,
      name: "City Pharmacy",
      location: "789 Elm St, Uptown",
      phone: "+1 234-567-8903",
      distance: "2.3 km",
      availability: "Low",
      medicinesCount: 45
    },
    {
      id: 4,
      name: "Wellness Pharmacy",
      location: "654 Maple Dr, Eastside",
      phone: "+1 234-567-8905",
      distance: "3.0 km",
      availability: "High",
      medicinesCount: 200
    }
  ];

  const getAvailabilityIcon = (availability: string) => {
    switch (availability) {
      case "High":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "Medium":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "Low":
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "High":
        return "bg-green-100 text-green-800";
      case "Medium":
        return "bg-yellow-100 text-yellow-800";
      case "Low":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-lg p-8 text-white" style={{ backgroundColor: '#1A73E8' }}>
        <h1 className="text-white">Find Your Medicines Easily!</h1>
        <p className="mt-2 text-white/90">
          Search for medicines and check availability in nearby pharmacies
        </p>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search by medicine name or category..."
                className="pl-10 h-12"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button
              className="h-12 px-8"
              style={{ backgroundColor: '#00C853' }}
              onClick={() => onNavigate("medicine-availability")}
            >
              <Search className="w-5 h-5 mr-2" />
              Search Medicines
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Nearby Pharmacies */}
      <div>
        <h2 className="mb-4">Nearby Pharmacies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pharmacies.map((pharmacy) => (
            <Card key={pharmacy.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3>{pharmacy.name}</h3>
                    <div className="flex items-center gap-2 mt-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{pharmacy.location}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span className="text-sm">{pharmacy.phone}</span>
                    </div>
                  </div>
                  {getAvailabilityIcon(pharmacy.availability)}
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Distance</p>
                      <p>{pharmacy.distance}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Medicines</p>
                      <p>{pharmacy.medicinesCount}</p>
                    </div>
                  </div>
                  <Badge className={getAvailabilityColor(pharmacy.availability)}>
                    {pharmacy.availability} Stock
                  </Badge>
                </div>

                <Button
                  className="w-full mt-4"
                  variant="outline"
                  style={{ borderColor: '#1A73E8', color: '#1A73E8' }}
                  onClick={() => onNavigate("medicine-availability")}
                >
                  View Medicines
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
