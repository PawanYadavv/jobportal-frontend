// job-search.component.ts
import { Component, OnInit } from '@angular/core';
import { JobService } from '../../services/job.service';

@Component({
  selector: 'app-job-search',
  templateUrl: './job-search.component.html',
  styleUrls: ['./job-search.component.css']
})
export class JobSearchComponent implements OnInit {
  searchQuery = '';

  constructor(private jobService: JobService) { }

  ngOnInit(): void {
  }

  searchJobs(): void {
    this.jobService.getJob(this.searchQuery).subscribe(jobs => {
      console.log(jobs);
    });
  }
}