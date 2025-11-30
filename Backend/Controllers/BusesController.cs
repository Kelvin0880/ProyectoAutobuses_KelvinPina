using Microsoft.AspNetCore.Mvc;
using Backend.DTOs;
using Backend.Services;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BusesController : ControllerBase
    {
        private readonly IBusService _busService;

        public BusesController(IBusService busService)
        {
            _busService = busService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<BusDto>>> GetBuses()
        {
            var buses = await _busService.GetAllBusesAsync();
            return Ok(buses);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<BusDto>> GetBus(int id)
        {
            var bus = await _busService.GetBusByIdAsync(id);
            if (bus == null)
            {
                return NotFound(new { message = "Bus not found" });
            }
            return Ok(bus);
        }

        [HttpPost]
        public async Task<ActionResult<BusDto>> CreateBus(CreateBusDto createBusDto)
        {
            var bus = await _busService.CreateBusAsync(createBusDto);
            return CreatedAtAction(nameof(GetBus), new { id = bus.Id }, bus);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<BusDto>> UpdateBus(int id, UpdateBusDto updateBusDto)
        {
            var bus = await _busService.UpdateBusAsync(id, updateBusDto);
            if (bus == null)
            {
                return NotFound(new { message = "Bus not found" });
            }
            return Ok(bus);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteBus(int id)
        {
            var result = await _busService.DeleteBusAsync(id);
            if (!result)
            {
                return NotFound(new { message = "Bus not found" });
            }
            return NoContent();
        }
    }
}
