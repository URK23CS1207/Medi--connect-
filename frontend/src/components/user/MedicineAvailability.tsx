import { useState } from "react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Search, MapPin, DollarSign, Eye } from "lucide-react";

interface Medicine {
  id: number;
  name: string;
  category: string;
  price: string;
  availability: string;
  pharmacy: string;
  location: string;
  quantity: number;
}

interface MedicineAvailabilityProps {
  onNavigate: (page: string, medicineId?: number) => void;
}

export default function MedicineAvailability({ onNavigate }: MedicineAvailabilityProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const medicines: Medicine[] = [
    { id: 1, name: "Paracetamol 500mg", category: "Pain Relief", price: "$5.99", availability: "In Stock", pharmacy: "HealthPlus Pharmacy", location: "123 Main St, Downtown", quantity: 150 },
    { id: 2, name: "Amoxicillin 250mg", category: "Antibiotics", price: "$12.99", availability: "In Stock", pharmacy: "MediCare Center", location: "456 Oak Ave, Midtown", quantity: 75 },
    { id: 3, name: "Ibuprofen 400mg", category: "Pain Relief", price: "$7.49", availability: "Out of Stock", pharmacy: "City Pharmacy", location: "789 Elm St, Uptown", quantity: 0 },
    { id: 4, name: "Cetirizine 10mg", category: "Allergy", price: "$8.99", availability: "In Stock", pharmacy: "Green Cross", location: "321 Pine Rd, Suburbs", quantity: 200 },
    { id: 5, name: "Omeprazole 20mg", category: "Digestive", price: "$15.99", availability: "Low Stock", pharmacy: "HealthPlus Pharmacy", location: "123 Main St, Downtown", quantity: 30 },
    { id: 6, name: "Aspirin 100mg", category: "Pain Relief", price: "$4.99", availability: "In Stock", pharmacy: "Wellness Pharmacy", location: "654 Maple Dr, Eastside", quantity: 180 },
    { id: 7, name: "Metformin 500mg", category: "Diabetes", price: "$18.99", availability: "In Stock", pharmacy: "MediCare Center", location: "456 Oak Ave, Midtown", quantity: 95 },
    { id: 8, name: "Losartan 50mg", category: "Blood Pressure", price: "$22.99", availability: "Low Stock", pharmacy: "City Pharmacy", location: "789 Elm St, Uptown", quantity: 25 },
  ];

  const filteredMedicines = medicines.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.pharmacy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || m.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "In Stock":
        return "bg-green-100 text-green-800";
      case "Low Stock":
        return "bg-yellow-100 text-yellow-800";
      case "Out of Stock":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1>Medicine Availability</h1>
        <p className="text-gray-600 mt-1">Search and find medicines in nearby pharmacies</p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by medicine name or pharmacy..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Pain Relief">Pain Relief</SelectItem>
                <SelectItem value="Antibiotics">Antibiotics</SelectItem>
                <SelectItem value="Allergy">Allergy</SelectItem>
                <SelectItem value="Digestive">Digestive</SelectItem>
                <SelectItem value="Diabetes">Diabetes</SelectItem>
                <SelectItem value="Blood Pressure">Blood Pressure</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Found <span style={{ color: '#1A73E8' }}>{filteredMedicines.length}</span> medicines
        </p>
      </div>

      {/* Medicine Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMedicines.map((medicine) => (
          <Card key={medicine.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="space-y-4">
                <div>
                  <h3>{medicine.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{medicine.category}</p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-gray-400" />
                    <span>{medicine.price}</span>
                  </div>
                  <Badge className={getAvailabilityColor(medicine.availability)}>
                    {medicine.availability}
                  </Badge>
                </div>

                <div className="pt-4 border-t space-y-2">
                  <p className="text-sm">
                    <span className="text-gray-600">Pharmacy:</span> {medicine.pharmacy}
                  </p>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                    <p className="text-sm text-gray-600">{medicine.location}</p>
                  </div>
                  <p className="text-sm">
                    <span className="text-gray-600">Stock:</span> {medicine.quantity} units
                  </p>
                </div>

                <Button
                  className="w-full"
                  style={{ backgroundColor: '#1A73E8' }}
                  onClick={() => onNavigate("medicine-details", medicine.id)}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        </div>

      {filteredMedicines.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-gray-600">No medicines found matching your search criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
