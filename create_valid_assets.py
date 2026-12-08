import struct
import zlib

def create_png(filepath, width, height, r, g, b):
    def create_chunk(chunk_type, data):
        chunk = chunk_type + data
        crc = struct.pack('>I', zlib.crc32(chunk) & 0xffffffff)
        return struct.pack('>I', len(data)) + chunk + crc
    
    signature = b'\x89PNG\r\n\x1a\n'
    ihdr_data = struct.pack('>IIBBBBB', width, height, 8, 2, 0, 0, 0)
    ihdr = create_chunk(b'IHDR', ihdr_data)
    
    raw_data = b''
    line_data = bytes([r, g, b] * width)
    for y in range(height):
        raw_data += b'\x00' + line_data
    
    compressed = zlib.compress(raw_data, 9)
    idat = create_chunk(b'IDAT', compressed)
    iend = create_chunk(b'IEND', b'')
    
    with open(filepath, 'wb') as f:
        f.write(signature + ihdr + idat + iend)
    
    size = len(line_data) * height
    print(f"Created {filepath} ({width}x{height})")

create_png("assets/icon.png", 512, 512, 33, 150, 243)
create_png("assets/adaptive-icon.png", 1024, 1024, 33, 150, 243)
create_png("assets/splash.png", 1080, 1920, 33, 150, 243)
create_png("assets/favicon.png", 64, 64, 33, 150, 243)
print("Done!")
