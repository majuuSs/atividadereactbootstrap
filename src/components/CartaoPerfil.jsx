import { useState } from "react";

function CartaoPerfil() {
  const [mostrarDetalhes, setMostrarDetalhes] = useState(false);

  const nome = "Maria Julia Saraiva";
  const turma = "3º Ano do Ensino Médio Integrado";
  const hobby = "ouvir música, ler e jogar joguinhos no notebook";
  const materias = ["História", "Sociologia", "Filosofia", "Química", "Biologia", "Português", "Espanhol", "Geografia", "Física"];

  return (
    <main className="container my-4">
      <div
        className="alert text-white border-0 shadow-sm"
        style={{ backgroundColor: "#59359a" }}
        role="alert"
      >
        Olá! Esse é o meu cantinho feito com <strong>React</strong> e <strong>Bootstrap</strong>.
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-7 col-lg-6">
          <div className="card bg-white text-dark border border-dark shadow">
            <div className="card-header bg-black text-white d-flex align-items-center gap-3 py-3">
              <div
                className="rounded-circle text-white fw-bold d-flex align-items-center justify-content-center"
                style={{
                  width: "44px",
                  height: "44px",
                  backgroundColor: "#6f42c1",
                }}
              >
                MJ
              </div>
              <div>
                <h2 className="h5 mb-0 fw-bold">{nome}</h2>
                <small className="text-white-50">{turma}</small>
              </div>
            </div>

            <div className="card-body bg-white">
              <p className="card-text mb-3">
                <strong>Hobbies:</strong> Nas horas vagas gosto de {hobby}.
              </p>

              <h3 className="h6 fw-bold text-dark mb-2">
                Matérias que eu curto:
              </h3>
              <div className="d-flex flex-wrap gap-2 mb-3">
                {materias.map((materia) => (
                  <span
                    key={materia}
                    className="badge rounded-pill text-white px-3 py-2"
                    style={{ backgroundColor: "#6f42c1" }}
                  >
                    {materia}
                  </span>
                ))}
              </div>

              {mostrarDetalhes && (
                <div className="p-3 rounded bg-light border border-dark mt-3">
                  <p className="mb-1 small">
                    <strong>Curso:</strong> Técnico em Informática + Ensino Médio Integrado
                  </p>
                  <p className="mb-1 small">
                    <strong>Escola:</strong> Colégio Técnico de Bom Jesus
                  </p>
                  <p className="mb-0 small text-secondary">
                    <strong>Curiosidade:</strong> Humanas e ciências da natureza mandam bem — matemática passa longe 
                  </p>
                </div>
              )}
            </div>

            <div className="card-footer bg-white border-top border-light d-flex justify-content-end pb-3">
              <button
                type="button"
                className="btn text-white fw-semibold"
                style={{ backgroundColor: "#6f42c1" }}
                onClick={() => setMostrarDetalhes(!mostrarDetalhes)}
              >
                {mostrarDetalhes ? "Esconder perfil" : "Ver perfil"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default CartaoPerfil;