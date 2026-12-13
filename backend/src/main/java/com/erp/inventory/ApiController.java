package com.erp.inventory;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class ApiController {
    private final ProductRepository products;

    public ApiController(ProductRepository products) { this.products = products; }

    @GetMapping("/health")
    public Map<String, String> health() { return Map.of("status", "UP", "service", "inventory"); }

    @GetMapping("/dashboard")
    public Map<String, Object> dashboard() {
        return Map.of("revenue", 84289.50, "orders", 1429, "productsSold", 3842,
            "purchaseCost", 32190.20, "lowStockCount", products.findByStockLessThan(15).size());
    }

    @GetMapping("/products")
    public List<Product> products() { return products.findAll(); }

    @PostMapping("/products")
    public Product createProduct(@RequestBody Product product) { return products.save(product); }

    @GetMapping("/branches")
    public List<Map<String, Object>> branches() {
        return List.of(
            Map.of("name", "Headquarters", "location", "New York", "units", 24840, "capacity", 98),
            Map.of("name", "West Branch", "location", "Los Angeles", "units", 18260, "capacity", 94),
            Map.of("name", "North Warehouse", "location", "Chicago", "units", 12480, "capacity", 91));
    }

    @GetMapping("/orders")
    public List<Map<String, Object>> orders() {
        return List.of(
            Map.of("id", "#ORD-7842", "customer", "Northstar Retail", "total", 2840.00, "status", "Completed"),
            Map.of("id", "#ORD-7841", "customer", "Apex Supplies", "total", 1290.50, "status", "Processing"),
            Map.of("id", "#ORD-7840", "customer", "Brightstar Co.", "total", 3420.00, "status", "Completed"),
            Map.of("id", "#ORD-7839", "customer", "Crest & Co.", "total", 860.00, "status", "Pending"));
    }

    @GetMapping("/suppliers")
    public List<Map<String, Object>> suppliers() {
        return List.of(
            Map.of("id", "SUP-101", "name", "GlobalTech Supply", "performance", 96, "status", "Active"),
            Map.of("id", "SUP-102", "name", "Office Systems Ltd", "performance", 92, "status", "Active"),
            Map.of("id", "SUP-103", "name", "Bright Components", "performance", 89, "status", "Active"));
    }

    @GetMapping("/customers")
    public List<Map<String, Object>> customers() {
        return List.of(
            Map.of("name", "Northstar Retail", "type", "Retail", "purchases", 18240.00, "status", "Active"),
            Map.of("name", "Apex Supplies", "type", "Wholesale", "purchases", 12680.00, "status", "Active"),
            Map.of("name", "Brightstar Co.", "type", "Corporate", "purchases", 9420.00, "status", "Active"));
    }

    @GetMapping("/invoices")
    public List<Map<String, Object>> invoices() {
        return List.of(
            Map.of("id", "INV-8842", "customer", "Northstar Retail", "amount", 2840.00, "status", "Paid"),
            Map.of("id", "INV-8841", "customer", "Apex Supplies", "amount", 1290.50, "status", "Partially paid"),
            Map.of("id", "INV-8840", "customer", "Brightstar Co.", "amount", 3420.00, "status", "Paid"),
            Map.of("id", "INV-8839", "customer", "Crest & Co.", "amount", 860.00, "status", "Overdue"));
    }

    @GetMapping("/notifications")
    public List<Map<String, Object>> notifications() {
        return List.of(
            Map.of("title", "Low stock", "message", "Wireless Keyboard is below minimum stock", "type", "warning"),
            Map.of("title", "Purchase approved", "message", "PO-1047 was approved by Finance", "type", "success"),
            Map.of("title", "Payment received", "message", "INV-8840 was paid in full", "type", "info"));
    }

    @PostMapping("/auth/login")
    public Map<String, Object> login(@RequestBody(required=false) Map<String, String> request) {
        String email = request == null ? "admin@backoffice.local" : request.getOrDefault("email", "admin@backoffice.local");
        return Map.of("accessToken", "demo-" + UUID.randomUUID(), "refreshToken", "refresh-" + UUID.randomUUID(),
            "email", email, "role", "ADMIN", "expiresIn", 3600);
    }

    @PostMapping("/auth/logout")
    public Map<String, String> logout() { return Map.of("status", "LOGGED_OUT"); }
}
