// This file has been removed as part of maintenance feature cleanup
// The maintenance functionality has been simplified and removed from the app

import React, { createContext, useContext } from 'react';

// Stub maintenance context - maintenance functionality has been simplified
interface MaintenanceContextType {
  // Empty interface - maintenance disabled
}

const MaintenanceContext = createContext<MaintenanceContextType | undefined>(undefined);

export function MaintenanceProvider({ children }: { children: React.ReactNode }) {
  return (
    <MaintenanceContext.Provider value={{}}>
      {children}
    </MaintenanceContext.Provider>
  );
}

export function useMaintenance() {
  const context = useContext(MaintenanceContext);
  if (context === undefined) {
    throw new Error('useMaintenance must be used within a MaintenanceProvider');
  }
  return context;
}
