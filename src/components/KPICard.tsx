import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  color?: string;
}
export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  color = '#2563EB'
}) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}>
      
      <CardContent
        sx={{
          flexGrow: 1,
          p: 3
        }}>
        
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            mb: 2
          }}>
          
          <Typography variant="body2" color="text.secondary" fontWeight={500}>
            {title}
          </Typography>
          {icon &&
          <Box
            sx={{
              color: color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              p: 1,
              borderRadius: 1,
              backgroundColor: `${color}15`
            }}>
            
              {icon}
            </Box>
          }
        </Box>
        <Typography
          variant="h4"
          component="div"
          fontWeight={700}
          sx={{
            mb: 1,
            color: '#111827'
          }}>
          
          {value}
        </Typography>
        {(subtitle || trend) &&
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}>
          
            {trend &&
          <Typography
            variant="caption"
            sx={{
              fontWeight: 600,
              color: trend.isPositive ? '#10B981' : '#EF4444',
              display: 'flex',
              alignItems: 'center'
            }}>
            
                {trend.isPositive ? '↑' : '↓'} {trend.value}
              </Typography>
          }
            {subtitle &&
          <Typography variant="caption" color="text.secondary">
                {subtitle}
              </Typography>
          }
          </Box>
        }
      </CardContent>
    </Card>);

};