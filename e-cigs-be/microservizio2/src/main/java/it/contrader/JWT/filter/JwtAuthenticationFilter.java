package it.contrader.JWT.filter;

import it.contrader.JWT.service.TokenManager;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.BufferedReader;
import java.io.IOException;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    @Autowired
    private TokenManager jwtService;
    @Autowired
    private UserDetailsService userDetailsService;

    private String getBodyFromRequest(HttpServletRequest request) {
        StringBuilder sb = new StringBuilder();
        try (BufferedReader reader = request.getReader()) {
            String line;
            while ((line = reader.readLine()) != null) {
                sb.append(line);
            }
        } catch (IOException e) {
            // Gestire l'eccezione
            System.out.println("eRRORE REPERIMENTO BODY");
        }
        return sb.toString();
    }
    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {
        String tokenHeader = request.getHeader("Authorization");
        String username = null;
        String token = null;
        if (tokenHeader != null && tokenHeader.startsWith("Bearer ")) {
            token = tokenHeader.substring(7);
            username = jwtService.getUsernameFromToken(token);
        } else {
            System.out.println("Token non esistente o codificato male");
            //ovviamente questo a puro scopo dimostrativo, comunicatelo
           // al client
            System.out.println(tokenHeader);

        }
        if (null != username && SecurityContextHolder.getContext().
                getAuthentication() == null) {
            UserDetails userDetails = userDetailsService.loadUserByUsername
                    (username);
            if (jwtService.validateJwtToken(token, userDetails)) {
                UsernamePasswordAuthenticationToken
                        authenticationToken = new
                        UsernamePasswordAuthenticationToken(
                        userDetails, null,
                        userDetails.getAuthorities()
                );
                authenticationToken.setDetails(new
                        WebAuthenticationDetailsSource().buildDetails(request))
                ;
                SecurityContextHolder.getContext().setAuthentication(
                        authenticationToken);
            }
        }
        filterChain.doFilter(request, response);

    }
}
