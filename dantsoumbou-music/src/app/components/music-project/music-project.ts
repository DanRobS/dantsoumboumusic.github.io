import { Component, Input } from '@angular/core';

@Component({
  selector: 'music-project',
  imports: [],
  templateUrl: './music-project.html',
  styleUrls: ['./music-project.css','../../homepage/common.css']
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

}
