
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';

interface ReservationContextType {
  isReservationOpen: boolean;
  openReservation: () => void;
  closeReservation: () => void;
}

const ReservationContext = createContext<
  ReservationContextType | undefined
>(undefined);

interface ReservationProviderProps {
  children: ReactNode;
}

export function ReservationProvider({
  children,
}: ReservationProviderProps) {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  const openReservation = () => setIsReservationOpen(true);
  const closeReservation = () => setIsReservationOpen(false);

  return (
    <ReservationContext.Provider
      value={{
        isReservationOpen,
        openReservation,
        closeReservation,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation() {
  const context = useContext(ReservationContext);

  if (!context) {
    throw new Error(
      'useReservation must be used inside a ReservationProvider'
    );
  }

  return context;
}
