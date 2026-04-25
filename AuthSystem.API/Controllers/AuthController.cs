using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using AuthSystem.API.Models;
using AuthSystem.API.DTOs;
using AuthSystem.API.Data;

namespace AuthSystem.API.Controllers;

[Route("api/[controller]")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;

    public AuthController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto request)
    {
        Console.WriteLine($"\n[AUTH] Registering user: {request.Username}");

        // BCrypt handles the salt automatically within the HashPassword method
        string passwordHash = BCrypt.Net.BCrypt.HashPassword(request.Password);

        var user = new User
        {
            Username = request.Username,
            Email = request.Email,
            PasswordHash = passwordHash,
            RoleId = 3 // Default Role
        };

        try
        {
            _context.Users.Add(user);
            int result = await _context.SaveChangesAsync();
            return Ok(new { message = "User registered successfully!", dbResponse = result });
        }
        catch (Exception ex)
        {
            Console.WriteLine($"[AUTH] ERROR: {ex.Message}");
            return BadRequest(ex.Message);
        }
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto request)
    {
        // 1. Find the user by username
        var user = await _context.Users
            .Include(u => u.Role)
            .FirstOrDefaultAsync(u => u.Username == request.Username);

        // 2. Use BCrypt.Verify to check the plain text password against the stored hash
        if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
        {
            return BadRequest("Invalid username or password.");
        }

        // 3. Generate the actual JWT key
        var token = GenerateJwtToken(user);

        return Ok(new
        {
            Token = token,
            username = user.Username,
            roleId = user.RoleId
        });
    }

private string GenerateJwtToken(User user)
{
    var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes("YourSuperSecretKey123!_KeepItLong"));
    var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

    // FIX: Don't rely on the 'Role' object being joined. Use the RoleId directly.
    string roleName = "Researcher"; // Default
    if (user.RoleId == 3) roleName = "Admin";
    else if (user.RoleId == 2) roleName = "Librarian";

    var claims = new[]
    {
        new Claim(ClaimTypes.Name, user.Username),
        new Claim(ClaimTypes.Role, roleName),
        new Claim("id", user.Id.ToString())
    };

    var token = new JwtSecurityToken(
        issuer: "localhost",
        audience: "localhost",
        claims: claims,
        expires: DateTime.Now.AddDays(1),
        signingCredentials: creds
    );

    return new JwtSecurityTokenHandler().WriteToken(token);
}


}