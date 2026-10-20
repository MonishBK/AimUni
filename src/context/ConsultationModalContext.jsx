import { useState, useCallback } from 'react';
import { ConsultationModalContext } from './useConsultationModal';
import ConsultationModal from '../components/ConsultationModal';

export const ConsultationModalProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalData, setModalData] = useState(null);

  const openModal = useCallback((data = null) => {
    setModalData(data);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setModalData(null);
  }, []);

  return (
    <ConsultationModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      {isOpen && (
        <ConsultationModal
          isOpen={isOpen}
          onClose={closeModal}
          initialData={modalData}
        />
      )}
    </ConsultationModalContext.Provider>
  );
};

