import GeradorCracha from './components/GeradorCracha';
import styles from './components/App.module.css';

function App() {
    return (
        <div className={styles.appContainer}>
            <header className={styles.header}>
                <h1>Sistema de Credenciamento 🏷️</h1>
                <p>Preencha para gerar seu crachá</p>
            </header>

            <main className={styles.mainContent}>
                <GeradorCracha />
            </main>

            <footer className={styles.footer}>
                <p>© 2024 Evento Tech</p>
            </footer>
        </div>
    );
}

export default App;
