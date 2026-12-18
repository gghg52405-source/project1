CREATE DATABASE IF NOT EXISTS school_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE school_db;

-- ១. តារាងសិស្ស (Students)
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
        student_code VARCHAR(20) NOT NULL UNIQUE,
            full_name VARCHAR(100) NOT NULL,
                gender ENUM('ប្រុស', 'ស្រី') NOT NULL,
                    grade VARCHAR(50) NOT NULL,
                        phone VARCHAR(20),
                            tuition_status ENUM('បង់រួច', 'ជំពាក់') DEFAULT 'បង់រួច',
                                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                                );

                                -- ២. តារាងគ្រូបង្រៀន (Teachers)
                                CREATE TABLE IF NOT EXISTS teachers (
                                    id INT AUTO_INCREMENT PRIMARY KEY,
                                        full_name VARCHAR(100) NOT NULL,
                                            subject VARCHAR(100) NOT NULL,
                                                phone VARCHAR(20),
                                                    salary DECIMAL(10,2) DEFAULT 0.00,
                                                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                                                        );

                                                        -- ៣. តារាងថ្នាក់រៀន (Classes)
                                                        CREATE TABLE IF NOT EXISTS classes (
                                                            id INT AUTO_INCREMENT PRIMARY KEY,
                                                                class_name VARCHAR(50) NOT NULL,
                                                                    room_number VARCHAR(20) NOT NULL,
                                                                        teacher_name VARCHAR(100),
                                                                            capacity INT DEFAULT 40
                                                                            );

                                                                            -- ៤. តារាងការបង់ថ្លៃសិក្សា (Payments)
                                                                            CREATE TABLE IF NOT EXISTS payments (
                                                                                id INT AUTO_INCREMENT PRIMARY KEY,
                                                                                    student_name VARCHAR(100) NOT NULL,
                                                                                        amount DECIMAL(10,2) NOT NULL,
                                                                                            payment_date DATE NOT NULL,
                                                                                                note VARCHAR(255)
                                                                                                );

                                                                                                -- បញ្ចូលទិន្នន័យគំរូ
                                                                                                INSERT INTO students (student_code, full_name, gender, grade, phone, tuition_status) VALUES
                                                                                                ('STU-001', 'សុខ វិបុល', 'ប្រុស', 'ទី១២ A', '012 345 678', 'បង់រួច'),
                                                                                                ('STU-002', 'ចាន់ សុភា', 'ស្រី', 'ទី១២ A', '015 987 654', 'បង់រួច'),
                                                                                                ('STU-003', 'កែវ ដារ៉ា', 'ប្រុស', 'ទី១១ B', '092 111 222', 'ជំពាក់');

                                                                                                INSERT INTO teachers (full_name, subject, phone, salary) VALUES
                                                                                                ('លោកគ្រូ ហេង សុវណ្ណ', 'គណិតវិទ្យា', '011 223 344', 650.00),
                                                                                                ('អ្នកគ្រូ លី សុខា', 'រូបវិទ្យា', '077 889 900', 600.00);

                                                                                                INSERT INTO classes (class_name, room_number, teacher_name, capacity) VALUES
                                                                                                ('ទី១២ A (វិទ្យាសាស្ត្រ)', 'អគារ A - បន្ទប់ 101', 'លោកគ្រូ ហេង សុវណ្ណ', 45),
                                                                                                ('ទី១១ B (សង្គម)', 'អគារ B - បន្ទប់ 202', 'អ្នកគ្រូ លី សុខា', 40);

                                                                                                INSERT INTO payments (student_name, amount, payment_date, note) VALUES
                                                                                                ('សុខ វិបុល', 350.00, '2026-12-01', 'បង់ថ្លៃសិក្សាប្រចាំឆមាសទី១'),
                                                                                                ('ចាន់ សុភា', 350.00, '2026-12-05', 'បង់ថ្លៃសិក្សាប្រចាំឆមាសទី១');
                                                                                                CREATECREATE