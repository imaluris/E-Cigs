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
import java.io.IOException;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    @Autowired
    private TokenManager jwtService;
    @Autowired
    private UserDetailsService userDetailsService;


    /*
    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain
    ) throws ServletException, IOException {
        final String authHeader=request.getHeader("Authorization");
        final String jwt;
        final String username;
        if(authHeader==null||!authHeader.startsWith("Bearer ")){//se header non contiene token nella request
            filterChain.doFilter(request,response);
            return;
        }
        jwt = authHeader.substring(7);//header contiene jwt, prendi il jwt
        username = jwtService.extractUsername(jwt);//prendi username dal jwt per verificare che sia presente nel db
        if(username!=null&& SecurityContextHolder.getContext().getAuthentication()==null){
            UserDetails userDetails = this.userDetailsService.loadUserByUsername(username);//cercato lo username con userdetailservice
            if(jwtService.isTokenValid(jwt,userDetails)){
                UsernamePasswordAuthenticationToken authToken= new UsernamePasswordAuthenticationToken(
                        userDetails,
                        null,
                        userDetails.getAuthorities()
                        );
                authToken.setDetails(
                        new WebAuthenticationDetailsSource().buildDetails(request)
                );
                SecurityContextHolder.getContext().setAuthentication(authToken);//update Security context holder, utente esiste
            }
        }
        filterChain.doFilter(request,response);
    }*/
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
