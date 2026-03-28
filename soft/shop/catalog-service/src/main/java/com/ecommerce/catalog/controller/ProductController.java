package com.ecommerce.catalog.controller;

import com.ecommerce.catalog.dto.ProductDto;
import com.ecommerce.catalog.dto.ReviewDto;
import com.ecommerce.catalog.service.CatalogService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/catalog")
@CrossOrigin(origins = "*")
public class ProductController {

    private final CatalogService service;

    public ProductController(CatalogService service) {
        this.service = service;
    }

    @GetMapping("/products")
    public List<ProductDto> getProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) Double minRating,
            @RequestParam(required = false) String search) {
        return service.getProducts(category, minPrice, maxPrice, minRating, search);
    }

    @GetMapping("/products/{id}")
    public ResponseEntity<ProductDto> getProduct(@PathVariable Long id) {
        return service.getById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/products/featured")
    public List<ProductDto> getFeatured() {
        return service.getFeatured();
    }

    @GetMapping("/categories")
    public List<String> getCategories() {
        return service.getCategories();
    }

    @GetMapping("/products/{id}/reviews")
    public List<ReviewDto> getReviews(@PathVariable Long id) {
        return service.getReviews(id);
    }

    @PostMapping("/products/{id}/reviews")
    public ReviewDto addReview(@PathVariable Long id, @RequestBody ReviewDto dto) {
        return service.addReview(id, dto);
    }

    @PutMapping("/products/{id}/stock")
    public ResponseEntity<Void> updateStock(@PathVariable Long id, @RequestParam int quantity) {
        return service.reduceStock(id, quantity) ? ResponseEntity.ok().build() : ResponseEntity.badRequest().build();
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "UP", "service", "catalog-service");
    }
}
