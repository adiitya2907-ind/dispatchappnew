import React, { useState } from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Badge,
  InputBase,
  Menu,
  MenuItem,
  Divider,
  Tooltip } from
'@mui/material';
import {
  Menu as MenuIcon,
  Search,
  Notifications,
  LocalShipping,
  Inventory,
  Dashboard,
  Assignment,
  QrCodeScanner,
  Assessment,
  Settings,
  ExitToApp,
  ChevronLeft,
  AccountCircle,
  Warning,
  CheckCircle,
  Info } from
'@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { roles } from '../data/mockData';
const DRAWER_WIDTH = 240;
const COLLAPSED_WIDTH = 64;
interface AppShellProps {
  children: React.ReactNode;
  userRole: string;
  onLogout: () => void;
  onRoleChange: (role: string) => void;
}
export const AppShell: React.FC<AppShellProps> = ({
  children,
  userRole,
  onLogout,
  onRoleChange
}) => {
  const [open, setOpen] = useState(true);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [notifAnchorEl, setNotifAnchorEl] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const toggleDrawer = () => setOpen(!open);
  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) =>
  setAnchorEl(event.currentTarget);
  const handleProfileMenuClose = () => setAnchorEl(null);
  const handleNotifMenuOpen = (event: React.MouseEvent<HTMLElement>) =>
  setNotifAnchorEl(event.currentTarget);
  const handleNotifMenuClose = () => setNotifAnchorEl(null);
  const menuItems = [
  {
    text: 'Dashboard',
    icon: <Dashboard />,
    path: '/dashboard',
    roles: roles
  },
  {
    text: 'Dispatch',
    icon: <LocalShipping />,
    path: '/dispatch',
    roles: [
    'Super Admin',
    'National WH Manager',
    'State WH Manager',
    'District WH Manager',
    'Block WH Manager']

  },
  {
    text: 'Tracking',
    icon: <Assignment />,
    path: '/tracking',
    roles: roles
  },
  {
    text: 'Receiving',
    icon: <CheckCircle />,
    path: '/receiving',
    roles: [
    'Super Admin',
    'National WH Manager',
    'State WH Manager',
    'District WH Manager',
    'Block WH Manager']

  },
  {
    text: 'Inventory',
    icon: <Inventory />,
    path: '/inventory',
    roles: roles
  },
  {
    text: 'Scanner',
    icon: <QrCodeScanner />,
    path: '/scanner',
    roles: [
    'Super Admin',
    'National WH Manager',
    'State WH Manager',
    'District WH Manager',
    'Block WH Manager',
    'Vendor']

  },
  {
    text: 'Reports',
    icon: <Assessment />,
    path: '/reports',
    roles: [
    'Super Admin',
    'National WH Manager',
    'State WH Manager',
    'Auditor']

  },
  {
    text: 'Settings',
    icon: <Settings />,
    path: '/settings',
    roles: ['Super Admin']
  }];

  const filteredMenu = menuItems.filter((item) => item.roles.includes(userRole));
  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        bgcolor: 'background.default'
      }}>
      
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          width: `calc(100% - ${open ? DRAWER_WIDTH : COLLAPSED_WIDTH}px)`,
          ml: `${open ? DRAWER_WIDTH : COLLAPSED_WIDTH}px`,
          transition: (theme) =>
          theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen
          })
        }}>
        
        <Toolbar
          sx={{
            justifyContent: 'space-between'
          }}>
          
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              flex: 1
            }}>
            
            <IconButton
              color="inherit"
              onClick={toggleDrawer}
              edge="start"
              sx={{
                mr: 2
              }}>
              
              {open ? <ChevronLeft /> : <MenuIcon />}
            </IconButton>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                bgcolor: '#F3F4F6',
                borderRadius: 1,
                px: 2,
                py: 0.5,
                width: '100%',
                maxWidth: 400
              }}>
              
              <Search
                sx={{
                  color: 'text.secondary',
                  mr: 1
                }} />
              
              <InputBase
                placeholder="Search Dispatch ID, Shipment No..."
                sx={{
                  ml: 1,
                  flex: 1,
                  fontSize: '14px'
                }} />
              
            </Box>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2
            }}>
            
            <IconButton color="inherit" onClick={handleNotifMenuOpen}>
              <Badge badgeContent={3} color="error">
                <Notifications />
              </Badge>
            </IconButton>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer'
              }}
              onClick={handleProfileMenuOpen}>
              
              <Box
                sx={{
                  textAlign: 'right',
                  mr: 1.5,
                  display: {
                    xs: 'none',
                    sm: 'block'
                  }
                }}>
                
                <Typography variant="body2" fontWeight={600}>
                  Arjun Mehta
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {userRole}
                </Typography>
              </Box>
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: 'primary.main'
                }}>
                
                AM
              </Avatar>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: open ? DRAWER_WIDTH : COLLAPSED_WIDTH,
          flexShrink: 0,
          whiteSpace: 'nowrap',
          boxSizing: 'border-box',
          '& .MuiDrawer-paper': {
            width: open ? DRAWER_WIDTH : COLLAPSED_WIDTH,
            transition: (theme) =>
            theme.transitions.create('width', {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.enteringScreen
            }),
            overflowX: 'hidden'
          }
        }}>
        
        <Box
          sx={{
            height: 64,
            display: 'flex',
            alignItems: 'center',
            px: 2,
            borderBottom: '1px solid #E2E8F0'
          }}>
          
          <LocalShipping
            sx={{
              color: 'primary.main',
              mr: open ? 1.5 : 0,
              ml: open ? 0 : 0.5
            }} />
          
          {open &&
          <Typography
            variant="h6"
            fontWeight={700}
            color="primary.main"
            sx={{
              letterSpacing: '-0.5px'
            }}>
            
              DMS
            </Typography>
          }
        </Box>
        <List
          sx={{
            pt: 2
          }}>
          
          {filteredMenu.map((item) =>
          <ListItem
            key={item.text}
            disablePadding
            sx={{
              display: 'block',
              mb: 0.5
            }}>
            
              <Tooltip title={!open ? item.text : ''} placement="right">
                <ListItemButton
                onClick={() => navigate(item.path)}
                selected={location.pathname === item.path}
                sx={{
                  minHeight: 48,
                  justifyContent: open ? 'initial' : 'center',
                  px: 2.5,
                  mx: 1,
                  borderRadius: 1,
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                    color: 'white',
                    '&:hover': {
                      bgcolor: 'primary.dark'
                    },
                    '& .MuiListItemIcon-root': {
                      color: 'white'
                    }
                  }
                }}>
                
                  <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 2 : 'auto',
                    justifyContent: 'center',
                    color:
                    location.pathname === item.path ?
                    'white' :
                    'text.secondary'
                  }}>
                  
                    {item.icon}
                  </ListItemIcon>
                  {open &&
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: '14px',
                    fontWeight: location.pathname === item.path ? 600 : 500
                  }} />

                }
                </ListItemButton>
              </Tooltip>
            </ListItem>
          )}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
          width: `calc(100% - ${open ? DRAWER_WIDTH : COLLAPSED_WIDTH}px)`
        }}>
        
        {children}
      </Box>

      {/* Profile Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleProfileMenuClose}
        transformOrigin={{
          horizontal: 'right',
          vertical: 'top'
        }}
        anchorOrigin={{
          horizontal: 'right',
          vertical: 'bottom'
        }}>
        
        <MenuItem disabled>
          <Typography variant="caption" color="text.secondary">
            Switch Role (Demo)
          </Typography>
        </MenuItem>
        {roles.map((role) =>
        <MenuItem
          key={role}
          onClick={() => {
            onRoleChange(role);
            handleProfileMenuClose();
          }}
          selected={role === userRole}>
          
            {role}
          </MenuItem>
        )}
        <Divider />
        <MenuItem
          onClick={() => {
            onLogout();
            handleProfileMenuClose();
          }}>
          
          <ListItemIcon>
            <ExitToApp fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      {/* Notifications Menu */}
      <Menu
        anchorEl={notifAnchorEl}
        open={Boolean(notifAnchorEl)}
        onClose={handleNotifMenuClose}
        transformOrigin={{
          horizontal: 'right',
          vertical: 'top'
        }}
        anchorOrigin={{
          horizontal: 'right',
          vertical: 'bottom'
        }}
        PaperProps={{
          sx: {
            width: 320
          }
        }}>
        
        <Box
          sx={{
            p: 2,
            borderBottom: '1px solid #E2E8F0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
          
          <Typography variant="subtitle1" fontWeight={600}>
            Notifications
          </Typography>
          <Typography
            variant="caption"
            color="primary"
            sx={{
              cursor: 'pointer'
            }}>
            
            Mark all read
          </Typography>
        </Box>
        <MenuItem
          sx={{
            py: 1.5,
            borderBottom: '1px solid #F3F4F6'
          }}>
          
          <ListItemIcon>
            <Warning color="warning" />
          </ListItemIcon>
          <Box>
            <Typography variant="body2" fontWeight={600}>
              Low Stock Alert
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Lucknow State Hub - Cisco Routers
            </Typography>
          </Box>
        </MenuItem>
        <MenuItem
          sx={{
            py: 1.5,
            borderBottom: '1px solid #F3F4F6'
          }}>
          
          <ListItemIcon>
            <CheckCircle color="success" />
          </ListItemIcon>
          <Box>
            <Typography variant="body2" fontWeight={600}>
              Shipment Received
            </Typography>
            <Typography variant="caption" color="text.secondary">
              SHP-2025-00102 received at Pune
            </Typography>
          </Box>
        </MenuItem>
        <MenuItem
          sx={{
            py: 1.5
          }}>
          
          <ListItemIcon>
            <Info color="info" />
          </ListItemIcon>
          <Box>
            <Typography variant="body2" fontWeight={600}>
              Dispatch Created
            </Typography>
            <Typography variant="caption" color="text.secondary">
              DSP-2025-00105 created
            </Typography>
          </Box>
        </MenuItem>
      </Menu>
    </Box>);

};