var pool = require("../../config/pool_conexoes");

const tarefasModel = {
  findAll: async (offset = null, qtde = null) => {
    try {
      if (offset != null && qtde != null) {
        const [linhas] = await pool.query(
          "SELECT * FROM tarefas WHERE status_tarefa = 1 LIMIT ?, ?",
          [offset, qtde]
        );

        return linhas;
      }

      const [linhas] = await pool.query(
        "SELECT * FROM tarefas WHERE status_tarefa = 1"
      );

      return linhas;
    } catch (erro) {
      console.log(erro);
      throw erro;
    }
  },

  findId: async (id) => {
    try {
      const [linhas] = await pool.query(
        "SELECT * FROM tarefas WHERE status_tarefa = 1 AND id_tarefa = ?",
        [id]
      );

      return linhas;
    } catch (erro) {
      console.log(erro);
      throw erro;
    }
  },

  create: async (dadosForm) => {
    try {
      const [linhas] = await pool.query(
        "INSERT INTO tarefas SET ?",
        [dadosForm]
      );

      return linhas;
    } catch (erro) {
      console.log(erro);
      throw erro;
    }
  },

  update: async (dadosForm, id) => {
    try {
      const [linhas] = await pool.query(
        "UPDATE tarefas SET ? WHERE id_tarefa = ?",
        [dadosForm, id]
      );

      return linhas;
    } catch (erro) {
      console.log(erro);
      throw erro;
    }
  },

  delete: async (id) => {
    try {
      const [linhas] = await pool.query(
        "UPDATE tarefas SET status_tarefa = 0 WHERE id_tarefa = ?",
        [id]
      );

      return linhas;
    } catch (erro) {
      console.log(erro);
      throw erro;
    }
  },

  sistuacaoTarefa: async (situacao, id) => {
    try {
      const [linhas] = await pool.query(
        "UPDATE tarefas SET situacao_tarefa = ? WHERE id_tarefa = ?",
        [situacao, id]
      );

      return linhas;
    } catch (erro) {
      console.log(erro);
      throw erro;
    }
  },

  totRegistros: async () => {
    try {
      const [linhas] = await pool.query(
        "SELECT COUNT(*) AS total FROM tarefas WHERE status_tarefa = 1"
      );

      return linhas[0].total;
    } catch (erro) {
      console.log(erro);
      throw erro;
    }
  },
};

module.exports = tarefasModel;