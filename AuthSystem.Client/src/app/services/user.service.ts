import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  // Matching your backend port 5159
  private apiUrl = 'http://localhost:5159/api/users';

  constructor(private http: HttpClient) { }

  private getHeaders() {
    const token = localStorage.getItem('authToken'); // Ensure this matches the key in login
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  updateUser(user: any): Observable<any> {
    const id = user.id || user.Id;
    return this.http.put(`${this.apiUrl}/${id}`, user, { headers: this.getHeaders() });
  }

 updateUserRole(userId: number, newRoleId: number): Observable<any> {
  const url = `${this.apiUrl}/${userId}`;
  const body = { roleId: newRoleId };
  return this.http.put(url, newRoleId, { headers: this.getHeaders() });
}
}