-- ============================================================
--  Base de datos: ventas_db
--  Tabla + Datos + Rutinas
-- ============================================================

CREATE DATABASE IF NOT EXISTS ventas_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ventas_db;

DROP TABLE IF EXISTS distritos;

CREATE TABLE distritos (
  id_dis     INT           NOT NULL AUTO_INCREMENT,
  nom_dis    VARCHAR(100)  NOT NULL,
  cod_postal VARCHAR(10)   NOT NULL,
  poblacion  INT UNSIGNED  NOT NULL DEFAULT 0,
  PRIMARY KEY (id_dis)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
--  Datos (50 registros)
-- ============================================================
INSERT INTO distritos (nom_dis, cod_postal, poblacion) VALUES
('Miraflores',              '15074',  85065),
('San Isidro',              '15073',  60735),
('Barranco',                '15063',  33903),
('Surco',                   '15038', 344242),
('La Molina',               '15024', 171646),
('San Borja',               '15037', 111928),
('Lince',                   '15046',  50228),
('Jesús María',             '15072',  71589),
('Magdalena del Mar',       '15076',  54566),
('Pueblo Libre',            '15084',  74164),
('Breña',                   '15082',  81909),
('Rimac',                   '15094', 164547),
('El Agustino',             '15007', 191365),
('Santa Anita',             '15008', 228422),
('Ate',                     '15022', 630085),
('Vitarte',                 '15022',  95000),
('Comas',                   '07001', 524894),
('Los Olivos',              '07056', 325884),
('Independencia',           '07016', 216822),
('San Martín de Porres',    '07006', 654083),
('Callao',                  '07001', 406889),
('Bellavista',              '07011',  75163),
('La Perla',                '07021',  58629),
('Carmen de la Legua',      '07031',  41870),
('Ventanilla',              '07041', 277895),
('Chorrillos',              '15054', 325547),
('Villa El Salvador',       '15834', 393254),
('Villa María del Triunfo', '15838', 398433),
('San Juan de Miraflores',  '15801', 404001),
('Lurín',                   '15842',  85132),
('San Juan de Lurigancho',  '15408',1038495),
('San Miguel',              '15086', 135867),
('La Victoria',             '15034', 221653),
('Surquillo',               '15038',  91916),
('Chaclacayo',              '15472',  43428),
('Cieneguilla',             '15537',  52894),
('Pachacámac',              '15823', 128368),
('Pucusana',                '15830',  17188),
('Punta Hermosa',           '15829',   7845),
('Punta Negra',             '15828',   8151),
('Santa María del Mar',     '15831',   1492),
('San Bartolo',             '15832',  10067),
('Santa Rosa',              '15833',  17297),
('Ancón',                   '15131',  57695),
('Carabayllo',              '07400', 333045),
('Puente Piedra',           '07700', 362743),
('Santa Rosa de Ate',       '15022',  12400),
('El Callao',               '07001', 406889),
('Mi Perú',                 '07050',  57800),
('Marcavelica',             '20811',  24300);

-- ============================================================
--  Rutinas
-- ============================================================

DROP PROCEDURE IF EXISTS sp_listar_distritos;
DROP PROCEDURE IF EXISTS sp_obtener_distrito;
DROP PROCEDURE IF EXISTS sp_crear_distrito;
DROP PROCEDURE IF EXISTS sp_actualizar_distrito;
DROP PROCEDURE IF EXISTS sp_eliminar_distrito;
DROP PROCEDURE IF EXISTS sp_buscar_por_nombre;
DROP PROCEDURE IF EXISTS sp_estadisticas_distritos;

DELIMITER $$

-- 1. LISTAR con paginación y búsqueda
CREATE PROCEDURE sp_listar_distritos(
    IN p_busqueda  VARCHAR(100),
    IN p_pagina    INT,
    IN p_limite    INT
)
BEGIN
    DECLARE v_offset INT;
    SET v_offset = (p_pagina - 1) * p_limite;

    SELECT 
        id_dis, nom_dis, cod_postal, poblacion,
        (SELECT COUNT(*) 
         FROM distritos 
         WHERE CAST(id_dis AS CHAR) LIKE CONCAT('%', p_busqueda, '%')
            OR nom_dis    LIKE CONCAT('%', p_busqueda, '%')
            OR cod_postal LIKE CONCAT('%', p_busqueda, '%')
        ) AS total
    FROM distritos
    WHERE CAST(id_dis AS CHAR) LIKE CONCAT('%', p_busqueda, '%')
       OR nom_dis    LIKE CONCAT('%', p_busqueda, '%')
       OR cod_postal LIKE CONCAT('%', p_busqueda, '%')
    ORDER BY id_dis
    LIMIT p_limite OFFSET v_offset;
END$$

-- 2. OBTENER uno por ID
CREATE PROCEDURE sp_obtener_distrito(
    IN p_id INT
)
BEGIN
    SELECT id_dis, nom_dis, cod_postal, poblacion
    FROM distritos
    WHERE id_dis = p_id;
END$$

-- 3. CREAR nuevo distrito
CREATE PROCEDURE sp_crear_distrito(
    IN  p_nom_dis    VARCHAR(100),
    IN  p_cod_postal VARCHAR(10),
    IN  p_poblacion  INT UNSIGNED,
    OUT p_nuevo_id   INT
)
BEGIN
    INSERT INTO distritos (nom_dis, cod_postal, poblacion)
    VALUES (p_nom_dis, p_cod_postal, p_poblacion);

    SET p_nuevo_id = LAST_INSERT_ID();
END$$

-- 4. ACTUALIZAR distrito
CREATE PROCEDURE sp_actualizar_distrito(
    IN  p_id         INT,
    IN  p_nom_dis    VARCHAR(100),
    IN  p_cod_postal VARCHAR(10),
    IN  p_poblacion  INT UNSIGNED,
    OUT p_afectados  INT
)
BEGIN
    UPDATE distritos
    SET nom_dis    = p_nom_dis,
        cod_postal = p_cod_postal,
        poblacion  = p_poblacion
    WHERE id_dis = p_id;

    SET p_afectados = ROW_COUNT();
END$$

-- 5. ELIMINAR distrito
CREATE PROCEDURE sp_eliminar_distrito(
    IN  p_id        INT,
    OUT p_afectados INT
)
BEGIN
    DELETE FROM distritos
    WHERE id_dis = p_id;

    SET p_afectados = ROW_COUNT();
END$$

-- 6. BUSCAR por nombre
CREATE PROCEDURE sp_buscar_por_nombre(
    IN p_nombre VARCHAR(100)
)
BEGIN
    SELECT id_dis, nom_dis, cod_postal, poblacion
    FROM distritos
    WHERE nom_dis LIKE CONCAT('%', p_nombre, '%')
    ORDER BY nom_dis;
END$$

-- 7. ESTADÍSTICAS generales
CREATE PROCEDURE sp_estadisticas_distritos()
BEGIN
    SELECT
        COUNT(*)       AS total_distritos,
        SUM(poblacion) AS poblacion_total,
        AVG(poblacion) AS poblacion_promedio,
        MAX(poblacion) AS poblacion_maxima,
        MIN(poblacion) AS poblacion_minima
    FROM distritos;
END$$

DELIMITER ;