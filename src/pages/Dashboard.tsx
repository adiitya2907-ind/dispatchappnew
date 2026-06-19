import React, { Fragment } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Chip } from
'@mui/material';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  LineChart,
  Line } from
'recharts';
import {
  Inventory,
  LocalShipping,
  Warning,
  CheckCircle,
  Assignment,
  ArrowForward } from
'@mui/icons-material';
import { KPICard } from '../components/KPICard';
import { PageHeader } from '../components/PageHeader';
import { IndiaMap } from '../components/IndiaMap';
import { activityFeed, alerts } from '../data/mockData';
const shipmentData = [
{
  name: 'Dispatched',
  value: 400,
  color: '#6366F1'
},
{
  name: 'In Transit',
  value: 300,
  color: '#F59E0B'
},
{
  name: 'Received',
  value: 200,
  color: '#10B981'
},
{
  name: 'Returned',
  value: 50,
  color: '#EF4444'
}];

const monthlyData = [
{
  name: 'May',
  National: 400,
  State: 240,
  District: 240
},
{
  name: 'Jun',
  National: 300,
  State: 139,
  District: 221
},
{
  name: 'Jul',
  National: 200,
  State: 980,
  District: 229
},
{
  name: 'Aug',
  National: 278,
  State: 390,
  District: 200
},
{
  name: 'Sep',
  National: 189,
  State: 480,
  District: 218
},
{
  name: 'Oct',
  National: 239,
  State: 380,
  District: 250
}];

const inventoryTrend = [
{
  day: '1',
  units: 4000
},
{
  day: '5',
  units: 3000
},
{
  day: '10',
  units: 2000
},
{
  day: '15',
  units: 2780
},
{
  day: '20',
  units: 1890
},
{
  day: '25',
  units: 2390
},
{
  day: '30',
  units: 3490
}];

export const Dashboard: React.FC = () => {
  return (
    <Box>
      <PageHeader
        title="National Dashboard"
        breadcrumbs={[
        {
          label: 'Home'
        },
        {
          label: 'Dashboard'
        }]
        } />
      

      {/* KPI Row 1: Inventory Summary */}
      <Typography
        variant="subtitle2"
        color="text.secondary"
        sx={{
          mb: 2,
          textTransform: 'uppercase',
          letterSpacing: 1
        }}>
        
        Inventory Summary
      </Typography>
      <Grid
        container
        spacing={3}
        sx={{
          mb: 4
        }}>
        
        <Grid item xs={12} sm={6} md={3}>
          <KPICard
            title="Total Inventory"
            value="1.2M"
            subtitle="Units across all tiers"
            icon={<Inventory />}
            color="#2563EB"
            trend={{
              value: '5.2%',
              isPositive: true
            }} />
          
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard
            title="Available"
            value="850K"
            subtitle="Ready for dispatch"
            icon={<CheckCircle />}
            color="#10B981" />
          
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard
            title="Reserved"
            value="320K"
            subtitle="Allocated to orders"
            icon={<Assignment />}
            color="#F59E0B" />
          
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard
            title="Quarantined"
            value="30K"
            subtitle="Damaged or rejected"
            icon={<Warning />}
            color="#EF4444"
            trend={{
              value: '1.1%',
              isPositive: false
            }} />
          
        </Grid>
      </Grid>

      {/* KPI Row 2: Dispatch Summary */}
      <Typography
        variant="subtitle2"
        color="text.secondary"
        sx={{
          mb: 2,
          textTransform: 'uppercase',
          letterSpacing: 1
        }}>
        
        Dispatch Summary (Today)
      </Typography>
      <Grid
        container
        spacing={3}
        sx={{
          mb: 4
        }}>
        
        <Grid item xs={12} sm={6} md={3}>
          <KPICard
            title="Dispatched Today"
            value="1,245"
            subtitle="Shipments"
            icon={<LocalShipping />}
            color="#6366F1"
            trend={{
              value: '12%',
              isPositive: true
            }} />
          
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard
            title="In Transit"
            value="3,420"
            subtitle="Active shipments"
            icon={<LocalShipping />}
            color="#F59E0B" />
          
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard
            title="Delivered Today"
            value="980"
            subtitle="Confirmed receipts"
            icon={<CheckCircle />}
            color="#10B981" />
          
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <KPICard
            title="Pending Ack."
            value="145"
            subtitle="> 48 hours"
            icon={<Warning />}
            color="#EF4444" />
          
        </Grid>
      </Grid>

      {/* Charts & Map Row */}
      <Grid
        container
        spacing={3}
        sx={{
          mb: 4
        }}>
        
        <Grid item xs={12} lg={8}>
          <Card
            sx={{
              height: '100%'
            }}>
            
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  mb: 3
                }}>
                
                National Dispatch Map
              </Typography>
              <IndiaMap />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={4}>
          <Card
            sx={{
              height: '100%'
            }}>
            
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  mb: 3
                }}>
                
                Shipment Status
              </Typography>
              <Box
                sx={{
                  height: 300
                }}>
                
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={shipmentData}
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value">
                      
                      {shipmentData.map((entry, index) =>
                      <Cell key={`cell-${index}`} fill={entry.color} />
                      )}
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 2,
                  justifyContent: 'center',
                  mt: 2
                }}>
                
                {shipmentData.map((item) =>
                <Box
                  key={item.name}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1
                  }}>
                  
                    <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      bgcolor: item.color
                    }} />
                  
                    <Typography variant="caption">{item.name}</Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Bottom Row: Charts & Feeds */}
      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <Card
            sx={{
              height: '100%'
            }}>
            
            <CardContent>
              <Typography
                variant="h6"
                sx={{
                  mb: 3
                }}>
                
                Monthly Dispatch Volume
              </Typography>
              <Box
                sx={{
                  height: 300
                }}>
                
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E2E8F0" />
                    
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <RechartsTooltip
                      cursor={{
                        fill: '#F8FAFC'
                      }} />
                    
                    <Bar
                      dataKey="National"
                      stackId="a"
                      fill="#1E3A8A"
                      radius={[0, 0, 4, 4]} />
                    
                    <Bar dataKey="State" stackId="a" fill="#3B82F6" />
                    <Bar
                      dataKey="District"
                      stackId="a"
                      fill="#93C5FD"
                      radius={[4, 4, 0, 0]} />
                    
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={6}>
          <Card
            sx={{
              height: '100%'
            }}>
            
            <CardContent
              sx={{
                p: 0
              }}>
              
              <Box
                sx={{
                  p: 3,
                  borderBottom: '1px solid #E2E8F0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                
                <Typography variant="h6">Recent Activity & Alerts</Typography>
                <Typography
                  variant="body2"
                  color="primary"
                  sx={{
                    cursor: 'pointer',
                    fontWeight: 500
                  }}>
                  
                  View All
                </Typography>
              </Box>

              <Box
                sx={{
                  p: 2
                }}>
                
                <Typography
                  variant="subtitle2"
                  color="error.main"
                  sx={{
                    mb: 1,
                    px: 1
                  }}>
                  
                  Action Required
                </Typography>
                {alerts.map((alert) =>
                <Box
                  key={alert.id}
                  sx={{
                    p: 1.5,
                    mb: 1,
                    bgcolor: '#FEF2F2',
                    borderRadius: 1,
                    borderLeft: '4px solid #EF4444'
                  }}>
                  
                    <Typography
                    variant="body2"
                    fontWeight={600}
                    color="error.dark">
                    
                      {alert.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {alert.desc}
                    </Typography>
                  </Box>
                )}
              </Box>

              <Divider />

              <List
                sx={{
                  p: 0
                }}>
                
                {activityFeed.slice(0, 4).map((activity, index) =>
                <ListItem
                  key={activity.id}
                  sx={{
                    py: 2,
                    px: 3,
                    borderBottom: index < 3 ? '1px solid #F3F4F6' : 'none'
                  }}>
                  
                    <ListItemIcon
                    sx={{
                      minWidth: 40
                    }}>
                    
                      {activity.type === 'dispatch' ?
                    <LocalShipping color="primary" /> :
                    activity.type === 'receive' ?
                    <CheckCircle color="success" /> :

                    <Assignment color="secondary" />
                    }
                    </ListItemIcon>
                    <ListItemText
                    primary={
                    <Typography variant="body2" fontWeight={600}>
                          {activity.title}
                        </Typography>
                    }
                    secondary={
                    <Fragment>
                          <Typography
                        variant="caption"
                        display="block"
                        color="text.secondary">
                        
                            {activity.desc}
                          </Typography>
                          <Typography variant="caption" color="text.disabled">
                            {activity.warehouse} • {activity.time}
                          </Typography>
                        </Fragment>
                    } />
                  
                  </ListItem>
                )}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>);

};