
CREATE TABLE usuarios (
    id_usuario INT PRIMARY KEY,
    nombre_usuario VARCHAR(100) NOT NULL,
    correo VARCHAR(100),
    contrasena VARCHAR(255)
);

CREATE TABLE roles (
    id_rol INT PRIMARY KEY,
    rol VARCHAR(50),
    descripcion_rol VARCHAR(100)
);

CREATE TABLE proyecto (
    id_proyecto VARCHAR(10) PRIMARY KEY,
    nombre_proyecto VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE asignaciones (
    id_asignacion INT PRIMARY KEY,
    id_usuario INT REFERENCES usuarios(id_usuario),
    id_proyecto VARCHAR(10) REFERENCES proyecto(id_proyecto),
    id_rol INT REFERENCES roles(id_rol),
    horas_asignadas INT
);

INSERT INTO usuarios VALUES
(1, 'Ana Pérez', 'ana@empresa.com', NULL),
(2, 'Luis Gómez', 'luis@empresa.com', NULL),
(3, 'Carla Ruiz', 'carla@empresa.com', NULL);

INSERT INTO roles VALUES
(1, 'Admin', 'Acceso total al sistema'),
(2, 'Editor', 'Crea y edita contenido'),
(3, 'Lector', 'Solo consulta información');

INSERT INTO proyecto VALUES
('P10', 'Portal Web'),
('P20', 'App Móvil');

INSERT INTO asignaciones VALUES
(1, 1, 'P10', 1, 15),
(2, 1, 'P20', 2, 10),
(3, 2, 'P10', 3, 8),
(4, 3, 'P10', 2, 20);
