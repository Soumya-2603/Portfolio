package repository;



import org.springframework.data.jpa.repository.JpaRepository;
import model.contact;

public interface ContactRepository extends JpaRepository<contact, Long> {
}
