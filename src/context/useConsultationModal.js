import { createContext, useContext } from 'react';

export const ConsultationModalContext = createContext({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
});

export const useConsultationModal = () => useContext(ConsultationModalContext);

