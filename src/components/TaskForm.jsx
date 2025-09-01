import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addTask, updateTask } from "../store/slices/tasksSlice";
import { Plus, Save, X, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";

const TaskForm = ({ editingTask, onCancel, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
  });
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();

  // Update form data when editingTask changes
  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || "",
        description: editingTask.description || "",
        priority: editingTask.priority || "medium",
      });
      // Clear any existing errors when starting to edit
      setErrors({});
    } else {
      // Reset form when not editing
      setFormData({
        title: "",
        description: "",
        priority: "medium",
      });
      setErrors({});
    }
  }, [editingTask]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handlePriorityChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      priority: value,
    }));
    // Clear error if exists
    if (errors.priority) {
      setErrors((prev) => ({
        ...prev,
        priority: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Task title is required";
    } else if (formData.title.length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Task description is required";
    } else if (formData.description.length < 5) {
      newErrors.description = "Description must be at least 5 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      if (editingTask) {
        dispatch(
          updateTask({
            id: editingTask.id,
            ...formData,
          })
        );
      } else {
        dispatch(addTask(formData));
      }

      // Reset form only if not editing (for new tasks)
      if (!editingTask) {
        setFormData({
          title: "",
          description: "",
          priority: "medium",
        });
      }

      if (onSubmit) onSubmit();
    }
  };

  const handleCancel = () => {
    // Reset form to initial state
    setFormData({
      title: "",
      description: "",
      priority: "medium",
    });
    setErrors({});
    toast("Edit cancelled", { icon: "ℹ️", duration: 2000 });
    if (onCancel) onCancel();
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

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <CardTitle className="flex items-center">
              {editingTask ? (
                <Save className="w-5 h-5 mr-2" />
              ) : (
                <Plus className="w-5 h-5 mr-2" />
              )}
              {editingTask ? "Edit Task" : "Add New Task"}
            </CardTitle>
            {editingTask && (
              <p className="text-sm text-muted-foreground mt-1">
                Editing: "{editingTask.title}"
              </p>
            )}
          </div>
          {editingTask && (
            <Button variant="ghost" size="icon" onClick={handleCancel}>
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {editingTask && (
          <Alert className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              You are editing an existing task. The form is pre-filled with the
              current values.
            </AlertDescription>
          </Alert>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Task Title</Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter task title..."
              className={errors.title ? "border-destructive" : ""}
            />
            {errors.title && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{errors.title}</AlertDescription>
              </Alert>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
              placeholder="Enter task description..."
              className={errors.description ? "border-destructive" : ""}
            />
            {errors.description && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{errors.description}</AlertDescription>
              </Alert>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">Priority</Label>
            <Select
              value={formData.priority}
              onValueChange={handlePriorityChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low Priority</SelectItem>
                <SelectItem value="medium">Medium Priority</SelectItem>
                <SelectItem value="high">High Priority</SelectItem>
              </SelectContent>
            </Select>
            <div>
              <Badge variant={getPriorityVariant(formData.priority)}>
                {formData.priority.charAt(0).toUpperCase() +
                  formData.priority.slice(1)}{" "}
                Priority
              </Badge>
            </div>
          </div>

          <div className="flex space-x-3 pt-2">
            <Button type="submit" className="flex-1">
              {editingTask ? (
                <Save className="w-4 h-4 mr-2" />
              ) : (
                <Plus className="w-4 h-4 mr-2" />
              )}
              {editingTask ? "Update Task" : "Add Task"}
            </Button>
            {editingTask && (
              <Button type="button" variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default TaskForm;
