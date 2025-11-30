import { useState, useEffect } from 'react';
import {
  Container,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
  Alert,
  Snackbar,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import GenericTable from '../components/GenericTable';
import { routeService } from '../services/routeService';

function Routes() {
  const [routes, setRoutes] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentRoute, setCurrentRoute] = useState(null);
  const [formData, setFormData] = useState({
    routeName: '',
    origin: '',
    destination: '',
    distance: '',
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [error, setError] = useState('');

  const columns = [
    { field: 'routeName', headerName: 'Nombre de Ruta' },
    { field: 'origin', headerName: 'Origen' },
    { field: 'destination', headerName: 'Destino' },
    { field: 'distance', headerName: 'Distancia (km)' },
  ];

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    try {
      const data = await routeService.getAll();
      setRoutes(data);
    } catch (error) {
      setSnackbar({ open: true, message: 'Error de conexion', severity: 'error' });
    }
  };

  const handleOpenDialog = (route = null) => {
    if (route) {
      setEditMode(true);
      setCurrentRoute(route);
      setFormData({
        routeName: route.routeName,
        origin: route.origin,
        destination: route.destination,
        distance: route.distance,
      });
    } else {
      setEditMode(false);
      setCurrentRoute(null);
      setFormData({
        routeName: '',
        origin: '',
        destination: '',
        distance: '',
      });
    }
    setError('');
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditMode(false);
    setCurrentRoute(null);
    setError('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    if (!formData.routeName || !formData.origin || !formData.destination || !formData.distance) {
      setError('Todos los campos son requeridos');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      const routeData = {
        routeName: formData.routeName,
        origin: formData.origin,
        destination: formData.destination,
        distance: parseFloat(formData.distance),
      };

      if (editMode) {
        await routeService.update(currentRoute.id, routeData);
        setSnackbar({ open: true, message: 'Ruta actualizada', severity: 'success' });
      } else {
        await routeService.create(routeData);
        setSnackbar({ open: true, message: 'Ruta creada', severity: 'success' });
      }

      handleCloseDialog();
      fetchRoutes();
    } catch (error) {
      setError('Error al guardar la ruta');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Esta seguro de eliminar esta ruta?')) {
      try {
        await routeService.delete(id);
        setSnackbar({ open: true, message: 'Ruta eliminada', severity: 'success' });
        fetchRoutes();
      } catch (error) {
        setSnackbar({ open: true, message: 'Error al eliminar', severity: 'error' });
      }
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Agregar Ruta
        </Button>
      </Box>

      <GenericTable
        columns={columns}
        data={routes}
        onEdit={handleOpenDialog}
        onDelete={handleDelete}
        title="Lista de Rutas"
      />

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>{editMode ? 'Editar Ruta' : 'Agregar Ruta'}</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <TextField
            margin="normal"
            required
            fullWidth
            label="Nombre de Ruta"
            name="routeName"
            value={formData.routeName}
            onChange={handleInputChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Origen"
            name="origin"
            value={formData.origin}
            onChange={handleInputChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Destino"
            name="destination"
            value={formData.destination}
            onChange={handleInputChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Distancia (km)"
            name="distance"
            type="number"
            value={formData.distance}
            onChange={handleInputChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button onClick={handleSubmit} variant="contained">
            {editMode ? 'Actualizar' : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Container>
  );
}

export default Routes;
