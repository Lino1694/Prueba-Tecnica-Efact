import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Document } from '../../services/document';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-document-viewer',
  imports: [CommonModule],
  templateUrl: './document-viewer.html',
  styleUrl: './document-viewer.css',
})
export class DocumentViewer implements OnInit, AfterViewInit {
  ticket: string = '571cc3a3-5b1f-4855-af26-0de6e7c5475f';
  xmlContent: string = '';
  cdrContent: string = '';
  pdfUrl: SafeResourceUrl = '';
  errorMessage: string = '';
  activeTab: string = 'document';

  constructor(
    private documentService: Document,
    private auth: Auth,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    if (!this.auth.isAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }

  ngAfterViewInit() {
    // Automatically preview PDF after view is initialized
    if (this.auth.isAuthenticated()) {
      setTimeout(() => {
        this.previewPdf();
      }, 0);
    }
  }

  selectTab(tab: string) {
    this.activeTab = tab;
    // Clear current content when switching tabs
    this.xmlContent = '';
    this.cdrContent = '';
    this.pdfUrl = '';
    this.errorMessage = '';
  }

  previewPdf() {
    this.documentService.getPdf(this.ticket).subscribe({
      next: (blob) => {
        const objectUrl = URL.createObjectURL(blob);
        this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(objectUrl);
        this.xmlContent = '';
        this.cdrContent = '';
        this.errorMessage = '';
      },
      error: (error) => {
        this.errorMessage = 'Error loading PDF preview';
      }
    });
  }

  previewXml() {
    this.documentService.getXml(this.ticket).subscribe({
      next: (blob) => {
        const reader = new FileReader();
        reader.onload = () => {
          this.xmlContent = reader.result as string;
          this.pdfUrl = '';
          this.cdrContent = '';
          this.errorMessage = '';
        };
        reader.readAsText(blob);
      },
      error: (error) => {
        this.errorMessage = 'Error loading XML preview';
      }
    });
  }

  previewCdr() {
    this.documentService.getCdr(this.ticket).subscribe({
      next: (blob) => {
        const reader = new FileReader();
        reader.onload = () => {
          this.cdrContent = reader.result as string;
          this.pdfUrl = '';
          this.xmlContent = '';
          this.errorMessage = '';
        };
        reader.readAsText(blob);
      },
      error: (error) => {
        this.errorMessage = 'Error loading CDR preview';
      }
    });
  }

  downloadPdf() {
    this.documentService.getPdf(this.ticket).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `document_${this.ticket}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.errorMessage = '';
      },
      error: (error) => {
        this.errorMessage = 'Error downloading PDF';
      }
    });
  }

  downloadXml() {
    this.documentService.getXml(this.ticket).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `document_${this.ticket}.xml`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.errorMessage = '';
      },
      error: (error) => {
        this.errorMessage = 'Error downloading XML';
      }
    });
  }

  downloadCdr() {
    this.documentService.getCdr(this.ticket).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `document_${this.ticket}.cdr`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.errorMessage = '';
      },
      error: (error) => {
        this.errorMessage = 'Error downloading CDR';
      }
    });
  }

  clearContent() {
    this.xmlContent = '';
    this.cdrContent = '';
    this.pdfUrl = '';
    this.errorMessage = '';
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
