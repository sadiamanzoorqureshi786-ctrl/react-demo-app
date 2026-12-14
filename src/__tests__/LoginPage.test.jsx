import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import { AuthProvider } from '../context/AuthContext';

function renderLogin() {
  return render(
    <MemoryRouter initialEntries={['/login']}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<h1>Main page</h1>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('LoginPage', () => {
  beforeEach(() => localStorage.clear());

  it('shows an error when the phone number is empty', async () => {
    renderLogin();
    await userEvent.click(screen.getByRole('button', { name: /log in/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Phone number is required.');
  });

  it('shows an error when the country code is missing', async () => {
    renderLogin();
    await userEvent.type(screen.getByLabelText(/phone number/i), '0712345678');
    await userEvent.click(screen.getByRole('button', { name: /log in/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('+254');
  });

  it('redirects to the main page and saves login state for the demo number', async () => {
    renderLogin();
    await userEvent.type(screen.getByLabelText(/phone number/i), '+254712345678');
    await userEvent.click(screen.getByRole('button', { name: /log in/i }));
    expect(screen.getByRole('heading', { name: 'Main page' })).toBeInTheDocument();
    expect(localStorage.getItem('demoApp.phone')).toBe('+254712345678');
  });
});
