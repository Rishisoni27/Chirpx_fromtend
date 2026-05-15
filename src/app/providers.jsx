import { AuthProvider } from '../context/AuthContext';
import { ChirpProvider } from '../context/UserContext';
import { NotificationProvider } from '../context/NotificationContext';
import { ThemeProvider } from '../context/ThemeContext';
import { LayoutProvider } from '../context/LayoutContext';
import ToastContainer from '../components/common/Toast/ToastContainer';

export default function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <LayoutProvider>
        <AuthProvider>
        <ChirpProvider>
          <NotificationProvider>
            {children}
            <ToastContainer />
          </NotificationProvider>
        </ChirpProvider>
        </AuthProvider>
      </LayoutProvider>
    </ThemeProvider>
  );
}
