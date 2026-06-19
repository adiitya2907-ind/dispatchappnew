import React from 'react';
import { Box, Typography, Tooltip } from '@mui/material';
// A simplified SVG representation of India for the prototype.
// In a real app, this would be a detailed GeoJSON rendered with D3 or a mapping library.
export const IndiaMap: React.FC = () => {
  const states = [
  {
    id: 'UP',
    name: 'Uttar Pradesh',
    d: 'M 150 100 L 200 120 L 180 180 L 120 150 Z',
    volume: 80,
    wh: 'Lucknow State Hub',
    active: 124
  },
  {
    id: 'MH',
    name: 'Maharashtra',
    d: 'M 80 200 L 140 180 L 160 240 L 90 260 Z',
    volume: 60,
    wh: 'Mumbai State Hub',
    active: 85
  },
  {
    id: 'KA',
    name: 'Karnataka',
    d: 'M 100 260 L 150 250 L 140 320 L 110 300 Z',
    volume: 40,
    wh: 'Bengaluru State Hub',
    active: 42
  },
  {
    id: 'DL',
    name: 'Delhi',
    d: 'M 140 80 L 150 85 L 145 95 L 135 90 Z',
    volume: 100,
    wh: 'Delhi National Hub',
    active: 210
  },
  {
    id: 'GJ',
    name: 'Gujarat',
    d: 'M 40 150 L 90 140 L 100 190 L 50 200 Z',
    volume: 50,
    wh: 'Ahmedabad State Hub',
    active: 65
  },
  {
    id: 'TN',
    name: 'Tamil Nadu',
    d: 'M 140 320 L 170 300 L 160 360 L 130 350 Z',
    volume: 30,
    wh: 'Chennai State Hub',
    active: 38
  }];

  const getColor = (volume: number) => {
    if (volume > 80) return '#1E3A8A'; // Dark blue
    if (volume > 50) return '#2563EB'; // Primary blue
    if (volume > 30) return '#60A5FA'; // Light blue
    return '#BFDBFE'; // Very light blue
  };
  return (
    <Box
      sx={{
        width: '100%',
        height: 400,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        bgcolor: '#F8FAFC',
        borderRadius: 1,
        border: '1px solid #E2E8F0'
      }}>
      
      <svg
        viewBox="0 0 300 400"
        style={{
          width: '100%',
          height: '100%'
        }}>
        
        {/* Simplified outline of India */}
        <path
          d="M 100 20 L 160 40 L 200 100 L 280 150 L 250 250 L 160 380 L 100 320 L 40 200 L 20 120 Z"
          fill="#F1F5F9"
          stroke="#CBD5E1"
          strokeWidth="2" />
        

        {states.map((state) =>
        <Tooltip
          key={state.id}
          title={
          <Box
            sx={{
              p: 1
            }}>
            
                <Typography variant="subtitle2" fontWeight={600}>
                  {state.name}
                </Typography>
                <Typography variant="body2">{state.wh}</Typography>
                <Typography
              variant="body2"
              sx={{
                mt: 1
              }}>
              
                  Active Shipments: <strong>{state.active}</strong>
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Last Activity: Just now
                </Typography>
              </Box>
          }
          arrow
          placement="top">
          
            <path
            d={state.d}
            fill={getColor(state.volume)}
            stroke="#FFFFFF"
            strokeWidth="1"
            style={{
              cursor: 'pointer',
              transition: 'fill 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.fill = '#F59E0B'}
            onMouseLeave={(e) =>
            e.currentTarget.style.fill = getColor(state.volume)
            } />
          
          </Tooltip>
        )}
      </svg>
      <Box
        sx={{
          position: 'absolute',
          bottom: 16,
          right: 16,
          bgcolor: 'white',
          p: 1.5,
          borderRadius: 1,
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
        
        <Typography variant="caption" fontWeight={600} display="block" mb={1}>
          Dispatch Volume
        </Typography>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}>
          
          <Box
            sx={{
              width: 12,
              height: 12,
              bgcolor: '#BFDBFE',
              borderRadius: '2px'
            }} />
          {' '}
          <Typography variant="caption">Low</Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            mt: 0.5
          }}>
          
          <Box
            sx={{
              width: 12,
              height: 12,
              bgcolor: '#1E3A8A',
              borderRadius: '2px'
            }} />
          {' '}
          <Typography variant="caption">High</Typography>
        </Box>
      </Box>
    </Box>);

};