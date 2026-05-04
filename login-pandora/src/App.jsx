import './App.css';

function App() {
  return (
    <div className="background">
      
      <div className="overlay"></div>

      <div className="login">
        <h2>Login</h2>

        <button className="btn">Receber código por email</button>
        <button className="btn">Entrar com Google</button>
        <button className="btn">Entrar com Facebook</button>

        <p>Entre com seu e-mail</p>

        <input type="text" placeholder="Seu email" />
        <input type="password" placeholder="Senha" />

        <a href="#">Esqueci minha senha</a>

        <button className="entrar">ENTRAR</button>
      </div>

    </div>
  );
}

export default App;