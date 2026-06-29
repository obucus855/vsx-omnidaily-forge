import type { Task, Decision } from "../core/types.js";

export function plan(tasks:Task[]):Decision[] {

  return tasks
    .sort((a,b)=>b.priority-a.priority)
    .map(task => ({
      taskId:task.id,
      action:`PROCESS_${task.name.toUpperCase()}`,
      confidence:1
    }));
}
