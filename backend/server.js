const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '1234',
  database: process.env.DB_NAME || 'school_db',
  charset: 'utf8mb4',
  waitForConnections: true,
  connectionLimit: 10
});

// ពិនិត្យស្ថានភាពប្រព័ន្ធ
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'OK' });
  } catch (e) {
    res.status(500).json({ status: 'DB error', error: e.message });
  }
});

// ទាញយកស្ថិតិសរុបសម្រាប់ផ្ទាំង Dashboard
app.get('/api/dashboard', async (req, res) => {
  try {
    const [[{ totalStudents }]] = await pool.query('SELECT COUNT(*) AS totalStudents FROM students');
    const [[{ totalTeachers }]] = await pool.query('SELECT COUNT(*) AS totalTeachers FROM teachers');
    const [[{ totalClasses }]] = await pool.query('SELECT COUNT(*) AS totalClasses FROM classes');
    const [[{ totalIncome }]] = await pool.query('SELECT IFNULL(SUM(amount), 0) AS totalIncome FROM payments');
    const [recentStudents] = await pool.query('SELECT * FROM students ORDER BY id DESC LIMIT 5');

    res.json({ totalStudents, totalTeachers, totalClasses, totalIncome, recentStudents });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// --- API សិស្ស (Students) ---
app.get('/api/students', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM students ORDER BY id DESC');
  res.json(rows);
});

app.post('/api/students', async (req, res) => {
  const { student_code, full_name, gender, grade, phone, tuition_status } = req.body;
  await pool.query(
    'INSERT INTO students (student_code, full_name, gender, grade, phone, tuition_status) VALUES (?, ?, ?, ?, ?, ?)',
    [student_code, full_name, gender, grade, phone, tuition_status || 'បង់រួច']
  );
  res.json({ message: 'បន្ថែមសិស្សជោគជ័យ' });
});

app.put('/api/students/:id', async (req, res) => {
  const { student_code, full_name, gender, grade, phone } = req.body;
  await pool.query(
    'UPDATE students SET student_code = ?, full_name = ?, gender = ?, grade = ?, phone = ? WHERE id = ?',
    [student_code, full_name, gender, grade, phone || "", req.params.id]
  );
  res.json({ message: 'កែប្រែជោគជ័យ' });
});

app.delete('/api/students/:id', async (req, res) => {
  await pool.query('DELETE FROM students WHERE id = ?', [req.params.id]);
  res.json({ message: 'លុបជោគជ័យ' });
});

// --- API គ្រូបង្រៀន (Teachers) ---
app.get('/api/teachers', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM teachers ORDER BY id DESC');
  res.json(rows);
});

app.post('/api/teachers', async (req, res) => {
  const { full_name, subject, phone, salary } = req.body;
  await pool.query(
    'INSERT INTO teachers (full_name, subject, phone, salary) VALUES (?, ?, ?, ?)',
    [full_name, subject, phone, salary || 0]
  );
  res.json({ message: 'បន្ថែមគ្រូជោគជ័យ' });
});

app.put('/api/teachers/:id', async (req, res) => {
  const { full_name, subject, phone, salary } = req.body;
  await pool.query(
    'UPDATE teachers SET full_name = ?, subject = ?, phone = ?, salary = ? WHERE id = ?',
    [full_name, subject, phone, salary || 0, req.params.id]
  );
  res.json({ message: 'កែប្រែជោគជ័យ' });
});

app.delete('/api/teachers/:id', async (req, res) => {
  await pool.query('DELETE FROM teachers WHERE id = ?', [req.params.id]);
  res.json({ message: 'លុបជោគជ័យ' });
});

// --- API ថ្នាក់រៀន (Classes) ---
app.get('/api/classes', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM classes ORDER BY id DESC');
  res.json(rows);
});

app.post('/api/classes', async (req, res) => {
  const { class_name, room_number, teacher_name, capacity } = req.body;
  await pool.query(
    'INSERT INTO classes (class_name, room_number, teacher_name, capacity) VALUES (?, ?, ?, ?)',
    [class_name, room_number, teacher_name, capacity || 40]
  );
  res.json({ message: 'បន្ថែមថ្នាក់ជោគជ័យ' });
});

app.put('/api/classes/:id', async (req, res) => {
  const { class_name, room_number, teacher_name, capacity } = req.body;
  await pool.query(
    'UPDATE classes SET class_name = ?, room_number = ?, teacher_name = ?, capacity = ? WHERE id = ?',
    [class_name, room_number, teacher_name, capacity || 40, req.params.id]
  );
  res.json({ message: 'កែប្រែជោគជ័យ' });
});

app.delete('/api/classes/:id', async (req, res) => {
  await pool.query('DELETE FROM classes WHERE id = ?', [req.params.id]);
  res.json({ message: 'លុបជោគជ័យ' });
});

// --- API ការបង់ថ្លៃសិក្សា (Payments) ---
app.get('/api/payments', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM payments ORDER BY id DESC');
  res.json(rows);
});

app.post('/api/payments', async (req, res) => {
  const { student_name, amount, payment_date, note } = req.body;
  await pool.query(
    'INSERT INTO payments (student_name, amount, payment_date, note) VALUES (?, ?, ?, ?)',
    [student_name, amount, payment_date, note]
  );
  res.json({ message: 'កត់ត្រាការបង់ប្រាក់ជោគជ័យ' });
});

app.listen(3000, () => console.log('School ERP running at http://localhost:3000'));