import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Observable } from 'rxjs';

import { SeriesService } from '../../services/series/series';
import { Serie } from '../../models/serie.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  
  series$: Observable<Serie[]>;

  constructor(private seriesService: SeriesService) {
    this.series$ = this.seriesService.getAll();
  }
  

}
