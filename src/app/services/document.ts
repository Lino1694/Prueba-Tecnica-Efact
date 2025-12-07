import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Auth } from './auth';

@Injectable({
  providedIn: 'root',
})
export class Document {
  constructor(private http: HttpClient, private auth: Auth) {}

  private getHeaders(): HttpHeaders {
    const token = this.auth.getToken();
    console.log('Using token for request:', token ? token.substring(0, 20) + '...' : 'No token');
    if (!token) {
      throw new Error('No authentication token available');
    }
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  getCdr(ticket: string): Observable<Blob> {
    const url = `/api-efact-ose/v1/cdr/${ticket}`;
    return this.http.get(url, { headers: this.getHeaders(), responseType: 'blob' });
  }

  getXml(ticket: string): Observable<Blob> {
    const url = `/api-efact-ose/v1/xml/${ticket}`;
    return this.http.get(url, { headers: this.getHeaders(), responseType: 'blob' });
  }

  getPdf(ticket: string): Observable<Blob> {
    const url = `/api-efact-ose/v1/pdf/${ticket}`;
    return this.http.get(url, { headers: this.getHeaders(), responseType: 'blob' });
  }
}
