const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function request(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
}

export const getUsers = () => request('/users');
export const getUserById = (id) => request(`/users/${id}`);
export const getPostsByUser = (id) => request(`/posts?userId=${id}`);
