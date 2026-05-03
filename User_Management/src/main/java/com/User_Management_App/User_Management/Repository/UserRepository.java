package com.User_Management_App.User_Management.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.User_Management_App.User_Management.Model.User;

public interface UserRepository extends JpaRepository<User, Long> {
}
