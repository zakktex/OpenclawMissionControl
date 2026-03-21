"use client";

import { useState, useCallback } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
  type DragOverEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useWorkshopStore } from "@/stores/workshop-store";
import { KanbanColumn } from "./kanban-column";
import { TaskCard } from "./task-card";
import type { Task, TaskStatus } from "@/types/workshop";

const COLUMNS: TaskStatus[] = ["queued", "in_action", "completed"];

interface KanbanBoardProps {
  onTaskClick: (task: Task) => void;
}

export function KanbanBoard({ onTaskClick }: KanbanBoardProps) {
  const tasks = useWorkshopStore((s) => s.tasks);
  const moveTask = useWorkshopStore((s) => s.moveTask);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      const task = tasks.find((t) => t.id === event.active.id);
      if (task) setActiveTask(task);
    },
    [tasks],
  );

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      const { active, over } = event;
      if (!over) return;

      const activeId = active.id as string;
      const overId = over.id as string;

      // Check if dragging over a column
      if (COLUMNS.includes(overId as TaskStatus)) {
        const task = tasks.find((t) => t.id === activeId);
        if (task && task.status !== overId) {
          moveTask(activeId, overId as TaskStatus);
        }
        return;
      }

      // Dragging over another task — move to that task's column
      const overTask = tasks.find((t) => t.id === overId);
      const activeTaskItem = tasks.find((t) => t.id === activeId);
      if (
        overTask &&
        activeTaskItem &&
        overTask.status !== activeTaskItem.status
      ) {
        moveTask(activeId, overTask.status);
      }
    },
    [tasks, moveTask],
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      setActiveTask(null);

      if (!over) return;

      const activeId = active.id as string;
      const overId = over.id as string;

      if (COLUMNS.includes(overId as TaskStatus)) {
        moveTask(activeId, overId as TaskStatus);
      }
    },
    [moveTask],
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {COLUMNS.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tasks={tasks.filter((t) => t.status === status)}
            onTaskClick={onTaskClick}
          />
        ))}
      </div>

      <DragOverlay>
        {activeTask ? (
          <div className="opacity-80">
            <TaskCard task={activeTask} onClick={() => {}} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
