import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { toast } from 'react-toastify'; // Importando o toast
import './Login.css';

export default function Login() {
    const navigate = useNavigate();
    const [isRegistering, setIsRegistering] = useState(false);
    
    // Estados do formulário
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            if (isRegistering) {
                // Cadastro: Chaves em minúsculo conforme padrão .NET
                const registroData = {
                    nome: nome,
                    email: email,
                    password: password
                };
                await api.post('/api/auth/register', registroData);
                toast.success("Conta criada! Agora você já pode entrar.");
                setIsRegistering(false);
            } else {
                // Login: Chaves idênticas ao teste de sucesso no Swagger
                const loginData = { 
                    email: email, 
                    password: password 
                };

                const response = await api.post('/api/auth/login', loginData);
                
                // Pega o token do corpo da resposta
                const token = response.data.token || response.data.accessToken;
                localStorage.setItem('token', token);
                
                toast.success("Login realizado com sucesso! Bem-vindo.");
                navigate('/dashboard');
            }
        } catch (error) {
            console.error("Erro detalhado:", error.response?.data);
            
            // Tratamento amigável do erro vindo do backend
            const erroMensagem = error.response?.data?.message || 
                                error.response?.data || 
                                "Verifique suas credenciais.";
            
            toast.error(`Erro: ${erroMensagem}`);
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <h1>Finanças Pró</h1>
                <p>{isRegistering ? 'Crie sua conta' : 'Acesse o sistema'}</p>

                <form onSubmit={handleSubmit} className="login-form">
                    {isRegistering && (
                        <input 
                            type="text" 
                            placeholder="Nome Completo" 
                            value={nome} 
                            onChange={(e) => setNome(e.target.value)} 
                            required 
                        />
                    )}
                    
                    <input 
                        type="email" 
                        placeholder="E-mail" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                    />
                    
                    <input 
                        type="password" 
                        placeholder="Senha" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                    />

                    <button type="submit">
                        {isRegistering ? 'Cadastrar' : 'Entrar'}
                    </button>
                </form>

                <span 
                    onClick={() => setIsRegistering(!isRegistering)} 
                    className="toggle-auth"
                    style={{ cursor: 'pointer', color: '#007bff', display: 'block', marginTop: '15px' }}
                >
                    {isRegistering ? 'Já tem conta? Faça login' : 'Novo por aqui? Cadastre-se'}
                </span>
            </div>
        </div>
    );
}