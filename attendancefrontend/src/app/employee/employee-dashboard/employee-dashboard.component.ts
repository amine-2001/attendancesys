import { Component } from '@angular/core';
import { UserStorageService } from '../../basic/basic-services/user-storage.service';
import { EmployeeService } from '../employee-services/employee.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-employee-dashboard',
  imports: [SharedModule],
  templateUrl: './employee-dashboard.component.html',
  styleUrl: './employee-dashboard.component.scss'
})
export class EmployeeDashboardComponent {


  leaves: any[] = [];

  constructor(
    private employeeService: EmployeeService,
    private message: NzMessageService
  ) { }


  ngOnInit() {
    this.getMyLeaves();
  }

  getMyLeaves() {
    this.employeeService.getMyLeaves().subscribe(res => {
      this.leaves = res;
      console.log(this.leaves);
    })
  }

  applyLeave() {
    const data = {
      employeeId: UserStorageService.getUserId(),
      projectId: UserStorageService.getUserProjectId()
    }

    this.employeeService.applyLeave(data).subscribe(res => {
      this.message.success(
        `Leave Applied Successfully`,
        { nzDuration: 5000 }
      );
    }, error => {
      this.message.error(
        `${error.error}`,
        { nzDuration: 5000 }
      );
    })
  }

}
