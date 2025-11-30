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
  MenuItem,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import GenericTable from '../components/GenericTable';
import { scheduleService } from '../services/scheduleService';
import { busService } from '../services/busService';
import { routeService } from '../services/routeService';

function Schedules() {
  const [schedules, setSchedules] = useState([]);
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentSchedule, setCurrentSchedule] = useState(null);
  const [formData, setFormData] = useState({
    busId: '',
    routeId: '',
    departureTime: '',
    arrivalTime: '',
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [error, setError] = useState('');

  const columns = [
    { field: 'busNumber', headerName: 'Autobus' },
    { field: 'routeName', headerName: 'Ruta' },
    {
      field: 'departureTime',
      headerName: 'Hora de Salida',
      render: (value) => new Date(value).toLocaleString(),
    },
    {
      field: 'arrivalTime',
      headerName: 'Hora de Llegada',
      render: (value) => new Date(value).toLocaleString(),
    },
  ];

  useEffect(() => {
    fetchSchedules();
    fetchBuses();
    fetchRoutes();
  }, []);

  const fetchSchedules = async () => {
    try {
      const data = await scheduleService.getAll();
      setSchedules(data);
    } catch (error) {
      setSnackbar({ open: true, message: 'Error de conexion', severity: 'error' });
    }
  };

  const fetchBuses = async () => {
    try {
      const data = await busService.getAll();
      setBuses(data);
    } catch (error) {
      console.error('Error fetching buses');
    }
  };

  const fetchRoutes = async () => {
    try {
      const data = await routeService.getAll();
      setRoutes(data);
    } catch (error) {
      console.error('Error fetching routes');
    }
  };

  const handleOpenDialog = (schedule = null) => {
    if (schedule) {
      setEditMode(true);
      setCurrentSchedule(schedule);
      setFormData({
        busId: schedule.busId,
        routeId: schedule.routeId,
        departureTime: new Date(schedule.departureTime).toISOString().slice(0, 16),
        arrivalTime: new Date(schedule.arrivalTime).toISOString().slice(0, 16),
      });
    } else {
      setEditMode(false);
      setCurrentSchedule(null);
      setFormData({
        busId: '',
        routeId: '',
        departureTime: '',
        arrivalTime: '',
      });
    }
    setError('');
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditMode(false);
    setCurrentSchedule(null);
    setError('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    if (!formData.busId || !formData.routeId || !formData.departureTime || !formData.arrivalTime) {
      setError('Todos los campos son requeridos');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      const scheduleData = {
        busId: parseInt(formData.busId),
        routeId: parseInt(formData.routeId),
        departureTime: new Date(formData.departureTime).toISOString(),
        arrivalTime: new Date(formData.arrivalTime).toISOString(),
      };

      if (editMode) {
        await scheduleService.update(currentSchedule.id, scheduleData);
        setSnackbar({ open: true, message: 'Horario actualizado', severity: 'success' });
      } else {
        await scheduleService.create(scheduleData);
        setSnackbar({ open: true, message: 'Horario creado', severity: 'success' });
      }

      handleCloseDialog();
      fetchSchedules();
    } catch (error) {
      setError('Error al guardar el horario');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Esta seguro de eliminar este horario?')) {
      try {
        await scheduleService.delete(id);
        setSnackbar({ open: true, message: 'Horario eliminado', severity: 'success' });
        fetchSchedules();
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
          Agregar Horario
        </Button>
      </Box>

      <GenericTable
        columns={columns}
        data={schedules}
        onEdit={handleOpenDialog}
        onDelete={handleDelete}
        title="Lista de Horarios"
      />

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>{editMode ? 'Editar Horario' : 'Agregar Horario'}</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <TextField
            margin="normal"
            required
            fullWidth
            select
            label="Autobus"
            name="busId"
            value={formData.busId}
            onChange={handleInputChange}
          >
            {buses.map((bus) => (
              <MenuItem key={bus.id} value={bus.id}>
                {bus.busNumber} - {bus.model}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            margin="normal"
            required
            fullWidth
            select
            label="Ruta"
            name="routeId"
            value={formData.routeId}
            onChange={handleInputChange}
          >
            {routes.map((route) => (
              <MenuItem key={route.id} value={route.id}>
                {route.routeName}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Hora de Salida"
            name="departureTime"
            type="datetime-local"
            value={formData.departureTime}
            onChange={handleInputChange}
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Hora de Llegada"
            name="arrivalTime"
            type="datetime-local"
            value={formData.arrivalTime}
            onChange={handleInputChange}
            InputLabelProps={{ shrink: true }}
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

export default Schedules;
