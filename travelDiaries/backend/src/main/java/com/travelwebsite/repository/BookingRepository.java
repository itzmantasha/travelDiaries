package main.java.com.travelwebsite.repository;

import com.travelwebsite.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookingRepository extends JpaRepository<Booking, Long> {}
