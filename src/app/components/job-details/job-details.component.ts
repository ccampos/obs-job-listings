import { Component, OnInit } from '@angular/core';
import { JobDetailsService } from '../../services/job-details.service';
import { Observable } from 'rxjs';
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
  constructor(private readonly jobDetailsService: JobDetailsService) { }

  ngOnInit(): void {
    this.getJobIds();
  }

  getJobIds(): void {
    this.jobDetailsService.getIds().subscribe(ids => {
      ids.map(id => this.jobDetailsService.getJob(id).subscribe(job => {
        let jobModified = { ...job, postedTime: Number(job.time) * 1000}
        this.jobs.push(jobModified);
      }))
    });
  }
}
