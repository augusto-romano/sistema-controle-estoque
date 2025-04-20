import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class ProdutoController {
  async listar(req: Request, res: Response) {
    try {
      const produtos = await prisma.produto.findMany({
        include: {
          movimentacoes: true
        }
      });
      res.json(produtos);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao listar produtos' });
    }
  }

  async criar(req: Request, res: Response) {
    try {
      const { nome, descricao, preco, quantidade, categoria } = req.body;
      const produto = await prisma.produto.create({
        data: {
          nome,
          descricao,
          preco,
          quantidade,
          categoria
        }
      });
      res.status(201).json(produto);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao criar produto' });
    }
  }

  async atualizar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { nome, descricao, preco, quantidade, categoria } = req.body;
      const produto = await prisma.produto.update({
        where: { id: Number(id) },
        data: {
          nome,
          descricao,
          preco,
          quantidade,
          categoria
        }
      });
      res.json(produto);
    } catch (error) {
      res.status(500).json({ error: 'Erro ao atualizar produto' });
    }
  }

  async deletar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await prisma.produto.delete({
        where: { id: Number(id) }
      });
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Erro ao deletar produto' });
    }
  }
} 