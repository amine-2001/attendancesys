import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserStorageService } from '../../basic/basic-services/user-storage.service';

const url = "http://localhost:9000";

@Injectable({
  providedIn: 'root'
})
export class ManagerService {

  constructor(private http: HttpClient) { }

  getEmployees() {
    const projectId = UserStorageService.getUserProjectId();
    return this.http.get(url + `/api/managers/employees/${projectId}`);
  }

  markAttendance(attendanceDto: any) {
    return this.http.post(url + "/api/attendance/add", attendanceDto);
  }

}