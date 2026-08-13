import { createContext, useState, useContext } from 'react';

const ModalContext = createContext();

export function ModalProvider({ children }) {
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);

  const openAdmissionModal = () => setIsAdmissionModalOpen(true);
  const closeAdmissionModal = () => setIsAdmissionModalOpen(false);

  return (
    <ModalContext.Provider value={{ 
      isAdmissionModalOpen, 
      openAdmissionModal, 
      closeAdmissionModal 
    }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  return useContext(ModalContext);
}
