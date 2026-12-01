package com.example.Backend.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.Backend.model.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserEmailOrderByOrderDateDesc(String email);
}