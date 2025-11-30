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
import { reservationService } from '../services/reservationService';
import { scheduleService } from '../services/scheduleService';

function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({
    scheduleId: '',
    passengerName: '',
    seatNumber: '',
    reservationDate: new Date().toISOString().slice(0, 16),
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [error, setError] = useState('');

  const columns = [
    { field: 'passengerName', headerName: 'Nombre del Pasajero' },
    { field: 'seatNumber', headerName: 'Numero de Asiento' },
    { field: 'busNumber', headerName: 'Autobus' },
    { field: 'routeName', headerName: 'Ruta' },
    {
      field: 'reservationDate',
      headerName: 'Fecha de Reserva',
      render: (value) => new Date(value).toLocaleString(),
    },
  ];

  useEffect(() => {
    fetchReservations();
    fetchSchedules();
  }, []);

  const fetchReservations = async () => {
    try {
      const data = await reservationService.getAll();
      setReservations(data);
    } catch (error) {
      setSnackbar({ open: true, message: 'Error de conexion', severity: 'error' });
    }
  };

  const fetchSchedules = async () => {
    try {
      const data = await scheduleService.getAll();
      setSchedules(data);
    } catch (error) {
      console.error('Error fetching schedules');
    }
  };

  const handleOpenDialog = () => {
    setFormData({
      scheduleId: '',
      passengerName: '',
      seatNumber: '',
      reservationDate: new Date().toISOString().slice(0, 16),
    });
    setError('');
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setError('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    if (!formData.scheduleId || !formData.passengerName || !formData.seatNumber || !formData.reservationDate) {
      setError('Todos los campos son requeridos');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      const reservationData = {
        scheduleId: parseInt(formData.scheduleId),
        passengerName: formData.passengerName,
        seatNumber: parseInt(formData.seatNumber),
        reservationDate: new Date(formData.reservationDate).toISOString(),
      };

      await reservationService.create(reservationData);
      setSnackbar({ open: true, message: 'Reserva creada', severity: 'success' });

      handleCloseDialog();
      fetchReservations();
    } catch (error) {
      setError('Error al crear la reserva');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Esta seguro de eliminar esta reserva?')) {
      try {
        await reservationService.delete(id);
        setSnackbar({ open: true, message: 'Reserva eliminada', severity: 'success' });
        fetchReservations();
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
          onClick={handleOpenDialog}
        >
          Agregar Reserva
        </Button>
      </Box>

      <GenericTable
        columns={columns}
        data={reservations}
        onDelete={handleDelete}
        title="Lista de Reservas"
      />

      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Agregar Reserva</DialogTitle>
        <DialogContent>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <TextField
            margin="normal"
            required
            fullWidth
            select
            label="Horario"
            name="scheduleId"
            value={formData.scheduleId}
            onChange={handleInputChange}
          >
            {schedules.map((schedule) => (
              <MenuItem key={schedule.id} value={schedule.id}>
                {schedule.busNumber} - {schedule.routeName} ({new Date(schedule.departureTime).toLocaleString()})
              </MenuItem>
            ))}
          </TextField>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Nombre del Pasajero"
            name="passengerName"
            value={formData.passengerName}
            onChange={handleInputChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Numero de Asiento"
            name="seatNumber"
            type="number"
            value={formData.seatNumber}
            onChange={handleInputChange}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            label="Fecha de Reserva"
            name="reservationDate"
            type="datetime-local"
            value={formData.reservationDate}
            onChange={handleInputChange}
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button onClick={handleSubmit} variant="contained">
            Guardar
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

export default Reservations;
