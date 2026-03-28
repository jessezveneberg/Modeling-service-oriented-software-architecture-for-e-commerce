package com.ecommerce.catalog.config;

import com.ecommerce.catalog.model.Product;
import com.ecommerce.catalog.model.Review;
import com.ecommerce.catalog.repository.ProductRepository;
import com.ecommerce.catalog.repository.ReviewRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository products;
    private final ReviewRepository reviews;

    public DataSeeder(ProductRepository products, ReviewRepository reviews) {
        this.products = products;
        this.reviews = reviews;
    }

    @Override
    public void run(String... args) {
        List<Product> list = List.of(
            p("iPhone 15 Pro", "Apple iPhone 15 Pro з чіпом A17 Pro, титановий корпус, камера 48 МП. Дисплей Super Retina XDR 6.1\"", "1299.99", "Smartphones", "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=500", 50, 4.8, 234, "Apple", true),
            p("Samsung Galaxy S24 Ultra", "Флагман Samsung з пером S Pen, камерою 200 МП та дисплеєм 6.8\" Dynamic AMOLED", "1199.99", "Smartphones", "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500", 35, 4.7, 189, "Samsung", true),
            p("Google Pixel 8 Pro", "Смартфон з найкращою камерою на Android, чіп Tensor G3, 7 років оновлень", "999.99", "Smartphones", "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500", 40, 4.6, 156, "Google", false),
            p("MacBook Pro 16\"", "Apple MacBook Pro з чіпом M3 Pro, дисплей Liquid Retina XDR, батарея 22 год", "2499.99", "Laptops", "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500", 20, 4.9, 312, "Apple", true),
            p("Dell XPS 15", "Преміум ноутбук з OLED дисплеєм 15.6\", Intel Core i9, RTX 4070", "1899.99", "Laptops", "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500", 15, 4.5, 98, "Dell", false),
            p("Lenovo ThinkPad X1 Carbon", "Бізнес-ультрабук 14\", Intel Core i7, військовий стандарт міцності", "1599.99", "Laptops", "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500", 25, 4.7, 145, "Lenovo", false),
            p("Sony WH-1000XM5", "Навушники з найкращим шумозаглушенням, 30 годин роботи, multipoint", "349.99", "Audio", "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", 60, 4.8, 567, "Sony", true),
            p("AirPods Pro 2", "Apple AirPods Pro з чіпом H2, Adaptive Audio, Spatial Audio, USB-C", "249.99", "Audio", "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500", 80, 4.7, 423, "Apple", true),
            p("Bose QuietComfort 45", "Легендарні навушники Bose з шумозаглушенням та 24 год роботи", "279.99", "Audio", "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500", 45, 4.6, 234, "Bose", false),
            p("iPad Pro 12.9\"", "iPad Pro з чіпом M2, дисплей Liquid Retina XDR, підтримка Apple Pencil 2", "1099.99", "Tablets", "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500", 30, 4.8, 189, "Apple", false),
            p("Samsung Galaxy Tab S9 Ultra", "Планшет 14.6\" Super AMOLED, Snapdragon 8 Gen 2, S Pen в комплекті, IP68", "1199.99", "Tablets", "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500", 20, 4.6, 134, "Samsung", false),
            p("Apple Watch Series 9", "Найпотужніший Apple Watch з жестом double tap, яскравішим Always-On дисплеєм", "399.99", "Wearables", "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500", 55, 4.7, 298, "Apple", true),
            p("Samsung Galaxy Watch 6", "Смарт-годинник Android з AMOLED дисплеєм 1.5\", відстеження сну, 40 год", "299.99", "Wearables", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500", 40, 4.5, 178, "Samsung", false),
            p("LG C3 OLED 65\"", "LG OLED evo TV, процесор α9 AI, Dolby Vision IQ, 120Hz, G-Sync", "1799.99", "TVs", "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500", 10, 4.9, 456, "LG", true),
            p("Sony Bravia XR A95L", "Sony QD-OLED TV з процесором Cognitive XR, XR Triluminos Max, Google TV", "2499.99", "TVs", "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=500", 8, 4.8, 234, "Sony", false)
        );
        List<Product> saved = products.saveAll(list);

        reviews.saveAll(List.of(
            r(saved.get(0).getId(), 1L, "Alex Johnson", 5, "Неймовірний телефон! Якість камери вражає.", LocalDateTime.now().minusDays(5)),
            r(saved.get(0).getId(), 2L, "Maria Garcia", 5, "Найкращий iPhone. Корпус з титану відчувається преміально.", LocalDateTime.now().minusDays(3)),
            r(saved.get(0).getId(), 3L, "Chris Lee", 4, "Чудовий телефон але дорогий. Камера реально покращилась.", LocalDateTime.now().minusDays(1)),
            r(saved.get(3).getId(), 1L, "Alex Johnson", 5, "Чіп M3 Pro — це монстр. Справляється з усім без зусиль.", LocalDateTime.now().minusDays(7)),
            r(saved.get(6).getId(), 4L, "Sarah Wilson", 5, "Найкращі навушники в моєму житті. Шумозаглушення нереальне.", LocalDateTime.now().minusDays(2))
        ));
    }

    private Product p(String name, String desc, String price, String cat, String img,
                      int stock, double rating, int reviews, String brand, boolean featured) {
        Product pr = new Product();
        pr.setName(name); pr.setDescription(desc); pr.setPrice(new BigDecimal(price));
        pr.setCategory(cat); pr.setImageUrl(img); pr.setStockQuantity(stock);
        pr.setRating(rating); pr.setReviewCount(reviews); pr.setBrand(brand); pr.setFeatured(featured);
        return pr;
    }

    private Review r(Long productId, Long userId, String userName, int rating, String comment, LocalDateTime date) {
        Review rev = new Review();
        rev.setProductId(productId); rev.setUserId(userId); rev.setUserName(userName);
        rev.setRating(rating); rev.setComment(comment); rev.setCreatedAt(date);
        return rev;
    }
}
