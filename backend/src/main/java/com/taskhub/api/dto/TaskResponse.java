package com.taskhub.api.dto;
import com.taskhub.api.model.Task;
import com.taskhub.api.model.TaskPriority;
import com.taskhub.api.model.TaskStatus;
import java.time.Instant;
public record TaskResponse(Long id, String title, String description, TaskStatus status, TaskPriority priority, Instant createdAt, Instant updatedAt) {
    public static TaskResponse fromEntity(Task t) {
        return new TaskResponse(t.getId(), t.getTitle(), t.getDescription(), t.getStatus(), t.getPriority(), t.getCreatedAt(), t.getUpdatedAt());
    }
}
