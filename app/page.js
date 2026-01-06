'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';

// 1. Define Validation Schema using Zod
const schema = z.object({
  username: z.string().min(3, { message: "Username must be at least 3 chars" }),
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 chars" }),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"], // Error shows on this field
});

export default function ValidationPage() {
  const [success, setSuccess] = useState(false);

  // 2. Setup React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  // 3. Submit Handler (Only runs if validation passes)
  const onSubmit = (data) => {
    console.log("Valid Data:", data);
    setSuccess(true);
  };

  return (
    <div style={styles.container}>
      <main style={styles.card}>
        <h1 style={styles.title}>Student Registration</h1>
        <p style={styles.text}>Experiment 9: Form Validation</p>

        {/* Success Message */}
        {success && (
          <div style={styles.successBox}>
            ✅ Form Submitted Successfully!
          </div>
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>

          {/* Username */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <input
              {...register("username")}
              style={styles.input}
              placeholder="Enter username"
            />
            {errors.username && <span style={styles.error}>{errors.username.message}</span>}
          </div>

          {/* Email */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input
              {...register("email")}
              style={styles.input}
              placeholder="student@example.com"
            />
            {errors.email && <span style={styles.error}>{errors.email.message}</span>}
          </div>

          {/* Password */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              {...register("password")}
              style={styles.input}
              placeholder="******"
            />
            {errors.password && <span style={styles.error}>{errors.password.message}</span>}
          </div>

          {/* Confirm Password */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirm Password</label>
            <input
              type="password"
              {...register("confirmPassword")}
              style={styles.input}
              placeholder="******"
            />
            {errors.confirmPassword && <span style={styles.error}>{errors.confirmPassword.message}</span>}
          </div>

          <button type="submit" style={styles.button}>Register</button>
        </form>
      </main>
    </div>
  );
}

// Pastel & High Contrast Theme
const styles = {
  container: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ecfdf5', fontFamily: 'sans-serif' }, // Pastel Green Bg
  card: { backgroundColor: 'white', padding: '40px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' },
  title: { color: 'black', marginBottom: '5px', textAlign: 'center' },
  text: { color: 'black', marginBottom: '20px', textAlign: 'center', fontSize: '14px' },
  successBox: { backgroundColor: '#dcfce7', color: '#166534', padding: '10px', borderRadius: '5px', marginBottom: '20px', textAlign: 'center', fontWeight: 'bold', border: '1px solid #86efac' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '5px' },
  label: { fontSize: '14px', fontWeight: 'bold', color: 'black' },
  input: { padding: '10px', borderRadius: '5px', border: '2px solid #cbd5e1', fontSize: '16px', color: 'black', backgroundColor: 'white' },
  error: { color: '#ef4444', fontSize: '12px', fontWeight: 'bold' }, // Red Error Text
  button: { marginTop: '10px', padding: '12px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }
};