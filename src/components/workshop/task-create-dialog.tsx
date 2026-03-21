"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useWorkshopStore } from "@/stores/workshop-store";
import { useGatewayStore } from "@/stores/gateway-store";
import type { TaskPriority } from "@/types/workshop";

interface TaskCreateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TaskCreateDialog({
  open,
  onOpenChange,
}: TaskCreateDialogProps) {
  const addTask = useWorkshopStore((s) => s.addTask);
  const agents = useGatewayStore((s) => s.agents);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedAgent, setAssignedAgent] = useState(agents[0]?.name ?? "");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [clientSlug, setClientSlug] = useState("");
  const [requiresApproval, setRequiresApproval] = useState(false);
  const [momentum, setMomentum] = useState(50);
  const [relevance, setRelevance] = useState(50);
  const [tags, setTags] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      description: description.trim(),
      status: "queued",
      assignedAgent,
      clientSlug: clientSlug.trim() || undefined,
      priority,
      momentum,
      relevance,
      requiresApproval,
      contextTags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });

    setTitle("");
    setDescription("");
    setPriority("medium");
    setClientSlug("");
    setRequiresApproval(false);
    setMomentum(50);
    setRelevance(50);
    setTags("");
    onOpenChange(false);
  };

  const selectClass =
    "h-8 w-full rounded-lg border border-input bg-transparent px-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>New Task</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title..."
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What needs to be done..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="agent">Agent</Label>
              <select
                id="agent"
                value={assignedAgent}
                onChange={(e) => setAssignedAgent(e.target.value)}
                className={selectClass}
              >
                {agents.map((a) => (
                  <option key={a.name} value={a.name}>
                    {a.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="priority">Priority</Label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className={selectClass}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="client">Client Slug (optional)</Label>
            <Input
              id="client"
              value={clientSlug}
              onChange={(e) => setClientSlug(e.target.value)}
              placeholder="e.g. acme-corp"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="momentum">Momentum: {momentum}</Label>
              <input
                id="momentum"
                type="range"
                min={0}
                max={100}
                value={momentum}
                onChange={(e) => setMomentum(Number(e.target.value))}
                className="w-full accent-[var(--accent-cyan)]"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="relevance">Relevance: {relevance}</Label>
              <input
                id="relevance"
                type="range"
                min={0}
                max={100}
                value={relevance}
                onChange={(e) => setRelevance(Number(e.target.value))}
                className="w-full accent-[var(--accent-cyan)]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="tags">Context Tags (comma-separated)</Label>
            <Input
              id="tags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="e.g. research, client, email"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              id="approval"
              type="checkbox"
              checked={requiresApproval}
              onChange={(e) => setRequiresApproval(e.target.checked)}
              className="accent-[var(--accent-amber)]"
            />
            <Label htmlFor="approval">Requires approval before execution</Label>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create Task</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
