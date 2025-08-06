export interface MaintenanceFilters {
  status: 'all' | 'pending' | 'in-progress' | 'completed' | 'overdue';
  priority: 'all' | 'low' | 'medium' | 'high' | 'critical';
  search: string;
  assignedTo: string | 'all';
  category: string | 'all';
}