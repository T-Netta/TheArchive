import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Book {
  id: number;
  title: string;
  author: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookService {
  // Triple-check your C# port here
  private apiUrl = 'http://localhost:5159/api/books'; 

  constructor(private http: HttpClient) { }

  private getHeaders() {
    const token = localStorage.getItem('authToken');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

 getBooks(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  requestBook(bookId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/request/${bookId}`, {});
  }
 updateBook(book: any): Observable<any> {
  const id = book.Id || book.id;
  // Ensure you are passing the headers as the SECOND argument for PUT
  return this.http.put(`${this.apiUrl}/${id}`, book, { headers: this.getHeaders() });
}
 
}