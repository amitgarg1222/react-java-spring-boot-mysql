package com.taskhub.api.controller;
import com.taskhub.api.dto.*;
import com.taskhub.api.model.TaskStatus;
import com.taskhub.api.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController @RequestMapping("/api/tasks")
public class TaskController {
    private final TaskService taskService;
    public TaskController(TaskService taskService) { this.taskService = taskService; }
    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "UP", "buildTool", "Gradle Kotlin DSL", "springBoot", "4.2.0", "java", System.getProperty("java.version")));
    }
    @GetMapping public ResponseEntity<List<TaskResponse>> list(@RequestParam(required = false) TaskStatus status) { return ResponseEntity.ok(taskService.getAllTasks(status)); }
    @GetMapping("/{id}") public ResponseEntity<TaskResponse> get(@PathVariable Long id) { return ResponseEntity.ok(taskService.getTaskById(id)); }
    @PostMapping public ResponseEntity<TaskResponse> create(@Valid @RequestBody TaskRequest req) { return ResponseEntity.status(HttpStatus.CREATED).body(taskService.createTask(req)); }
    @PutMapping("/{id}") public ResponseEntity<TaskResponse> update(@PathVariable Long id, @Valid @RequestBody TaskRequest req) { return ResponseEntity.ok(taskService.updateTask(id, req)); }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) { taskService.deleteTask(id); return ResponseEntity.noContent().build(); }
}
