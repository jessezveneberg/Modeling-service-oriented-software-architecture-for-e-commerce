package com.ecommerce.payment.service;

import com.ecommerce.payment.dto.PaymentDtos.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Random;
import java.util.UUID;

@Service
public class PaymentService {

    @Value("${payment.success-rate}")
    private double successRate;

    private final Random random = new Random();

    public PaymentResponse process(PaymentRequest req) {
        // Simulate delay
        try { Thread.sleep(800 + random.nextInt(700)); }
        catch (InterruptedException e) { Thread.currentThread().interrupt(); }

        // Test card — always decline
        if (req.getCardNumber() != null && req.getCardNumber().startsWith("0000")) {
            return new PaymentResponse(UUID.randomUUID().toString(), "DECLINED",
                    "Картку відхилено банком-емітентом", req.getOrderId(), req.getAmount());
        }

        // Simulate success/fail
        if (random.nextDouble() < successRate) {
            return new PaymentResponse(UUID.randomUUID().toString(), "COMPLETED",
                    "Оплату успішно проведено", req.getOrderId(), req.getAmount());
        } else {
            return new PaymentResponse(UUID.randomUUID().toString(), "FAILED",
                    "Помилка оплати. Спробуйте ще раз.", req.getOrderId(), req.getAmount());
        }
    }
}
