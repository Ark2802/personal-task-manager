import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../store/slices/tasksSlice";
import { Filter, CheckCircle, Clock, List } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const TaskFilter = () => {
  const dispatch = useDispatch();
  const { filter, tasks } = useSelector((state) => state.tasks);

  const handleFilterChange = (newFilter) => {
    dispatch(setFilter(newFilter));
  };

  const filterOptions = [
    {
      key: "all",
      label: "All Tasks",
      icon: List,
      count: tasks.length,
      variant: "secondary",
    },
    {
      key: "pending",
      label: "Pending",
      icon: Clock,
      count: tasks.filter((task) => !task.completed).length,
      variant: "default",
    },
    {
      key: "completed",
      label: "Completed",
      icon: CheckCircle,
      count: tasks.filter((task) => task.completed).length,
      variant: "outline",
    },
  ];

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Filter className="w-5 h-5 mr-2" />
          Filter Tasks
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {filterOptions.map((option) => {
            const Icon = option.icon;
            const isActive = filter === option.key;

            return (
              <Button
                key={option.key}
                onClick={() => handleFilterChange(option.key)}
                variant={isActive ? "default" : "outline"}
                className={`h-auto p-4 justify-between ${
                  isActive ? "ring-2 ring-ring" : ""
                }`}
              >
                <div className="flex items-center">
                  <Icon className="w-5 h-5 mr-2" />
                  <span className="font-medium">{option.label}</span>
                </div>
                <Badge variant={isActive ? "secondary" : "outline"}>
                  {option.count}
                </Badge>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default TaskFilter;
