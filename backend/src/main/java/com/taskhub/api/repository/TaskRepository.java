package com.taskhub.api.repository;
import com.taskhub.api.model.Task;
import com.taskhub.api.model.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findAllByOrderByIdDesc();
    List<Task> findByStatusOrderByIdDesc(TaskStatus status);
}
