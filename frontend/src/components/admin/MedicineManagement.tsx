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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Plus, Edit, Trash2, Search } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Medicine {
  id: number;
  name: string;
  type: string;
  quantity: number;
  availability: string;
  pharmacy: string;
}

export default function MedicineManagement() {
  const [medicines, setMedicines] = useState<Medicine[]>([
    { id: 1, name: "Paracetamol 500mg", type: "Tablet", quantity: 150, availability: "In Stock", pharmacy: "HealthPlus Pharmacy" },
    { id: 2, name: "Amoxicillin 250mg", type: "Capsule", quantity: 75, availability: "In Stock", pharmacy: "MediCare Center" },
    { id: 3, name: "Ibuprofen 400mg", type: "Tablet", quantity: 0, availability: "Out of Stock", pharmacy: "City Pharmacy" },
    { id: 4, name: "Cetirizine 10mg", type: "Tablet", quantity: 200, availability: "In Stock", pharmacy: "Green Cross" },
    { id: 5, name: "Omeprazole 20mg", type: "Capsule", quantity: 30, availability: "Low Stock", pharmacy: "HealthPlus Pharmacy" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    quantity: 0,
    pharmacy: ""
  });

  const handleAdd = () => {
    setEditingMedicine(null);
    setFormData({ name: "", type: "", quantity: 0, pharmacy: "" });
    setIsDialogOpen(true);
  };

  const handleEdit = (medicine: Medicine) => {
    setEditingMedicine(medicine);
    setFormData({
      name: medicine.name,
      type: medicine.type,
      quantity: medicine.quantity,
      pharmacy: medicine.pharmacy
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: number) => {
    setMedicines(medicines.filter(m => m.id !== id));
    toast.success("Medicine deleted successfully!");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const availability = formData.quantity === 0 ? "Out of Stock" : formData.quantity < 50 ? "Low Stock" : "In Stock";

    if (editingMedicine) {
      setMedicines(medicines.map(m =>
        m.id === editingMedicine.id
          ? { ...m, ...formData, availability }
          : m
      ));
      toast.success("Medicine updated successfully!");
    } else {
      const newMedicine: Medicine = {
        id: Date.now(),
        ...formData,
        availability
      };
      setMedicines([...medicines, newMedicine]);
      toast.success("Medicine added successfully!");
    }

    setIsDialogOpen(false);
  };

  const filteredMedicines = medicines.filter(m =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.pharmacy.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
      <div className="flex items-center justify-between">
        <div>
          <h1>Medicine Management</h1>
          <p className="text-gray-600 mt-1">Manage all medicines in the platform</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleAdd} style={{ backgroundColor: '#1A73E8' }}>
              <Plus className="w-4 h-4 mr-2" />
              Add New Medicine
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingMedicine ? "Edit Medicine" : "Add New Medicine"}</DialogTitle>
              <DialogDescription>
                {editingMedicine ? "Update medicine details" : "Add a new medicine to the system"}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Medicine Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tablet">Tablet</SelectItem>
                    <SelectItem value="Capsule">Capsule</SelectItem>
                    <SelectItem value="Syrup">Syrup</SelectItem>
                    <SelectItem value="Injection">Injection</SelectItem>
                    <SelectItem value="Cream">Cream</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pharmacy">Pharmacy Name</Label>
                <Input
                  id="pharmacy"
                  value={formData.pharmacy}
                  onChange={(e) => setFormData({ ...formData, pharmacy: e.target.value })}
                  required
                />
              </div>
              <Button type="submit" className="w-full" style={{ backgroundColor: '#1A73E8' }}>
                {editingMedicine ? "Update Medicine" : "Add Medicine"}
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
                placeholder="Search medicines..."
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
                  <TableHead>Medicine Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Availability</TableHead>
                  <TableHead>Pharmacy</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMedicines.map((medicine) => (
                  <TableRow key={medicine.id}>
                    <TableCell>{medicine.name}</TableCell>
                    <TableCell>{medicine.type}</TableCell>
                    <TableCell>{medicine.quantity}</TableCell>
                    <TableCell>
                      <Badge className={getAvailabilityColor(medicine.availability)}>
                        {medicine.availability}
                      </Badge>
                    </TableCell>
                    <TableCell>{medicine.pharmacy}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(medicine)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(medicine.id)}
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
