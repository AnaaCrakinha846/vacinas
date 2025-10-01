// Nova página: Calendário Vacinal
import React from 'react';
import { Container, Typography, Paper, List, ListItem, ListItemText, Button, Box } from '@mui/material';
import TopBar from '../components/Topbar';
import Footer from '../components/Footer';

export default function CalendarioPage() {
  const schedule = [
    { age: '0-2 meses', vaccines: 'BCG, Hepatite B' },
    { age: '2 meses', vaccines: 'Pentavalente, Poliomielite, Rotavírus' },
    { age: '6 meses', vaccines: 'Influenza, Hepatite B (reforço)' },
    { age: '12 meses', vaccines: 'Tríplice Viral (MMR), Varicela' },
    { age: 'Adolescentes', vaccines: 'HPV, Tdap' }
  ];

  return (
    <div>
      <TopBar />
      <Container sx={{ mt: 4, mb: 4 }}>
        <Paper sx={{ p: 4, borderRadius: 2 }} elevation={3}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            Calendário Vacinal
          </Typography>
          <Typography variant="body1" paragraph>
            Veja abaixo as vacinas recomendadas por faixa etária. Consulte sempre seu profissional de saúde para orientações específicas.
          </Typography>
          <List>
            {schedule.map((item, idx) => (
              <ListItem key={idx} divider>
                <ListItemText primary={item.age} secondary={item.vaccines} />
              </ListItem>
            ))}
          </List>
          <Box sx={{ mt: 2 }}>
            <Button variant="outlined" href="/" sx={{ mr: 2 }}>Voltar à Home</Button>
          </Box>
        </Paper>
      </Container>
      <Footer />
    </div>
  );
}
