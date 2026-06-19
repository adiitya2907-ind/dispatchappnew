import React, { Fragment } from 'react';
import { Box, Typography } from '@mui/material';
import {
  CheckCircle,
  LocalShipping,
  Inventory,
  Assignment,
  DoneAll,
  Archive } from
'@mui/icons-material';
const STAGES = [
{
  id: 'Created',
  label: 'Created',
  icon: Assignment,
  color: '#94A3B8'
},
{
  id: 'Packed',
  label: 'Packed',
  icon: Inventory,
  color: '#3B82F6'
},
{
  id: 'Dispatched',
  label: 'Dispatched',
  icon: LocalShipping,
  color: '#6366F1'
},
{
  id: 'In Transit',
  label: 'In Transit',
  icon: LocalShipping,
  color: '#F59E0B'
},
{
  id: 'Received',
  label: 'Received',
  icon: CheckCircle,
  color: '#10B981'
},
{
  id: 'Closed',
  label: 'Closed',
  icon: Archive,
  color: '#64748B'
}];

interface StatusRibbonProps {
  currentStatus: string;
}
export const StatusRibbon: React.FC<StatusRibbonProps> = ({
  currentStatus
}) => {
  const currentIndex = STAGES.findIndex((s) => s.id === currentStatus);
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        py: 3,
        overflowX: 'auto'
      }}>
      
      {STAGES.map((stage, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isPending = index > currentIndex;
        const Icon = stage.icon;
        const color = isCompleted || isCurrent ? stage.color : '#E2E8F0';
        const textColor = isCurrent ?
        '#111827' :
        isCompleted ?
        '#475569' :
        '#94A3B8';
        return (
          <Fragment key={stage.id}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minWidth: 80,
                position: 'relative'
              }}>
              
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  backgroundColor: isCurrent ?
                  `${color}20` :
                  isCompleted ?
                  color :
                  '#F8FAFC',
                  border: `2px solid ${isCurrent || isCompleted ? color : '#E2E8F0'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 1,
                  color: isCompleted ? '#FFFFFF' : color,
                  boxShadow: isCurrent ? `0 0 0 4px ${color}20` : 'none',
                  transition: 'all 0.3s ease',
                  ...(isCurrent && {
                    animation: 'pulse 2s infinite',
                    '@keyframes pulse': {
                      '0%': {
                        boxShadow: `0 0 0 0 ${color}40`
                      },
                      '70%': {
                        boxShadow: `0 0 0 10px ${color}00`
                      },
                      '100%': {
                        boxShadow: `0 0 0 0 ${color}00`
                      }
                    }
                  })
                }}>
                
                <Icon fontSize="small" />
              </Box>
              <Typography
                variant="caption"
                sx={{
                  fontWeight: isCurrent ? 600 : 500,
                  color: textColor,
                  textAlign: 'center'
                }}>
                
                {stage.label}
              </Typography>
            </Box>
            {index < STAGES.length - 1 &&
            <Box
              sx={{
                flex: 1,
                height: 3,
                backgroundColor: isCompleted ? color : '#E2E8F0',
                mx: 1,
                mt: -3,
                borderRadius: 2,
                minWidth: 40
              }} />

            }
          </Fragment>);

      })}
    </Box>);

};