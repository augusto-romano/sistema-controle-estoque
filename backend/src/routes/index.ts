import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const router = Router();

// Rotas de Produtos
router.get('/produtos', async (req, res) => {
  try {
    console.log('GET /produtos - Buscando produtos...');
    const produtos = await prisma.produto.findMany();
    console.log(`GET /produtos - ${produtos.length} produtos encontrados`);
    res.json(produtos);
  } catch (error) {
    console.error('GET /produtos - Erro:', error);
    res.status(500).json({ error: 'Erro ao buscar produtos' });
  }
});

router.post('/produtos', async (req, res) => {
  try {
    console.log('POST /produtos - Dados recebidos:', req.body);
    const { nome, descricao, preco, quantidade, categoria } = req.body;

    // Validação dos campos
    if (!nome || !categoria) {
      return res.status(400).json({ error: 'Nome e categoria são obrigatórios' });
    }

    if (preco < 0) {
      return res.status(400).json({ error: 'Preço não pode ser negativo' });
    }

    if (quantidade < 0) {
      return res.status(400).json({ error: 'Quantidade não pode ser negativa' });
    }

    const produto = await prisma.produto.create({
      data: {
        nome,
        descricao: descricao || '',
        preco: parseFloat(preco),
        quantidade: parseInt(quantidade),
        categoria
      }
    });
    console.log('POST /produtos - Produto criado:', produto);
    res.json(produto);
  } catch (error) {
    console.error('POST /produtos - Erro:', error);
    res.status(500).json({ error: 'Erro ao criar produto' });
  }
});

router.put('/produtos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`PUT /produtos/${id} - Dados recebidos:`, req.body);
    const { nome, descricao, preco, quantidade, categoria } = req.body;

    // Validação dos campos
    if (!nome || !categoria) {
      return res.status(400).json({ error: 'Nome e categoria são obrigatórios' });
    }

    if (preco < 0) {
      return res.status(400).json({ error: 'Preço não pode ser negativo' });
    }

    if (quantidade < 0) {
      return res.status(400).json({ error: 'Quantidade não pode ser negativa' });
    }

    const produto = await prisma.produto.update({
      where: { id: parseInt(id) },
      data: {
        nome,
        descricao: descricao || '',
        preco: parseFloat(preco),
        quantidade: parseInt(quantidade),
        categoria
      }
    });
    console.log(`PUT /produtos/${id} - Produto atualizado:`, produto);
    res.json(produto);
  } catch (error) {
    console.error(`PUT /produtos/${req.params.id} - Erro:`, error);
    res.status(500).json({ error: 'Erro ao atualizar produto' });
  }
});

router.delete('/produtos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`DELETE /produtos/${id} - Deletando produto...`);
    await prisma.produto.delete({
      where: { id: parseInt(id) }
    });
    console.log(`DELETE /produtos/${id} - Produto deletado com sucesso`);
    res.json({ message: 'Produto deletado com sucesso' });
  } catch (error) {
    console.error(`DELETE /produtos/${req.params.id} - Erro:`, error);
    res.status(500).json({ error: 'Erro ao deletar produto' });
  }
});

// Rotas de Movimentações
router.get('/movimentacoes', async (req, res) => {
  try {
    console.log('GET /movimentacoes - Buscando movimentações...');
    const movimentacoes = await prisma.movimentacao.findMany({
      include: {
        produto: true
      },
      orderBy: {
        data: 'desc'
      }
    });
    
    // Mapear os resultados para incluir createdAt
    const movimentacoesFormatadas = movimentacoes.map(mov => ({
      ...mov,
      createdAt: mov.data
    }));
    
    console.log(`GET /movimentacoes - ${movimentacoes.length} movimentações encontradas`);
    res.json(movimentacoesFormatadas);
  } catch (error) {
    console.error('GET /movimentacoes - Erro:', error);
    res.status(500).json({ error: 'Erro ao buscar movimentações' });
  }
});

router.post('/movimentacoes', async (req, res) => {
  try {
    console.log('POST /movimentacoes - Dados recebidos:', req.body);
    const { produtoId, tipo, quantidade, motivo } = req.body;
    
    if (!produtoId || !tipo || !quantidade) {
      return res.status(400).json({ error: 'ProdutoId, tipo e quantidade são obrigatórios' });
    }

    if (quantidade <= 0) {
      return res.status(400).json({ error: 'Quantidade deve ser maior que zero' });
    }

    // Busca o produto
    const produto = await prisma.produto.findUnique({
      where: { id: parseInt(produtoId) }
    });

    if (!produto) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    // Atualiza a quantidade do produto
    const novaQuantidade = tipo === 'entrada' 
      ? produto.quantidade + parseInt(quantidade)
      : produto.quantidade - parseInt(quantidade);

    if (novaQuantidade < 0) {
      return res.status(400).json({ error: 'Quantidade insuficiente em estoque' });
    }

    // Cria a movimentação
    const movimentacao = await prisma.movimentacao.create({
      data: {
        produtoId: parseInt(produtoId),
        tipo,
        quantidade: parseInt(quantidade),
        motivo: motivo || ''
      },
      include: {
        produto: true
      }
    });

    // Atualiza a quantidade do produto
    await prisma.produto.update({
      where: { id: parseInt(produtoId) },
      data: { quantidade: novaQuantidade }
    });

    // Adiciona o campo createdAt para manter compatibilidade
    const movimentacaoFormatada = {
      ...movimentacao,
      createdAt: movimentacao.data
    };

    console.log('POST /movimentacoes - Movimentação criada:', movimentacaoFormatada);
    res.json(movimentacaoFormatada);
  } catch (error) {
    console.error('POST /movimentacoes - Erro:', error);
    res.status(500).json({ error: 'Erro ao criar movimentação' });
  }
});

export default router; 