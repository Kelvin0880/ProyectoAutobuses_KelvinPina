namespace Backend.DTOs
{
    public class BusDto
    {
        public int Id { get; set; }
        public string BusNumber { get; set; } = string.Empty;
        public string Model { get; set; } = string.Empty;
        public int Capacity { get; set; }
        public int Year { get; set; }
        public string Status { get; set; } = string.Empty;
    }

    public class CreateBusDto
    {
        public string BusNumber { get; set; } = string.Empty;
        public string Model { get; set; } = string.Empty;
        public int Capacity { get; set; }
        public int Year { get; set; }
        public string Status { get; set; } = string.Empty;
    }

    public class UpdateBusDto
    {
        public string BusNumber { get; set; } = string.Empty;
        public string Model { get; set; } = string.Empty;
        public int Capacity { get; set; }
        public int Year { get; set; }
        public string Status { get; set; } = string.Empty;
    }
}
