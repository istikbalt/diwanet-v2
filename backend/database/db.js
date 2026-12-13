// database/db.js
// Railway / Local / Cloud MySQL pool with automatic schema initialization and default category seeding

const mysql = require("mysql2/promise");

function buildDbConfig() {
  const connectionUrl = process.env.MYSQL_URL || process.env.DATABASE_URL;
  let host = process.env.MYSQLHOST || process.env.DB_HOST || "127.0.0.1";
  let user = process.env.MYSQLUSER || process.env.DB_USER || "root";
  let password = process.env.MYSQLPASSWORD || process.env.DB_PASSWORD || "";
  let database = process.env.MYSQLDATABASE || process.env.DB_NAME || "diwanet";
  let port = Number(process.env.MYSQLPORT || process.env.DB_PORT || 3306);

  if (connectionUrl) {
    try {
      const parsed = new URL(connectionUrl);
      host = parsed.hostname || host;
      port = Number(parsed.port || port);
      user = decodeURIComponent(parsed.username || user);
      password = decodeURIComponent(parsed.password || password);
      const parsedDb = parsed.pathname ? parsed.pathname.replace(/^\//, "") : "";
      if (parsedDb) database = parsedDb;
    } catch (err) {
      console.error("[DB] Failed to parse MYSQL_URL/DATABASE_URL:", err.message);
    }
  }

  const requiresSsl =
    process.env.DB_SSL === "true" ||
    /rds\.amazonaws\.com|tidbcloud\.com|aivencloud\.com|psdb\.cloud/i.test(host);

  const config = {
    host,
    user,
    password,
    database,
    port,
    charset: "utf8mb4",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  };

  if (requiresSsl) {
    config.ssl = { rejectUnauthorized: false };
  }

  return config;
}

const pool = mysql.createPool(buildDbConfig());

const DEFAULT_CATEGORIES = [
  [1, "Restaurants & Food", "restaurants", "active", 1],
  [2, "Retail & Stores", "retail", "active", 2],
  [3, "Education & Training", "education", "active", 3],
  [4, "Health & Clinics", "health", "active", 4],
  [5, "Professional Services", "services", "active", 5],
  [6, "Beauty & Wellness", "beauty", "active", 6],
  [7, "Real Estate", "real-estate", "active", 7],
  [8, "Technology & IT", "technology", "active", 8],
  [9, "Fitness & Sports", "fitness", "active", 9],
  [10, "Automotive", "automotive", "active", 10],
  [11, "Finance & Legal", "finance-legal", "active", 11],
  [12, "Travel & Hospitality", "travel-hospitality", "active", 12]
];

const DEFAULT_SUBCATEGORIES = [
  [1, 1, "Fast Food", "fast-food", "active", 1],
  [2, 1, "Fine Dining", "fine-dining", "active", 2],
  [3, 1, "Cafes & Bakeries", "cafes-bakeries", "active", 3],
  [4, 2, "Clothing & Apparel", "clothing-apparel", "active", 1],
  [5, 2, "Electronics", "electronics", "active", 2],
  [6, 2, "Home & Living", "home-living", "active", 3],
  [7, 3, "Schools & Academies", "schools-academies", "active", 1],
  [8, 3, "Language & Tutoring", "language-tutoring", "active", 2],
  [9, 4, "Dental & Medical Clinics", "dental-medical", "active", 1],
  [10, 4, "Pharmacies & Labs", "pharmacies-labs", "active", 2],
  [11, 5, "Consulting & Agencies", "consulting-agencies", "active", 1],
  [12, 5, "Home & Repair Services", "home-repair", "active", 2],
  [13, 6, "Hair & Beauty Salons", "hair-beauty", "active", 1],
  [14, 6, "Spa & Skincare", "spa-skincare", "active", 2],
  [15, 7, "Agents & Brokers", "agents-brokers", "active", 1],
  [16, 7, "Property Management", "property-management", "active", 2],
  [17, 8, "Software Development", "software-development", "active", 1],
  [18, 8, "IT & Web Design", "it-web-design", "active", 2],
  [19, 9, "Gyms & Studios", "gyms-studios", "active", 1],
  [20, 10, "Auto Repair & Detailing", "auto-repair", "active", 1],
  [21, 11, "Accounting & Law", "accounting-law", "active", 1],
  [22, 12, "Hotels & Travel Agencies", "hotels-travel", "active", 1]
];

async function initDatabase(attempt = 1) {
  const tableStatements = [
    `CREATE TABLE IF NOT EXISTS \`users\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`first_name\` VARCHAR(100) NOT NULL,
      \`last_name\` VARCHAR(100) NOT NULL,
      \`email\` VARCHAR(255) NOT NULL UNIQUE,
      \`password_hash\` VARCHAR(255) NOT NULL,
      \`phone\` VARCHAR(50) DEFAULT NULL,
      \`role\` ENUM('individual', 'business_owner') DEFAULT 'individual',
      \`status\` ENUM('active', 'inactive') DEFAULT 'active',
      \`avatar_url\` VARCHAR(500) DEFAULT NULL,
      \`cover_url\` VARCHAR(500) DEFAULT NULL,
      \`bio\` TEXT DEFAULT NULL,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`categories\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`name\` VARCHAR(100) NOT NULL,
      \`slug\` VARCHAR(100) NOT NULL UNIQUE,
      \`status\` VARCHAR(20) DEFAULT 'active',
      \`sort_order\` INT DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`subcategories\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`category_id\` INT NOT NULL,
      \`name\` VARCHAR(100) NOT NULL,
      \`slug\` VARCHAR(100) NOT NULL UNIQUE,
      \`status\` VARCHAR(20) DEFAULT 'active',
      \`sort_order\` INT DEFAULT 0,
      FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`businesses\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`owner_user_id\` INT NOT NULL,
      \`business_name\` VARCHAR(255) NOT NULL,
      \`slug\` VARCHAR(255) NOT NULL UNIQUE,
      \`category_id\` INT NOT NULL,
      \`subcategory_id\` INT DEFAULT NULL,
      \`short_description\` TEXT NOT NULL,
      \`business_email\` VARCHAR(255) DEFAULT NULL,
      \`business_phone\` VARCHAR(50) DEFAULT NULL,
      \`country\` VARCHAR(100) NOT NULL,
      \`city\` VARCHAR(100) NOT NULL,
      \`status\` VARCHAR(50) DEFAULT 'published',
      \`logo_url\` VARCHAR(500) DEFAULT NULL,
      \`cover_url\` VARCHAR(500) DEFAULT NULL,
      \`website\` VARCHAR(255) DEFAULT NULL,
      \`cta_btn_text\` VARCHAR(50) DEFAULT NULL,
      \`cta_btn_url\` VARCHAR(255) DEFAULT NULL,
      \`instagram_url\` VARCHAR(255) DEFAULT NULL,
      \`facebook_url\` VARCHAR(255) DEFAULT NULL,
      \`linkedin_url\` VARCHAR(255) DEFAULT NULL,
      \`twitter_url\` VARCHAR(255) DEFAULT NULL,
      \`youtube_url\` VARCHAR(255) DEFAULT NULL,
      \`tiktok_url\` VARCHAR(255) DEFAULT NULL,
      \`business_type\` VARCHAR(50) DEFAULT NULL,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (\`owner_user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`category_id\`) REFERENCES \`categories\`(\`id\`),
      FOREIGN KEY (\`subcategory_id\`) REFERENCES \`subcategories\`(\`id\`) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`business_services\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`business_id\` INT NOT NULL,
      \`title\` VARCHAR(100) NOT NULL,
      \`description\` TEXT DEFAULT NULL,
      \`price\` VARCHAR(50) DEFAULT NULL,
      \`image_url\` VARCHAR(500) DEFAULT NULL,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (\`business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`sessions\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`token\` VARCHAR(255) NOT NULL UNIQUE,
      \`user_type\` VARCHAR(50) NOT NULL,
      \`user_id\` INT NOT NULL,
      \`business_id\` INT DEFAULT NULL,
      \`expires_at\` DATETIME NOT NULL,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`password_reset_tokens\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`user_id\` INT NOT NULL,
      \`token\` VARCHAR(255) NOT NULL UNIQUE,
      \`used\` TINYINT(1) DEFAULT 0,
      \`expires_at\` DATETIME NOT NULL,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`follows\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`follower_type\` ENUM('individual', 'business') NOT NULL,
      \`follower_user_id\` INT DEFAULT NULL,
      \`follower_business_id\` INT DEFAULT NULL,
      \`following_business_id\` INT NOT NULL,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (\`follower_user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`follower_business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`following_business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`posts\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`author_type\` ENUM('individual', 'business') NOT NULL DEFAULT 'business',
      \`author_business_id\` INT DEFAULT NULL,
      \`author_user_id\` INT DEFAULT NULL,
      \`post_type\` ENUM('post', 'share') NOT NULL DEFAULT 'post',
      \`shared_post_id\` INT DEFAULT NULL,
      \`content\` TEXT NOT NULL,
      \`image_url\` VARCHAR(500) DEFAULT NULL,
      \`images\` TEXT DEFAULT NULL,
      \`status\` ENUM('published', 'draft', 'deleted') DEFAULT 'published',
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (\`author_business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`author_user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`shared_post_id\`) REFERENCES \`posts\`(\`id\`) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`post_tags\` (
      \`post_id\` INT NOT NULL,
      \`business_id\` INT NOT NULL,
      PRIMARY KEY (\`post_id\`, \`business_id\`),
      FOREIGN KEY (\`post_id\`) REFERENCES \`posts\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`likes\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`post_id\` INT NOT NULL,
      \`liker_type\` ENUM('individual', 'business') NOT NULL,
      \`liker_user_id\` INT DEFAULT NULL,
      \`liker_business_id\` INT DEFAULT NULL,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (\`post_id\`) REFERENCES \`posts\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`liker_user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`liker_business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE CASCADE,
      UNIQUE KEY \`unique_user_like\` (\`post_id\`, \`liker_user_id\`),
      UNIQUE KEY \`unique_business_like\` (\`post_id\`, \`liker_business_id\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`comments\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`post_id\` INT NOT NULL,
      \`commenter_type\` ENUM('individual', 'business') NOT NULL,
      \`commenter_user_id\` INT DEFAULT NULL,
      \`commenter_business_id\` INT DEFAULT NULL,
      \`content\` TEXT NOT NULL,
      \`status\` ENUM('visible', 'hidden', 'deleted') DEFAULT 'visible',
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (\`post_id\`) REFERENCES \`posts\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`commenter_user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`commenter_business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`comment_likes\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`comment_id\` INT NOT NULL,
      \`liker_type\` ENUM('individual', 'business') NOT NULL,
      \`liker_user_id\` INT DEFAULT NULL,
      \`liker_business_id\` INT DEFAULT NULL,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (\`comment_id\`) REFERENCES \`comments\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`liker_user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`liker_business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE CASCADE,
      UNIQUE KEY \`unique_user_comment_like\` (\`comment_id\`, \`liker_user_id\`),
      UNIQUE KEY \`unique_business_comment_like\` (\`comment_id\`, \`liker_business_id\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`messages\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`sender_type\` VARCHAR(20) NOT NULL,
      \`sender_user_id\` INT DEFAULT NULL,
      \`sender_business_id\` INT DEFAULT NULL,
      \`recipient_type\` VARCHAR(20) NOT NULL,
      \`recipient_user_id\` INT DEFAULT NULL,
      \`recipient_business_id\` INT DEFAULT NULL,
      \`message\` TEXT NOT NULL,
      \`is_read\` TINYINT(1) DEFAULT 0,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (\`sender_user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE SET NULL,
      FOREIGN KEY (\`sender_business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE SET NULL,
      FOREIGN KEY (\`recipient_user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE SET NULL,
      FOREIGN KEY (\`recipient_business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`notifications\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`recipient_type\` ENUM('individual', 'business') NOT NULL,
      \`recipient_user_id\` INT DEFAULT NULL,
      \`recipient_business_id\` INT DEFAULT NULL,
      \`type\` VARCHAR(50) NOT NULL,
      \`actor_type\` ENUM('individual', 'business') NOT NULL,
      \`actor_user_id\` INT DEFAULT NULL,
      \`actor_business_id\` INT DEFAULT NULL,
      \`is_read\` TINYINT(1) DEFAULT 0,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (\`recipient_user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`recipient_business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`actor_user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`actor_business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

    `CREATE TABLE IF NOT EXISTS \`reports\` (
      \`id\` INT AUTO_INCREMENT PRIMARY KEY,
      \`reported_business_id\` INT NOT NULL,
      \`reporter_business_id\` INT DEFAULT NULL,
      \`reason\` VARCHAR(255) NOT NULL,
      \`description\` TEXT DEFAULT NULL,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (\`reported_business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE CASCADE,
      FOREIGN KEY (\`reporter_business_id\`) REFERENCES \`businesses\`(\`id\`) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`
  ];

  const alterStatements = [
    "ALTER TABLE `users` ADD COLUMN `cover_url` VARCHAR(500) DEFAULT NULL",
    "ALTER TABLE `businesses` ADD COLUMN `cta_btn_text` VARCHAR(50) DEFAULT NULL",
    "ALTER TABLE `businesses` ADD COLUMN `cta_btn_url` VARCHAR(255) DEFAULT NULL",
    "ALTER TABLE `businesses` ADD COLUMN `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP",
    "CREATE INDEX `idx_sender_user` ON `messages`(`sender_user_id`)",
    "CREATE INDEX `idx_sender_biz` ON `messages`(`sender_business_id`)",
    "CREATE INDEX `idx_recipient_user` ON `messages`(`recipient_user_id`)",
    "CREATE INDEX `idx_recipient_biz` ON `messages`(`recipient_business_id`)"
  ];

  try {
    for (const sql of tableStatements) {
      await pool.query(sql);
    }

    for (const sql of alterStatements) {
      try {
        await pool.query(sql);
      } catch {
        // Column or index already exists
      }
    }

    // Seed default categories & subcategories only if categories table is empty
    const [[{ catCount }]] = await pool.query("SELECT COUNT(*) AS catCount FROM `categories`");
    if (Number(catCount) === 0) {
      for (const row of DEFAULT_CATEGORIES) {
        await pool.execute(
          "INSERT IGNORE INTO `categories` (`id`, `name`, `slug`, `status`, `sort_order`) VALUES (?, ?, ?, ?, ?)",
          row
        );
      }
      for (const row of DEFAULT_SUBCATEGORIES) {
        await pool.execute(
          "INSERT IGNORE INTO `subcategories` (`id`, `category_id`, `name`, `slug`, `status`, `sort_order`) VALUES (?, ?, ?, ?, ?, ?)",
          row
        );
      }
      console.log("[DB] Seeded default categories (12) and subcategories (22).");
    }

    console.log("[DB] Schema verified & initialized successfully (all 16 tables ready).");
  } catch (err) {
    console.error(`[DB] Initialization attempt ${attempt} failed:`, err.message);
    if (attempt < 5) {
      const delayMs = attempt * 3000;
      console.log(`[DB] Retrying schema initialization in ${delayMs / 1000}s...`);
      setTimeout(() => initDatabase(attempt + 1), delayMs);
    }
  }
}

initDatabase();

module.exports = pool;
