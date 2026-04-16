import pool from "../servico/conexao.js";

async function retornaQuery(conexao, query) {
    const resultado_query = await conexao.query(query);
    const resposta = resultado_query[0];

    return resposta;
}


export async function retornarCampeonatos() {
    const conexao = await pool.getConnection();

    const query = 'select id, campeao, vice, ano from campeonatos';
    const campeonatos = await retornaQuery(conexao, query);

    conexao.release();
    
    return campeonatos;
}


export async function retornarCampeonatoID(id) {
    const conexao = await pool.getConnection();

    const query = "select id, campeao, vice, ano from campeonatos where id =" + id;
    const campeonatos = await retornaQuery(conexao, query);

    conexao.release();

    return campeonatos;
}

export async function retornarCampeonatoAno(ano) {
    const conexao = await pool.getConnection();
    const query = "select id, campeao, vice, ano from campeonatos where ano =" + ano;
    const campeonatos = await retornaQuery(conexao, query);

    conexao.release();

    return campeonatos;
}

export async function retornarCampeonatoTime(time) {
    const conexao = await pool.getConnection();
    const query = "select id, campeao, vice, ano from campeonatos where upper (campeao) ='" + time + "'" ;
    const campeonatos = await retornaQuery(conexao, query);

    conexao.release();

    return campeonatos;
}
