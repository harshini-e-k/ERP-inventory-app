package com.erp.inventory;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner seedProducts(ProductRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Product("Wireless Keyboard", "SKU-1042", "Accessories", 8, 49.99));
                repository.save(new Product("USB-C Hub", "SKU-2281", "Accessories", 12, 39.50));
                repository.save(new Product("Desk Lamp", "SKU-3395", "Office", 5, 28.00));
            }
        };
    }
}
