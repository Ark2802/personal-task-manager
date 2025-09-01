import { useSelector } from "react-redux";
import TaskItem from "./TaskItem";
import { ListTodo, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const TaskList = ({ onEditTask }) => {
  const { tasks, filter } = useSelector((state) => state.tasks);

  const filteredTasks = tasks.filter((task) => {
    switch (filter) {
      case "completed":
        return task.completed;
      case "pending":
        return !task.completed;
      default:
        return true;
    }
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    // Sort by completion status first (incomplete first)
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }

    // Then by priority (high > medium > low)
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }

    // Finally by creation date (newest first)
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const getFilterTitle = () => {
    switch (filter) {
      case "completed":
        return "Completed Tasks";
      case "pending":
        return "Pending Tasks";
      default:
        return "All Tasks";
    }
  };

  const getEmptyStateMessage = () => {
    switch (filter) {
      case "completed":
        return "No completed tasks yet. Complete some tasks to see them here!";
      case "pending":
        return "No pending tasks. Great job staying on top of things!";
      default:
        return "No tasks yet. Add your first task to get started!";
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <ListTodo className="w-6 h-6 mr-2 text-primary" />
            {getFilterTitle()}
          </CardTitle>

          {filteredTasks.length > 0 && (
            <Badge variant="secondary">
              {filteredTasks.length} task{filteredTasks.length !== 1 ? "s" : ""}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent>
        {sortedTasks.length === 0 ? (
          <div className="text-center py-12">
            <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
              {filter === "completed" ? (
                <CheckCircle className="w-12 h-12 text-muted-foreground" />
              ) : filter === "pending" ? (
                <AlertCircle className="w-12 h-12 text-muted-foreground" />
              ) : (
                <ListTodo className="w-12 h-12 text-muted-foreground" />
              )}
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              {filter === "completed"
                ? "No completed tasks"
                : filter === "pending"
                ? "No pending tasks"
                : "No tasks yet"}
            </h3>
            <p className="text-muted-foreground max-w-sm mx-auto">
              {getEmptyStateMessage()}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedTasks.map((task) => (
              <TaskItem key={task.id} task={task} onEdit={onEditTask} />
            ))}
          </div>
        )}

        {/* Task Statistics */}
        {tasks.length > 0 && (
          <div className="mt-6 pt-6 border-t border-border">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-foreground">
                  {tasks.length}
                </div>
                <div className="text-sm text-muted-foreground">Total</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {tasks.filter((t) => t.completed).length}
                </div>
                <div className="text-sm text-muted-foreground">Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">
                  {tasks.filter((t) => !t.completed).length}
                </div>
                <div className="text-sm text-muted-foreground">Pending</div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TaskList;
