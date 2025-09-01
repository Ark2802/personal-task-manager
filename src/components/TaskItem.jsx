import { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, deleteTask } from "../store/slices/tasksSlice";
import { Edit2, Trash2, Clock, Globe } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import ConfirmDialog from "./ConfirmDialog";

const TaskItem = ({ task, onEdit }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTask(task.id));
    const message = task.completed
      ? `Task "${task.title}" marked as pending`
      : `Task "${task.title}" completed!`;
    toast.success(message);
  };

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = () => {
    dispatch(deleteTask(task.id));
    setShowDeleteConfirm(false);
    toast.success(`Task "${task.title}" deleted successfully!`);
  };

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false);
  };

  const getPriorityVariant = (priority) => {
    switch (priority) {
      case "low":
        return "secondary";
      case "medium":
        return "default";
      case "high":
        return "destructive";
      default:
        return "default";
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Card
      className={`mb-3 transition-all duration-200 hover:shadow-md border-l-4 ${
        task.completed
          ? "border-l-green-500 bg-muted/30"
          : task.priority === "high"
          ? "border-l-red-500"
          : task.priority === "medium"
          ? "border-l-yellow-500"
          : "border-l-green-500"
      }`}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3 flex-1">
            <div className="mt-1">
              <Checkbox
                checked={task.completed}
                onCheckedChange={handleToggle}
                className="data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <h3
                  className={`text-lg font-medium ${
                    task.completed
                      ? "text-muted-foreground line-through"
                      : "text-foreground"
                  }`}
                >
                  {task.title}
                </h3>

                <Badge variant={getPriorityVariant(task.priority)}>
                  {task.priority.charAt(0).toUpperCase() +
                    task.priority.slice(1)}
                </Badge>

                {task.isFromAPI && (
                  <Badge
                    variant="outline"
                    className="bg-blue-50 text-blue-700 border-blue-200"
                  >
                    <Globe className="w-3 h-3 mr-1" />
                    API
                  </Badge>
                )}
              </div>

              <p
                className={`text-sm mb-3 ${
                  task.completed
                    ? "text-muted-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {task.description}
              </p>

              <div className="flex items-center text-xs text-muted-foreground">
                <Clock className="w-3 h-3 mr-1" />
                Created: {formatDate(task.createdAt)}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-1 ml-4">
            {!task.completed && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(task)}
                className="h-8 w-8 hover:bg-blue-100 hover:text-blue-600"
              >
                <Edit2 className="w-4 h-4" />
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              onClick={handleDeleteClick}
              className="h-8 w-8 hover:bg-red-100 hover:text-red-600"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        type="danger"
      />
    </Card>
  );
};

export default TaskItem;
