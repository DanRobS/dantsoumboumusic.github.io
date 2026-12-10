import { Component } from '@angular/core';
import { PreviousArrow } from '../../components/previous-arrow/previous-arrow';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';

@Component({
  selector: 'app-poetry',
  imports: [PreviousArrow, NgxExtendedPdfViewerModule],
  templateUrl: './poetry.html',
  styleUrls: ['./poetry.css','../common.css'],
})
export class Poetry {

  poemTitles: Array<string> = ['Trop de Questions', 'Test'];
}
