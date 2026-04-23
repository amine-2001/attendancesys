import { Injectable } from '@angular/core';

const USER = 'att_user';

@Injectable({
  providedIn: 'root'
})
export class UserStorageService {

  constructor() { }

  static saveUser(user: any): void {
    window.localStorage.removeItem(USER);
    window.localStorage.setItem(USER, JSON.stringify(user));
  }

  static getUser(): any {
    const user = window.localStorage.getItem(USER);
    return user ? JSON.parse(user) : null;
  }

  static getUserId():string{
    const user = this.getUser();
    if(user==null) return '';
    return user.id;
  }

  static getUserProjectId():string{
    const user = this.getUser();
    if(user==null) return '';
    return user.projectId;
  }
  static getUserRole():string{
    const user = this.getUser();
    if(user==null) return '';
    return user.userRole;
  }

  static isAdminLoggedIn():boolean{
    if(this.getUserRole()==''){
      return false;
    }
    return this.getUserRole()=="ADMIN";
  }
  static isEmployeeLoggedIn():boolean{
    if(this.getUserRole()==''){
      return false;
    }
    return this.getUserRole()=="EMPLOYEE";
  }
  static isManagerLoggedIn():boolean{
    if(this.getUserRole()==''){
      return false;
    }
    return this.getUserRole()=="MANAGER";
  }
  static SignOut():void{
    window.localStorage.removeItem(USER);
  }

}