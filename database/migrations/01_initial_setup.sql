-- Initial Setup Migration
-- Run this script to set up the initial database structure

-- Note: This migration creates all necessary tables and initial data
-- Make sure to run this before starting the application

-- Create default admin user (password will be hashed by application)
-- Username: admin
-- Password: Admin@123 (change after first login)
-- This is handled by DataInitializer.java in the application

-- Sample Data for Testing (Optional - Uncomment to use)

/*
-- Sample Subscription Plans
INSERT INTO subscriptions (member_id, plan_name, plan_type, amount, start_date, end_date, is_active, description) VALUES
(1, 'Basic Monthly', 'MONTHLY', 1000.00, CURRENT_DATE, CURRENT_DATE + INTERVAL '1 month', true, 'Access to gym equipment'),
(2, 'Premium Quarterly', 'QUARTERLY', 2700.00, CURRENT_DATE, CURRENT_DATE + INTERVAL '3 months', true, 'Access to gym + personal training'),
(3, 'Gold Yearly', 'YEARLY', 10000.00, CURRENT_DATE, CURRENT_DATE + INTERVAL '1 year', true, 'Full access + diet consultation');
*/
