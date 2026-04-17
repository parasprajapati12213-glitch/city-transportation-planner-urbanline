import http.server
import json
import urllib.parse
import subprocess
import os

PORT = 3000
EXE_NAME = 'route_engine.exe' if os.name == 'nt' else './route_engine'

# Use BaseHTTPRequestHandler instead of SimpleHTTPRequestHandler to avoid file serving conflicts
class RouteHandler(http.server.BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200, "ok")
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, OPTIONS')
        self.send_header("Access-Control-Allow-Headers", "X-Requested-With, Content-Type")
        self.end_headers()

    def do_GET(self):
        parsed_path = urllib.parse.urlparse(self.path)
        
        # Log to debug
        print(f"Request path: {parsed_path.path}")
        
        if parsed_path.path == '/api/route':
            params = urllib.parse.parse_qs(parsed_path.query)
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            
            from_loc = params.get('from', [''])[0]
            to_loc = params.get('to', [''])[0]
            
            if not from_loc or not to_loc:
                self.wfile.write(b'{"error": "Missing from or to parameters"}')
                return
                
            try:
                result = subprocess.run(
                    [EXE_NAME, from_loc, to_loc],
                    capture_output=True, text=True
                )
                if result.returncode == 0:
                    self.wfile.write(result.stdout.encode())
                else:
                    err = {"error": "Backend execution failed", "details": result.stderr, "stdout": result.stdout}
                    self.wfile.write(json.dumps(err).encode())
            except Exception as e:
                err = {"error": "Could not execute backend binary", "details": str(e)}
                self.wfile.write(json.dumps(err).encode())
        else:
            self.send_response(404)
            self.end_headers()
            self.wfile.write(b'{"error": "Endpoint not found"}')

with http.server.ThreadingHTTPServer(("", PORT), RouteHandler) as httpd:
    print(f"UrbanLine Python Wrapper running at http://localhost:{PORT}")
    httpd.serve_forever()
