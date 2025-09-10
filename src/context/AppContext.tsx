import React, { createContext, useContext, useState, type ReactNode } from 'react';

export interface Store {
  id: string;
  name: string;
  address: string;
  phone: string;
}

export interface Designer {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  image: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  isNew: boolean;
  previousVisits?: number;
}

export interface TreatmentSession {
  id: string;
  storeId: string;
  designerId: string;
  customerId: string;
  beforePhoto?: string;
  designerPrompt?: string;
  aiRecommendations?: string[];
  selectedStyle?: string;
  treatmentNotes?: string;
  afterPhoto?: string;
  startTime?: Date;
  endTime?: Date;
  status: 'pending' | 'in_progress' | 'completed';
}

interface AppContextType {
  // Store state
  currentStore: Store | null;
  setCurrentStore: (store: Store | null) => void;

  // Designer state
  selectedDesigner: Designer | null;
  setSelectedDesigner: (designer: Designer | null) => void;

  // Customer state
  currentCustomer: Customer | null;
  setCurrentCustomer: (customer: Customer | null) => void;

  // Treatment session state
  currentSession: TreatmentSession | null;
  setCurrentSession: (session: TreatmentSession | null) => void;
  updateSession: (updates: Partial<TreatmentSession>) => void;

  // Navigation helpers
  goToNextStep: () => void;
  goToPreviousStep: () => void;
  currentStep: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const steps = [
  '/',
  '/designer',
  '/customer-login',
  '/before-photo',
  '/designer-prompt',
  '/ai-recommendations',
  '/treatment',
  '/after-photo',
  '/complete',
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentStore, setCurrentStore] = useState<Store | null>(null);
  const [selectedDesigner, setSelectedDesigner] = useState<Designer | null>(null);
  const [currentCustomer, setCurrentCustomer] = useState<Customer | null>(null);
  const [currentSession, setCurrentSession] = useState<TreatmentSession | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  const updateSession = (updates: Partial<TreatmentSession>) => {
    if (currentSession) {
      setCurrentSession({ ...currentSession, ...updates });
    }
  };

  const goToNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goToPreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const value: AppContextType = {
    currentStore,
    setCurrentStore,
    selectedDesigner,
    setSelectedDesigner,
    currentCustomer,
    setCurrentCustomer,
    currentSession,
    setCurrentSession,
    updateSession,
    goToNextStep,
    goToPreviousStep,
    currentStep,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
