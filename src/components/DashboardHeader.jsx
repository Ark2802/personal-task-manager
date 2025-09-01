import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slices/authSlice";
import { clearTasks } from "../store/slices/tasksSlice";
import { User, LogOut, CheckSquare } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";

const DashboardHeader = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(clearTasks());
    dispatch(logout());
    toast.success("Logged out successfully!");
  };

  return (
    <header className="bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex items-center">
              <CheckSquare className="h-8 w-8 text-primary mr-3" />
              <h1 className="text-2xl font-bold text-foreground">
                Task Manager
              </h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-foreground">
                  {user?.username}
                </p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
            </div>

            <Button onClick={handleLogout} variant="destructive" size="sm">
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
