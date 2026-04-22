import React, { useState } from 'react';
import { PawPrint } from 'lucide-react';
import styles from './Login.module.css';

const Login = () => {
  // Estado para alternar entre Login e Cadastro
  const [isRegistering, setIsRegistering] = useState(false);

  // Estados dos campos
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nome, setNome] = useState('');
  const [cep, setCep] = useState('');
  const [celular, setCelular] = useState('');
  const [residencia, setResidencia] = useState('');

  // Estado para exibir (ou não) a caixa vermelha das mensagens de Erro
  const [error, setError] = useState('');

  // Essa função dispara quando a tag <form> receber o famoso 'submit' (apertar Enter ou clicar no botão primário)
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isRegistering) {
      if (!nome || !email || !password || !cep || !celular || !residencia) {
        setError('Por favor, preencha todos os campos obrigatórios.');
        return;
      }
      console.log('Register form values:', { nome, email, password, cep, celular, residencia });
      alert('Conta criada com sucesso! (Funcionalidade de Banco de Dados não acoplada)');
      setIsRegistering(false); // Volta para o login após criar conta
    } else {
      // Validação ultra básica de exemplo (Evita login nulo)
      if (!email || !password) {
        setError('Por favor, preencha todos os campos obrigatórios.');
        return;
      }
      // Fictional login
      console.log('Login form values:', { email, password });
      alert('Logado visualmente com sucesso! (Funcionalidade de Banco de Dados não acoplada)');
    }
  };

  return (
    <div className={`animate-fade-in ${styles.container}`}>
      <div className={styles.loginCard}>
        <div className={styles.header}>
          <div className={styles.logoWrapper}>
            <PawPrint size={40} className={styles.logoIcon} />
          </div>
          <h2>{isRegistering ? 'Criar Conta' : 'Bem-vindo de volta!'}</h2>
          <p>{isRegistering ? 'Preencha suas informações para começar.' : 'Faça login para continuar sua jornada de adoção.'}</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {error && <div className={styles.errorAlert}>{error}</div>}

          {isRegistering && (
            <div className={styles.inputGroup}>
              <label htmlFor="nome">Nome Completo *</label>
              <input
                type="text"
                id="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome completo"
              />
            </div>
          )}

          <div className={styles.inputGroup}>
            <label htmlFor="email">E-mail *</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
            />
          </div>

          {!isRegistering && (
            <div className={styles.inputGroup}>
              <label htmlFor="password">Senha *</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
          )}

          {isRegistering && (
            <>
              <div className={styles.inputGroup}>
                <label htmlFor="password">Senha *</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="cep">CEP *</label>
                <input
                  type="text"
                  id="cep"
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  placeholder="00000-000"
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="celular">Celular *</label>
                <input
                  type="text"
                  id="celular"
                  value={celular}
                  onChange={(e) => setCelular(e.target.value)}
                  placeholder="(00) 00000-0000"
                />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="residencia">Local de residência *</label>
                <input
                  type="text"
                  id="residencia"
                  value={residencia}
                  onChange={(e) => setResidencia(e.target.value)}
                  placeholder="Cidade - Estado"
                />
              </div>
            </>
          )}

          <button type="submit" className={styles.primaryButton}>
            {isRegistering ? 'Criar minha conta' : 'Entrar'}
          </button>

          <div className={styles.divider}>ou</div>

          <button
            type="button"
            className={styles.secondaryButton}
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
            }}
          >
            {isRegistering ? 'Já tenho uma conta' : 'Criar conta'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
