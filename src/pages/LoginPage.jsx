import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validatePhone, mockLogin, VALID_MOCK_PHONE } from '../utils/validation';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validatePhone(phone);
    if (validationError) {
      setError(validationError);
      return;
    }
    if (!mockLogin(phone)) {
      setError('This number is not registered. Use the demo number shown below.');
      return;
    }
    setError('');
    login(phone.trim());
    navigate('/', { replace: true });
  };

  return (
    <main className="login">
      <section className="login-panel">
        <h1>Sign in</h1>
        <p className="muted">Enter your phone number to view the directory.</p>

        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="phone" className="field-label">Phone number</label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            placeholder="+254712345678"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (error) setError('');
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'phone-error' : undefined}
            className={error ? 'input input-error' : 'input'}
          />
          {error && (
            <p id="phone-error" className="field-error" role="alert">{error}</p>
          )}
          <button type="submit" className="btn btn-primary btn-block">Log in</button>
        </form>

        <p className="hint">Demo number: <code>{VALID_MOCK_PHONE}</code></p>
      </section>
    </main>
  );
}
