using CarRental.API.Data;
using CarRental.API.DTOs;
using CarRental.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace CarRental.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class BookingsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BookingsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetBookings()
        {
            var userRole = User.FindFirst(ClaimTypes.Role)?.Value;
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

            IQueryable<Booking> query = _context.Bookings.Include(b => b.Car).Include(b => b.User);

            if (userRole != "Admin")
            {
                // Customer only sees their bookings
                query = query.Where(b => b.UserId == userId);
            }

            var bookings = await query.OrderByDescending(b => b.StartDate).ToListAsync();

            // Prevent circular ref serialization loop manually by shaping response
            var result = bookings.Select(b => new {
                b.Id,
                b.StartDate,
                b.EndDate,
                b.TotalPrice,
                b.Status,
                Car = new { b.Car!.Id, b.Car.Make, b.Car.Model },
                User = new { b.User!.Id, b.User.Name, b.User.Email }
            });

            return Ok(result);
        }

        [HttpPost]
        public async Task<IActionResult> CreateBooking(BookingRequestDto request)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

            var car = await _context.Cars.FindAsync(request.CarId);
            if (car == null || !car.IsAvailable) return BadRequest("Car is not available.");

            // Basic check for overlapping dates (keep it simple for academic project)
            var existingBooking = await _context.Bookings
                .AnyAsync(b => b.CarId == request.CarId && b.Status == "Active" &&
                               ((request.StartDate >= b.StartDate && request.StartDate <= b.EndDate) ||
                                (request.EndDate >= b.StartDate && request.EndDate <= b.EndDate)));
            
            if (existingBooking) return BadRequest("Car is already booked for these dates.");

            var days = (request.EndDate - request.StartDate).Days;
            if (days < 1) days = 1;

            var booking = new Booking
            {
                UserId = userId,
                CarId = request.CarId,
                StartDate = request.StartDate,
                EndDate = request.EndDate,
                TotalPrice = days * car.PricePerDay,
                Status = "Active"
            };

            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();

            return Ok(booking);
        }

        [HttpPut("{id}/cancel")]
        public async Task<IActionResult> CancelBooking(int id)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var userRole = User.FindFirst(ClaimTypes.Role)?.Value;

            var booking = await _context.Bookings.FindAsync(id);
            if (booking == null) return NotFound();

            if (userRole != "Admin" && booking.UserId != userId)
                return Forbid();

            booking.Status = "Cancelled";
            await _context.SaveChangesAsync();

            return Ok(new { message = "Booking cancelled" });
        }
    }
}
