"use client";

import React from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Paper, Box } from '@mui/material';
import Grid from '@mui/material/Grid';
import TopBar from './components/Topbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import { Shield, Calendar, FileText } from 'lucide-react';

export default function Home() {
  return (
    <div>
      <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            VacinaFácil
          </Typography>
          <Button color="inherit">Login</Button>
        </Toolbar>
      </AppBar>

      <TopBar />

      {/* Hero Section */}
      <Container sx={{ mt: 4, textAlign: 'center' }}>
        <Grid container spacing={4} alignItems="center">
          <Grid size={{xs:12, md:6}}>
            <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold' }}>
              Sua Saúde em <span style={{ color: '#00897b' }}>Primeiro Lugar</span>
            </Typography>
            <Typography variant="h6" color="textSecondary" paragraph>
              Gerencie suas vacinas de forma simples e segura. Agende, acompanhe e mantenha seu cartão de vacinação sempre atualizado.
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Button variant="contained" color="primary" href="/agendamento" sx={{ mr: 2 }}>
                Agendar Vacina
              </Button>
              <Button variant="contained" color="secondary" href="/calendario" sx={{ mr: 2 }}>
                Calendário Vacinal
              </Button>
              <Button variant="outlined" color="primary" href="/faq">
                Dúvidas Frequentes
              </Button>
            </Box>
          </Grid>
          <Grid size={{xs:12, md:6}}>
            <Paper elevation={3} sx={{ p: 2, borderRadius: '16px' }}>
              <img
                src="https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=600&h=400&fit=crop"
                alt="Vacinação"
                style={{ width: '100%', borderRadius: '16px' }}
              />
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Features Section */}
      <Container sx={{ py: 6, backgroundColor: '#f5f5f5', borderRadius: '8px', mt: 4 }}>
        <Typography variant="h4" align="center" gutterBottom sx={{ fontWeight: 'bold' }}>
          Por que escolher o VacinaFácil?
        </Typography>
        <Typography variant="subtitle1" align="center" color="textSecondary" paragraph>
          Tecnologia e cuidado para você e sua família
        </Typography>
        <Grid container spacing={4}>
          {[{
            icon: <Calendar style={{ color: '#1976d2', fontSize: '2rem' }} />, title: 'Agendamento Fácil', description: 'Agende sua vacina em poucos cliques. Escolha o melhor horário e local para você.'
          }, {
            icon: <FileText style={{ color: '#1976d2', fontSize: '2rem' }} />, title: 'Carteira Digital', description: 'Tenha seu histórico de vacinação sempre acessível em seu celular ou computador.'
          }, {
            icon: <Shield style={{ color: '#1976d2', fontSize: '2rem' }} />, title: 'Segurança Total', description: 'Seus dados protegidos com criptografia e conformidade com a LGPD.'
          }].map((feature, index) => (
            <Grid size={{xs:12, md:4}} key={index}>
              <Paper elevation={3} sx={{ p: 4, textAlign: 'center', borderRadius: '16px' }}>
                <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {feature.description}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Footer */}
      <Footer />
    </div>
  );
}