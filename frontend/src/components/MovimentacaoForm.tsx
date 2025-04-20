import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Paper,
  Typography,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  SelectChangeEvent,
  Box,
  Stack,
  Alert,
  IconButton,
  CircularProgress,
} from '@mui/material';
import { Refresh as RefreshIcon } from '@mui/icons-material';
import api from '../services/api';

interface Produto {
  id: number;
  nome: string;
  quantidade: number;
}

interface FormData {
  produtoId: number;
  tipo: string;
  quantidade: number;
  motivo: string;
}

export const MovimentacaoForm: React.FC<{ onSuccess: () => void }> = ({ onSuccess }) => {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [formData, setFormData] = useState<FormData>({
    produtoId: 0,
    tipo: 'entrada',
    quantidade: 0,
    motivo: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    carregarProdutos();
  }, []);

  const carregarProdutos = async () => {
    setLoading(true);
    setError(null);
    console.log('Iniciando carregamento de produtos...');
    
    try {
      const response = await api.get('/produtos');
      console.log('Produtos carregados:', response.data);
      setProdutos(response.data);
    } catch (error: any) {
      console.error('Erro detalhado ao carregar produtos:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        config: {
          url: error.config?.url,
          method: error.config?.method
        }
      });
      
      let errorMessage = 'Erro ao carregar produtos. Por favor, tente novamente.';
      
      if (error.response?.status === 404) {
        errorMessage = 'API não encontrada. Verifique se o backend está rodando.';
      } else if (error.code === 'ECONNREFUSED') {
        errorMessage = 'Não foi possível conectar ao servidor. Verifique se o backend está rodando.';
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent<string>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'quantidade' || name === 'produtoId' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (formData.produtoId === 0) {
      setError('Selecione um produto');
      return;
    }

    if (formData.quantidade <= 0) {
      setError('A quantidade deve ser maior que zero');
      return;
    }

    try {
      console.log('Enviando movimentação:', formData);
      const response = await api.post('/movimentacoes', formData);
      console.log('Resposta da movimentação:', response.data);
      
      setSuccess('Movimentação registrada com sucesso!');
      setFormData({
        produtoId: 0,
        tipo: 'entrada',
        quantidade: 0,
        motivo: '',
      });
      await carregarProdutos();
      onSuccess();
    } catch (error: any) {
      console.error('Erro detalhado ao registrar movimentação:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        config: {
          url: error.config?.url,
          method: error.config?.method,
          data: error.config?.data
        }
      });
      
      let errorMessage = 'Erro ao registrar movimentação';
      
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
    <Paper sx={{ p: 3, mt: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6">
          Nova Movimentação
        </Typography>
        <IconButton onClick={carregarProdutos} disabled={loading}>
          {loading ? <CircularProgress size={24} /> : <RefreshIcon />}
        </IconButton>
      </Box>
      
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}

          <FormControl fullWidth>
            <InputLabel>Produto</InputLabel>
            <Select
              name="produtoId"
              value={formData.produtoId.toString()}
              onChange={handleChange}
              required
            >
              <MenuItem value="0">Selecione um produto</MenuItem>
              {produtos.map((produto) => (
                <MenuItem key={produto.id} value={produto.id.toString()}>
                  {produto.nome} (Estoque: {produto.quantidade})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Tipo</InputLabel>
            <Select
              name="tipo"
              value={formData.tipo}
              onChange={handleChange}
              required
            >
              <MenuItem value="entrada">Entrada</MenuItem>
              <MenuItem value="saida">Saída</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="Quantidade"
            name="quantidade"
            type="number"
            value={formData.quantidade}
            onChange={handleChange}
            required
            inputProps={{ min: 1 }}
          />

          <TextField
            fullWidth
            label="Motivo"
            name="motivo"
            value={formData.motivo}
            onChange={handleChange}
            multiline
            rows={2}
          />

          <Box>
            <Button type="submit" variant="contained" color="primary">
              Registrar Movimentação
            </Button>
          </Box>
        </Stack>
      </form>
    </Paper>
  );
}; 