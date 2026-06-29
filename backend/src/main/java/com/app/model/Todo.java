```java
package com.app.model;

import javax.persistence.*;
import java.util.Date;

@Entity
@Table(name = "tasks")
public class Todo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String description;

    private Priority priority;

    private boolean completed;

    @Enumerated(EnumType.STRING)
    private Status status;

    public enum Priority {
        HIGH, MEDIUM, LOW
    }

    public enum Status {
        ACTIVE, COMPLETED, DELETED
    }

    // Getters and Setters
}
```