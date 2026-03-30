import { useState } from 'react';
import styles from './GeradorCracha.module.css';

function GeradorCracha() {
    const [nome, setNome] = useState('');
    const [cargo, setCargo] = useState('');

    return (
        <div className={styles.painel}>
            {/* FORMULÁRIO */}
            <div className={styles.formulario}>
                <h2>Configurações</h2>

                <label>Nome:</label>
                <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} />

                <label>Cargo:</label>
                <input type="text" value={cargo} onChange={(e) => setCargo(e.target.value)} />

                <button
                    onClick={() => {
                        setNome('');
                        setCargo('');
                    }}>
                    Limpar
                </button>
            </div>

            {/* CRACHÁ */}
            <div>
                <div className={styles.cracha}>
                    <div className={styles.topo}>
                        <div className={styles.furo}></div>
                        <p>EVENTO TECH 2026</p>
                    </div>

                    <div className={styles.corpo}>
                        <h1 className={styles.nomeExibido}>{nome || 'SEU NOME'}</h1>

                        <p className={styles.cargoExibido}>{cargo || 'Seu cargo'}</p>
                    </div>

                    <div
                        className={`${styles.rodape} ${
                            cargo.toLowerCase() === 'diretor' ? styles.rodapeDiretor : ''
                        }`}>
                        <span>VISITANTE</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GeradorCracha;
