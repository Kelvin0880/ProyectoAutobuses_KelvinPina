namespace Backend.Models
{
    public class Reservation
    {
        public int Id { get; set; }
        public int ScheduleId { get; set; }
        public string PassengerName { get; set; } = string.Empty;
        public int SeatNumber { get; set; }
        public DateTime ReservationDate { get; set; }

        public Schedule Schedule { get; set; } = null!;
    }
}
