package main.java.com.travelwebsite.model;

import jakarta.persistence.*;

@Entity
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String transportType;
    private String date;

    // Getters and Setters
}
