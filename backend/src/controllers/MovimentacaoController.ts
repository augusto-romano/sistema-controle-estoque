import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class MovimentacaoController {
  async listar(req: Request, res: Response) {
    try {
      const movimentacoes = await prisma.movimentacao.findMany({
        include: {
          produto: true
        }
      });
      res.json(movimentacoes);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao listar movimentações' });
    }
  }

  async criar(req: Request, res: Response) {
    try {
      const { produtoId, tipo, quantidade, motivo } = req.body;

      // Verifica se o produto existe
      const produto = await prisma.produto.findUnique({
        where: { id: produtoId }
      });

      if (!produto) {
        return res.status(404).json({ error: 'Produto não encontrado' });
      }

      // Atualiza a quantidade do produto
      const novaQuantidade = tipo === 'entrada' 
        ? produto.quantidade + quantidade 
        : produto.quantidade - quantidade;

      if (novaQuantidade < 0) {
        return res.status(400).json({ error: 'Quantidade insuficiente em estoque' });
      }

      // Cria a movimentação e atualiza o produto em uma transação
      const [movimentacao] = await prisma.$transaction([
        prisma.movimentacao.create({
          data: {
            produtoId,
            tipo,
            quantidade,
            motivo
          }
        }),
        prisma.produto.update({
          where: { id: produtoId },
          data: { quantidade: novaQuantidade }
        })
      ]);

      res.status(201).json(movimentacao);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao criar movimentação' });
    }
  }
} 