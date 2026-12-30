import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({providedIn:'root'})
export class ApiService {
  private base = 'http://localhost:8080/api';
  constructor(private http: HttpClient) {}

  list(resource: string): Observable<any[]> { return this.http.get<any[]>(`${this.base}/${resource}`); }
  get(resource: string, id: number): Observable<any> { return this.http.get<any>(`${this.base}/${resource}/${id}`); }
  create(resource: string, data: any): Observable<any> { return this.http.post(`${this.base}/${resource}`, data); }
  update(resource: string, id: number, data: any): Observable<any> { return this.http.put(`${this.base}/${resource}/${id}`, data); }
  remove(resource: string, id: number): Observable<any> { return this.http.delete(`${this.base}/${resource}/${id}`); }
  dashboard(): Observable<any> { return this.http.get(`${this.base}/dashboard`); }
}
