import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stepper,
  Step,
  StepLabel,
  Button,
  Grid,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
  Divider } from
'@mui/material';
import { PageHeader } from '../components/PageHeader';
import { warehouses, items } from '../data/mockData';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
const steps = [
'Source',
'Destination',
'Material',
'Quantity',
'Transport',
'Review'];

export const DispatchWizard: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [sourceWh, setSourceWh] = useState('');
  const [destWh, setDestWh] = useState('');
  const [selectedItems, setSelectedItems] = useState<
    {
      id: string;
      qty: number;
    }[]>(
    []);
  const [vehicleNo, setVehicleNo] = useState('');
  const [driverName, setDriverName] = useState('');
  const navigate = useNavigate();
  const handleNext = () => {
    if (activeStep === 4) {
      // Validate vehicle format UP-32-AB-1234
      const vehicleRegex = /^[A-Z]{2}-\d{2}-[A-Z]{1,2}-\d{4}$/;
      if (!vehicleRegex.test(vehicleNo)) {
        toast.error('Invalid Vehicle Number format (e.g., UP-32-AB-1234)');
        return;
      }
    }
    setActiveStep((prev) => prev + 1);
  };
  const handleBack = () => setActiveStep((prev) => prev - 1);
  const handleSubmit = () => {
    toast.success('Dispatch created successfully! ID: DSP-2025-00107');
    setTimeout(() => navigate('/tracking'), 1500);
  };
  const toggleItem = (id: string) => {
    if (selectedItems.find((i) => i.id === id)) {
      setSelectedItems(selectedItems.filter((i) => i.id !== id));
    } else {
      setSelectedItems([
      ...selectedItems,
      {
        id,
        qty: 1
      }]
      );
    }
  };
  const updateQty = (id: string, qty: number) => {
    setSelectedItems(
      selectedItems.map((i) =>
      i.id === id ?
      {
        ...i,
        qty
      } :
      i
      )
    );
  };
  return (
    <Box>
      <PageHeader
        title="Create Dispatch"
        breadcrumbs={[
        {
          label: 'Home'
        },
        {
          label: 'Dispatch'
        },
        {
          label: 'Create'
        }]
        } />
      

      <Card
        sx={{
          mb: 4
        }}>
        
        <CardContent
          sx={{
            p: 4
          }}>
          
          <Stepper
            activeStep={activeStep}
            alternativeLabel
            sx={{
              mb: 6
            }}>
            
            {steps.map((label) =>
            <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            )}
          </Stepper>

          <Box
            sx={{
              minHeight: 300
            }}>
            
            {/* Step 1: Source */}
            {activeStep === 0 &&
            <Box maxWidth={600} mx="auto">
                <Typography variant="h6" mb={3}>
                  Select Source Warehouse
                </Typography>
                <FormControl
                fullWidth
                sx={{
                  mb: 3
                }}>
                
                  <InputLabel>Source Warehouse</InputLabel>
                  <Select
                  value={sourceWh}
                  label="Source Warehouse"
                  onChange={(e) => setSourceWh(e.target.value)}>
                  
                    {warehouses.map((w) =>
                  <MenuItem key={w.id} value={w.id}>
                        {w.name} ({w.type})
                      </MenuItem>
                  )}
                  </Select>
                </FormControl>
                {sourceWh &&
              <Alert
                severity="info"
                sx={{
                  mt: 2
                }}>
                
                    Available Stock:{' '}
                    {warehouses.
                find((w) => w.id === sourceWh)?.
                capacity.toLocaleString()}{' '}
                    units
                  </Alert>
              }
              </Box>
            }

            {/* Step 2: Destination */}
            {activeStep === 1 &&
            <Box maxWidth={600} mx="auto">
                <Typography variant="h6" mb={3}>
                  Select Destination Warehouse
                </Typography>
                <FormControl
                fullWidth
                sx={{
                  mb: 3
                }}>
                
                  <InputLabel>Destination Warehouse</InputLabel>
                  <Select
                  value={destWh}
                  label="Destination Warehouse"
                  onChange={(e) => setDestWh(e.target.value)}>
                  
                    {warehouses.
                  filter((w) => w.id !== sourceWh).
                  map((w) =>
                  <MenuItem key={w.id} value={w.id}>
                          {w.name} ({w.type})
                        </MenuItem>
                  )}
                  </Select>
                </FormControl>
                {destWh &&
              <Alert
                severity="success"
                sx={{
                  mt: 2
                }}>
                
                    Route Valid. Estimated Distance: 450 km
                  </Alert>
              }
              </Box>
            }

            {/* Step 3: Material */}
            {activeStep === 2 &&
            <Box>
                <Typography variant="h6" mb={3}>
                  Select Material to Dispatch
                </Typography>
                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow
                      sx={{
                        bgcolor: '#F8FAFC'
                      }}>
                      
                        <TableCell>Select</TableCell>
                        <TableCell>Item Code</TableCell>
                        <TableCell>Item Name</TableCell>
                        <TableCell align="right">Available Stock</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {items.map((item) =>
                    <TableRow key={item.id} hover>
                          <TableCell>
                            <input
                          type="checkbox"
                          checked={
                          !!selectedItems.find((i) => i.id === item.id)
                          }
                          onChange={() => toggleItem(item.id)} />
                        
                          </TableCell>
                          <TableCell
                        sx={{
                          fontFamily: 'JetBrains Mono',
                          fontSize: '13px'
                        }}>
                        
                            {item.code}
                          </TableCell>
                          <TableCell>{item.name}</TableCell>
                          <TableCell align="right">{item.stock}</TableCell>
                        </TableRow>
                    )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            }

            {/* Step 4: Quantity */}
            {activeStep === 3 &&
            <Box>
                <Typography variant="h6" mb={3}>
                  Confirm Quantities
                </Typography>
                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow
                      sx={{
                        bgcolor: '#F8FAFC'
                      }}>
                      
                        <TableCell>Item Name</TableCell>
                        <TableCell align="right">Available</TableCell>
                        <TableCell align="right" width={150}>
                          Dispatch Qty
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {selectedItems.map((sel) => {
                      const item = items.find((i) => i.id === sel.id)!;
                      const isExceeded = sel.qty > item.stock;
                      return (
                        <TableRow key={sel.id}>
                            <TableCell>{item.name}</TableCell>
                            <TableCell align="right">{item.stock}</TableCell>
                            <TableCell align="right">
                              <TextField
                              size="small"
                              type="number"
                              value={sel.qty}
                              onChange={(e) =>
                              updateQty(
                                sel.id,
                                parseInt(e.target.value) || 0
                              )
                              }
                              error={isExceeded}
                              inputProps={{
                                min: 1
                              }} />
                            
                              {isExceeded &&
                            <Typography
                              variant="caption"
                              color="error"
                              display="block">
                              
                                  Exceeds stock
                                </Typography>
                            }
                            </TableCell>
                          </TableRow>);

                    })}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            }

            {/* Step 5: Transport */}
            {activeStep === 4 &&
            <Box maxWidth={600} mx="auto">
                <Typography variant="h6" mb={3}>
                  Transport Details
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField
                    fullWidth
                    label="Vehicle Number"
                    placeholder="UP-32-AB-1234"
                    value={vehicleNo}
                    onChange={(e) =>
                    setVehicleNo(e.target.value.toUpperCase())
                    }
                    helperText="Format: UP-32-AB-1234" />
                  
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                    fullWidth
                    label="Driver Name"
                    value={driverName}
                    onChange={(e) => setDriverName(e.target.value)} />
                  
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Driver Mobile" />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField fullWidth label="Transport Agency" />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                    fullWidth
                    type="date"
                    label="Expected Delivery Date"
                    InputLabelProps={{
                      shrink: true
                    }} />
                  
                  </Grid>
                </Grid>
              </Box>
            }

            {/* Step 6: Review */}
            {activeStep === 5 &&
            <Box>
                <Typography variant="h6" mb={3}>
                  Review & Submit
                </Typography>
                <Grid container spacing={4}>
                  <Grid item xs={12} md={6}>
                    <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    gutterBottom>
                    
                      Route Details
                    </Typography>
                    <Paper
                    variant="outlined"
                    sx={{
                      p: 2,
                      mb: 3
                    }}>
                    
                      <Typography variant="body2">
                        <strong>From:</strong>{' '}
                        {warehouses.find((w) => w.id === sourceWh)?.name}
                      </Typography>
                      <Typography
                      variant="body2"
                      sx={{
                        mt: 1
                      }}>
                      
                        <strong>To:</strong>{' '}
                        {warehouses.find((w) => w.id === destWh)?.name}
                      </Typography>
                    </Paper>

                    <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    gutterBottom>
                    
                      Transport
                    </Typography>
                    <Paper
                    variant="outlined"
                    sx={{
                      p: 2
                    }}>
                    
                      <Typography variant="body2">
                        <strong>Vehicle:</strong> {vehicleNo}
                      </Typography>
                      <Typography
                      variant="body2"
                      sx={{
                        mt: 1
                      }}>
                      
                        <strong>Driver:</strong> {driverName}
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography
                    variant="subtitle2"
                    color="text.secondary"
                    gutterBottom>
                    
                      Material Summary
                    </Typography>
                    <TableContainer component={Paper} variant="outlined">
                      <Table size="small">
                        <TableHead>
                          <TableRow
                          sx={{
                            bgcolor: '#F8FAFC'
                          }}>
                          
                            <TableCell>Item</TableCell>
                            <TableCell align="right">Qty</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {selectedItems.map((sel) =>
                        <TableRow key={sel.id}>
                              <TableCell>
                                {items.find((i) => i.id === sel.id)?.name}
                              </TableCell>
                              <TableCell align="right">{sel.qty}</TableCell>
                            </TableRow>
                        )}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </Grid>
                </Grid>
              </Box>
            }
          </Box>

          <Divider
            sx={{
              my: 3
            }} />
          

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between'
            }}>
            
            <Button disabled={activeStep === 0} onClick={handleBack}>
              Back
            </Button>
            {activeStep === steps.length - 1 ?
            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmit}>
              
                Submit Dispatch
              </Button> :

            <Button
              variant="contained"
              onClick={handleNext}
              disabled={
              activeStep === 0 && !sourceWh ||
              activeStep === 1 && !destWh ||
              activeStep === 2 && selectedItems.length === 0 ||
              activeStep === 4 && (!vehicleNo || !driverName)
              }>
              
                Next
              </Button>
            }
          </Box>
        </CardContent>
      </Card>
    </Box>);

};