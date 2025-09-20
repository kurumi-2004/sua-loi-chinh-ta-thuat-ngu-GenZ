from flask import Flask, jsonify, request
import json
import os

app = Flask(__name__)

# Đường dẫn đến file dữ liệu
DATA_FILE = 'data/leaderboard.json'

# Đảm bảo thư mục data tồn tại
os.makedirs(os.path.dirname(DATA_FILE), exist_ok=True)

# Tạo file leaderboard.json nếu chưa tồn tại
if not os.path.exists(DATA_FILE):
    with open(DATA_FILE, 'w') as f:
        json.dump({"leaderboard": []}, f)

# API lấy dữ liệu bảng xếp hạng
@app.route('/api/leaderboard', methods=['GET'])
def get_leaderboard():
    try:
        with open(DATA_FILE, 'r') as f:
            data = json.load(f)
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# API thêm điểm vào bảng xếp hạng
@app.route('/api/leaderboard', methods=['POST'])
def add_score():
    try:
        data = request.get_json()
        
        # Kiểm tra dữ liệu
        if not data or 'username' not in data or 'score' not in data:
            return jsonify({"error": "Dữ liệu không hợp lệ"}), 400
        
        # Đọc dữ liệu hiện tại
        with open(DATA_FILE, 'r') as f:
            leaderboard_data = json.load(f)
        
        # Thêm điểm mới
        leaderboard_data['leaderboard'].append({
            "username": data['username'],
            "score": data['score'],
            "level": data.get('level', 1)
        })
        
        # Sắp xếp theo điểm giảm dần
        leaderboard_data['leaderboard'].sort(key=lambda x: x['score'], reverse=True)
        
        # Giới hạn chỉ lưu top 100
        leaderboard_data['leaderboard'] = leaderboard_data['leaderboard'][:100]
        
        # Lưu lại dữ liệu
        with open(DATA_FILE, 'w') as f:
            json.dump(leaderboard_data, f)
        
        return jsonify({"success": True})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# API lấy dữ liệu câu hỏi
@app.route('/api/questions', methods=['GET'])
def get_questions():
    try:
        # Đọc dữ liệu từ file JavaScript
        with open('../js/data.js', 'r', encoding='utf-8') as f:
            content = f.read()
            
        # Trả về dữ liệu dưới dạng text
        return content, 200, {'Content-Type': 'application/javascript'}
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)