import { useMemo, useCallback } from 'react';
import { PreventiveMaintenance } from '../types/maintenance';
import { MaintenanceFilters } from '../types/filters';

export function useMaintenanceFilters(items: PreventiveMaintenance[], filters: MaintenanceFilters) {
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Filter logic
      if (filters.status && filters.status !== 'all' && item.status !== filters.status) {
        return false;
      }
      
      if (filters.priority && filters.priority !== 'all' && item.priority !== filters.priority) {
        return false;
      }
      
      if (filters.search && !item.title.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      
      if (filters.assignedTo && filters.assignedTo !== 'all' && item.assignedTo !== filters.assignedTo) {
        return false;
      }
      
      if (filters.category && filters.category !== 'all' && item.category !== filters.category) {
        return false;
      }
      
      return true;
    });
  }, [items, filters]);

  const resetFilters = useCallback((): MaintenanceFilters => {
    return {
      status: 'all',
      priority: 'all',
      search: '',
      assignedTo: 'all',
      category: 'all'
    };
  }, []);

  const getFilteredCount = useCallback(() => {
    return filteredItems.length;
  }, [filteredItems]);

  const getStatusCounts = useCallback(() => {
    return {
      pending: items.filter(item => item.status === 'pending').length,
      'in-progress': items.filter(item => item.status === 'in-progress').length,
      completed: items.filter(item => item.status === 'completed').length,
      overdue: items.filter(item => item.status === 'overdue').length,
    };
  }, [items]);

  return {
    filteredItems,
    resetFilters,
    getFilteredCount,
    getStatusCounts
  };
}