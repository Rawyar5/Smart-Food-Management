package foodwaste.controller;

import foodwaste.model.User;
import foodwaste.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/users")
@CrossOrigin("*")
public class UserController {

    @Autowired
    private UserRepository userRepository;


    // ====================================
    // SIGNUP API
    // ====================================

    @PostMapping("/signup")
    public User signup(@RequestBody User user){

        return userRepository.save(user);

    }


    // ====================================
    // GET ALL USERS API
    // ====================================

    @GetMapping
    public List<User> getUsers(){

        return userRepository.findAll();

    }


    // ====================================
    // LOGIN API
    // ====================================

    @PostMapping("/login")
    public User login(@RequestBody User loginUser){

        User user =
            userRepository.findByEmail(
                loginUser.getEmail()
            );

        // Check email and password
        if(user != null &&
           user.getPassword()
           .equals(loginUser.getPassword())){

            return user;

        }

        return null;

    }

}