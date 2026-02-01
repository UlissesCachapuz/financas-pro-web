import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import TransactionModal from '../../components/Transactions/TransactionModal';
import './Dashboard.css';
import Swal from 'sweetalert2';

export default function Dashboard() {
    
    const navigate = useNavigate();
    const [transacoes, setTransacoes] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [transacaoSelecionada, setTransacaoSelecionada] = useState(null);

    const handleLogout = () => {
        localStorage.removeItem('token'); // Limpa o token de segurança
        toast.info("Sessão encerrada. Até logo!");
        navigate('/login'); // Volta para a tela de login
    };

    const carregarTransacoes = async () => {
        try {
            const response = await api.get('/api/transacoes');
            setTransacoes(response.data);
        } catch (error) {
            toast.error("Erro ao carregar dados.");
        }
    };

    useEffect(() => { carregarTransacoes(); }, []);

   

    

   const handleExcluir = (id) => {
        Swal.fire({
            title: 'Tem certeza?',
            text: "Você não poderá reverter isso!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sim, excluir!',
            cancelButtonText: 'Cancelar'
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.delete(`/api/transacoes/${id}`);
                    toast.success("Excluído!");
                    carregarTransacoes();
                } catch (error) {
                    toast.error("Erro ao excluir");
                }
            }
        });
    };

    const receitas = transacoes.filter(t => t.tipo === 1).reduce((acc, t) => acc + t.valor, 0);
    const despesas = transacoes.filter(t => t.tipo === 2).reduce((acc, t) => acc + t.valor, 0);

    return (
        <div className="dashboard-wrapper">
            <header className="main-header">
                <h1>Finanças Pró</h1>
                <button className="btn-add" onClick={() => { setTransacaoSelecionada(null); setShowModal(true); }}>
                    + Nova Transação
                </button>
                {/* Botão Sair adicionado aqui */}
                <button className="btn-logout" onClick={handleLogout}>
                    Sair
                </button>
            </header>

            <main className="dashboard-content">
                <section className="summary-grid">
                    <div className="summary-card income">
                        <span>Receitas</span>
                        <strong>R$ {receitas.toFixed(2)}</strong>
                    </div>
                    <div className="summary-card outcome">
                        <span>Despesas</span>
                        <strong>R$ {despesas.toFixed(2)}</strong>
                    </div>
                    <div className="summary-card total">
                        <span>Saldo Atual</span>
                        <strong>R$ {(receitas - despesas).toFixed(2)}</strong>
                    </div>
                </section>

                <div className="table-container">
                    <table className="finance-table">
                        <thead>
                            <tr>
                                <th>Descrição</th>
                                <th>Valor</th>
                                <th>Tipo</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {transacoes.map(t => (
                                <tr key={t.id}>
                                    <td>{t.descricao}</td>
                                    <td className={t.tipo === 1 ? 'value-in' : 'value-out'}>
                                        R$ {t.valor.toFixed(2)}
                                    </td>
                                    <td>{t.tipo === 1 ? 'Entrada' : 'Saída'}</td>
                                    <td>
                                        <button className="btn-edit" onClick={() => { setTransacaoSelecionada(t); setShowModal(true); }}>Editar</button>
                                        <button className="btn-del" onClick={() => handleExcluir(t.id)}>Excluir</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>

            {showModal && (
                <TransactionModal 
                    isOpen={showModal} 
                    onClose={() => setShowModal(false)} 
                    onSave={() => { carregarTransacoes(); setShowModal(false); toast.success("Salvo!"); }}
                    transacao={transacaoSelecionada}
                />
            )}
        </div>
    );
}