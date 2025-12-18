const express = require('express');
const router = express.Router();
// Altere para:
const db = require('../bd');  // Note: '../bd' em vez de '../db'

// Listar todos os clientes
router.get('/', (req, res) => {
    db.query('SELECT * FROM clientes', (err, results) => {
        if (err) return res.status(500).json({ erro: err });
        res.json(results);
    });
});

// Criar cliente
router.post('/', (req, res) => {
    const { nome, email, telefone, endereco } = req.body;
    db.query(
        'INSERT INTO clientes (nome, email, telefone, endereco) VALUES (?, ?, ?, ?)',
        [nome, email, telefone, endereco],
        (err, result) => {
            if (err) return res.status(500).json({ erro: err });
            res.json({ id: result.insertId, nome, email, telefone, endereco });
        }
    );
});

// Buscar cliente por ID
router.get('/:id', (req, res) => {
    const id = req.params.id;
    db.query('SELECT * FROM clientes WHERE id_cliente = ?', [id], (err, result) => {
        if (err) return res.status(500).json({ erro: err });
        if (result.length === 0) return res.status(404).json({ mensagem: 'Cliente não encontrado' });
        res.json(result[0]);
    });
});

// Atualizar cliente
router.put('/:id', (req, res) => {
    const id = req.params.id;
    const { nome, email, telefone, endereco } = req.body;
    db.query(
        'UPDATE clientes SET nome = ?, email = ?, telefone = ?, endereco = ? WHERE id_cliente = ?',
        [nome, email, telefone, endereco, id],
        (err) => {
            if (err) return res.status(500).json({ erro: err });
            res.json({ mensagem: 'Cliente atualizado com sucesso' });
        }
    );
});

// Deletar cliente
router.delete('/:id', (req, res) => {
    const id = req.params.id;
    db.query('DELETE FROM clientes WHERE id_cliente = ?', [id], (err) => {
        if (err) return res.status(500).json({ erro: err });
        res.json({ mensagem: 'Cliente deletado com sucesso' });
    });
});

module.exports = router;