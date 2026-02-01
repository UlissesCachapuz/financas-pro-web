import axios from 'axios';

const api = axios.create({
  // CONFIRA A PORTA: Veja no Visual Studio qual porta o seu projeto está usando (ex: 5001 ou 7000)
  baseURL: 'http://localhost:5260', 
});
// No seu arquivo api.js, você faria algo assim no futuro:
api.defaults.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;
export default api;