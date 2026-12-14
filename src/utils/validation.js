export const COUNTRY_CODE = '+254';
export const VALID_MOCK_PHONE = '+254712345678';

/**
 * Returns an error message for the phone number, or '' if the format is valid.
 */
export function validatePhone(value) {
  const phone = value.trim();
  if (!phone) return 'Phone number is required.';
  if (!phone.startsWith(COUNTRY_CODE)) {
    return `Phone number must start with the country code ${COUNTRY_CODE}.`;
  }
  if (!/^\+254\d{9}$/.test(phone)) {
    return 'Enter 9 digits after +254, e.g. +254712345678.';
  }
  return '';
}

/** Mock authentication: only the demo number is accepted. */
export function mockLogin(value) {
  return value.trim() === VALID_MOCK_PHONE;
}

/** Case-insensitive filter on name, username, email and company. */
export function filterUsers(users, query) {
  const q = query.trim().toLowerCase();
  if (!q) return users;
  return users.filter((u) =>
    [u.name, u.username, u.email, u.company?.name]
      .filter(Boolean)
      .some((field) => field.toLowerCase().includes(q))
  );
}
