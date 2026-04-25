using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AuthSystem.API.Data; 
using AuthSystem.API.Models;
using Microsoft.AspNetCore.Authorization;

namespace AuthSystem.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize] 
    public class BooksController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BooksController(AppDbContext context)
        {
            _context = context;
        }

        // 1. GET: api/Books (Everyone can see the archive)
        [HttpGet]
        [AllowAnonymous]
        public async Task<ActionResult<IEnumerable<Book>>> GetBooks()
        {
            return await _context.Books.ToListAsync();
        }

        // 2. PUT: api/Books/5 (The main update method for Modify Log)
        // Accessible by Librarians and Admins
        [HttpPut("{id}")]
        [Authorize(Roles = "Librarian,Admin")]
        public async Task<IActionResult> PutBook(int id, Book book)
        {
            if (id != book.Id) return BadRequest("Archive ID Mismatch");

            _context.Entry(book).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Books.Any(e => e.Id == id)) return NotFound();
                throw;
            }

            return NoContent();
        }

        // 3. POST: api/Books/request/5 (Researchers only)
        [HttpPost("request/{id}")]
        [Authorize(Roles = "Researcher")] // Updated from 'User' to 'Researcher'
        public async Task<IActionResult> RequestBook(int id)
        {
            var book = await _context.Books.FindAsync(id);
            if (book == null) return NotFound("Oops! We couldn't find that volume.");

            book.Status = "Requested"; 
            await _context.SaveChangesAsync();
            return Ok(new { message = "Request logged in the Archive!" });
        }

        // 4. PUT: api/Books/status/5 (Optional specialized status update)
        [HttpPut("status/{id}")]
        [Authorize(Roles = "Librarian,Admin")]
        public async Task<IActionResult> UpdateBookStatus(int id, [FromBody] string newStatus)
        {
            var book = await _context.Books.FindAsync(id);
            if (book == null) return NotFound();

            book.Status = newStatus;
            await _context.SaveChangesAsync();
            return Ok();
        }
    }
}