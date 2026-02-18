import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

import { SeriesService } from '../../services/series/series';
import { Serie } from '../../models/serie.model';

@Component({
  selector: 'app-new',
  standalone: true,
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './new.html',
  styleUrl: './new.css',
})
export class NewComponent {

  createdId: number | null = null;

  form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    channel: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    rating: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(0), Validators.max(10)],
    }),
  });

  constructor(
    private seriesService: SeriesService,
    private router: Router
  ) {}

  get title() {
    return this.form.controls.title;
  }
  get channel() {
    return this.form.controls.channel;
  }
  get rating() {
    return this.form.controls.rating;
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: Serie = {
      title: this.title.value,
      channel: this.channel.value,
      rating: Number(this.rating.value),
    };

    this.seriesService.create(payload).subscribe({
      next: (created) => {
        this.createdId = created.id ?? null;
        this.router.navigate(['/home'], {state: { createdId: created.id}
        });
      },
      error: (e) => console.error('Error creando serie:', e),
    });
  }
}
