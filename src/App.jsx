import './App.css';
import imagemLateral from './assets/vivara.webp'; 

function App() {
  return (
    <div className="login-container"> {/* Container Pai */}
      
      {/* LADO ESQUERDO: IMAGEM */}
      <div className="side-image">
        <img src={imagemLateral} alt="Vivara" />
      </div>

      {/* LADO DIREITO: FORMULÁRIO */}
      <div className="side-form">
        <div className="form-content">
          <h1 className="brand-name">VIVARA</h1>
          <h2 className="form-title">Fazer cadastro</h2>
          
          <form>
            <div className="input-box">
              <label>Nome</label>
              <input type="text" placeholder="Digite seu nome..." />
            </div>

            <div className="input-box">
              <label>Login (E-mail)</label>
              <input type="email" placeholder="Digite seu e-mail..." />
            </div>

            <div className="input-box">
              <label>Senha</label>
              <input type="password" placeholder="Digite sua senha..." />
            </div>

            <div className="input-box">
              <label>Confirmar Senha</label>
              <input type="password" placeholder="Confirme sua senha..." />
            </div>

            <button type="submit" className="btn-entrar">CADASTRAR</button>
          </form>
          
          <a href="#" className="forgot-link">Já possui uma conta?Fazer Login</a>
        </div>
      </div>

    </div>
  );
}

export default App;