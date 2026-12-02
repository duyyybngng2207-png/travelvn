// Hook PostToolUse: sau khi Claude sửa/tạo file .php thì chạy `php -l` kiểm tra cú pháp.
// Lỗi cú pháp -> exit 2, nội dung stderr được gửi lại cho Claude để tự sửa.
const { execFileSync } = require('child_process');

let raw = '';
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  let filePath;
  try {
    filePath = JSON.parse(raw).tool_input?.file_path;
  } catch {
    process.exit(0);
  }
  if (!filePath || !filePath.toLowerCase().endsWith('.php')) process.exit(0);

  try {
    execFileSync('php', ['-l', filePath], { stdio: 'pipe' });
  } catch (err) {
    if (err.code === 'ENOENT') process.exit(0); // không có php trên PATH -> bỏ qua
    const out = `${err.stdout || ''}${err.stderr || ''}`.trim();
    process.stderr.write(`php -l báo lỗi cú pháp trong ${filePath}:\n${out}\n`);
    process.exit(2);
  }
});
