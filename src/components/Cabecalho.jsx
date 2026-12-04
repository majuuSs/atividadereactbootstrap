function Cabecalho() {
  const nomeCurso = "Curso Técnico em Informática • Ensino Médio Integrado";
  const nomeEstudante = "Maria Julia Saraiva";
  const escola = "Colégio Técnico de Bom Jesus";

  return (
    <>
      <nav className="navbar navbar-dark bg-black border-bottom border-secondary">
        <div className="container">
          <span className="navbar-brand fw-bold"> Perfil da Maju!</span>
          <span className="badge text-bg-light text-dark">3º Ano</span>
        </div>
      </nav>

      <header
        className="text-white py-4 shadow-sm"
        style={{ backgroundColor: "#6f42c1" }}
      >
        <div className="container">
          <p className="text-uppercase small fw-semibold mb-1 text-white-50">
            {escola}
          </p>
          <h1 className="h3 fw-bold mb-1">{nomeEstudante}</h1>
          <p className="mb-0 text-white">{nomeCurso}</p>
        </div>
      </header>
    </>
  );
}

export default Cabecalho;