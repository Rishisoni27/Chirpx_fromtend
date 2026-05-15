import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Feather } from 'lucide-react';
import InputField from '../../components/common/InputField/InputField';
import Button from '../../components/common/Button/Button';
import { useAuth } from '../../context/AuthContext';
import { validateEmail, validatePassword } from '../../utils/validators';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!validateEmail(email)) newErrors.email = 'Enter a valid email';
    if (!validatePassword(password)) newErrors.password = 'Password must be at least 6 characters';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const success = await login(email, password);
    if (success) navigate('/home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F8FA] dark:bg-[#15202b] px-4">
      <div className="w-full max-w-[400px]">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="p-3 rounded-full bg-[#1DA1F2]">
            <Feather size={32} className="text-white" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-[#14171A] dark:text-white mb-2">
          Sign in to ChirpX
        </h1>
        <p className="text-center text-[#657786] mb-8">
          Welcome back! Enter your details.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: '' })); }}
            error={errors.email}
          />
          <InputField
            label="Password"
            type="password"
            placeholder="••••••"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: '' })); }}
            error={errors.password}
          />

          <Button type="submit" fullWidth size="lg" loading={loading} className="!mt-6">
            Sign in
          </Button>
        </form>

        <p className="text-center text-[15px] text-[#657786] mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#1DA1F2] hover:underline font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
