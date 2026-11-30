package com.example.Backend.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.Backend.exception.ResourceNotFoundException;
import com.example.Backend.model.Category;
import com.example.Backend.model.Product;
import com.example.Backend.repository.CategoryRepository;
import com.example.Backend.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    public ProductService(ProductRepository productRepository, CategoryRepository categoryRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public List<Product> getProductsByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }

    public Product getProduct(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id " + id));
    }

    public Product createProduct(Product product) {
        attachCategory(product);
        return productRepository.save(product);
    }

    public Product updateProduct(Long id, Product details) {
        Product existing = getProduct(id);
        existing.setName(details.getName());
        existing.setDescription(details.getDescription());
        existing.setPrice(details.getPrice());
        existing.setStock(details.getStock());
        existing.setImageUrl(details.getImageUrl());
        existing.setCategory(details.getCategory());
        attachCategory(existing);
        return productRepository.save(existing);
    }

    public void deleteProduct(Long id) {
        productRepository.delete(getProduct(id));
    }

    private void attachCategory(Product product) {
        if (product.getCategory() != null && product.getCategory().getId() != null) {
            Long categoryId = product.getCategory().getId();
            Category category = categoryRepository.findById(categoryId)
                    .orElseThrow(() -> new ResourceNotFoundException("Category not found with id " + categoryId));
            product.setCategory(category);
        }
    }
}