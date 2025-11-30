using Microsoft.EntityFrameworkCore;
using Backend.Data;
using Backend.DTOs;
using Backend.Models;

namespace Backend.Services
{
    public class ReservationService : IReservationService
    {
        private readonly ApplicationDbContext _context;

        public ReservationService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<ReservationDto>> GetAllReservationsAsync()
        {
            return await _context.Reservations
                .Include(r => r.Schedule)
                    .ThenInclude(s => s.Bus)
                .Include(r => r.Schedule)
                    .ThenInclude(s => s.Route)
                .Select(r => new ReservationDto
                {
                    Id = r.Id,
                    ScheduleId = r.ScheduleId,
                    PassengerName = r.PassengerName,
                    SeatNumber = r.SeatNumber,
                    ReservationDate = r.ReservationDate,
                    BusNumber = r.Schedule.Bus.BusNumber,
                    RouteName = r.Schedule.Route.RouteName
                })
                .ToListAsync();
        }

        public async Task<ReservationDto?> GetReservationByIdAsync(int id)
        {
            var reservation = await _context.Reservations
                .Include(r => r.Schedule)
                    .ThenInclude(s => s.Bus)
                .Include(r => r.Schedule)
                    .ThenInclude(s => s.Route)
                .FirstOrDefaultAsync(r => r.Id == id);

            if (reservation == null) return null;

            return new ReservationDto
            {
                Id = reservation.Id,
                ScheduleId = reservation.ScheduleId,
                PassengerName = reservation.PassengerName,
                SeatNumber = reservation.SeatNumber,
                ReservationDate = reservation.ReservationDate,
                BusNumber = reservation.Schedule.Bus.BusNumber,
                RouteName = reservation.Schedule.Route.RouteName
            };
        }

        public async Task<ReservationDto> CreateReservationAsync(CreateReservationDto createReservationDto)
        {
            var reservation = new Reservation
            {
                ScheduleId = createReservationDto.ScheduleId,
                PassengerName = createReservationDto.PassengerName,
                SeatNumber = createReservationDto.SeatNumber,
                ReservationDate = createReservationDto.ReservationDate
            };

            _context.Reservations.Add(reservation);
            await _context.SaveChangesAsync();

            await _context.Entry(reservation)
                .Reference(r => r.Schedule)
                .Query()
                .Include(s => s.Bus)
                .Include(s => s.Route)
                .LoadAsync();

            return new ReservationDto
            {
                Id = reservation.Id,
                ScheduleId = reservation.ScheduleId,
                PassengerName = reservation.PassengerName,
                SeatNumber = reservation.SeatNumber,
                ReservationDate = reservation.ReservationDate,
                BusNumber = reservation.Schedule.Bus.BusNumber,
                RouteName = reservation.Schedule.Route.RouteName
            };
        }

        public async Task<bool> DeleteReservationAsync(int id)
        {
            var reservation = await _context.Reservations.FindAsync(id);
            if (reservation == null) return false;

            _context.Reservations.Remove(reservation);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
