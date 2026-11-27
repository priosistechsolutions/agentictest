"""Local server: python run.py  (sirf aapke computer par chalta hai)"""
import http.server, socketserver, webbrowser, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
PORT = 5500
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()
socketserver.TCPServer.allow_reuse_address = True
with socketserver.TCPServer(("127.0.0.1", PORT), H) as s:
    url = f"http://127.0.0.1:{PORT}/studio.html"
    print("Chal raha hai:", url, "(band karne ke liye Ctrl+C)")
    webbrowser.open(url)
    s.serve_forever()
