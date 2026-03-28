package com.ecommerce.catalog.dto;

import com.ecommerce.catalog.model.Review;
import java.time.LocalDateTime;

public class ReviewDto {
    private Long id;
    private Long productId;
    private Long userId;
    private String userName;
    private Integer rating;
    private String comment;
    private LocalDateTime createdAt;

    public ReviewDto() {}

    public static ReviewDto from(Review r) {
        ReviewDto d = new ReviewDto();
        d.id = r.getId(); d.productId = r.getProductId(); d.userId = r.getUserId();
        d.userName = r.getUserName(); d.rating = r.getRating();
        d.comment = r.getComment(); d.createdAt = r.getCreatedAt();
        return d;
    }

    public Long getId() { return id; }
    public Long getProductId() { return productId; }
    public void setProductId(Long productId) { this.productId = productId; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }
    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
