package it.contrader.JWT.service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import java.io.Serializable;
import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;
@Service
public class TokenManager implements Serializable {

    @Value("${e-cigs.security.jwt.secret-key}")
    private String secretKey;
    @Value("${e-cigs.security.jwt.expiration}")
    private long jwtExpiration;
    @Value("${e-cigs.security.jwt.refresh-token.expiration}")
    private long refreshExpiration;

    public String generateJwtToken(UserDetails userDetails) {
        Map<String, Object> claims = new HashMap<>();
        return Jwts.builder().setClaims(claims).setSubject(userDetails.
                        getUsername())
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() +
                        jwtExpiration * 1000))
                .signWith(SignatureAlgorithm.HS256, secretKey).compact();
    }
    //note
    public Boolean validateJwtToken(String token, UserDetails userDetails)
    {
        String username = getUsernameFromToken(token);
        Claims claims = Jwts.parser()
                .setSigningKey(secretKey).parseClaimsJws(token).getBody();
        Boolean isTokenExpired = claims.getExpiration().before(new Date());
        return (username.equals(userDetails.getUsername()) && !
                isTokenExpired);
    }
    public String getUsernameFromToken(String token) {
        final Claims claims = Jwts.parser().setSigningKey(secretKey).
                parseClaimsJws(token).getBody();
        return claims.getSubject();
    }

}