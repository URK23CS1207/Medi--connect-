import { Menu, LogOut, User, Pill, LayoutDashboard } from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "../ui/dropdown-menu";

interface NavbarProps {
  userRole: string;
  userName: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  toggleSidebar?: () => void;
}

export default function Navbar({ userRole, userName, onNavigate, onLogout, toggleSidebar }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="flex h-16 items-center px-4 md:px-6">
        <div className="flex items-center gap-4 flex-1">
          {toggleSidebar && (
            <Button variant="ghost" size="icon" onClick={toggleSidebar} className="md:hidden">
              <Menu className="h-6 w-6" />
            </Button>
          )}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#1A73E8' }}>
              <Pill className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl" style={{ color: '#1A73E8' }}>MEDICONNECT</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#00C853' }}>
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="hidden md:block">{userName}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {userRole === "user" && (
                <DropdownMenuItem onClick={() => onNavigate("user-profile")}>
                  <User className="w-4 h-4 mr-2" />
                  Profile
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={() => onNavigate("navigation")}>
                <LayoutDashboard className="w-4 h-4 mr-2" />
                Navigation Hub
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}
