import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Feather } from 'lucide-react';
import InputField from '../../components/common/InputField/InputField';
import Button from '../../components/common/Button/Button';
import { useAuth } from '../../context/AuthContext';
import { validateEmail, validatePassword, validateUsername } from '../../utils/validators';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!validateEmail(email)) newErrors.email = 'Enter a valid email';
    if (!validatePassword(password)) newErrors.password = 'Password must be at least 6 characters';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const success = await register(name, email, password);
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
          Create your account
        </h1>
        <p className="text-center text-[#657786] mb-8">
          Join ChirpX and start sharing.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField
            label="Name"
            placeholder="Your name"
            value={name}
            onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: '' })); }}
            error={errors.name}
          />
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
            Sign up
          </Button>
        </form>

        <p className="text-center text-[15px] text-[#657786] mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-[#1DA1F2] hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
