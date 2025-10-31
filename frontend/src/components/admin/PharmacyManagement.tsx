import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Badge } from "../ui/badge";
import { Plus, Edit, Trash2, Search, MapPin, Phone } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Pharmacy {
  id: number;
  name: string;
  location: string;
  contact: string;
  status: string;
}

export default function PharmacyManagement() {
  const [pharmacies, setPharmacies] = useState<Pharmacy[]>([
    { id: 1, name: "HealthPlus Pharmacy", location: "123 Main St, Downtown", contact: "+1 234-567-8901", status: "Active" },
    { id: 2, name: "MediCare Center", location: "456 Oak Ave, Midtown", contact: "+1 234-567-8902", status: "Active" },
    { id: 3, name: "City Pharmacy", location: "789 Elm St, Uptown", contact: "+1 234-567-8903", status: "Active" },
    { id: 4, name: "Green Cross", location: "321 Pine Rd, Suburbs", contact: "+1 234-567-8904", status: "Inactive" },
    { id: 5, name: "Wellness Pharmacy", location: "654 Maple Dr, Eastside", contact: "+1 234-567-8905", status: "Active" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPharmacy, setEditingPharmacy] = useState<Pharmacy | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    contact: "",
    status: "Active"
  });

  const handleAdd = () => {
    setEditingPharmacy(null);
    setFormData({ name: "", location: "", contact: "", status: "Active" });
    setIsDialogOpen(true);
  };

  const handleEdit = (pharmacy: Pharmacy) => {
    setEditingPharmacy(pharmacy);
    setFormData({
      name: pharmacy.name,
      location: pharmacy.location,
      contact: pharmacy.contact,
      status: pharmacy.status
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setPharmacies(pharmacies.filter(p => p.id !== id));
    toast.success("Pharmacy deleted successfully!");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingPharmacy) {
      setPharmacies(pharmacies.map(p =>
        p.id === editingPharmacy.id
          ? { ...p, ...formData }
          : p
      ));
      toast.success("Pharmacy updated successfully!");
    } else {
      const newPharmacy: Pharmacy = {
        id: Date.now(),
        ...formData
      };
      setPharmacies([...pharmacies, newPharmacy]);
      toast.success("Pharmacy added successfully!");
    }

    setIsDialogOpen(false);
  };

  const filteredPharmacies = pharmacies.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Pharmacy Management</h1>
          <p className="text-gray-600 mt-1">Manage all pharmacies in the platform</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAdd} style={{ backgroundColor: '#00C853' }}>
              <Plus className="w-4 h-4 mr-2" />
              Add New Pharmacy
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingPharmacy ? "Edit Pharmacy" : "Add New Pharmacy"}</DialogTitle>
              <DialogDescription>
                {editingPharmacy ? "Update pharmacy details" : "Add a new pharmacy to the system"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Pharmacy Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    id="location"
                    className="pl-10"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact">Contact Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    id="contact"
                    className="pl-10"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="status"
                      value="Active"
                      checked={formData.status === "Active"}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    />
                    <span>Active</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="status"
                      value="Inactive"
                      checked={formData.status === "Inactive"}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    />
                    <span>Inactive</span>
                  </label>
                </div>
              </div>
              <Button type="submit" className="w-full" style={{ backgroundColor: '#00C853' }}>
                {editingPharmacy ? "Update Pharmacy" : "Add Pharmacy"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search pharmacies..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Pharmacy Name</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPharmacies.map((pharmacy) => (
                  <TableRow key={pharmacy.id}>
                    <TableCell>{pharmacy.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        {pharmacy.location}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        {pharmacy.contact}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={pharmacy.status === "Active" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}>
                        {pharmacy.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(pharmacy)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(pharmacy.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
