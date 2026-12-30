"""Membuat versi statis situs ke folder build/."""
from flask_frozen import Freezer

from project import app

# Link relatif: tetap benar di subfolder mana pun, misalnya /tugas-akhir/
app.config["FREEZER_RELATIVE_URLS"] = True

freezer = Freezer(app)

if __name__ == "__main__":
    freezer.freeze()
    print("Build selesai: folder build/")
