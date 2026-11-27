package com.taskhub.api.service;
import com.taskhub.api.model.*;
import com.taskhub.api.repository.TaskRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.util.List;
@Component
public class DatabaseSeeder implements CommandLineRunner {
    private static final Logger log = LoggerFactory.getLogger(DatabaseSeeder.class);
    private final TaskRepository taskRepository;
    @Value("${app.seed-demo-data:true}") private boolean seedDemoData;
    public DatabaseSeeder(TaskRepository taskRepository) { this.taskRepository = taskRepository; }
    @Override
    public void run(String... args) {
        if (!seedDemoData || taskRepository.count() > 0) return;
        log.info("Seeding initial tasks into MySQL...");
        taskRepository.saveAll(List.of(
            item("Verify MySQL Auto-Creation", "Database and tasks table created on startup.", TaskStatus.COMPLETED, TaskPriority.HIGH),
            item("Connect React 19.3.1 Frontend", "Test CRUD against Spring Boot 4.2.0 REST API.", TaskStatus.IN_PROGRESS, TaskPriority.HIGH),
            item("Deploy to AWS Ubuntu", "Run Gradle bootJar with Java 25 and serve React bundle.", TaskStatus.TODO, TaskPriority.MEDIUM)
        ));
    }
    private Task item(String title, String desc, TaskStatus s, TaskPriority p) {
        Task t = new Task(); t.setTitle(title); t.setDescription(desc); t.setStatus(s); t.setPriority(p); return t;
    }
}
