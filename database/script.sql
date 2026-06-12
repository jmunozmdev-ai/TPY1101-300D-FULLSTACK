
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    rol VARCHAR(20) DEFAULT 'USER'
);

INSERT INTO usuarios (username, password, nombre, email, rol) 
VALUES ('admin', 'admin123', 'Administrador del Sistema', 'admin@ejemplo.com', 'ADMIN');