package com.gym.management.repository;

import com.gym.management.entity.Attendance;
import com.gym.management.entity.Member;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByMember(Member member);
    Optional<Attendance> findByMemberAndAttendanceDate(Member member, LocalDate date);
    List<Attendance> findByAttendanceDate(LocalDate date);

    @Query("SELECT a FROM Attendance a WHERE a.member = :member AND a.attendanceDate BETWEEN :startDate AND :endDate")
    List<Attendance> findByMemberAndDateRange(Member member, LocalDate startDate, LocalDate endDate);
}
