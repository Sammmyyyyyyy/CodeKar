package com.codekar.backend.service;

import com.codekar.backend.entity.UserEntity;
import com.codekar.backend.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class CustomUserDetailService implements UserDetailsService {
    private final UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username){
        UserEntity user = userRepository.findByUsername(username);
        return User.builder()
                .username(username)
                .password(user.getPassword())
                .roles("USER")
                .build();
    }
}
