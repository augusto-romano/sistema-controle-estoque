import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  Stack,
  Alert,
} from '@mui/material';
import api from '../services/api';

interface Produto {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  quantidade: number;
  categoria: string;
}

interface ProdutoFormProps {
  produto?: Produto;
  onSuccess: () => void;
}

export const ProdutoForm: React.FC<ProdutoFormProps> = ({ produto, onSuccess }) => {
  const [formData, setFormData] = useState<Produto>({
    id: 0,
    nome: '',
    descricao: '',
    preco: 0,
    quantidade: 0,
    categoria: ''
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (produto) {
      setFormData(produto);
    }
  }, [produto]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'preco' || name === 'quantidade' ? Number(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      console.log('Enviando dados do produto:', formData);
      
      if (produto) {
        const response = await api.put(`/produtos/${produto.id}`, formData);
        console.log('Resposta da atualização:', response.data);
        setSuccess('Produto atualizado com sucesso!');
      } else {
        const response = await api.post('/produtos', formData);
        console.log('Resposta da criação:', response.data);
        setSuccess('Produto criado com sucesso!');
      }
      
      // Limpa o formulário se for um novo produto
      if (!produto) {
        setFormData({
          id: 0,
          nome: '',
          descricao: '',
          preco: 0,
          quantidade: 0,
          categoria: ''
        });
      }
      
      onSuccess();
    } catch (error: any) {
      console.error('Erro detalhado:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        config: {
          url: error.config?.url,
          method: error.config?.method,
          data: error.config?.data
        }
      });
      
      let errorMessage = 'Erro ao salvar produto';
      
      if (error.response?.status === 404) {
        errorMessage = 'API não encontrada. Verifique se o backend está rodando.';
      } else if (error.code === 'ECONNREFUSED') {
        errorMessage = 'Não foi possível conectar ao servidor. Verifique se o backend está rodando.';
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      }
      
      setError(errorMessage);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        {produto ? 'Editar Produto' : 'Novo Produto'}
      </Typography>
      
      <Stack spacing={2}>
        {error && <Alert severity="error">{error}</Alert>}
        {success && <Alert severity="success">{success}</Alert>}

        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            fullWidth
            label="Nome"
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            required
          />
          <TextField
            fullWidth
            label="Categoria"
            name="categoria"
            value={formData.categoria}
            onChange={handleChange}
            required
          />
        </Box>

        <TextField
          fullWidth
          label="Descrição"
          name="descricao"
          value={formData.descricao}
          onChange={handleChange}
          multiline
          rows={4}
        />

        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            fullWidth
            label="Preço"
            name="preco"
            type="number"
            value={formData.preco}
            onChange={handleChange}
            required
            inputProps={{ min: 0, step: "0.01" }}
          />
          <TextField
            fullWidth
            label="Quantidade"
            name="quantidade"
            type="number"
            value={formData.quantidade}
            onChange={handleChange}
            required
            inputProps={{ min: 0 }}
          />
        </Box>

        <Box>
          <Button type="submit" variant="contained" color="primary">
            {produto ? 'Atualizar' : 'Salvar'}
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}; 