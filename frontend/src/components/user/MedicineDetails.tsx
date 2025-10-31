import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { ArrowLeft, MapPin, Phone, DollarSign, Package, AlertCircle, Navigation } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

interface MedicineDetailsProps {
  medicineId?: number;
  onNavigate: (page: string) => void;
}

export default function MedicineDetails({ medicineId, onNavigate }: MedicineDetailsProps) {
  // Mock data - in real app this would fetch based on medicineId
  const medicine = {
    id: medicineId || 1,
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    price: "$5.99",
    availability: "In Stock",
    pharmacy: "HealthPlus Pharmacy",
    location: "123 Main St, Downtown",
    phone: "+1 234-567-8901",
    quantity: 150,
    description: "Paracetamol is a common painkiller used to treat aches and pain. It can also be used to reduce a high temperature. It is available combined with other painkillers and anti-sickness medicines.",
    dosage: "Adults can take 1-2 tablets (500mg-1000mg) every 4-6 hours. Maximum 8 tablets in 24 hours.",
    activeIngredient: "Paracetamol 500mg",
    manufacturer: "PharmaCorp Ltd.",
    expiryDate: "December 2025",
    sideEffects: "Rare side effects may include allergic reactions, skin rash, and liver damage in case of overdose."
  };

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
      <Button variant="outline" onClick={() => onNavigate("medicine-availability")}>
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Search
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-48 h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400"
                    alt={medicine.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <h1>{medicine.name}</h1>
                        <p className="text-gray-600 mt-1">{medicine.category}</p>
                      </div>
                      <Badge className={getAvailabilityColor(medicine.availability)}>
                        {medicine.availability}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5" style={{ color: '#00C853' }} />
                      <span className="text-2xl" style={{ color: '#00C853' }}>{medicine.price}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Package className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-600">{medicine.quantity} units in stock</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <p className="text-gray-700">{medicine.description}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 space-y-4">
              <h2>Medication Information</h2>
              
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Active Ingredient</p>
                  <p>{medicine.activeIngredient}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Dosage Instructions</p>
                  <p>{medicine.dosage}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Manufacturer</p>
                  <p>{medicine.manufacturer}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Expiry Date</p>
                  <p>{medicine.expiryDate}</p>
                </div>
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-start gap-2 p-4 bg-yellow-50 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="text-sm">
                      <span className="text-gray-600">Side Effects:</span> {medicine.sideEffects}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pharmacy Details */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3>Pharmacy Details</h3>

              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Pharmacy Name</p>
                  <p>{medicine.pharmacy}</p>
                </div>

                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Address</p>
                    <p>{medicine.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-gray-400 mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Contact</p>
                    <p>{medicine.phone}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t space-y-2">
                <Button className="w-full" style={{ backgroundColor: '#1A73E8' }}>
                  <Phone className="w-4 h-4 mr-2" />
                  Call Pharmacy
                </Button>
                <Button className="w-full" variant="outline" style={{ borderColor: '#00C853', color: '#00C853' }}>
                  <Navigation className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <AlertCircle className="w-4 h-4 inline mr-1" style={{ color: '#1A73E8' }} />
                  Always consult with a healthcare professional before taking any medication.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
