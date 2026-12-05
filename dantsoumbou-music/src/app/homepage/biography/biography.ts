import { Component } from '@angular/core';
import { PreviousArrow } from '../../components/previous-arrow/previous-arrow';

@Component({
  selector: 'app-biography',
  imports: [PreviousArrow],
  templateUrl: './biography.html',
  styleUrls: ['./biography.css', '../common.css']
})
export class Biography {}
