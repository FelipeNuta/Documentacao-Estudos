import express from 'express';
import pool from './servico/conexao.js';
import { retornarCampeonatoAno, retornarCampeonatoID, retornarCampeonatos, retornarCampeonatoTime } from "./dados/dados.js";

const app = express();

app.listen(9000, async () => {
    const data = new Date();
    console.log("Servidor node iniciado em: " + data);

    const conexao = await pool.getConnection();

    console.log(conexao.threadId);

    conexao.release();
})

// Rota para buscar por id
app.get('/campeonatos/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const campeonato = await retornarCampeonatoID(id);

    if (campeonato.length > 0) {
        res.json(campeonato);
    } else {
        res.status(404).json({ message: "Nenhum campeonato não encontrado" });
    }

});


app.get('/campeonatos', async (req, res) => {
    let campeonatos;

    const ano = req.query.ano;
    const time = req.query.time;    

    if(typeof ano === 'undefined' && typeof time === 'undefined') {
        campeonatos = await retornarCampeonatos();
    } else if(typeof ano !== 'undefined') {
        campeonatos = await retornarCampeonatoAno(parseInt(ano));
    } else if(typeof time !== 'undefined') {
        campeonatos = await retornarCampeonatoTime(time);
    }

    if (campeonatos.length > 0) {
        res.json(campeonatos);
    } else {
        res.status(404).json({ message: "Nenhum campeonato não encontrado" });
    }

});

