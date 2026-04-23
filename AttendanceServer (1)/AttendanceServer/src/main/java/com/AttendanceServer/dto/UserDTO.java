package com.AttendanceServer.dto;


import com.AttendanceServer.enums.UserRole;
import lombok.Data;

@Data
public class UserDTO {

    private Long Id;

    private String name;

    private String email;

    private String password;

    private UserRole userRole;

    private Long projectId;

    private String projectName;

}
