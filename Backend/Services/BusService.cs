using Microsoft.EntityFrameworkCore;
using Backend.Data;
using Backend.DTOs;
using Backend.Models;

namespace Backend.Services
{
    public class BusService : IBusService
    {
        private readonly ApplicationDbContext _context;

        public BusService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<BusDto>> GetAllBusesAsync()
        {
            return await _context.Buses
                .Select(b => new BusDto
                {
                    Id = b.Id,
                    BusNumber = b.BusNumber,
                    Model = b.Model,
                    Capacity = b.Capacity,
                    Year = b.Year,
                    Status = b.Status
                })
                .ToListAsync();
        }

        public async Task<BusDto?> GetBusByIdAsync(int id)
        {
            var bus = await _context.Buses.FindAsync(id);
            if (bus == null) return null;

            return new BusDto
            {
                Id = bus.Id,
                BusNumber = bus.BusNumber,
                Model = bus.Model,
                Capacity = bus.Capacity,
                Year = bus.Year,
                Status = bus.Status
            };
        }

        public async Task<BusDto> CreateBusAsync(CreateBusDto createBusDto)
        {
            var bus = new Bus
            {
                BusNumber = createBusDto.BusNumber,
                Model = createBusDto.Model,
                Capacity = createBusDto.Capacity,
                Year = createBusDto.Year,
                Status = createBusDto.Status
            };

            _context.Buses.Add(bus);
            await _context.SaveChangesAsync();

            return new BusDto
            {
                Id = bus.Id,
                BusNumber = bus.BusNumber,
                Model = bus.Model,
                Capacity = bus.Capacity,
                Year = bus.Year,
                Status = bus.Status
            };
        }

        public async Task<BusDto?> UpdateBusAsync(int id, UpdateBusDto updateBusDto)
        {
            var bus = await _context.Buses.FindAsync(id);
            if (bus == null) return null;

            bus.BusNumber = updateBusDto.BusNumber;
            bus.Model = updateBusDto.Model;
            bus.Capacity = updateBusDto.Capacity;
            bus.Year = updateBusDto.Year;
            bus.Status = updateBusDto.Status;

            await _context.SaveChangesAsync();

            return new BusDto
            {
                Id = bus.Id,
                BusNumber = bus.BusNumber,
                Model = bus.Model,
                Capacity = bus.Capacity,
                Year = bus.Year,
                Status = bus.Status
            };
        }

        public async Task<bool> DeleteBusAsync(int id)
        {
            var bus = await _context.Buses.FindAsync(id);
            if (bus == null) return false;

            _context.Buses.Remove(bus);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
