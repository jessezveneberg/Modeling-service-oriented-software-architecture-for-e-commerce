package com.ecommerce.orders.dto;

import com.ecommerce.orders.model.Order;
import com.ecommerce.orders.model.OrderItem;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

public class OrderDtos {

    public static class CartItemDto {
        private Long productId;
        private String productName;
        private String productImageUrl;
        private Integer quantity;
        private BigDecimal price;

        public CartItemDto() {}

        public static CartItemDto from(OrderItem i) {
            CartItemDto d = new CartItemDto();
            d.productId = i.getProductId(); d.productName = i.getProductName();
            d.productImageUrl = i.getProductImageUrl();
            d.quantity = i.getQuantity(); d.price = i.getPrice();
            return d;
        }

        public Long getProductId() { return productId; }
        public void setProductId(Long v) { this.productId = v; }
        public String getProductName() { return productName; }
        public void setProductName(String v) { this.productName = v; }
        public String getProductImageUrl() { return productImageUrl; }
        public void setProductImageUrl(String v) { this.productImageUrl = v; }
        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer v) { this.quantity = v; }
        public BigDecimal getPrice() { return price; }
        public void setPrice(BigDecimal v) { this.price = v; }
    }

    public static class CreateOrderRequest {
        private Long userId;
        private List<CartItemDto> items;
        private String shippingAddress, shippingCity, shippingCountry, paymentMethod;

        public Long getUserId() { return userId; }
        public void setUserId(Long v) { this.userId = v; }
        public List<CartItemDto> getItems() { return items; }
        public void setItems(List<CartItemDto> v) { this.items = v; }
        public String getShippingAddress() { return shippingAddress; }
        public void setShippingAddress(String v) { this.shippingAddress = v; }
        public String getShippingCity() { return shippingCity; }
        public void setShippingCity(String v) { this.shippingCity = v; }
        public String getShippingCountry() { return shippingCountry; }
        public void setShippingCountry(String v) { this.shippingCountry = v; }
        public String getPaymentMethod() { return paymentMethod; }
        public void setPaymentMethod(String v) { this.paymentMethod = v; }
    }

    public static class OrderDto {
        private Long id, userId;
        private String status, shippingAddress, shippingCity, shippingCountry;
        private String paymentMethod, paymentStatus;
        private BigDecimal totalAmount;
        private LocalDateTime createdAt, updatedAt;
        private List<CartItemDto> items;

        public static OrderDto from(Order o) {
            OrderDto d = new OrderDto();
            d.id = o.getId(); d.userId = o.getUserId();
            d.status = o.getStatus().name();
            d.totalAmount = o.getTotalAmount();
            d.shippingAddress = o.getShippingAddress();
            d.shippingCity = o.getShippingCity();
            d.shippingCountry = o.getShippingCountry();
            d.paymentMethod = o.getPaymentMethod();
            d.paymentStatus = o.getPaymentStatus();
            d.createdAt = o.getCreatedAt();
            d.updatedAt = o.getUpdatedAt();
            d.items = o.getItems() == null ? List.of() :
                    o.getItems().stream().map(CartItemDto::from).collect(Collectors.toList());
            return d;
        }

        public Long getId() { return id; }
        public Long getUserId() { return userId; }
        public String getStatus() { return status; }
        public BigDecimal getTotalAmount() { return totalAmount; }
        public String getShippingAddress() { return shippingAddress; }
        public String getShippingCity() { return shippingCity; }
        public String getShippingCountry() { return shippingCountry; }
        public String getPaymentMethod() { return paymentMethod; }
        public String getPaymentStatus() { return paymentStatus; }
        public LocalDateTime getCreatedAt() { return createdAt; }
        public LocalDateTime getUpdatedAt() { return updatedAt; }
        public List<CartItemDto> getItems() { return items; }
    }

    public static class UpdateStatusRequest {
        private String status;
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }
}
