import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  TextField,
  InputAdornment,
  Button,
  Paper,
  Divider,
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot } from
'@mui/material';
import { Search, LocalShipping, Phone, QrCode } from '@mui/icons-material';
import { PageHeader } from '../components/PageHeader';
import { StatusRibbon } from '../components/StatusRibbon';
export const Tracking: React.FC = () => {
  const [search, setSearch] = useState('SHP-2025-00101');
  const [hasSearched, setHasSearched] = useState(true);
  return (
    <Box>
      <PageHeader
        title="Shipment Tracking"
        breadcrumbs={[
        {
          label: 'Home'
        },
        {
          label: 'Tracking'
        }]
        } />
      

      <Card
        sx={{
          mb: 4
        }}>
        
        <CardContent
          sx={{
            display: 'flex',
            gap: 2,
            alignItems: 'center'
          }}>
          
          <TextField
            fullWidth
            placeholder="Enter Dispatch ID, Shipment No, or Scan QR..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment:
              <InputAdornment position="start">
                  <Search />
                </InputAdornment>,

              endAdornment:
              <InputAdornment position="end">
                  <QrCode
                  sx={{
                    cursor: 'pointer',
                    color: 'primary.main'
                  }} />
                
                </InputAdornment>

            }} />
          
          <Button
            variant="contained"
            sx={{
              px: 4,
              py: 1.5
            }}
            onClick={() => setHasSearched(true)}>
            
            Track
          </Button>
        </CardContent>
      </Card>

      {hasSearched &&
      <Box>
          <Card
          sx={{
            mb: 4
          }}>
          
            <CardContent
            sx={{
              p: 4
            }}>
            
              <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                mb: 4
              }}>
              
                <Box>
                  <Typography
                  variant="h5"
                  fontWeight={700}
                  sx={{
                    fontFamily: 'JetBrains Mono'
                  }}>
                  
                    {search}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Dispatch ID: DSP-2025-00101 • Created: Oct 12, 2025
                  </Typography>
                </Box>
                <Box
                sx={{
                  textAlign: 'right'
                }}>
                
                  <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block">
                  
                    Estimated Arrival
                  </Typography>
                  <Typography
                  variant="h6"
                  color="primary.main"
                  fontWeight={700}>
                  
                    Oct 14, 2025 (In 2 days)
                  </Typography>
                </Box>
              </Box>

              <StatusRibbon currentStatus="In Transit" />
            </CardContent>
          </Card>

          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <Card
              sx={{
                height: '100%'
              }}>
              
                <CardContent>
                  <Typography variant="h6" mb={3}>
                    Route Map
                  </Typography>
                  <Box
                  sx={{
                    width: '100%',
                    height: 300,
                    bgcolor: '#F8FAFC',
                    borderRadius: 1,
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative'
                  }}>
                  
                    {/* Simulated SVG Route Map */}
                    <svg
                    viewBox="0 0 500 300"
                    style={{
                      width: '100%',
                      height: '100%'
                    }}>
                    
                      <path
                      d="M 100 150 Q 250 50 400 150"
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="4"
                      strokeDasharray="8 8" />
                    
                      <path
                      d="M 100 150 Q 200 80 250 100"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="4" />
                    

                      {/* Origin Pin */}
                      <circle cx="100" cy="150" r="8" fill="#64748B" />
                      <text
                      x="100"
                      y="175"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="bold"
                      fill="#475569">
                      
                        Delhi Hub
                      </text>

                      {/* Destination Pin */}
                      <circle cx="400" cy="150" r="8" fill="#10B981" />
                      <text
                      x="400"
                      y="175"
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="bold"
                      fill="#475569">
                      
                        Lucknow Hub
                      </text>

                      {/* Truck Marker */}
                      <g transform="translate(240, 85)">
                        <rect
                        x="0"
                        y="0"
                        width="24"
                        height="16"
                        rx="2"
                        fill="#2563EB" />
                      
                        <rect
                        x="18"
                        y="4"
                        width="8"
                        height="12"
                        rx="1"
                        fill="#1E3A8A" />
                      
                        <circle cx="6" cy="16" r="3" fill="#111827" />
                        <circle cx="20" cy="16" r="3" fill="#111827" />
                      </g>
                    </svg>
                  </Box>

                  <Grid
                  container
                  spacing={3}
                  sx={{
                    mt: 2
                  }}>
                  
                    <Grid item xs={12} sm={6}>
                      <Paper
                      variant="outlined"
                      sx={{
                        p: 2
                      }}>
                      
                        <Typography variant="caption" color="text.secondary">
                          Transport Details
                        </Typography>
                        <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          mt: 1,
                          gap: 1.5
                        }}>
                        
                          <LocalShipping color="action" />
                          <Box>
                            <Typography variant="body2" fontWeight={600}>
                              UP-32-AB-1234
                            </Typography>
                            <Typography
                            variant="caption"
                            color="text.secondary">
                            
                              SafeExpress Logistics
                            </Typography>
                          </Box>
                        </Box>
                      </Paper>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Paper
                      variant="outlined"
                      sx={{
                        p: 2
                      }}>
                      
                        <Typography variant="caption" color="text.secondary">
                          Driver Contact
                        </Typography>
                        <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          mt: 1,
                          gap: 1.5
                        }}>
                        
                          <Phone color="primary" />
                          <Box>
                            <Typography variant="body2" fontWeight={600}>
                              Ramesh Kumar
                            </Typography>
                            <Typography
                            variant="caption"
                            color="primary"
                            sx={{
                              cursor: 'pointer'
                            }}>
                            
                              +91 98765 43210
                            </Typography>
                          </Box>
                        </Box>
                      </Paper>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Card
              sx={{
                height: '100%'
              }}>
              
                <CardContent>
                  <Typography variant="h6" mb={3}>
                    Timeline
                  </Typography>
                  <Box
                  sx={{
                    position: 'relative',
                    pl: 2
                  }}>
                  
                    {/* Custom Timeline Implementation to avoid missing MUI Lab dependency */}
                    <Box
                    sx={{
                      display: 'flex',
                      mb: 3,
                      position: 'relative'
                    }}>
                    
                      <Box
                      sx={{
                        position: 'absolute',
                        left: 11,
                        top: 24,
                        bottom: -24,
                        width: 2,
                        bgcolor: '#E2E8F0'
                      }} />
                    
                      <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        bgcolor: '#2563EB',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        zIndex: 1,
                        mt: 0.5
                      }}>
                      
                        <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          bgcolor: 'white'
                        }} />
                      
                      </Box>
                      <Box
                      sx={{
                        ml: 2
                      }}>
                      
                        <Typography
                        variant="body2"
                        fontWeight={600}
                        color="primary.main">
                        
                          In Transit
                        </Typography>
                        <Typography
                        variant="caption"
                        color="text.secondary"
                        display="block">
                        
                          Crossed Agra Checkpoint
                        </Typography>
                        <Typography variant="caption" color="text.disabled">
                          Today, 10:45 AM
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                    sx={{
                      display: 'flex',
                      mb: 3,
                      position: 'relative'
                    }}>
                    
                      <Box
                      sx={{
                        position: 'absolute',
                        left: 11,
                        top: 24,
                        bottom: -24,
                        width: 2,
                        bgcolor: '#E2E8F0'
                      }} />
                    
                      <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        bgcolor: '#94A3B8',
                        zIndex: 1,
                        mt: 0.5
                      }} />
                    
                      <Box
                      sx={{
                        ml: 2
                      }}>
                      
                        <Typography variant="body2" fontWeight={600}>
                          Dispatched
                        </Typography>
                        <Typography
                        variant="caption"
                        color="text.secondary"
                        display="block">
                        
                          Left Delhi National Hub
                        </Typography>
                        <Typography variant="caption" color="text.disabled">
                          Yesterday, 08:30 PM
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                    sx={{
                      display: 'flex',
                      mb: 3,
                      position: 'relative'
                    }}>
                    
                      <Box
                      sx={{
                        position: 'absolute',
                        left: 11,
                        top: 24,
                        bottom: -24,
                        width: 2,
                        bgcolor: '#E2E8F0'
                      }} />
                    
                      <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        bgcolor: '#94A3B8',
                        zIndex: 1,
                        mt: 0.5
                      }} />
                    
                      <Box
                      sx={{
                        ml: 2
                      }}>
                      
                        <Typography variant="body2" fontWeight={600}>
                          Packed
                        </Typography>
                        <Typography
                        variant="caption"
                        color="text.secondary"
                        display="block">
                        
                          Material packed and sealed
                        </Typography>
                        <Typography variant="caption" color="text.disabled">
                          Yesterday, 04:15 PM
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                    sx={{
                      display: 'flex',
                      position: 'relative'
                    }}>
                    
                      <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        bgcolor: '#94A3B8',
                        zIndex: 1,
                        mt: 0.5
                      }} />
                    
                      <Box
                      sx={{
                        ml: 2
                      }}>
                      
                        <Typography variant="body2" fontWeight={600}>
                          Created
                        </Typography>
                        <Typography
                        variant="caption"
                        color="text.secondary"
                        display="block">
                        
                          Dispatch order generated
                        </Typography>
                        <Typography variant="caption" color="text.disabled">
                          Yesterday, 02:00 PM
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      }
    </Box>);

};