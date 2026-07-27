package online_exam_platform.controller;

import jakarta.validation.constraints.Positive;
import lombok.RequiredArgsConstructor;
import online_exam_platform.dto.response.AdminDashboardResponse;
import online_exam_platform.dto.response.StudentDashboardResponse;
import online_exam_platform.dto.response.TeacherDashboardResponse;
import online_exam_platform.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping({"/api/v1/dashboard", "/api/dashboard"})
@RequiredArgsConstructor
@Validated
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/admin")
    public ResponseEntity<AdminDashboardResponse> getAdminDashboard() {
        return ResponseEntity.ok(dashboardService.getAdminDashboard());
    }

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<TeacherDashboardResponse> getTeacherDashboard(
            @PathVariable @Positive Long teacherId) {
        return ResponseEntity.ok(dashboardService.getTeacherDashboard(teacherId));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<StudentDashboardResponse> getStudentDashboard(
            @PathVariable @Positive Long studentId) {
        return ResponseEntity.ok(dashboardService.getStudentDashboard(studentId));
    }
}
