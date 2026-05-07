package it.contrader.controller;

import it.contrader.JWT.service.TokenManager;
import it.contrader.JWT.service.JwtUserDetailsService;

import it.contrader.dto.AuthDTO;
import it.contrader.dto.LoginDTO;
import it.contrader.dto.UserDTO;
import it.contrader.service.UserService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.handler.UserRoleAuthorizationInterceptor;

import javax.management.relation.RoleNotFoundException;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.net.http.HttpResponse;
import java.util.Collection;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Stream;


@Slf4j
@RestController
@RequestMapping("/user")
@CrossOrigin()
public class GestioneUtenze {


    @Autowired
    private UserService userService;
    @Autowired
    JwtUserDetailsService userDetailsService;
    @Autowired
    private TokenManager jwtService;
    @Autowired
    private AuthenticationManager authenticationManager;



    @GetMapping("/get")
    public ResponseEntity<String> home(Authentication authentication) throws IOException, InterruptedException {
        Collection<? extends GrantedAuthority> authorities=authentication.getAuthorities();
        boolean isAdmin = authorities.stream().anyMatch(a -> a.getAuthority().equals("ADMIN"));
        System.out.println(isAdmin);
        try {
            if(!isAdmin){
                return new ResponseEntity<>("MICROSERVIZIO 1, ID ISTANZA: " + printHostname(),HttpStatus.OK);
            }else{
                throw new RoleNotFoundException("Role not allowed for this resource");
            }
        }catch (RoleNotFoundException e){
            return new ResponseEntity<String>(e.getMessage(), HttpStatus.CONFLICT);
        }
    }

    //POST React a UserDTO
    @PostMapping("/login2")
    public ResponseEntity login(@RequestBody LoginDTO loginDTO) {
        System.out.println(loginDTO);
        try{
            if(loginDTO.getUsername()==null||loginDTO.getPassword()==null){
                throw new UsernameNotFoundException("username or password null");
            }else{
                UserDTO userDTO=userService.findByUsernameAndPassword(loginDTO.getUsername(), loginDTO.getPassword());

                if(userDTO!=null){
                    final UserDetails userDetails= userDetailsService
                            .loadUserByUsername(loginDTO.getUsername());
                    System.out.println("ciao");
                    final String jwtToken = jwtService.generateJwtToken(userDetails);

                    /* Creazione di un oggetto HttpHeaders per impostare l'header "Authorization"
                    HttpHeaders headers = new HttpHeaders();
                    headers.set("Authorization", "Bearer " + jwtToken);
                    // Impostazione dell'header nell'oggetto ResponseEntity
                     */
                    System.out.println(jwtToken);
                    return ResponseEntity.ok().body(new AuthDTO(userDTO,"Bearer " + jwtToken));
                }else{
                    throw new UsernameNotFoundException("User does not exist");
                }
            }
        }catch (UsernameNotFoundException e){
            return new ResponseEntity(e.getMessage(), HttpStatus.CONFLICT);
        }
    }


    public static String printHostname() throws IOException, InterruptedException {
        String cmd = "hostname";
        Runtime run = Runtime.getRuntime();
        Process pr = run.exec(cmd);
        pr.waitFor();
        BufferedReader buf = new BufferedReader(new InputStreamReader(pr.getInputStream()));
        String line = "";
        line = buf.readLine();
        return line;
    }
}


