import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserStorageService } from '../../basic/basic-services/user-storage.service';

const url = 'http://localhost:9000';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor(private http: HttpClient) { }

    applyLeave(leaveDto: any): Observable<any> {
        return this.http.post(url + "/api/attendance/add/leave", leaveDto);
    }

    getMyLeaves(): Observable<any> {
        return this.http.get(url + "/api/attendance/leave/employee/" + UserStorageService.getUserId());
}
}
