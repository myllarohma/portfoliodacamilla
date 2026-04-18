export default function Projetos() {
  const projetos = [
    {
      nome: "Portfólio HTML",
      descricao: "Site desenvolvido com HTML, CSS e JavaScript",
      link: "#",
    },
    {
      nome: "Sistema UBS",
      descricao: "Sistema de agendamento odontológico",
      link: "#",
    },
  ];

  return (
    <section style={{ padding: "20px" }}>
      <h2>Meus Projetos</h2>

      {projetos.map((proj, index) => (
        <div key={index} style={{ marginBottom: "15px" }}>
          <h3>{proj.nome}</h3>
          <p>{proj.descricao}</p>
          <a href={proj.link} target="_blank" rel="noreferrer">
            Ver projeto
          </a>
        </div>
      ))}
    </section>
  );
}
