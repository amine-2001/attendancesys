import { Component } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { ManagerService } from '../../services/manager.service';
import { UserStorageService } from '../../../basic/basic-services/user-storage.service';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-manager-dashboard',
  imports: [SharedModule],
  templateUrl: './manager-dashboard.component.html',
  styleUrl: './manager-dashboard.component.scss'
})
export class ManagerDashboardComponent {
  
  employeeDetail: any;

  constructor(private managerService: ManagerService,private message:NzMessageService) { }

  ngOnInit() {
    this.getEmployees();
  }

  getEmployees() {
    this.managerService.getEmployees().subscribe(res => {
      this.employeeDetail = res;
      console.log(this.employeeDetail);
    })
  }
markAttendence(type: string, employeeId: number, projectId: number) {
  const data = {
    employeeId: employeeId,
    managerId: UserStorageService.getUserId(),
    projectId: projectId,
    attendanceStatus: type
  };

  this.managerService.markAttendance(data).subscribe(res => {
    console.log(res);
    this.message.success(
      'Attendence Marked Successfully',
      { nzDuration: 5000 }
    );
},error => {
  console.log(error);
    this.message.error(
      `${error.error}`,
      { nzDuration: 5000 }
    );
  }); 
}}
