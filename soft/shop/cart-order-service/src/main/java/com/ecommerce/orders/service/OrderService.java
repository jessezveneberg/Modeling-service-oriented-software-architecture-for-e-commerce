package com.ecommerce.orders.service;

import com.ecommerce.orders.dto.OrderDtos.*;
import com.ecommerce.orders.model.Order;
import com.ecommerce.orders.model.OrderItem;
import com.ecommerce.orders.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class OrderService {

    private final OrderRepository repo;

    public OrderService(OrderRepository repo) {
        this.repo = repo;
    }

    public OrderDto create(CreateOrderRequest req) {
        BigDecimal total = req.getItems().stream()
                .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        Order order = new Order();
        order.setUserId(req.getUserId());
        order.setStatus(Order.Status.NEW);
        order.setTotalAmount(total);
        order.setShippingAddress(req.getShippingAddress());
        order.setShippingCity(req.getShippingCity());
        order.setShippingCountry(req.getShippingCountry());
        order.setPaymentMethod(req.getPaymentMethod());
        order.setPaymentStatus("PENDING");
        order.setCreatedAt(LocalDateTime.now());
        order.setUpdatedAt(LocalDateTime.now());
        Order saved = repo.save(order);

        List<OrderItem> items = req.getItems().stream().map(dto -> {
            OrderItem item = new OrderItem();
            item.setOrder(saved);
            item.setProductId(dto.getProductId());
            item.setProductName(dto.getProductName());
            item.setProductImageUrl(dto.getProductImageUrl());
            item.setQuantity(dto.getQuantity());
            item.setPrice(dto.getPrice());
            return item;
        }).collect(Collectors.toList());

        saved.setItems(items);
        return OrderDto.from(repo.save(saved));
    }

    public List<OrderDto> getByUser(Long userId) {
        return repo.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(OrderDto::from).collect(Collectors.toList());
    }

    public Optional<OrderDto> getById(Long id) {
        return repo.findById(id).map(OrderDto::from);
    }

    public List<OrderDto> getAll() {
        return repo.findAllByOrderByCreatedAtDesc().stream()
                .map(OrderDto::from).collect(Collectors.toList());
    }

    public Optional<OrderDto> updateStatus(Long id, String status) {
        return repo.findById(id).map(o -> {
            o.setStatus(Order.Status.valueOf(status));
            o.setUpdatedAt(LocalDateTime.now());
            return OrderDto.from(repo.save(o));
        });
    }

    public Optional<OrderDto> updatePayment(Long id, String paymentStatus, String txId) {
        return repo.findById(id).map(o -> {
            o.setPaymentStatus(paymentStatus);
            o.setPaymentTransactionId(txId);
            if ("COMPLETED".equals(paymentStatus)) o.setStatus(Order.Status.PROCESSING);
            o.setUpdatedAt(LocalDateTime.now());
            return OrderDto.from(repo.save(o));
        });
    }
}
