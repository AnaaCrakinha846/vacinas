// Nova página: Agendamento de Doses
import React from 'react';
import { Container, Typography, Paper, Box, TextField, Button } from '@mui/material';
import TopBar from '../components/Topbar';
import Footer from '../components/Footer';

export default function AgendamentoPage() {
  return (
    <div>
      <TopBar />
      <Container sx={{ mt: 4, mb: 4 }}>
        <Paper sx={{ p: 4, borderRadius: 2 }} elevation={3}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            Agendamento de Doses
          </Typography>
          <Typography variant="body1" paragraph>
            Use este formulário para agendar sua vacinação. Escolha a data e o tipo de vacina desejada.
          </Typography>
          <Box component="form" noValidate autoComplete="off">
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Box sx={{ width: { xs: '100%', md: '50%' } }}>
                <TextField fullWidth label="Nome completo" />
              </Box>
              <Box sx={{ width: { xs: '100%', md: '50%' } }}>
                <TextField fullWidth label="CPF" />
              </Box>
              <Box sx={{ width: { xs: '100%', md: '50%' } }}>
                <TextField fullWidth label="Vacina (ex: COVID-19, Influenza)" />
              </Box>
              <Box sx={{ width: { xs: '100%', md: '50%' } }}>
                <TextField fullWidth type="date" label="Data" InputLabelProps={{ shrink: true }} />
              </Box>
              <Box sx={{ width: '100%', mt: 1 }}>
                <Button variant="contained" color="primary" sx={{ mr: 2 }}>
                  Agendar
                </Button>
                <Button variant="outlined" href="/">
                  Voltar à Home
                </Button>
              </Box>
            </Box>
          </Box>
        </Paper>
      </Container>
      <Footer />
    </div>
  );
}
