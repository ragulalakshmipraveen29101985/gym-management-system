package com.gym.management.repository;

import com.gym.management.entity.Member;
import com.gym.management.entity.Trainer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MemberRepository extends JpaRepository<Member, Long> {
    Optional<Member> findByUserId(Long userId);
    List<Member> findByAssignedTrainer(Trainer trainer);
}
