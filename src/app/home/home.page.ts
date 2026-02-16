import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonTextarea, IonCard, IonCardHeader, IonCardTitle, 
  IonCardContent, IonSpinner, IonLabel, IonIcon, IonItem 
} from '@ionic/angular/standalone';
import { GeminiService } from '../services/gemini';

// IMPORT RXJS (Wajib ada)
import { Subject, of } from 'rxjs';
import { debounceTime, switchMap, catchError } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule, 
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonTextarea, IonCard, IonCardHeader, IonCardTitle, 
    IonCardContent, IonSpinner, IonLabel, IonIcon,
  ],
})
export class HomePage implements OnInit {
  
  inputKalimat = '';    // Teks yang diketik user
  hasilCek: any = null; // Data JSON hasil balasan AI
  isLoading = false;    // Status loading

  // Subject adalah 'pipa' untuk mengalirkan data ketikan
  private searchSubject = new Subject<string>();

  constructor(private geminiService: GeminiService) {}

  ngOnInit() {
    // SETUP PIPELINE RXJS
    this.searchSubject.pipe(
      debounceTime(1000), // 1. Tunggu 1 detik setelah user berhenti ngetik (Hemat API)
      switchMap((text) => {
        // 2. Jika text kosong, jangan panggil API
        if (!text || text.trim() === '') {
          this.isLoading = false;
          return of(null);
        }

        // 3. Siapkan Prompt KHUSUS agar outputnya JSON
        const prompt = `
          Check grammar for this English text: "${text}". 
          If correct, return valid JSON: { "status": "Correct", "correction": "" }. 
          If incorrect, return valid JSON: { "status": "Incorrect", "correction": "FIXED_SENTENCE_HERE" }.
          Strictly return ONLY the JSON string. Do not use Markdown block.
        `;

        // 4. Panggil API (SwitchMap akan membatalkan request lama jika ada request baru)
        return this.geminiService.generateText(prompt).pipe(
          catchError(err => {
            console.error('Error API', err);
            this.isLoading = false;
            return of(null); // Kembalikan null jika error agar stream tidak mati
          })
        );
      })
    ).subscribe((response: any) => {
      // 5. Bagian ini dijalankan saat data dari AI diterima
      this.isLoading = false;
      
      if (response) {
        try {
          // Ambil text dari response Google
          let rawText = response.candidates[0].content.parts[0].text;
          
          // Bersihkan jika ada format markdown (```json ... ```)
          rawText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
          
          // Ubah String JSON menjadi Object Javascript
          this.hasilCek = JSON.parse(rawText);
          
        } catch (e) {
          console.error('Gagal parsing JSON', e);
        }
      }
    });
  }

  // Fungsi ini dipanggil setiap kali user mengetik huruf
  onTyping(event: any) {
    const val = event.target.value;
    this.isLoading = true;   // Mulai loading
    this.hasilCek = null;    // Hapus hasil sebelumnya
    this.searchSubject.next(val); // Masukkan text ke dalam "Pipa" Subject
  }
}