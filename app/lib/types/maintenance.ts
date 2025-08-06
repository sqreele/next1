export interface PreventiveMaintenance {
  id: string;
  title: string;
  description?: string;
  scheduledDate: Date;
  completedDate?: Date;
  status: 'pending' | 'in-progress' | 'completed' | 'overdue';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignedTo?: string;
  equipment?: string;
  category?: string;
  estimatedDuration?: number; // in minutes
  actualDuration?: number; // in minutes
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}