package com.ifet.smartcampus.model;

import jakarta.persistence.*;

@Entity
@Table(name = "digital_library_resources")
public class DigitalLibraryResource {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 220)
    private String title;

    @Column(nullable = false, length = 150)
    private String author;

    @Column(nullable = false, length = 80)
    private String category;

    @Column(name = "department_code", nullable = false, length = 30)
    private String departmentCode;

    @Column(name = "isbn_or_code", length = 60)
    private String isbnOrCode;

    @Column(name = "resource_type", nullable = false, length = 50)
    private String resourceType;

    @Column(name = "access_url", length = 500)
    private String accessUrl;

    @Column(name = "available_copies")
    private Integer availableCopies = 1;

    public DigitalLibraryResource() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getDepartmentCode() { return departmentCode; }
    public void setDepartmentCode(String departmentCode) { this.departmentCode = departmentCode; }
    public String getIsbnOrCode() { return isbnOrCode; }
    public void setIsbnOrCode(String isbnOrCode) { this.isbnOrCode = isbnOrCode; }
    public String getResourceType() { return resourceType; }
    public void setResourceType(String resourceType) { this.resourceType = resourceType; }
    public String getAccessUrl() { return accessUrl; }
    public void setAccessUrl(String accessUrl) { this.accessUrl = accessUrl; }
    public Integer getAvailableCopies() { return availableCopies; }
    public void setAvailableCopies(Integer availableCopies) { this.availableCopies = availableCopies; }
}
