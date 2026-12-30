from flask import Flask, render_template

app = Flask(__name__)


@app.route("/")
def home():
    web_title = "Halaman Utama"
    return render_template('home.html', web_title=web_title)


@app.route("/about/")
def about():
    web_title = "Halaman About"
    return render_template('about.html', web_title=web_title)


@app.route("/usia/")
def cek_usia():
    # Hitungan usia dilakukan di browser (static/cek_usia.js)
    web_title = "Cek Usia"
    return render_template('cek_usia.html', web_title=web_title)


if __name__ == "__main__":
    app.run(host="localhost", port=5000, debug=True)
