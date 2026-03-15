using System;

namespace CarRental.API.DTOs
{
    public class BookingRequestDto
    {
        public int CarId { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
    }
}
