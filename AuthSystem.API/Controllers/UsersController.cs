using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AuthSystem.API.Data;
using AuthSystem.API.Models;
using Microsoft.AspNetCore.Authorization;

namespace AuthSystem.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")] // Only Admins can touch user permissions
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UsersController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Users (Get all researchers for the management table)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<User>>> GetUsers()
        {
            // We return all users so the Admin can see the list
            return await _context.Users.ToListAsync();
        }

  [Authorize(Roles = "Admin")]
[HttpPut("{id}")]
public async Task<IActionResult> UpdateUserRole(int id, [FromBody] System.Text.Json.JsonElement body)
{
    var user = await _context.Users.FindAsync(id);
    if (user == null) return NotFound();

    // This looks for "roleId" or "RoleId" regardless of casing
    if (body.TryGetProperty("roleId", out var roleElement) || 
        body.TryGetProperty("RoleId", out roleElement))
    {
        user.RoleId = roleElement.GetInt32();
        await _context.SaveChangesAsync();
        return Ok(new { message = "Clearance updated successfully." });
    }

    return BadRequest("The Archive could not find a 'roleId' in your request.");
}
    }
     public class RoleUpdateDto
        {
        public int RoleId { get; set; }
        }
}