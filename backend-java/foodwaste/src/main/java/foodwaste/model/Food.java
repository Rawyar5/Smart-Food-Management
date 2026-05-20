package foodwaste.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Food {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String foodName;

    private String quantity;

    private String location;

    private String expiryTime;

    private String description;

    private String prediction;

    
    // ====================================
    // IMAGE STORAGE
    // ====================================

    @Column(columnDefinition = "LONGTEXT")
    private String imageUrl;


    // ====================================
    // FOOD REQUEST SYSTEM
    // ====================================

    private boolean requested = false;

    private String requestedBy;

    private boolean completed = false;
}