import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: "*", // libera qualquer origem
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json());

const filmes = [
    { id: 1, nome: "divertidamente", horario: "21:00", data: "13_04_2026", genero: "comedia" },
    { id: 2, nome: "batman", horario: "22:00", data: "14_04_2026", genero: "terror" },
    { id: 3, nome: "homem aranha", horario: "23:00", data: "15_04_2026", genero: "acao" },
    { id: 4, nome: "harry potter", horario: "00:00", data: "16_04_2026", genero: "fantasia" },
    { id: 5, nome: "as branquelas", horario: "20:00", data: "20_04_2026", genero: "comedia" },
    { id: 6, nome: "gente grande", horario: "21:00", data: "20_04_2026", genero: "comedia" },
    { id: 7, nome: "todo mundo em panico", horario: "22:00", data: "20_04_2026", genero: "terror" },
    { id: 8, nome: "diario de uma paixão", horario: "19:00", data: "20_04_2026", genero: "romance" },
    { id: 9, nome: "orgulho e preconceito", horario: "18:00", data: "20_04_2026", genero: "romance" },
    { id: 10, nome: "os vingadores", horario: "20:30", data: "21_04_2026", genero: "acao" },
    { id: 11, nome: "se beber nao case", horario: "22:30", data: "21_04_2026", genero: "comedia" },
    { id: 12, nome: "it a coisa", horario: "23:30", data: "21_04_2026", genero: "terror" },
    { id: 13, nome: "a culpa e das estrelas", horario: "17:00", data: "21_04_2026", genero: "romance" },
    { id: 14, nome: "os incríveis", horario: "16:00", data: "21_04_2026", genero: "animacao" },
    { id: 15, nome: "corra!", horario: "00:30", data: "22_04_2026", genero: "terror" },
    { id: 16, nome: "um amor para recordar", horario: "18:30", data: "22_04_2026", genero: "romance" },
    { id: 17, nome: "zoolander", horario: "20:00", data: "22_04_2026", genero: "comedia" },
    { id: 18, nome: "o exorcista", horario: "23:00", data: "22_04_2026", genero: "terror" },
    { id: 19, nome: "rom com", horario: "19:30", data: "22_04_2026", genero: "romance" },
    { id: 20, nome: "missao impossivel", horario: "21:30", data: "23_04_2026", genero: "acao" },
    { id: 21, nome: "escola de rock", horario: "17:30", data: "23_04_2026", genero: "comedia" },
    { id: 22, nome: "annabelle", horario: "00:00", data: "23_04_2026", genero: "terror" },
    { id: 23, nome: "diario de uma princesa", horario: "15:00", data: "23_04_2026", genero: "comedia" },
    { id: 24, nome: "precisamos falar sobre o kevin", horario: "22:00", data: "23_04_2026", genero: "drama" },
    { id: 25, nome: "como perder um homem em 10 dias", horario: "19:00", data: "24_04_2026", genero: "romance" },
    { id: 26, nome: "os caça-fantasmas", horario: "20:00", data: "24_04_2026", genero: "comedia" },
    { id: 27, nome: "o iluminado", horario: "23:30", data: "24_04_2026", genero: "terror" },
    { id: 28, nome: "diabolique", horario: "22:30", data: "24_04_2026", genero: "terror" },
    { id: 29, nome: "antes do amanhecer", horario: "18:00", data: "24_04_2026", genero: "romance" },
    { id: 30, nome: "quero ser john malkovich", horario: "21:00", data: "25_06_2026", genero: "comedia" },
    { id: 31, nome: "o massangano", horario: "20:45", data: "25_04_2026", genero: "comedia" },
    { id: 32, nome: "a noite dos mortos vivos", horario: "00:30", data: "25_04_2026", genero: "terror" },
    { id: 33, nome: "500 dias com ela", horario: "18:30", data: "25_04_2026", genero: "romance" },
    { id: 34, nome: "loucuras de um amor ido", horario: "19:45", data: "25_04_2026", genero: "romance" },
    { id: 35, nome: "uma noite no museu", horario: "16:30", data: "25_04_2026", genero: "aventura" }
];

app.get("/", (request, response) => {
    response.json(filmes);
});

app.get("/filmes/:id", (request, response) => {
    const id = parseInt(request.params.id);
    const filme = filmes.find(f => f.id === id);

    if (!filme) {
        return response.status(404).json({ mensagem: "Filme não encontrado!" });
    }

    response.json(filme);
});

app.get("/filmes/nome/:nome", (request, response) => {
    const nome = request.params.nome.toLowerCase();
    const filme = filmes.find(f => f.nome.toLowerCase() === nome);

    if (!filme) {
        return response.status(404).json({ mensagem: "Filme não encontrado!" });
    }

    response.json(filme);
});

app.get("/filmes/horario/:horario", (request, response) => {
    const horario = request.params.horario;
    const filme = filmes.find(f => f.horario === horario);

    if (!filme) {
        return response.status(404).json({ mensagem: "Filme não encontrado!" });
    }

    response.json(filme);
});

app.get("/filmes/data/:data", (request, response) => {
    const data = request.params.data;
    const filme = filmes.find(f => f.data === data);

    if (!filme) {
        return response.status(404).json({ mensagem: "Filme não encontrado!" });
    }

    response.json(filme);
});

app.get("/filmes/genero/:genero", (request, response) => {
    const genero = request.params.genero.toLowerCase();
    const resultado = filmes.filter(
        f => f.genero.toLowerCase() === genero
    );

    if (resultado.length === 0) {
        return response.status(404).json({
            mensagem: `Nenhum filme encontrado para o gênero: ${genero}`
        });
    }

    response.json(resultado);
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log(`Servidor rodando: http://127.0.0.1:${PORT}`);
});