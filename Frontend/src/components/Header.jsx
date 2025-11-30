import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';

function Header() {
  return (
    <AppBar position="static">
      <Toolbar>
        <DirectionsBusIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Sistema de Gestion de Autobuses
        </Typography>
        <Box>
          <Button color="inherit" component={Link} to="/">
            Inicio
          </Button>
          <Button color="inherit" component={Link} to="/buses">
            Autobuses
          </Button>
          <Button color="inherit" component={Link} to="/routes">
            Rutas
          </Button>
          <Button color="inherit" component={Link} to="/schedules">
            Horarios
          </Button>
          <Button color="inherit" component={Link} to="/reservations">
            Reservas
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
