import HomePage from './pages/HomePage';
import { ConsultationModalProvider } from './context/ConsultationModalContext';
import "./App.scss";

export default function App() {
  return (
    <ConsultationModalProvider>
      <main>
        <HomePage />
      </main>
    </ConsultationModalProvider>
  );
}