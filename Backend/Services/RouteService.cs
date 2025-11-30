using Microsoft.EntityFrameworkCore;
using Backend.Data;
using Backend.DTOs;
using Backend.Models;

namespace Backend.Services
{
    public class RouteService : IRouteService
    {
        private readonly ApplicationDbContext _context;

        public RouteService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<RouteDto>> GetAllRoutesAsync()
        {
            return await _context.Routes
                .Select(r => new RouteDto
                {
                    Id = r.Id,
                    RouteName = r.RouteName,
                    Origin = r.Origin,
                    Destination = r.Destination,
                    Distance = r.Distance
                })
                .ToListAsync();
        }

        public async Task<RouteDto?> GetRouteByIdAsync(int id)
        {
            var route = await _context.Routes.FindAsync(id);
            if (route == null) return null;

            return new RouteDto
            {
                Id = route.Id,
                RouteName = route.RouteName,
                Origin = route.Origin,
                Destination = route.Destination,
                Distance = route.Distance
            };
        }

        public async Task<RouteDto> CreateRouteAsync(CreateRouteDto createRouteDto)
        {
            var route = new BusRoute
            {
                RouteName = createRouteDto.RouteName,
                Origin = createRouteDto.Origin,
                Destination = createRouteDto.Destination,
                Distance = createRouteDto.Distance
            };

            _context.Routes.Add(route);
            await _context.SaveChangesAsync();

            return new RouteDto
            {
                Id = route.Id,
                RouteName = route.RouteName,
                Origin = route.Origin,
                Destination = route.Destination,
                Distance = route.Distance
            };
        }

        public async Task<RouteDto?> UpdateRouteAsync(int id, UpdateRouteDto updateRouteDto)
        {
            var route = await _context.Routes.FindAsync(id);
            if (route == null) return null;

            route.RouteName = updateRouteDto.RouteName;
            route.Origin = updateRouteDto.Origin;
            route.Destination = updateRouteDto.Destination;
            route.Distance = updateRouteDto.Distance;

            await _context.SaveChangesAsync();

            return new RouteDto
            {
                Id = route.Id,
                RouteName = route.RouteName,
                Origin = route.Origin,
                Destination = route.Destination,
                Distance = route.Distance
            };
        }

        public async Task<bool> DeleteRouteAsync(int id)
        {
            var route = await _context.Routes.FindAsync(id);
            if (route == null) return false;

            _context.Routes.Remove(route);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
