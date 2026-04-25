namespace AuthSystem.API.Models;

public class User
{
    public int Id { get; set; }
    public string Username { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;

    // Role-Based Access Control (RBAC)
    public int RoleId { get; set; }
    public Role Role { get; set; } = null!;
}

