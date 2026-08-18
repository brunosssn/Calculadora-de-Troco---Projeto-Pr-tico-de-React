function Botao({ texto, onClick }) {
  return (
    <button className="botao-operacao" onClick={onClick}>
      {texto}
    </button>
  )
}

export default Botao
