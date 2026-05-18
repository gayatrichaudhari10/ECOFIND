import http.server
import socketserver
import json

PORT = 8000
DIRECTORY = "public"

class EcoFindHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_GET(self):
        # Basic API Route
        if self.path == '/api/products':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            response = {
                "success": True,
                "message": "Product API endpoint is ready."
            }
            self.wfile.write(json.dumps(response).encode())
            return
        
        # Serve static files for all other GET requests
        return super().do_GET()

    def do_POST(self):
        # Simulated Login Endpoint
        if self.path == '/api/login':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                username = data.get('username')
                password = data.get('password')
                
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                
                if username == 'admin' and password == 'admin123':
                    response = {
                        "success": True,
                        "message": "Login successful!",
                        "token": "mock_python_token_123",
                        "user": {"username": "admin", "role": "admin"}
                    }
                else:
                    response = {
                        "success": False,
                        "message": "Invalid username or password."
                    }
                
                self.wfile.write(json.dumps(response).encode())
            except json.JSONDecodeError:
                self.send_response(400)
                self.end_headers()
            return

with socketserver.TCPServer(("", PORT), EcoFindHandler) as httpd:
    print(f"EcoFind Python Server running at http://localhost:{PORT}")
    print(f"Serving static frontend files from '{DIRECTORY}' directory")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server.")
