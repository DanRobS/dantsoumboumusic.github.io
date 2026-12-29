import { Component, Input } from '@angular/core';
import { NgxExtendedPdfViewerModule, NgxExtendedPdfViewerService } from 'ngx-extended-pdf-viewer';

@Component({
  selector: 'music-project',
  imports: [NgxExtendedPdfViewerModule],
  templateUrl: './music-project.html',
  styleUrls: ['./music-project.css', '../../homepage/common.css'],
})
export class MusicProject {
  @Input() imageSource: string = '';
  @Input() alt: string = '';
  @Input() projectName: string = '';
  @Input() spotifyLink: string = '';
  @Input() appleMusicLink: string = '';
  @Input() youTubeMusicLink: string = '';
  @Input() deezerLink: string = '';
  @Input() soundcloudLink: string = '';
  @Input() songsList: Array<string> = [];
  selectedSong: string | null = null;

  constructor(private pdfViewerService: NgxExtendedPdfViewerService) {}

  onDocumentLoaded() {
    setTimeout(() => {
      const pageView = (this.pdfViewerService as any).PDFViewerApplication.pdfViewer.getPageView(0);
      if (pageView) {
        (pageView as any).update(pageView.scale, pageView.rotation);
      }
    }, 200);
  }

  openPdf(pdf: string) {
    this.selectedSong = pdf;
  }

  close() {
    this.selectedSong = null;
  }
}
