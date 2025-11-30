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
import { busService } from '../services/busService';

function Buses() {
  const [buses, setBuses] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentBus, setCurrentBus] = useState(null);
  const [formData, setFormData] = useState({
    busNumber: '',
    model: '',
    capacity: '',
    year: '',
    status: 'Active',
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [error, setError] = useState('');

  const columns = [
    { field: 'busNumber', headerName: 'Numero de Autobus' },
    { field: 'model', headerName: 'Modelo' },
    { field: 'capacity', headerName: 'Capacidad' },
    { field: 'year', headerName: 'Ano' },
    { field: 'status', headerName: 'Estado' },
  ];

  useEffect(() => {
    fetchBuses();
  }, []);

  const fetchBuses = async () => {
    try {
      const data = await busService.getAll();
      setBuses(data);
    } catch (error) {
      setSnackbar({ open: true, message: 'Error de conexion', severity: 'error' });
    }
  };

  const handleOpenDialog = (bus = null) => {
    if (bus) {
      setEditMode(true);
      setCurrentBus(bus);
      setFormData({
        busNumber: bus.busNumber,
        model: bus.model,
        capacity: bus.capacity,
        year: bus.year,
        status: bus.status,
      });
    } else {
      setEditMode(false);
      setCurrentBus(null);
      setFormData({
        busNumber: '',
        model: '',
        capacity: '',
        year: '',
        status: 'Active',
      });
    }
    setError('');
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditMode(false);
    setCurrentBus(null);
    setError('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    if (!formData.busNumber || !formData.model || !formData.capacity || !formData.year) {
      setError('Todos los campos son requeridos');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      const busData = {
        busNumber: formData.busNumber,
        model: formData.model,
        capacity: parseInt(formData.capacity),
        year: parseInt(formData.year),
        status: formData.status,
      };

      if (editMode) {
        await busService.update(currentBus.id, busData);
        setSnackbar({ open: true, message: 'Autobus actualizado', severity: 'success' });
      } else {
        await busService.create(busData);
        setSnackbar({ open: true, message: 'Autobus creado', severity: 'success' });
      }

      handleCloseDialog();
      fetchBuses();
    } catch (error) {
      setError('Error al guardar el autobus');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Esta seguro de eliminar este autobus?')) {
      try {
        await busService.delete(id);
        setSnackbar({ open: true, message: 'Autobus eliminado', severity: 'success' });
        fetchBuses();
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
          Agregar Autobus
        </Button>
      </Box>

      <GenericTable
        columns={columns}
        data={buses}
        onEdit={handleOpenDialog}
        onDelete={handleDelete}
        title="Lista de Autobuses"
      />

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>{editMode ? 'Editar Autobus' : 'Agregar Autobus'}</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <TextField
            margin="normal"
            required
            fullWidth
            label="Numero de Autobus"
            name="busNumber"
            value={formData.busNumber}
            onChange={handleInputChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Modelo"
            name="model"
            value={formData.model}
            onChange={handleInputChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Capacidad"
            name="capacity"
            type="number"
            value={formData.capacity}
            onChange={handleInputChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Ano"
            name="year"
            type="number"
            value={formData.year}
            onChange={handleInputChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Estado"
            name="status"
            value={formData.status}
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

export default Buses;
