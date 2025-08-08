import { TextField } from '../components/TextField'
import { BotaoLogin } from '../components/button'
import './App.css'
import './index.css'

function App() {

  return (
    <>
      <div className='container'>
        <h2>Bem vindo! Faça o Login</h2>
        <TextField type="text" placeholder={"Login"}/>
        <TextField type="text" placeholder={"Password"}/>
        <BotaoLogin texto={"Entrar"}/>
      </div>
    </>
  )
}

export default App
