import React from 'react';
import { Box, Typography, Breadcrumbs, Link } from '@mui/material';
import { NavigateNext } from '@mui/icons-material';
interface PageHeaderProps {
  title: string;
  breadcrumbs: {
    label: string;
    href?: string;
  }[];
  action?: React.ReactNode;
}
export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  breadcrumbs,
  action
}) => {
  return (
    <Box
      sx={{
        mb: 4,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
      }}>
      
      <Box>
        <Breadcrumbs
          separator={<NavigateNext fontSize="small" />}
          aria-label="breadcrumb"
          sx={{
            mb: 1
          }}>
          
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return isLast ?
            <Typography
              key={index}
              color="text.primary"
              variant="body2"
              fontWeight={500}>
              
                {crumb.label}
              </Typography> :

            <Link
              key={index}
              underline="hover"
              color="text.secondary"
              href={crumb.href}
              variant="body2">
              
                {crumb.label}
              </Link>;

          })}
        </Breadcrumbs>
        <Typography variant="h4" component="h1" color="text.primary">
          {title}
        </Typography>
      </Box>
      {action && <Box>{action}</Box>}
    </Box>);

};