// Nova página: Dúvidas Frequentes (FAQ)
import React from 'react';
import { Container, Typography, Paper, Accordion, AccordionSummary, AccordionDetails, Button, Box } from '@mui/material';
import { ChevronDown } from 'lucide-react';
import TopBar from '../components/Topbar';
import Footer from '../components/Footer';

const faqs = [
  { q: 'As vacinas são seguras?', a: 'Sim. Vacinas aprovadas passam por estudos rigorosos de segurança e eficácia antes de serem disponibilizadas.' },
  { q: 'Quais são os efeitos colaterais comuns?', a: 'Efeitos leves como dor no local da aplicação, febre baixa e cansaço são comuns e temporários.' },
  { q: 'Posso tomar duas vacinas ao mesmo tempo?', a: 'Algumas vacinas podem ser tomadas simultaneamente; consulte o profissional de saúde para orientação específica.' },
  { q: 'Preciso levar cartão de vacinação?', a: 'Sim. Leve sempre seu cartão ou documento que comprove histórico vacinal para registro.' }
];

export default function FaqPage() {
  return (
    <div>
      <TopBar />
      <Container sx={{ mt: 4, mb: 4 }}>
        <Paper sx={{ p: 4, borderRadius: 2 }} elevation={3}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            Dúvidas Frequentes
          </Typography>
          <Typography variant="body1" paragraph>
            Aqui estão respostas para as perguntas mais comuns sobre vacinas. Se não encontrar sua dúvida, entre em contato conosco.
          </Typography>
          {faqs.map((item, idx) => (
            <Accordion key={idx} defaultExpanded={idx === 0}>
              <AccordionSummary expandIcon={<ChevronDown />}>
                <Typography sx={{ fontWeight: 'bold' }}>{item.q}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography>{item.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
          <Box sx={{ mt: 2 }}>
            <Button variant="outlined" href="/">Voltar à Home</Button>
          </Box>
        </Paper>
      </Container>
      <Footer />
    </div>
  );
}
