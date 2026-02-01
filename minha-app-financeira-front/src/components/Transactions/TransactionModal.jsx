import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify'; // Importe o toast
import './TransactionModal.css';

// Ajustei os nomes das props para bater com o Dashboard: onSave e transacao
const TransactionModal = ({ isOpen, onClose, onSave, transacao }) => {
    const [descricao, setDescricao] = useState('');
    const [valor, setValor] = useState('');
    const [tipo, setTipo] = useState('1'); // 0 = Entrada, 1 = Saída (Padrão .NET)

    useEffect(() => {
        if (transacao) {
            setDescricao(transacao.descricao);
            setValor(transacao.valor);
            setTipo(String(transacao.tipo));
        } else {
            setDescricao('');
            setValor('');
            setTipo('1');
        }
    }, [transacao, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const payload = { 
            id: transacao?.id || 0,
            descricao, 
            valor: parseFloat(valor), 
            tipo: parseInt(tipo) 
        };

        try {
            if (transacao?.id) {
                // Modo Edição (PUT)
                await api.put(`/api/transacoes/${transacao.id}`, payload);
                toast.success("Transação atualizada!");
            } else {
                // Modo Inserção (POST)
                await api.post('/api/transacoes', payload);
                toast.success("Transação salva com sucesso!");
            }
            
            // Aqui está o segredo: chama a função que recarrega a lista e fecha o modal
            onSave(); 
        } catch (error) {
            console.error(error);
            const msg = error.response?.data || "Erro ao salvar";
            toast.error(msg);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>{transacao ? 'Editar Transação' : 'Nova Transação'}</h2>
                <form onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        placeholder="Descrição" 
                        value={descricao} 
                        onChange={e => setDescricao(e.target.value)} 
                        required 
                    />
                    <input 
                        type="number" 
                        step="0.01" 
                        placeholder="Valor" 
                        value={valor} 
                        onChange={e => setValor(e.target.value)} 
                        required 
                    />
                    <select value={tipo} onChange={e => setTipo(e.target.value)}>
                        <option value="1">Entrada (+)</option>
                        <option value="2">Saída (-)</option>
                    </select>
                    <div className="modal-actions">
                        <button type="button" className="btn-cancel" onClick={onClose}>Cancelar</button>
                        <button type="submit" className="btn-save">Salvar</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TransactionModal;