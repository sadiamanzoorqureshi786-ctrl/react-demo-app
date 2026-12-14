import { validatePhone, mockLogin, filterUsers } from '../utils/validation';

describe('validatePhone', () => {
  it('requires a value', () => {
    expect(validatePhone('')).toBe('Phone number is required.');
  });

  it('requires the +254 country code', () => {
    expect(validatePhone('0712345678')).toMatch(/\+254/);
  });

  it('accepts a correctly formatted number', () => {
    expect(validatePhone('+254712345678')).toBe('');
  });
});

describe('mockLogin', () => {
  it('only accepts the demo number', () => {
    expect(mockLogin('+254712345678')).toBe(true);
    expect(mockLogin('+254700000000')).toBe(false);
  });
});

describe('filterUsers', () => {
  const users = [
    { id: 1, name: 'Leanne Graham', username: 'Bret', email: 'a@x.com', company: { name: 'Romaguera' } },
    { id: 2, name: 'Ervin Howell', username: 'Antonette', email: 'b@y.com', company: { name: 'Deckow' } },
  ];

  it('filters case-insensitively by name', () => {
    expect(filterUsers(users, 'ervin')).toHaveLength(1);
  });

  it('returns all users for an empty query', () => {
    expect(filterUsers(users, '  ')).toHaveLength(2);
  });
});
