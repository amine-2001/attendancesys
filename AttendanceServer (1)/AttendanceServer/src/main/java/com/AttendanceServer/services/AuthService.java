package com.AttendanceServer.services;


import com.AttendanceServer.dto.UserDTO;
import com.AttendanceServer.entities.User;
import com.AttendanceServer.enums.UserRole;
import com.AttendanceServer.repository.UserRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @PostConstruct
    private void CreateAdminUser(){
        User useroptional = userRepository.findUserByUserRole(UserRole.ADMIN);

        if (useroptional == null){
            User user = new User();
            user.setName("Admin");
            user.setEmail("admin@gmail.com");
            user.setPassword("admin");
            user.setUserRole(UserRole.ADMIN);
            userRepository.save(user);
            System.out.println("Admin Created Successfully");
        }else{
            System.out.println("Admin not  Created Successfully");
        }
    }

    public UserDTO login(UserDTO user){
        Optional<User> dbUser = userRepository.findByEmail(user.getEmail());
        if(dbUser.isPresent() && user.getPassword().equals(dbUser.get().getPassword())){
            return dbUser.get().getDto();
        }
        return null;
    }
}
