import { Component } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { NzMessageComponent, NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-manage-projects',
  imports: [SharedModule],
  templateUrl: './manage-projects.component.html',
  styleUrl: './manage-projects.component.scss'
})
export class ManageProjectsComponent {

  projectForm!: FormGroup;
  projects: any[] = [];

  constructor(private fb: FormBuilder,private adminService: AdminService,private message:NzMessageService) {}

  ngOnInit() {
    this.projectForm = this.fb.group({
      name: [null, [Validators.required]],
      duration: [null, [Validators.required]],
      startDate: [null, [Validators.required]],
    });
     this.getAllProjects();
  }

  submitForm() {
      this.adminService.addProject(this.projectForm.value).subscribe(response => {
        this.message.success('Project added successfully',{ nzDuration: 5000});
        this.projectForm.reset();
        this.getAllProjects();
      }, error => {
        this.message.error('Failed to add project',{ nzDuration: 5000});
      });
  }   
  
  getAllProjects() {
    this.adminService.getAllProjects().subscribe(response => {
      this.projects = response;
      console.log('Projects fetched successfully', response);
    }, error => {
      console.error('Failed to fetch projects', error);
    });
  }
}
