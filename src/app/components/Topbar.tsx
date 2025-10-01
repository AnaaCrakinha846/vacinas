import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Box, Typography } from '@mui/material';

const TopBar = () => {
  return (
    <Box sx={{ backgroundColor: '#f1f5f9', py: 1, px: 2 }}>
      <Box sx={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 3, alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Phone size={16} />
          <Typography variant="body2">(11) 4000-0000</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Mail size={16} />
          <Typography variant="body2">contato@vacinafacil.com</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <MapPin size={16} />
          <Typography variant="body2">Unidade Central</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default TopBar;