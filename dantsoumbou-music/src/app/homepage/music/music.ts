import { Component } from '@angular/core';
import { PreviousArrow } from '../../components/previous-arrow/previous-arrow';
import { MusicProject } from '../../components/music-project/music-project';


@Component({
  selector: 'app-music',
  imports: [PreviousArrow, MusicProject],
  templateUrl: './music.html',
  styleUrls: ['./music.css','../../homepage/common.css']
})
export class Music {}
