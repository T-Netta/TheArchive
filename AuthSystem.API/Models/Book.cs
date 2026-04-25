using System.ComponentModel.DataAnnotations.Schema;

namespace AuthSystem.API.Models
{
    [Table("Books")] // Explicitly tell EF to look for the 'Books' table
    public class Book
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Author { get; set; } = string.Empty;
        public string Status { get; set; } = "Available"; 

        [Column("RequestedByUserID")] // Explicitly map to your SQL column name
        public string? RequestedByUserID { get; set; } 
    }
}