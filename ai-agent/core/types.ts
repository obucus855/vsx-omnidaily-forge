export interface Task {
  id:string;
  name:string;
  priority:number;
}

export interface Decision {
  taskId:string;
  action:string;
  confidence:number;
}
