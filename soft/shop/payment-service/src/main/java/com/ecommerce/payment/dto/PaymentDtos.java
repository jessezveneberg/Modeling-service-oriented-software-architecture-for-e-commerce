package com.ecommerce.payment.dto;

import java.math.BigDecimal;

public class PaymentDtos {

    public static class PaymentRequest {
        private Long orderId;
        private BigDecimal amount;
        private String paymentMethod, cardNumber, cardHolder, expiryDate, cvv;

        public Long getOrderId() { return orderId; }
        public void setOrderId(Long v) { this.orderId = v; }
        public BigDecimal getAmount() { return amount; }
        public void setAmount(BigDecimal v) { this.amount = v; }
        public String getPaymentMethod() { return paymentMethod; }
        public void setPaymentMethod(String v) { this.paymentMethod = v; }
        public String getCardNumber() { return cardNumber; }
        public void setCardNumber(String v) { this.cardNumber = v; }
        public String getCardHolder() { return cardHolder; }
        public void setCardHolder(String v) { this.cardHolder = v; }
        public String getExpiryDate() { return expiryDate; }
        public void setExpiryDate(String v) { this.expiryDate = v; }
        public String getCvv() { return cvv; }
        public void setCvv(String v) { this.cvv = v; }
    }

    public static class PaymentResponse {
        private String transactionId, status, message;
        private Long orderId;
        private java.math.BigDecimal amount;

        public PaymentResponse(String transactionId, String status, String message,
                               Long orderId, java.math.BigDecimal amount) {
            this.transactionId = transactionId; this.status = status;
            this.message = message; this.orderId = orderId; this.amount = amount;
        }

        public String getTransactionId() { return transactionId; }
        public String getStatus() { return status; }
        public String getMessage() { return message; }
        public Long getOrderId() { return orderId; }
        public java.math.BigDecimal getAmount() { return amount; }
    }
}
