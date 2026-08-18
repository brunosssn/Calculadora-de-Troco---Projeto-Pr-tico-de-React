import { useState } from 'react'
import Input from './components/Input'
import Botao from './components/Botao'
import './App.css'

function App() {
  const [valor1, setValor1] = useState('')
  const [valor2, setValor2] = useState('')
  const [resultado, setResultado] = useState(null)

  function subtrair() {
    const num1 = Number(valor1)
    const num2 = Number(valor2)
    let troco = num2 - num1


  let valores = [50, 20, 10, 5, 2, 1, 0.50, 0.25, 0.10, 0.05]

  let nomes = [
    'Notas de R$ 50',
    'Notas de R$ 20',
    'Notas de R$ 10',
    'Notas de R$ 5',
    'Notas de R$ 2',
    'Moedas de R$ 1',
    'Moedas de R$ 0.50',
    'Moedas de R$ 0.25',
    'Moedas de R$ 0.10',
    'Moedas de R$ 0.05'
  ]

  let resposta = []

  for (let i = 0; i < valores.length; i++) {
    let quantidade = 0

    for (; troco >= valores[i]; troco = troco - valores[i]) {
    quantidade++
  }

    if (quantidade > 0) {
    resposta.push(quantidade + " "+ nomes[i] +" / ")
    }
  }

  setResultado(resposta)
  }

  return (
    <div className="calculadora">
      <h1>Calculadora</h1>

      <div className="campos">
        <Input label="Valor da compra" valor={valor1} setValor={setValor1} />
        <Input label="Valor pago" valor={valor2} setValor={setValor2} />
      </div>

      <div className="botoes">
        <Botao texto="Calcular Troco" onClick={subtrair} />
      </div>

      {resultado !== null && (
        <div className="resultado">
          <h2>Resultado: {resultado}</h2>
        </div>
      )}
    </div>
  )
}

export default App