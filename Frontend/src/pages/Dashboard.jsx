import { Container, Typography, Grid, Card, CardContent, Box } from '@mui/material';
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus';
import RouteIcon from '@mui/icons-material/Route';
import ScheduleIcon from '@mui/icons-material/Schedule';
import BookOnlineIcon from '@mui/icons-material/BookOnline';

function Dashboard() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4, minHeight: 'calc(100vh - 200px)' }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Sistema de Gestion de Autobuses
      </Typography>
      <Typography variant="body1" paragraph sx={{ mb: 4 }}>
        Bienvenido al sistema de gestion de autobuses. Seleccione una opcion del menu superior para comenzar.
      </Typography>

      <Grid container spacing={3} sx={{ mt: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', minHeight: 180 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <DirectionsBusIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Typography variant="h6">Autobuses</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Administre la flota de autobuses
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', minHeight: 180 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <RouteIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Typography variant="h6">Rutas</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Gestione las rutas disponibles
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', minHeight: 180 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <ScheduleIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Typography variant="h6">Horarios</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Configure horarios de salida
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: '100%', minHeight: 180 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <BookOnlineIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Typography variant="h6">Reservas</Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Administre reservas de pasajeros
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Dashboard;
