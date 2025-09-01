import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchInitialTasks } from "../store/slices/tasksSlice";
import DashboardHeader from "../components/DashboardHeader";
import TaskForm from "../components/TaskForm";
import TaskFilter from "../components/TaskFilter";
import TaskList from "../components/TaskList";
import toast from "react-hot-toast";
import { Card, CardContent } from "@/components/ui/card";

const DashboardPage = () => {
  const [editingTask, setEditingTask] = useState(null);
  const dispatch = useDispatch();
  const { tasks, loading } = useSelector((state) => state.tasks);

  useEffect(() => {
    // Fetch initial tasks if we don't have any
    if (tasks.length === 0) {
      dispatch(fetchInitialTasks())
        .unwrap()
        .then(() => {
          toast.success("Welcome! Initial tasks loaded from API");
        })
        .catch(() => {
          toast(
            "Failed to load initial tasks, but you can still add your own!",
            {
              icon: "⚠️",
            }
          );
        });
    }
  }, [dispatch, tasks.length]);

  const handleEditTask = (task) => {
    setEditingTask(task);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  const handleTaskSubmit = () => {
    const message = editingTask
      ? "Task updated successfully!"
      : "Task added successfully!";
    toast.success(message);
    setEditingTask(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading your tasks...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Welcome Section */}
          <Card className="bg-gradient-to-r from-primary to-purple-600 border-0 shadow-lg">
            <CardContent className="p-6 text-primary-foreground">
              <h1 className="text-2xl font-bold mb-2">
                Welcome to Your Task Manager
              </h1>
              <p className="text-primary-foreground/80">
                Stay organized and productive by managing your tasks
                efficiently. Add new tasks, mark them as complete, and filter to
                focus on what matters most.
              </p>
            </CardContent>
          </Card>

          {/* Task Form */}
          <TaskForm
            editingTask={editingTask}
            onCancel={handleCancelEdit}
            onSubmit={handleTaskSubmit}
          />

          {/* Task Filter */}
          <TaskFilter />

          {/* Task List */}
          <TaskList onEditTask={handleEditTask} />
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
