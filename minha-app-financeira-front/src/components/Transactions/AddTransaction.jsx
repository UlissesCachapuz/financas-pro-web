// src/components/Transactions/AddTransaction.jsx
import React, { useState } from 'react';
import axios from 'axios';

const AddTransaction = ({ onSuccess }) => {
    const [descricao, setDescricao] = useState('');
    const [valor, setValor] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');

        try {
            await axios.post('http://localhost:5260/api/transacoes', 
                { descricao, valor: parseFloat(valor) },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            
            setDescricao(''); // Limpa o campo
            setValor('');     // Limpa o campo
            
            if (onSuccess) onSuccess(); // Avisa o Dashboard para atualizar a lista!
        } catch (error) {
            console.error("Erro ao salvar:", error);
        }
    };

    /*return (
        <form onSubmit={handleSubmit} className="transaction-form">
            <input type="text" placeholder="Descrição" value={descricao} onChange={e => setDescricao(e.target.value)} />
            <input type="number" placeholder="Valor" value={valor} onChange={e => setValor(e.target.value)} />
            <button type="submit">Salvar</button>
        </form>
    );*/
};

export default AddTransaction;