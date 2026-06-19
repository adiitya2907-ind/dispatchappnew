import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Chip } from
'@mui/material';
import { PageHeader } from '../components/PageHeader';
import { useLocation } from 'react-router-dom';
export const Placeholder: React.FC = () => {
  const location = useLocation();
  const path = location.pathname.replace('/', '');
  const title = path.charAt(0).toUpperCase() + path.slice(1);
  return (
    <Box>
      <PageHeader
        title={title}
        breadcrumbs={[
        {
          label: 'Home'
        },
        {
          label: title
        }]
        }
        action={<Button variant="contained">Add New</Button>} />
      

      <Card>
        <CardContent>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              mb: 3
            }}>
            
            <Typography variant="subtitle1">Manage {title}</Typography>
            <Box
              sx={{
                display: 'flex',
                gap: 1
              }}>
              
              <Button variant="outlined" size="small">
                Filter
              </Button>
              <Button variant="outlined" size="small">
                Export
              </Button>
            </Box>
          </Box>

          <TableContainer component={Paper} variant="outlined">
            <Table size="small">
              <TableHead>
                <TableRow
                  sx={{
                    bgcolor: '#F8FAFC'
                  }}>
                  
                  <TableCell>ID</TableCell>
                  <TableCell>Name / Reference</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[1, 2, 3, 4, 5].map((row) =>
                <TableRow key={row} hover>
                    <TableCell
                    sx={{
                      fontFamily: 'JetBrains Mono',
                      fontSize: '13px'
                    }}>
                    
                      REF-2025-00{row}
                    </TableCell>
                    <TableCell>Sample Data Record {row}</TableCell>
                    <TableCell>Oct 1{row}, 2025</TableCell>
                    <TableCell>
                      <Chip
                      label="Active"
                      size="small"
                      color="success"
                      variant="outlined" />
                    
                    </TableCell>
                    <TableCell align="right">
                      <Button size="small">Edit</Button>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              mt: 2
            }}>
            
            <Typography variant="caption" color="text.secondary">
              Showing 1-5 of 42 records
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>);

};