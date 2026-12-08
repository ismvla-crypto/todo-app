import base64
import os

os.makedirs("assets", exist_ok=True)

# Минимальный 1x1 PNG (base64)
png1x1 = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/+F/PQAJlAN4k8+Z7wAAAABJRU5ErkJggg==")

# Создаём заглушки
sizes = {"icon.png": 512, "adaptive-icon.png": 1024, "favicon.png": 64}
for filename, size in sizes.items():
    path = os.path.join("assets", filename)
    with open(path, "wb") as f:
        f.write(png1x1)
    print(f"Created {path} (placeholder, {size}x{size})")

# Splash
splash_path = os.path.join("assets", "splash.png")
with open(splash_path, "wb") as f:
    f.write(png1x1)
print(f"Created {splash_path} (placeholder)")

print("Done! Run: git add assets && git commit -m 'Add missing assets' && git push")
