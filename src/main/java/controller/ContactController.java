package controller;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import model.contact;
import repository.ContactRepository;

@Controller
public class ContactController {

    @Autowired
    private ContactRepository repository;

    @PostMapping("/contact")
    public String saveContact(
            @RequestParam String name,
            @RequestParam String email,
            @RequestParam String message) {

        repository.save(new contact(name, email, message));

        return "redirect:/";
    }

    @GetMapping("/admin")
    public String admin(Model model) {

        model.addAttribute("messages", repository.findAll());

        return "admin";
    }

}
