import React, { useState } from 'react';
import {
  Box,
  Card,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  InputAdornment,
  IconButton,
  CircularProgress,
  Link,
  Divider,
  Select,
  MenuItem } from
'@mui/material';
import {
  Person,
  Visibility,
  VisibilityOff,
  Lock,
  Refresh } from
'@mui/icons-material';
import { toast } from 'sonner';
import { roles } from '../data/mockData';
interface LoginProps {
  onLogin: (role: string) => void;
}
export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password');
  const [captcha, setCaptcha] = useState('X7K9P');
  const [captchaInput, setCaptchaInput] = useState('');
  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Please enter both username and password');
      return;
    }
    if (captchaInput.toUpperCase() !== captcha) {
      toast.error('Invalid CAPTCHA');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Login successful');
      onLogin(selectedRole);
    }, 1500);
  };
  const refreshCaptcha = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 5; i++)
    result += chars.charAt(Math.floor(Math.random() * chars.length));
    setCaptcha(result);
  };
  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        bgcolor: '#F3F4F6'
      }}>
      
      {/* Left Panel - Branding */}
      <Box
        sx={{
          flex: 1,
          display: {
            xs: 'none',
            md: 'flex'
          },
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          bgcolor: 'primary.main',
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
        
        {/* Subtle Map Watermark */}
        <Box
          sx={{
            position: 'absolute',
            opacity: 0.1,
            width: '150%',
            height: '150%',
            top: '-25%',
            left: '-25%'
          }}>
          
          <svg
            viewBox="0 0 300 400"
            style={{
              width: '100%',
              height: '100%'
            }}>
            
            <path
              d="M 100 20 L 160 40 L 200 100 L 280 150 L 250 250 L 160 380 L 100 320 L 40 200 L 20 120 Z"
              fill="currentColor" />
            
          </svg>
        </Box>

        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
            px: 4
          }}>
          
          <Typography variant="h2" fontWeight={700} gutterBottom>
            DMS
          </Typography>
          <Typography
            variant="h5"
            fontWeight={400}
            sx={{
              opacity: 0.9
            }}>
            
            Dispatch Management System
          </Typography>
          <Box
            sx={{
              mt: 4,
              width: 60,
              height: 4,
              bgcolor: 'white',
              mx: 'auto',
              borderRadius: 2
            }} />
          
          <Typography
            variant="body1"
            sx={{
              mt: 4,
              opacity: 0.8,
              maxWidth: 400,
              mx: 'auto'
            }}>
            
            Track. Manage. Deliver. A national-scale enterprise inventory
            dispatch & tracking platform.
          </Typography>
        </Box>
      </Box>

      {/* Right Panel - Login Form */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          p: 3
        }}>
        
        <Card
          sx={{
            width: '100%',
            maxWidth: 440,
            p: 4,
            borderRadius: 2,
            boxShadow:
            '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
          }}>
          
          <Box
            sx={{
              mb: 4,
              textAlign: 'center'
            }}>
            
            <Typography
              variant="h5"
              fontWeight={700}
              color="text.primary"
              gutterBottom>
              
              Welcome Back
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Please sign in to your account
            </Typography>
          </Box>

          <form onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Username or Employee ID"
              variant="outlined"
              margin="normal"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              InputProps={{
                startAdornment:
                <InputAdornment position="start">
                    <Person color="action" />
                  </InputAdornment>

              }} />
            

            <TextField
              fullWidth
              label="Password"
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                startAdornment:
                <InputAdornment position="start">
                    <Lock color="action" />
                  </InputAdornment>,

                endAdornment:
                <InputAdornment position="end">
                    <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end">
                    
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>

              }} />
            

            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                mt: 2,
                mb: 1,
                gap: 2
              }}>
              
              <Box
                sx={{
                  bgcolor: '#F1F5F9',
                  px: 3,
                  py: 1,
                  borderRadius: 1,
                  fontFamily: 'JetBrains Mono',
                  fontSize: '18px',
                  fontWeight: 600,
                  letterSpacing: 4,
                  border: '1px dashed #CBD5E1',
                  userSelect: 'none'
                }}>
                
                {captcha}
              </Box>
              <IconButton onClick={refreshCaptcha} size="small">
                <Refresh />
              </IconButton>
              <TextField
                size="small"
                placeholder="Enter CAPTCHA"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                sx={{
                  flex: 1
                }} />
              
            </Box>

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 3,
                mt: 1
              }}>
              
              <FormControlLabel
                control={<Checkbox defaultChecked color="primary" />}
                label={<Typography variant="body2">Remember me</Typography>} />
              
              <Link
                href="#"
                variant="body2"
                underline="hover"
                color="primary.main"
                fontWeight={500}>
                
                Forgot Password?
              </Link>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              disabled={loading}
              sx={{
                py: 1.5,
                fontSize: '16px',
                fontWeight: 600
              }}>
              
              {loading ?
              <CircularProgress size={24} color="inherit" /> :

              'Login'
              }
            </Button>
          </form>

          <Divider
            sx={{
              my: 3
            }}>
            
            <Typography variant="caption" color="text.secondary">
              DEMO SETTINGS
            </Typography>
          </Divider>

          <Box
            sx={{
              textAlign: 'center'
            }}>
            
            <Typography
              variant="caption"
              color="text.secondary"
              display="block"
              mb={1}>
              
              Login as Role:
            </Typography>
            <Select
              size="small"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              fullWidth
              sx={{
                textAlign: 'left'
              }}>
              
              {roles.map((role) =>
              <MenuItem key={role} value={role}>
                  {role}
                </MenuItem>
              )}
            </Select>
          </Box>
        </Card>
      </Box>
    </Box>);

};