import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  
  // GANTI DENGAN API KEY ANDA
  private apiKey = 'GANTI_DENGAN_API_KEY_ANDA'; 
  
  private apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

  constructor(private http: HttpClient) { }

  generateText(prompt: string): Observable<any> {
    const url = `${this.apiUrl}?key=${this.apiKey}`;
    const body = {
      contents: [{
        parts: [{ text: prompt }]
      }]
    };
    // Mengembalikan Observable (Stream data)
    return this.http.post<any>(url, body);
  }
}