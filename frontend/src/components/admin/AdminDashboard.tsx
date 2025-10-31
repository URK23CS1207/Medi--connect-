import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Building2, Pill, Users, Activity, ArrowRight } from "lucide-react";

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

export default function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const stats = [
    {
      title: "Total Pharmacies",
      value: "24",
      icon: Building2,
      color: "#1A73E8",
      change: "+3 this month"
    },
    {
      title: "Total Medicines",
      value: "1,248",
      icon: Pill,
      color: "#00C853",
      change: "+125 this month"
    },
    {
      title: "Total Users",
      value: "3,542",
      icon: Users,
      color: "#FF6B00",
      change: "+230 this week"
    },
    {
      title: "Recent Activity",
      value: "89",
      icon: Activity,
      color: "#9C27B0",
      change: "Today"
    }
  ];

  const recentActivities = [
    { action: "New pharmacy added", pharmacy: "HealthPlus Pharmacy", time: "2 hours ago" },
    { action: "Medicine stock updated", pharmacy: "MediCare Center", time: "4 hours ago" },
    { action: "New user registered", pharmacy: "John Doe", time: "6 hours ago" },
    { action: "Medicine added", pharmacy: "City Pharmacy", time: "1 day ago" },
    { action: "Pharmacy updated", pharmacy: "Green Cross", time: "2 days ago" }
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1>Welcome, Admin!</h1>
        <p className="text-gray-600 mt-1">Here's an overview of your platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <h2 className="mt-2">{stat.value}</h2>
                    <p className="text-sm text-gray-500 mt-1">{stat.change}</p>
                  </div>
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${stat.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: stat.color }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              className="h-auto py-6 flex-col gap-2"
              style={{ backgroundColor: '#1A73E8' }}
              onClick={() => onNavigate("admin-medicines")}
            >
              <Pill className="w-6 h-6" />
              Manage Medicines
            </Button>
            <Button
              className="h-auto py-6 flex-col gap-2"
              style={{ backgroundColor: '#00C853' }}
              onClick={() => onNavigate("admin-pharmacies")}
            >
              <Building2 className="w-6 h-6" />
              Manage Pharmacies
            </Button>
            <Button
              className="h-auto py-6 flex-col gap-2"
              style={{ backgroundColor: '#FF6B00' }}
              onClick={() => onNavigate("admin-users")}
            >
              <Users className="w-6 h-6" />
              View Users
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p>{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.pharmacy}</p>
                </div>
                <div className="text-sm text-gray-500">{activity.time}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
