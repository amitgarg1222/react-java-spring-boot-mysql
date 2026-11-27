package com.taskhub.api.service;
import com.taskhub.api.dto.TaskRequest;
import com.taskhub.api.dto.TaskResponse;
import com.taskhub.api.exception.ResourceNotFoundException;
import com.taskhub.api.model.*;
import com.taskhub.api.repository.TaskRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
@Service @Transactional
public class TaskService {
    private final TaskRepository taskRepository;
    public TaskService(TaskRepository taskRepository) { this.taskRepository = taskRepository; }
    @Transactional(readOnly = true)
    public List<TaskResponse> getAllTasks(TaskStatus status) {
        return (status == null ? taskRepository.findAllByOrderByIdDesc() : taskRepository.findByStatusOrderByIdDesc(status))
            .stream().map(TaskResponse::fromEntity).toList();
    }
    @Transactional(readOnly = true)
    public TaskResponse getTaskById(Long id) {
        return TaskResponse.fromEntity(taskRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Task not found: " + id)));
    }
    public TaskResponse createTask(TaskRequest req) {
        Task t = new Task();
        t.setTitle(req.title().trim());
        t.setDescription(req.description() != null ? req.description().trim() : "");
        t.setStatus(req.status() != null ? req.status() : TaskStatus.TODO);
        t.setPriority(req.priority() != null ? req.priority() : TaskPriority.MEDIUM);
        return TaskResponse.fromEntity(taskRepository.save(t));
    }
    public TaskResponse updateTask(Long id, TaskRequest req) {
        Task t = taskRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Task not found: " + id));
        t.setTitle(req.title().trim());
        t.setDescription(req.description() != null ? req.description().trim() : "");
        if (req.status() != null) t.setStatus(req.status());
        if (req.priority() != null) t.setPriority(req.priority());
        return TaskResponse.fromEntity(taskRepository.save(t));
    }
    public void deleteTask(Long id) {
        if (!taskRepository.existsById(id)) throw new ResourceNotFoundException("Task not found: " + id);
        taskRepository.deleteById(id);
    }
}
