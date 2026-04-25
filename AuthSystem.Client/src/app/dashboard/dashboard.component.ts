import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; 
import { BookService } from '../services/book.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentView: string = 'library'; 
  userRole: string = localStorage.getItem('userRole') || 'Researcher';
  
  books: any[] = [];
  allUsers: any[] = [];

  constructor(
    private bookService: BookService,
    private userService: UserService,
    private router: Router 
  ) {}

  ngOnInit() {
    this.loadBooks();
    if (this.userRole === 'Admin') {
      this.loadUsers();
    }
  }

  loadBooks() {
    this.bookService.getBooks().subscribe({
      next: (res: any) => this.books = res,
      error: (err: any) => console.error('Archive Retrieval Error:', err)
    });
  }

  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (data: any[]) => {
        this.allUsers = data;
        console.log('Personnel Records Sync:', this.allUsers);
      },
      error: (err: any) => console.error("Unauthorized access to personnel records", err)
    });
  }

  getUserRoleName(roleId: any): string {
    const id = Number(roleId);
    switch (id) {
      case 3: return 'Admin';
      case 2: return 'Librarian';
      case 1: return 'Researcher';
      default: return 'Unknown';
    }
  }

  logout() {
    localStorage.removeItem('userRole');
    localStorage.removeItem('authToken');
    this.router.navigate(['/login']).then(() => {
      window.location.reload();
    });
  }

  requestBook(book: any) {
    console.log(`Requesting: ${book.Title || book.title}`);
  }

  toggleAvailability(book: any) {
    // 1. Prepare the updated object
    const currentStatus = book.Status || book.status;
    const updatedBook = { 
      ...book, 
      Status: currentStatus === 'Available' ? 'Checked Out' : 'Available',
      status: currentStatus === 'Available' ? 'Checked Out' : 'Available' 
    };

    // 2. Call your existing updateBook method
    this.bookService.updateBook(updatedBook).subscribe({
      next: () => {
        // Update local state
        if (book.hasOwnProperty('Status')) book.Status = updatedBook.Status;
        if (book.hasOwnProperty('status')) book.status = updatedBook.status;
      },
      error: (err: any) => console.error("Update failed", err)
    });
  }

changeUserRole(user: any, event: any) {
    const newRoleId = Number(event.target.value);
    
    // Create the update payload using your existing property casings
    const updatedUser = { 
      ...user, 
      RoleId: newRoleId, // For C# Backend
      roleId: newRoleId  // For JSON local state
    };

    console.log(`Updating ${user.Username || user.username} to Level ${newRoleId}`);

    // This now works because 'updateUser' exists in the service
    this.userService.updateUser(updatedUser).subscribe({
      next: () => {
        // Reflect change in the UI table immediately
        if (user.hasOwnProperty('RoleId')) user.RoleId = newRoleId;
        if (user.hasOwnProperty('roleId')) user.roleId = newRoleId;
        alert("Clearance updated successfully.");
      },
      error: (err: any) => {
        console.error("Clearance update failed", err);
        alert("Failed to update personnel clearance.");
      }
    });
  }
}