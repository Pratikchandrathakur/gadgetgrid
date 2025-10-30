import asyncio
import sys
sys.path.append('/app/backend')

from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime, timezone
import uuid

# Sample products data
PRODUCTS = [
    {
        "id": str(uuid.uuid4()),
        "name": "MacBook Pro 16\" M3 Max",
        "description": "The most powerful MacBook Pro ever. With the M3 Max chip, incredible performance for professional workflows.",
        "price": 3499.99,
        "category": "laptop",
        "images": [
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80"
        ],
        "specs": {
            "processor": "Apple M3 Max",
            "ram": "64GB",
            "storage": "2TB SSD",
            "display": "16.2-inch Liquid Retina XDR",
            "graphics": "38-core GPU"
        },
        "stock": 15,
        "featured": True,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "name": "iPhone 15 Pro Max",
        "description": "Titanium design. A17 Pro chip. Revolutionary cameras. Unmatched performance in a stunning form factor.",
        "price": 1199.99,
        "category": "mobile",
        "images": [
            "https://images.unsplash.com/photo-1678652197266-ea903a789e78?w=800&q=80",
            "https://images.unsplash.com/photo-1592286927505-67d5e8c36a0c?w=800&q=80"
        ],
        "specs": {
            "processor": "A17 Pro",
            "ram": "8GB",
            "storage": "512GB",
            "display": "6.7-inch Super Retina XDR",
            "camera": "48MP Main + 12MP Ultra Wide + 12MP Telephoto"
        },
        "stock": 25,
        "featured": True,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "name": "iPad Pro 12.9\" M2",
        "description": "Astonishing performance. Incredibly advanced displays. Superfast wireless. Next-level Apple Pencil capabilities.",
        "price": 1099.99,
        "category": "tablet",
        "images": [
            "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80",
            "https://images.unsplash.com/photo-1585790050230-5dd28404f01e?w=800&q=80"
        ],
        "specs": {
            "processor": "Apple M2",
            "ram": "16GB",
            "storage": "512GB",
            "display": "12.9-inch Liquid Retina XDR",
            "connectivity": "Wi-Fi 6E + 5G"
        },
        "stock": 20,
        "featured": True,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Dell XPS 15 (2024)",
        "description": "Premium performance laptop with InfinityEdge display, powerful Intel processor, and stunning design.",
        "price": 2199.99,
        "category": "laptop",
        "images": [
            "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80",
            "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&q=80"
        ],
        "specs": {
            "processor": "Intel Core i9-13900H",
            "ram": "32GB DDR5",
            "storage": "1TB NVMe SSD",
            "display": "15.6-inch 4K OLED",
            "graphics": "NVIDIA RTX 4070"
        },
        "stock": 12,
        "featured": True,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Samsung Galaxy S24 Ultra",
        "description": "The ultimate smartphone experience. S Pen precision, AI-powered photography, and exceptional performance.",
        "price": 1299.99,
        "category": "mobile",
        "images": [
            "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80",
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80"
        ],
        "specs": {
            "processor": "Snapdragon 8 Gen 3",
            "ram": "12GB",
            "storage": "512GB",
            "display": "6.8-inch Dynamic AMOLED 2X",
            "camera": "200MP Main + 50MP Telephoto + 12MP Ultra Wide"
        },
        "stock": 30,
        "featured": False,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Sony WH-1000XM5 Headphones",
        "description": "Industry-leading noise cancellation with exceptional sound quality. Premium comfort for all-day listening.",
        "price": 399.99,
        "category": "accessory",
        "images": [
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80",
            "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80"
        ],
        "specs": {
            "type": "Over-ear Wireless",
            "noise_cancellation": "Advanced ANC",
            "battery_life": "30 hours",
            "connectivity": "Bluetooth 5.2, NFC",
            "features": "Speak-to-Chat, Adaptive Sound"
        },
        "stock": 45,
        "featured": False,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Apple AirPods Pro (2nd Gen)",
        "description": "Personalized spatial audio. Active noise cancellation. All-day battery life. Magic like you've never heard.",
        "price": 249.99,
        "category": "accessory",
        "images": [
            "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=800&q=80",
            "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=800&q=80"
        ],
        "specs": {
            "type": "In-ear True Wireless",
            "noise_cancellation": "Active ANC",
            "battery_life": "6 hours (30 with case)",
            "chip": "H2",
            "features": "Spatial Audio, Adaptive Transparency"
        },
        "stock": 60,
        "featured": False,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Samsung Galaxy Tab S9 Ultra",
        "description": "The ultimate Android tablet with stunning AMOLED display, powerful performance, and S Pen included.",
        "price": 1199.99,
        "category": "tablet",
        "images": [
            "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800&q=80",
            "https://images.unsplash.com/photo-1585790050230-5dd28404f01e?w=800&q=80"
        ],
        "specs": {
            "processor": "Snapdragon 8 Gen 2",
            "ram": "12GB",
            "storage": "512GB",
            "display": "14.6-inch Dynamic AMOLED 2X",
            "s_pen": "Included"
        },
        "stock": 18,
        "featured": False,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "name": "Logitech MX Master 3S",
        "description": "Advanced wireless mouse with quiet clicks, MagSpeed scrolling, and multi-device connectivity.",
        "price": 99.99,
        "category": "accessory",
        "images": [
            "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
            "https://images.unsplash.com/photo-1586956226479-f81c3d1a7077?w=800&q=80"
        ],
        "specs": {
            "type": "Wireless Mouse",
            "connectivity": "Bluetooth, USB-C",
            "battery": "70 days on full charge",
            "dpi": "8000",
            "buttons": "7 programmable buttons"
        },
        "stock": 35,
        "featured": False,
        "created_at": datetime.now(timezone.utc).isoformat()
    },
    {
        "id": str(uuid.uuid4()),
        "name": "ASUS ROG Zephyrus G14",
        "description": "Compact gaming powerhouse with AMD Ryzen processor and NVIDIA RTX graphics in a portable form factor.",
        "price": 1799.99,
        "category": "laptop",
        "images": [
            "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80",
            "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80"
        ],
        "specs": {
            "processor": "AMD Ryzen 9 7940HS",
            "ram": "32GB DDR5",
            "storage": "1TB NVMe SSD",
            "display": "14-inch QHD+ 165Hz",
            "graphics": "NVIDIA RTX 4060"
        },
        "stock": 10,
        "featured": False,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
]

async def seed_database():
    # Connect to MongoDB
    mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
    db_name = os.environ.get('DB_NAME', 'techviz_store')
    
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    try:
        # Clear existing products
        await db.products.delete_many({})
        print(f"Cleared existing products")
        
        # Insert sample products
        result = await db.products.insert_many(PRODUCTS)
        print(f"Successfully inserted {len(result.inserted_ids)} products")
        
        # Create admin user if not exists
        admin_email = "admin@techviz.com"
        existing_admin = await db.users.find_one({"email": admin_email})
        
        if not existing_admin:
            from passlib.context import CryptContext
            pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
            
            admin_user = {
                "id": str(uuid.uuid4()),
                "email": admin_email,
                "name": "Admin User",
                "role": "admin",
                "password_hash": pwd_context.hash("admin123"),
                "created_at": datetime.now(timezone.utc).isoformat()
            }
            await db.users.insert_one(admin_user)
            print(f"Created admin user: {admin_email} / admin123")
        else:
            print("Admin user already exists")
        
        print("\n✅ Database seeded successfully!")
        print(f"   - {len(PRODUCTS)} products added")
        print(f"   - Admin credentials: admin@techviz.com / admin123")
        
    except Exception as e:
        print(f"Error seeding database: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(seed_database())
