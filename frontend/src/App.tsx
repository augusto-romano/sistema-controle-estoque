import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Container, Box, AppBar, Toolbar, Typography } from '@mui/material';
import { ProdutoList } from './components/ProdutoList';
import { MovimentacaoForm } from './components/MovimentacaoForm';
import { MovimentacaoList } from './components/MovimentacaoList';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const [updateTrigger, setUpdateTrigger] = useState(0);

  const handleMovimentacaoSuccess = () => {
    // Força uma atualização da lista de produtos e do histórico
    setUpdateTrigger(prev => prev + 1);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Sistema de Controle de Estoque
            </Typography>
          </Toolbar>
        </AppBar>
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <Box sx={{ mb: 4 }}>
            <MovimentacaoForm onSuccess={handleMovimentacaoSuccess} />
          </Box>
          <ProdutoList key={`produtos-${updateTrigger}`} />
          <MovimentacaoList key={`movimentacoes-${updateTrigger}`} />
        </Container>
      </Router>
    </ThemeProvider>
  );
}

export default App;
