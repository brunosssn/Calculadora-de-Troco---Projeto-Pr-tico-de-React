function Input({ label, valor, setValor }) {
  return (
    <div className="campo">
      <label>{label}</label>
      <input
        type="number"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />
    </div>
  )
}

export default Input
