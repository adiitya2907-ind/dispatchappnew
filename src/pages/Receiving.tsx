import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  Divider,
  Alert } from
'@mui/material';
import {
  Search,
  QrCodeScanner,
  CheckCircle,
  Warning } from
'@mui/icons-material';
import { PageHeader } from '../components/PageHeader';
import { toast } from 'sonner';
export const Receiving: React.FC = () => {
  const [search, setSearch] = useState('');
  const [shipmentLoaded, setShipmentLoaded] = useState(false);
  const [items, setItems] = useState([
  {
    id: 1,
    code: 'IT-LAP-01',
    name: 'ThinkPad T14 Gen 3',
    expected: 50,
    received: 50,
    condition: 'Good'
  },
  {
    id: 2,
    code: 'PR-MOU-01',
    name: 'Logitech B100 Mouse',
    expected: 100,
    received: 98,
    condition: 'Missing'
  },
  {
    id: 3,
    code: 'CN-TON-01',
    name: 'HP 88A Toner',
    expected: 20,
    received: 20,
    condition: 'Damaged'
  }]
  );
  const handleSearch = () => {
    if (!search) return;
    setShipmentLoaded(true);
  };
  const handleConditionChange = (id: number, condition: string) => {
    setItems(
      items.map((i) =>
      i.id === id ?
      {
        ...i,
        condition
      } :
      i
      )
    );
  };
  const handleReceivedChange = (id: number, received: number) => {
    setItems(
      items.map((i) =>
      i.id === id ?
      {
        ...i,
        received
      } :
      i
      )
    );
  };
  const handleSubmit = () => {
    const hasDiscrepancy = items.some(
      (i) => i.expected !== i.received || i.condition !== 'Good'
    );
    if (hasDiscrepancy) {
      toast.warning('Discrepancy report auto-generated. Receipt confirmed.');
    } else {
      toast.success('Shipment received successfully. Inventory updated.');
    }
    setTimeout(() => {
      setShipmentLoaded(false);
      setSearch('');
    }, 2000);
  };
  return (
    <Box>
      <PageHeader
        title="Shipment Receiving"
        breadcrumbs={[
        {
          label: 'Home'
        },
        {
          label: 'Receiving'
        }]
        } />
      

      {!shipmentLoaded ?
      <Card
        sx={{
          maxWidth: 600,
          mx: 'auto',
          mt: 8,
          textAlign: 'center',
          p: 4
        }}>
        
          <QrCodeScanner
          sx={{
            fontSize: 64,
            color: 'text.secondary',
            mb: 2
          }} />
        
          <Typography variant="h6" mb={1}>
            Scan or Enter Shipment
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={4}>
            Scan the QR code on the package or enter the Shipment No / Dispatch
            ID manually.
          </Typography>

          <Box
          sx={{
            display: 'flex',
            gap: 2
          }}>
          
            <TextField
            fullWidth
            placeholder="e.g., SHP-2025-00102"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment:
              <InputAdornment position="start">
                    <Search />
                  </InputAdornment>

            }} />
          
            <Button
            variant="contained"
            onClick={handleSearch}
            disabled={!search}>
            
              Find
            </Button>
          </Box>
        </Card> :

      <Box>
          <Card
          sx={{
            mb: 4
          }}>
          
            <CardContent>
              <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 3
              }}>
              
                <Box>
                  <Typography
                  variant="h6"
                  sx={{
                    fontFamily: 'JetBrains Mono'
                  }}>
                  
                    {search.toUpperCase()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    From: Mumbai State Hub • Vehicle: MH-01-AB-1234
                  </Typography>
                </Box>
                <Button
                variant="outlined"
                size="small"
                onClick={() => setShipmentLoaded(false)}>
                
                  Cancel
                </Button>
              </Box>

              <Alert
              severity="info"
              sx={{
                mb: 3
              }}>
              
                Verify quantities and condition. Any discrepancies will
                automatically generate a report.
              </Alert>

              <TableContainer component={Paper} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow
                    sx={{
                      bgcolor: '#F8FAFC'
                    }}>
                    
                      <TableCell>Item Code</TableCell>
                      <TableCell>Item Name</TableCell>
                      <TableCell align="center">Expected</TableCell>
                      <TableCell align="center" width={120}>
                        Received
                      </TableCell>
                      <TableCell width={180}>Condition</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {items.map((item) =>
                  <TableRow
                    key={item.id}
                    sx={{
                      bgcolor:
                      item.expected !== item.received ||
                      item.condition !== 'Good' ?
                      '#FEF2F2' :
                      'inherit'
                    }}>
                    
                        <TableCell
                      sx={{
                        fontFamily: 'JetBrains Mono',
                        fontSize: '13px'
                      }}>
                      
                          {item.code}
                        </TableCell>
                        <TableCell>{item.name}</TableCell>
                        <TableCell
                      align="center"
                      sx={{
                        fontWeight: 600
                      }}>
                      
                          {item.expected}
                        </TableCell>
                        <TableCell align="center">
                          <TextField
                        size="small"
                        type="number"
                        value={item.received}
                        onChange={(e) =>
                        handleReceivedChange(
                          item.id,
                          parseInt(e.target.value) || 0
                        )
                        }
                        inputProps={{
                          min: 0,
                          max: item.expected,
                          style: {
                            textAlign: 'center'
                          }
                        }} />
                      
                        </TableCell>
                        <TableCell>
                          <Select
                        size="small"
                        fullWidth
                        value={item.condition}
                        onChange={(e) =>
                        handleConditionChange(item.id, e.target.value)
                        }
                        color={
                        item.condition === 'Good' ? 'success' : 'error'
                        }>
                        
                            <MenuItem value="Good">Good</MenuItem>
                            <MenuItem value="Damaged">Damaged</MenuItem>
                            <MenuItem value="Missing">Missing</MenuItem>
                          </Select>
                        </TableCell>
                      </TableRow>
                  )}
                  </TableBody>
                </Table>
              </TableContainer>

              <Divider
              sx={{
                my: 3
              }} />
            

              <Box
              sx={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 2
              }}>
              
                <Button variant="outlined" color="error">
                  Reject Full Shipment
                </Button>
                <Button
                variant="contained"
                color="primary"
                onClick={handleSubmit}>
                
                  Confirm Receipt
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Box>
      }
    </Box>);

};