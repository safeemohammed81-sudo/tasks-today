export enum TaskType {
  Daily = 'يومية',
  Weekly = 'أسبوعية',
  Monthly = 'شهرية',
  Yearly = 'سنوية',
}

export enum Priority {
  High = 'عالية',
  Medium = 'متوسطة',
  Low = 'منخفضة',
}

export interface Task {
  id: string;
  text: string;
  type: TaskType;
  priority: Priority;
  createdAt: number;
  dueDate: number;
}