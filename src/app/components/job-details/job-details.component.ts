import { Component, OnInit } from '@angular/core';
import { JobDetailsService } from '../../services/job-details.service';
import { finalize, forkJoin, map, Observable } from 'rxjs';
import { Job } from '../../interfaces/job.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-job-details',
  imports: [CommonModule],
  templateUrl: './job-details.component.html',
  styleUrl: './job-details.component.scss'
})
export class JobDetailsComponent implements OnInit {
  jobs: Job[] = [];
  private ids: number[] = [];
  private pageSize = 6;
  private nextIndex = 0;
  loading = false;

  constructor(private readonly jobDetailsService: JobDetailsService) { }

  ngOnInit(): void {
    this.jobDetailsService.getIds().subscribe(ids => {
      this.ids = ids || [];
      this.loadNext();
    })
  }

  handleClick(): void {
    this.loadNext();
  }

  getJobIds(): void {
    this.jobDetailsService.getIds().subscribe(ids => {
      ids.map(id => this.jobDetailsService.getJob(id).subscribe(job => {
        let jobModified = { ...job, postedTime: Number(job.time) * 1000}
        this.jobs.push(jobModified);
      }))
    });
  }

  private loadNext(): void {
    if (this.loading) return;
    const slice = this.ids.slice(this.nextIndex, this.nextIndex + this.pageSize);
    if (slice.length === 0) return;

    this.loading = true;
    const requests = slice.map(id =>
      this.jobDetailsService.getJob(id).pipe(
        map(job => ({ ...job, postedTime: Number(job.time) * 1000}))
      )
    )

    forkJoin(requests).pipe(finalize(() => (this.loading = false)))
      .subscribe(batch => {
        this.jobs = [...this.jobs, ...batch];
        this.nextIndex += slice.length;
      })
  }
}
