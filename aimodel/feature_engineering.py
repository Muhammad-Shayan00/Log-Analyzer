import csv
import re
import math

def calculate_entropy(text):
    if not text:
        return 0.0
    entropy = 0.0
    text_length = len(text)
    char_counts = {}
    for char in text:
        char_counts[char] = char_counts.get(char, 0) + 1
    for count in char_counts.values():
        p = count / text_length
        entropy -= p * math.log2(p)
    return entropy

def special_char_count(text):
    return sum(1 for c in text if not c.isalnum() and not c.isspace())

def digit_count(text):
    return sum(1 for c in text if c.isdigit())

def uppercase_count(text):
    return sum(1 for c in text if c.isupper())

def sql_score(text):
    keywords = ['select', 'union', 'insert', 'update', 'delete', 'drop', 'create', 'alter', '--', '/*', '*/', "' or '1'='1"]
    return sum(1 for kw in keywords if kw.lower() in text.lower())

def xss_score(text):
    keywords = ['<script>', 'javascript:', 'onload=', 'alert(', '<img', 'onerror=']
    return sum(1 for kw in keywords if kw.lower() in text.lower())

def traversal_score(text):
    keywords = ['../', '..\\', '/etc/passwd', 'windows/system32', '/etc/shadow']
    return sum(1 for kw in keywords if kw.lower() in text.lower())

def command_score(text):
    keywords = [';', '|', '&', '`', 'cmd', 'bash', 'exec', 'system']
    return sum(1 for kw in keywords if kw.lower() in text.lower())

def parse_log(log):
    match = re.search(r'"(GET|POST|PUT|DELETE|HEAD) ([^"]+) HTTP/[^"]*" (\d+) (\d+)', log)
    if match:
        method, path, status, size = match.groups()
        return method, path, int(status), int(size)
    return None, None, 0, 0

def feature_engineer(log):
    text_length = len(log)
    special_count = special_char_count(log)
    dig_count = digit_count(log)
    upper_count = uppercase_count(log)
    sql = sql_score(log)
    xss = xss_score(log)
    traversal = traversal_score(log)
    command = command_score(log)
    method, path, status, size = parse_log(log)
    if method and path:
        http_method = 1 if method == 'POST' else 0
        status_code = status
        is_error = 1 if status >= 400 else 0
        is_server_error = 1 if status >= 500 else 0
        response_size = size
        has_parameters = 1 if '?' in path else 0
        parameter_count = path.count('&') + 1 if has_parameters else 0
        url_depth = path.count('/') - 1 if path.startswith('/') else path.count('/')
        login_attempt = 1 if 'login' in path.lower() else 0
        auth_failure = 1 if status == 401 or 'invalid' in log.lower() else 0
    else:
        http_method = 0
        status_code = 0
        is_error = 0
        is_server_error = 0
        response_size = 0
        has_parameters = 0
        parameter_count = 0
        url_depth = 0
        login_attempt = 0
        auth_failure = 0
    entropy = calculate_entropy(log)
    # Label as 'attack' if any malicious score > 0, else 'normal'
    if sql > 0 or xss > 0 or traversal > 0 or command > 0:
        label = 'attack'
    else:
        label = 'normal'
    return [
        text_length, special_count, dig_count, upper_count,
        sql, xss, traversal, command,
        login_attempt, auth_failure, has_parameters, parameter_count,
        url_depth, http_method, status_code, is_error, is_server_error,
        response_size, entropy, label, log
    ]

def main():
    # Load raw logs from file
    with open('raw_logs.txt', 'r', encoding='utf-8') as logfile:
        logs = [line.strip() for line in logfile if line.strip()]
    # Feature engineering and save to CSV
    with open('security_logs_dataset_10000.csv', 'w', newline='', encoding='utf-8') as csvfile:
        writer = csv.writer(csvfile)
        writer.writerow([
            'text_length', 'special_char_count', 'digit_count', 'uppercase_count',
            'sql_score', 'xss_score', 'traversal_score', 'command_score',
            'login_attempt', 'auth_failure', 'has_parameters', 'parameter_count',
            'url_depth', 'http_method', 'status_code', 'is_error', 'is_server_error',
            'response_size', 'entropy', 'label', 'raw_log'
        ])
        for log in logs:
            features = feature_engineer(log)
            writer.writerow(features)
    print("Loaded raw_logs.txt, performed feature engineering, and saved to security_logs_dataset_10000.csv.")

if __name__ == '__main__':
    main()