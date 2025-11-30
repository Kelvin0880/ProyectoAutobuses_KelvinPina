using Microsoft.EntityFrameworkCore;
using Backend.Data;
using Backend.DTOs;
using Backend.Models;

namespace Backend.Services
{
    public class ScheduleService : IScheduleService
    {
        private readonly ApplicationDbContext _context;

        public ScheduleService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<ScheduleDto>> GetAllSchedulesAsync()
        {
            return await _context.Schedules
                .Include(s => s.Bus)
                .Include(s => s.Route)
                .Select(s => new ScheduleDto
                {
                    Id = s.Id,
                    BusId = s.BusId,
                    RouteId = s.RouteId,
                    DepartureTime = s.DepartureTime,
                    ArrivalTime = s.ArrivalTime,
                    BusNumber = s.Bus.BusNumber,
                    RouteName = s.Route.RouteName
                })
                .ToListAsync();
        }

        public async Task<ScheduleDto?> GetScheduleByIdAsync(int id)
        {
            var schedule = await _context.Schedules
                .Include(s => s.Bus)
                .Include(s => s.Route)
                .FirstOrDefaultAsync(s => s.Id == id);

            if (schedule == null) return null;

            return new ScheduleDto
            {
                Id = schedule.Id,
                BusId = schedule.BusId,
                RouteId = schedule.RouteId,
                DepartureTime = schedule.DepartureTime,
                ArrivalTime = schedule.ArrivalTime,
                BusNumber = schedule.Bus.BusNumber,
                RouteName = schedule.Route.RouteName
            };
        }

        public async Task<ScheduleDto> CreateScheduleAsync(CreateScheduleDto createScheduleDto)
        {
            var schedule = new Schedule
            {
                BusId = createScheduleDto.BusId,
                RouteId = createScheduleDto.RouteId,
                DepartureTime = createScheduleDto.DepartureTime,
                ArrivalTime = createScheduleDto.ArrivalTime
            };

            _context.Schedules.Add(schedule);
            await _context.SaveChangesAsync();

            await _context.Entry(schedule).Reference(s => s.Bus).LoadAsync();
            await _context.Entry(schedule).Reference(s => s.Route).LoadAsync();

            return new ScheduleDto
            {
                Id = schedule.Id,
                BusId = schedule.BusId,
                RouteId = schedule.RouteId,
                DepartureTime = schedule.DepartureTime,
                ArrivalTime = schedule.ArrivalTime,
                BusNumber = schedule.Bus.BusNumber,
                RouteName = schedule.Route.RouteName
            };
        }

        public async Task<ScheduleDto?> UpdateScheduleAsync(int id, UpdateScheduleDto updateScheduleDto)
        {
            var schedule = await _context.Schedules
                .Include(s => s.Bus)
                .Include(s => s.Route)
                .FirstOrDefaultAsync(s => s.Id == id);

            if (schedule == null) return null;

            schedule.BusId = updateScheduleDto.BusId;
            schedule.RouteId = updateScheduleDto.RouteId;
            schedule.DepartureTime = updateScheduleDto.DepartureTime;
            schedule.ArrivalTime = updateScheduleDto.ArrivalTime;

            await _context.SaveChangesAsync();

            return new ScheduleDto
            {
                Id = schedule.Id,
                BusId = schedule.BusId,
                RouteId = schedule.RouteId,
                DepartureTime = schedule.DepartureTime,
                ArrivalTime = schedule.ArrivalTime,
                BusNumber = schedule.Bus.BusNumber,
                RouteName = schedule.Route.RouteName
            };
        }

        public async Task<bool> DeleteScheduleAsync(int id)
        {
            var schedule = await _context.Schedules.FindAsync(id);
            if (schedule == null) return false;

            _context.Schedules.Remove(schedule);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
