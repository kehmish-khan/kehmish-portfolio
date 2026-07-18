import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authApi } from '../services/api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [password, setPassword] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [step, setStep] = useState(1);

  const requestReset = async (e) => {
    e.preventDefault();
    try {
      const { data } = await authApi.forgotPassword({ email });
      toast.success(data.message);
      if (data.resetToken) {
        setResetToken(data.resetToken);
        setToken(data.resetToken);
      }
      setStep(2);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Request failed');
    }
  };

  const submitReset = async (e) => {
    e.preventDefault();
    try {
      await authApi.resetPassword({ token, password });
      toast.success('Password updated. You can log in.');
      setStep(1);
      setPassword('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reset failed');
    }
  };

  return (
    <div className="auth-page">
      {step === 1 ? (
        <form className="auth-card form" onSubmit={requestReset}>
          <h1>Forgot password</h1>
          <p>Enter your admin email to generate a reset token.</p>
          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <button className="btn btn--primary" type="submit">
            Continue
          </button>
          <div className="auth-links">
            <Link to="/login">Back to login</Link>
          </div>
        </form>
      ) : (
        <form className="auth-card form" onSubmit={submitReset}>
          <h1>Reset password</h1>
          {resetToken && (
            <p className="note">
              Dev token: <code>{resetToken}</code>
            </p>
          )}
          <label>
            Reset token
            <input value={token} onChange={(e) => setToken(e.target.value)} required />
          </label>
          <label>
            New password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </label>
          <button className="btn btn--primary" type="submit">
            Update password
          </button>
          <div className="auth-links">
            <Link to="/login">Back to login</Link>
          </div>
        </form>
      )}
    </div>
  );
}
