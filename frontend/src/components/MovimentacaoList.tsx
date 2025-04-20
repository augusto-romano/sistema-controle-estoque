import React, { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  IconButton,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Refresh as RefreshIcon } from '@mui/icons-material';
import api from '../services/api';

interface Movimentacao {
  id: number;
  tipo: string;
  quantidade: number;
  motivo: string;
  data: string;
  produto: {
    id: number;
    nome: string;
  };
}

export const MovimentacaoList: React.FC = () => {
  const [movimentacoes, setMovimentacoes] = useState<Movimentacao[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const carregarMovimentacoes = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get('/movimentacoes');
      setMovimentacoes(response.data);
    } catch (error: any) {
      console.error('Erro ao carregar movimentações:', error);
      setError('Erro ao carregar histórico de movimentações');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarMovimentacoes();
  }, []);

  const formatarData = (data: string) => {
    try {
      return new Date(data).toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      console.error('Erro ao formatar data:', error);
      return 'Data inválida';
    }
  };

  return (
    <Paper sx={{ mt: 4, p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">
          Histórico de Movimentações
        </Typography>
        <IconButton onClick={carregarMovimentacoes} disabled={loading}>
          {loading ? <CircularProgress size={24} /> : <RefreshIcon />}
        </IconButton>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Data/Hora</TableCell>
              <TableCell>Produto</TableCell>
              <TableCell>Tipo</TableCell>
              <TableCell>Quantidade</TableCell>
              <TableCell>Motivo</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {movimentacoes.map((movimentacao) => (
              <TableRow key={movimentacao.id}>
                <TableCell>{formatarData(movimentacao.data)}</TableCell>
                <TableCell>{movimentacao.produto.nome}</TableCell>
                <TableCell>
                  <Box
                    component="span"
                    sx={{
                      color: movimentacao.tipo === 'entrada' ? 'success.main' : 'error.main',
                      fontWeight: 'bold'
                    }}
                  >
                    {movimentacao.tipo === 'entrada' ? 'Entrada' : 'Saída'}
                  </Box>
                </TableCell>
                <TableCell>{movimentacao.quantidade}</TableCell>
                <TableCell>{movimentacao.motivo || '-'}</TableCell>
              </TableRow>
            ))}
            {movimentacoes.length === 0 && !loading && (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  Nenhuma movimentação registrada
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}; 