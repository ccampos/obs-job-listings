import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Job } from '../interfaces/job.interface';

@Injectable({
  providedIn: 'root'
})
export class JobDetailsService {
  constructor(private readonly http$: HttpClient) { }

  getIds(): Observable<number[]> {
    const url = 'https://hacker-news.firebaseio.com/v0/jobstories.json';
    return this.http$.get<number[]>(url);
  }

  getJob(id: number): Observable<Job> {
    const url = `https://hacker-news.firebaseio.com/v0/item/${id}.json`;
    return this.http$.get<Job>(url);
  }
}
