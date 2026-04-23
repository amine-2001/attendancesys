package com.AttendanceServer.entities;


import com.AttendanceServer.dto.UserDTO;
import com.AttendanceServer.enums.UserRole;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long Id;

    private String name;

    private String email;

    private String password;

    private UserRole userRole;

    @ManyToOne
    private Project project;


    public UserDTO getDto(){
        UserDTO dto = new UserDTO();
        dto.setId(Id);
        dto.setEmail(email);
        dto.setName(name);
        dto.setUserRole(userRole);
        if (project != null){
            dto.setProjectId(project.getId());
            dto.setProjectName(project.getName());
        }
        return dto;
    }
}
