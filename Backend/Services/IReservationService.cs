using Backend.DTOs;

namespace Backend.Services
{
    public interface IReservationService
    {
        Task<IEnumerable<ReservationDto>> GetAllReservationsAsync();
        Task<ReservationDto?> GetReservationByIdAsync(int id);
        Task<ReservationDto> CreateReservationAsync(CreateReservationDto createReservationDto);
        Task<bool> DeleteReservationAsync(int id);
    }
}
