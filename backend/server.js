const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  password: "SUA_SENHA",
  host: "localhost",
  port: 5432,
  database: "marco"
});

app.get("/transpaletes", async (req, res) => {
  try {
    const resultado = await pool.query("SELECT * FROM transpaletes ORDER BY id DESC");
    res.json(resultado.rows);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: "Erro ao buscar transpaletes" });
  }
});

app.listen(3000, () => {
  console.log("API de transpaletes rodando em http://localhost:3000");
});
