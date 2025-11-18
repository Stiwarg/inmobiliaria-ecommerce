# 🗃️ Database Schema Document – Real Estate Management System (Versión Limpia Optimizada)

**Versión:** 2.1 (Reformateada Profesionalmente)  
**Fecha:** 09/10/2025  
**DBA Responsable:** Jhon Estiven Gonzalez 
**Compatibilidad:** SQLite / MySQL / PostgreSQL  
**Estado:** ✅ Estable y lista para producción  

---

## 📋 Resumen General

Este documento describe el **esquema lógico y físico** del **Sistema de Gestión Inmobiliaria (Real Estate Management System)**, optimizado para entornos productivos y MVP.  
Incluye estructura clara, claves foráneas, restricciones, índices sugeridos y consideraciones técnicas para asegurar integridad, rendimiento y extensibilidad.

---

## 🧩 Diagrama Entidad–Relación (ERD)

📎 **Referencia:** `ERD_RealEstateSystem.png`  
Entidades principales:
- roles
- users
- agencies
- property_types
- properties
- listings
- favorites
- property_images
- transactions

---

## 🧱 Tablas y Especificaciones

### 1. **roles**
| Campo | Tipo | Restricciones | Descripción |
|--------|------|----------------|--------------|
| id | INTEGER | PK, AUTOINCREMENT | Identificador único |
| name | TEXT | UNIQUE, NOT NULL | Nombre del rol (admin, agent, client) |

**SQL Ejemplo:**
```sql
CREATE TABLE roles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT UNIQUE NOT NULL
);
INSERT INTO roles (name) VALUES ('admin'), ('agent'), ('client');
CREATE INDEX idx_roles_name ON roles(name);
```

---

### 2. **agencies**
| Campo | Tipo | Restricciones | Descripción |
|--------|------|----------------|--------------|
| id | INTEGER | PK, AUTOINCREMENT | Identificador único |
| name | TEXT | NOT NULL | Nombre de la agencia |
| email | TEXT | UNIQUE | Correo electrónico |
| phone | TEXT | NULL | Teléfono |
| address | TEXT | NULL | Dirección |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | Fecha de creación |

**Recomendación:** Mantener email único para evitar duplicidad de agencias.
---

### 3. **users**
| Campo | Tipo | Restricciones | Descripción |
|--------|------|----------------|--------------|
| id | INTEGER | PK, AUTOINCREMENT | Identificador único |
| name | TEXT | NOT NULL | Nombre completo |
| email | TEXT | UNIQUE, NOT NULL | Correo electrónico |
| password | TEXT | NOT NULL | Contraseña cifrada |
| role_id | INTEGER | FK → roles(id), NOT NULL | Rol asignado |
| agency_id | INTEGER | FK → agencies(id), ON DELETE SET NULL | Agencia asociada |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | Fecha de registro |

**Índices sugeridos:**
```sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role_id ON users(role_id);
```

---

### 4. **property_types**
| Campo | Tipo | Restricciones | Descripción |
|--------|------|----------------|--------------|
| id | INTEGER | PK, AUTOINCREMENT | Identificador único |
| name | TEXT | UNIQUE, NOT NULL | Tipo de propiedad |

**SQL Ejemplo:**
```sql
INSERT INTO property_types (name)
VALUES ('house'), ('apartment'), ('lot'), ('office');
```

---

### 5. **properties**
| Campo | Tipo | Restricciones | Descripción |
|--------|------|----------------|--------------|
| id | INTEGER | PK, AUTOINCREMENT | Identificador único |
| title | TEXT | NOT NULL | Título comercial |
| description | TEXT | NULL | Descripción |
| type_id | INTEGER | FK → property_types(id), NOT NULL | Tipo de propiedad |
| address | TEXT | NOT NULL | Dirección |
| city | TEXT | NOT NULL | Ciudad |
| price | REAL | NOT NULL | Precio |
| bedrooms | INTEGER | NULL | Habitaciones |
| bathrooms | INTEGER | NULL | Baños |
| area | REAL | NULL | Área en m² |
| agency_id | INTEGER | FK → agencies(id), ON DELETE CASCADE | Agencia responsable |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | Fecha de creación |

**Índices sugeridos:**
```sql
CREATE INDEX idx_properties_city ON properties(city);
CREATE INDEX idx_properties_price ON properties(price);
CREATE INDEX idx_properties_type_id ON properties(type_id);
```

---

### 6. **listings**
| Campo | Tipo | Restricciones | Descripción |
|--------|------|----------------|--------------|
| id | INTEGER | PK, AUTOINCREMENT | Identificador único |
| property_id | INTEGER | FK → properties(id), NOT NULL | Propiedad publicada |
| listing_type | TEXT | CHECK (listing_type IN ('sale','rent')) | Tipo de publicación |
| status | TEXT | CHECK (status IN ('active','inactive','sold','rented')) | Estado actual |
| start_date | DATETIME | DEFAULT CURRENT_TIMESTAMP | Fecha de inicio |
| end_date | DATETIME | NULL | Fecha de finalización |

**Índice sugerido:** `CREATE INDEX idx_listings_property_id ON listings(property_id);`

---

### 7. **favorites**
| Campo | Tipo | Restricciones | Descripción |
|--------|------|----------------|--------------|
| id | INTEGER | PK, AUTOINCREMENT | Identificador único |
| user_id | INTEGER | FK → users(id), NOT NULL | Usuario |
| property_id | INTEGER | FK → properties(id), NOT NULL | Propiedad |
| created_at | DATETIME | DEFAULT CURRENT_TIMESTAMP | Fecha de registro |

**Restricciones:**
- `UNIQUE (user_id, property_id)` — evita duplicados.

**Índices sugeridos:**
```sql
CREATE INDEX idx_favorites_user_id ON favorites(user_id);
CREATE INDEX idx_favorites_property_id ON favorites(property_id);
```

---

### 8. **property_images**
| Campo | Tipo | Restricciones | Descripción |
|--------|------|----------------|--------------|
| id | INTEGER | PK, AUTOINCREMENT | Identificador único |
| property_id | INTEGER | FK → properties(id), NOT NULL | Propiedad |
| image_url | TEXT | NOT NULL | URL o ruta de imagen |

**Índice sugerido:** `CREATE INDEX idx_property_images_property_id ON property_images(property_id);`

---

### 9. **transactions**
| Campo | Tipo | Restricciones | Descripción |
|--------|------|----------------|--------------|
| id | INTEGER | PK, AUTOINCREMENT | Identificador único |
| listing_id | INTEGER | FK → listings(id), NOT NULL, ON DELETE CASCADE | Publicación |
| buyer_id | INTEGER | FK → users(id), ON DELETE SET NULL | Comprador |
| seller_id | INTEGER | FK → users(id), ON DELETE SET NULL | Vendedor |
| transaction_type | TEXT | CHECK (transaction_type IN ('sale','rent','reservation')) | Tipo |
| amount | REAL | NOT NULL | Monto |
| payment_method | TEXT | DEFAULT 'transfer', CHECK (payment_method IN ('cash','transfer','credit_card','other')) | Método de pago |
| status | TEXT | DEFAULT 'pending', CHECK (status IN ('pending','completed','cancelled','refunded')) | Estado |
| transaction_date | DATETIME | DEFAULT CURRENT_TIMESTAMP | Fecha |
| notes | TEXT | NULL | Observaciones |

**Índices sugeridos:**
```sql
CREATE INDEX idx_transactions_listing_id ON transactions(listing_id);
CREATE INDEX idx_transactions_buyer_id ON transactions(buyer_id);
CREATE INDEX idx_transactions_seller_id ON transactions(seller_id);
```

---

## 🔗 Relaciones Clave

| Entidad Principal | Relación | Entidad Secundaria | Tipo |
|-------------------|-----------|--------------------|------|
| roles | 1 ───< | users | Uno a muchos |
| agencies | 1 ───< | users | Uno a muchos |
| property_types | 1 ───< | properties | Uno a muchos |
| agencies | 1 ───< | properties | Uno a muchos |
| properties | 1 ───< | listings | Uno a muchos |
| properties | 1 ───< | property_images | Uno a muchos |
| users | >───< | properties (vía favorites) | Muchos a muchos |
| listings | 1 ───< | transactions | Uno a muchos |
| users (buyer) | 1 ───< | transactions | Uno a muchos |
| users (seller) | 1 ───< | transactions | Uno a muchos |

---

## ⚙️ Consideraciones Técnicas

- **Normalización:** Cumple con la **Tercera Forma Normal (3FN)**.  
- **Integridad Referencial:** Mantenida mediante claves foráneas y acciones `ON DELETE`.  
- **Compatibilidad:** Validado en **SQLite** y compatible con **MySQL** y **PostgreSQL**.  
- **Seguridad:** Soporte para autenticación JWT y control de acceso basado en roles.  
- **Rendimiento:** Índices agregados para mejorar las consultas más comunes.  
- **Escalabilidad:** Listo para incorporar módulos de pagos, contratos y reportes.
- **Triggers sugeridos:**
    -AFTER INSERT ON transactions → actualizar status del listing a sold o rented según transaction_type.
    -AFTER DELETE ON listings → eliminar automáticamente favorites y property_images relacionados.
---



## 🚀 Beneficios

| Aspecto | Descripción |
|----------|-------------|
| ✅ Optimización | Estructura ligera y eficiente |
| 🔒 Seguridad | Roles definidos y autenticación segura |
| ⚡ Rendimiento | Índices estratégicos |
| 🧩 Integración | Compatible con APIs REST / GraphQL |
| 🧠 Mantenibilidad | Documentación y estructura coherente |

---

## 🧾 Conclusión

La versión **2.1 limpia y optimizada** ofrece un esquema equilibrado entre **rendimiento, claridad y extensibilidad**.  
Ideal para entornos de desarrollo ágil y despliegue productivo, con integridad referencial garantizada y base sólida para futuras expansiones.

