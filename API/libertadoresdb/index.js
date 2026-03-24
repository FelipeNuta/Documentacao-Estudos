import { retornaCampeonatos } from './servico/retornaCampeonatos_servico.js';

app.get('/campeonatos', async (req, res) => {
    const campeonatos = await retornaCampeonatos();

    res.json(campeonatos);
});