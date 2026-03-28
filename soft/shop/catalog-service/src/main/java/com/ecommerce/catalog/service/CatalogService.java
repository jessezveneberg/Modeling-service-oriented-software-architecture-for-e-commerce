package com.ecommerce.catalog.service;

import com.ecommerce.catalog.dto.ProductDto;
import com.ecommerce.catalog.dto.ReviewDto;
import com.ecommerce.catalog.model.Product;
import com.ecommerce.catalog.model.Review;
import com.ecommerce.catalog.repository.ProductRepository;
import com.ecommerce.catalog.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CatalogService {

    private final ProductRepository productRepo;
    private final ReviewRepository reviewRepo;

    public CatalogService(ProductRepository productRepo, ReviewRepository reviewRepo) {
        this.productRepo = productRepo;
        this.reviewRepo = reviewRepo;
    }

    public List<ProductDto> getProducts(String category, BigDecimal minPrice,
                                        BigDecimal maxPrice, Double minRating, String search) {
        return productRepo.findWithFilters(
                category == null || category.isBlank() ? null : category,
                minPrice, maxPrice, minRating,
                search == null || search.isBlank() ? null : search)
                .stream().map(ProductDto::from).collect(Collectors.toList());
    }

    public Optional<ProductDto> getById(Long id) {
        return productRepo.findById(id).map(ProductDto::from);
    }

    public List<ProductDto> getFeatured() {
        return productRepo.findByFeaturedTrue().stream().map(ProductDto::from).collect(Collectors.toList());
    }

    public List<String> getCategories() {
        return productRepo.findAll().stream()
                .map(Product::getCategory).distinct().sorted().collect(Collectors.toList());
    }

    public List<ReviewDto> getReviews(Long productId) {
        return reviewRepo.findByProductIdOrderByCreatedAtDesc(productId)
                .stream().map(ReviewDto::from).collect(Collectors.toList());
    }

    public ReviewDto addReview(Long productId, ReviewDto dto) {
        Review r = new Review();
        r.setProductId(productId);
        r.setUserId(dto.getUserId());
        r.setUserName(dto.getUserName());
        r.setRating(dto.getRating());
        r.setComment(dto.getComment());
        r.setCreatedAt(LocalDateTime.now());
        Review saved = reviewRepo.save(r);

        // Update product avg rating
        productRepo.findById(productId).ifPresent(p -> {
            List<Review> all = reviewRepo.findByProductIdOrderByCreatedAtDesc(productId);
            double avg = all.stream().mapToInt(Review::getRating).average().orElse(0);
            p.setRating(Math.round(avg * 10.0) / 10.0);
            p.setReviewCount(all.size());
            productRepo.save(p);
        });
        return ReviewDto.from(saved);
    }

    public boolean reduceStock(Long productId, int qty) {
        return productRepo.findById(productId).map(p -> {
            if (p.getStockQuantity() < qty) return false;
            p.setStockQuantity(p.getStockQuantity() - qty);
            productRepo.save(p);
            return true;
        }).orElse(false);
    }
}
