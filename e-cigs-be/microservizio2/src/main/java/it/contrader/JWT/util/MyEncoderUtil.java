package it.contrader.JWT.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class MyEncoderUtil {
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}