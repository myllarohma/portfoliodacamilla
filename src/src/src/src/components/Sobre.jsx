import foto from "../foto.jpg";

export default function Sobre() {
  return (
    <section style={{ padding: "20px", textAlign: "center" }}>
      <h2>Sobre Mim</h2>
      <img
        src={foto}
        alt="Minha foto"
        style={{ width: "200px", borderRadius: "10px" }}
      />
      <p>Olá! Sou estudante de desenvolvimento web e estou aprendendo React.</p>
    </section>
  );
}
