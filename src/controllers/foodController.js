import * as model from '../models/foodModel.js';

// Get All - Get
export const getAll = async (req, res) => {
    try {
        const foods = await model.findAll(req.query);

        if (!foods || foods.length === 0) {
            return res.status(200).json({
                message: 'Nenhuma food foi encontrada.',
            });
        }
        res.json(foods);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar foods' });
    }
};

// Get by ID - Get
export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const data = await model.findById(id);
        if (!data) {
            return res.status(404).json({ error: 'Food não encontrada.' });
        }
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar food' });
    }
};

// Create - Post
export const create = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do exemplo!',
            });
        }

        const { nome, descricao, preco, categoria, available } = req.body;

        if (!nome) return res.status(400).json({ error: 'O nome (nome) é obrigatório!' });
        if (!descricao) return res.status(400).json({ error: 'A descrição (descricao) é obrigatória!' });
        if (!preco) return res.status(400).json({ error: 'O preço (preco) é obrigatório!' });
        if (!categoria) return res.status(400).json({ error: 'A categoria (categoria) é obrigatória!' });
        if (!available) return res.status(400).json({ error: 'A variável (available) é obrigatória!' });

        const data = await model.create({
            nome,
            descricao,
            preco: parseFloat(preco),
            categoria,
            available: Boolean(available),
        });

        res.status(201).json({
            message: 'Food cadastrada com sucesso!',
            data,
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar o registro.' });
    }
};

// Update - Put
export const update = async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do exemplo!',
            });
        }

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Food não encontrado para atualizar.' });
        }

        // Arrumar - preciso ver
        const data = await model.update(id, req.body);
        res.json({
            message: `O registro "${data.nome}" foi atualizado com sucesso!`,
            data,
        });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({ error: 'Erro ao atualizar registro' });
    }
};

// Remove - Delete
export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Food não encontrado para deletar.' });
        }

        await model.remove(id);
        res.json({
            message: `A food "${exists.nome}" foi deletada com sucesso!`,
            deletado: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar food' });
    }
};
