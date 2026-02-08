package com.gym.management.repository;

import com.gym.management.entity.Member;
import com.gym.management.entity.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {
    List<Subscription> findByMember(Member member);
    Optional<Subscription> findByMemberAndIsActive(Member member, Boolean isActive);
    List<Subscription> findByIsActive(Boolean isActive);

    @Query("SELECT s FROM Subscription s WHERE s.endDate < :date AND s.isActive = true")
    List<Subscription> findExpiredSubscriptions(LocalDate date);

    @Query("SELECT s FROM Subscription s WHERE s.endDate BETWEEN :startDate AND :endDate AND s.isActive = true")
    List<Subscription> findExpiringSubscriptions(LocalDate startDate, LocalDate endDate);
}
