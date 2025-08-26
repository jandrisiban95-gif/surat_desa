DROP DATABASE IF EXISTS surat_desa;
CREATE DATABASE surat_desa;
USE surat_desa;

-- Tabel admin
CREATE TABLE admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nama VARCHAR(100) NOT NULL,
    jabatan VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    status ENUM('active', 'inactive') DEFAULT 'active',
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tabel surat_keluar
CREATE TABLE surat_keluar (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nomor_surat VARCHAR(100) NOT NULL,
    tanggal_surat DATE NOT NULL,
    perihal VARCHAR(255) NOT NULL,
    isi_surat TEXT,
    penanda_tangan VARCHAR(100),
    jabatan_penanda_tangan VARCHAR(100),
    file_path VARCHAR(255),
    file_type VARCHAR(10),
    file_size INT,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel surat_masuk
CREATE TABLE surat_masuk (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nomor_surat VARCHAR(100) NOT NULL,
    tanggal_surat DATE NOT NULL,
    perihal VARCHAR(255) NOT NULL,
    asal_surat VARCHAR(255) NOT NULL,
    file_path VARCHAR(255),
    file_type VARCHAR(10),
    file_size INT,
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert admin default dengan password yang benar
INSERT INTO admin (username, password, nama, jabatan, email) VALUES
('admin', MD5('admin123'), 'Administrator Sistem', 'Kepala Desa', 'admin@muaratigailir.id'),
('operator', MD5('password123'), 'Operator Desa', 'Staff Administrasi', 'operator@muaratigailir.id');