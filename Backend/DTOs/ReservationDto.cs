namespace Backend.DTOs
{
    public class ReservationDto
    {
        public int Id { get; set; }
        public int ScheduleId { get; set; }
        public string PassengerName { get; set; } = string.Empty;
        public int SeatNumber { get; set; }
        public DateTime ReservationDate { get; set; }
        public string? BusNumber { get; set; }
        public string? RouteName { get; set; }
    }

    public class CreateReservationDto
    {
        public int ScheduleId { get; set; }
        public string PassengerName { get; set; } = string.Empty;
        public int SeatNumber { get; set; }
        public DateTime ReservationDate { get; set; }
    }
}
