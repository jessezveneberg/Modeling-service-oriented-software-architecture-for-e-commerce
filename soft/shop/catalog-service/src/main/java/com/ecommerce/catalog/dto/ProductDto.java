package com.ecommerce.catalog.dto;

import java.math.BigDecimal;

public class ProductDto {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private String category;
    private String imageUrl;
    private Integer stockQuantity;
    private Double rating;
    private Integer reviewCount;
    private String brand;
    private Boolean featured;

    public ProductDto() {}

    public static ProductDto from(com.ecommerce.catalog.model.Product p) {
        ProductDto d = new ProductDto();
        d.id = p.getId(); d.name = p.getName(); d.description = p.getDescription();
        d.price = p.getPrice(); d.category = p.getCategory(); d.imageUrl = p.getImageUrl();
        d.stockQuantity = p.getStockQuantity(); d.rating = p.getRating();
        d.reviewCount = p.getReviewCount(); d.brand = p.getBrand(); d.featured = p.getFeatured();
        return d;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public BigDecimal getPrice() { return price; }
    public String getCategory() { return category; }
    public String getImageUrl() { return imageUrl; }
    public Integer getStockQuantity() { return stockQuantity; }
    public Double getRating() { return rating; }
    public Integer getReviewCount() { return reviewCount; }
    public String getBrand() { return brand; }
    public Boolean getFeatured() { return featured; }
}
