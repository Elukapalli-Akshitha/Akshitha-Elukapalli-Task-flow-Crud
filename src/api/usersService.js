// src/api/usersService.js
import axios from 'axios';
const api = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com' });

function transformUser(u) {
  const nameParts = (u.name || '').split(' ');
  return {
    id: u.id,
    firstName: nameParts[0] || '',
    lastName: nameParts.slice(1).join(' ') || '',
    email: u.email || '',
    department: u.company?.name || ''
  };
}

export const getUsers = async () => {
  const res = await api.get('/users');
  return res.data.map(transformUser);
};

export const addUser = async (payload) => {
  const body = { name: `${payload.firstName} ${payload.lastName}`.trim(), email: payload.email, company: { name: payload.department } };
  const res = await api.post('/users', body);
  return { id: res.data.id || Date.now(), ...payload };
};

export const updateUser = async (id, payload) => {
  const body = { name: `${payload.firstName} ${payload.lastName}`.trim(), email: payload.email, company: { name: payload.department } };
  await api.put(`/users/${id}`, body);
  return { id, ...payload };
};

export const deleteUser = async (id) => {
  const res = await api.delete(`/users/${id}`);
  return res.status === 200 || res.status === 204;
};
