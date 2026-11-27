package com.taskhub.api.dto;
import com.taskhub.api.model.TaskPriority;
import com.taskhub.api.model.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
public record TaskRequest(@NotBlank @Size(max = 140) String title, @Size(max = 1000) String description, TaskStatus status, TaskPriority priority) {}
