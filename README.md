# Wangsa Suzuki Pusat

Website resmi dealer Suzuki - PT Buana Indomobil Trada

## Deploy ke Netlify

### Cara 1: Drag & Drop (Tercepat)
1. Build project terlebih dahulu:
   ```bash
   npm install
   npm run build
   ```
2. Buka [Netlify Drop](https://app.netlify.com/drop)
3. Drag & drop folder `dist` ke halaman tersebut
4. Setelah deploy, masuk ke **Site Settings > Environment Variables**
5. Tambahkan variables berikut:
   ```
   VITE_SUPABASE_URL=https://0ec90b57d6e95fcbda19832f.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw
   ```
6. Klik **Deploys > Trigger deploy > Deploy site**
7. Website Anda sudah online!

### Cara 2: GitHub Integration (Recommended)
1. Push project ke GitHub repository Anda
2. Login ke [Netlify](https://app.netlify.com)
3. Klik **Add new site > Import an existing project**
4. Pilih **GitHub** dan pilih repository Anda
5. Netlify akan otomatis detect `netlify.toml`
6. Tambahkan environment variables di **Site Settings > Environment Variables**:
   ```
   VITE_SUPABASE_URL=https://0ec90b57d6e95fcbda19832f.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw
   ```
7. Klik **Deploy site**
8. Setiap kali Anda push ke GitHub, website akan otomatis update!

### Cara 3: Netlify CLI
1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```
2. Login:
   ```bash
   netlify login
   ```
3. Deploy:
   ```bash
   netlify deploy --prod
   ```
4. Follow instruksi dan tambahkan environment variables via dashboard

## Fitur Website
- ✅ Katalog mobil Suzuki lengkap dengan harga
- ✅ Database Supabase untuk manajemen data
- ✅ WhatsApp integration untuk pemesanan
- ✅ Responsive design
- ✅ Contact form dengan TikTok, Email, dan lokasi dealer

## Tech Stack
- React + TypeScript
- Vite
- Tailwind CSS
- Supabase
- Lucide React Icons

## Kontak
- WhatsApp: 081219112552
- Email: wangsaputra23@gmail.com
- TikTok: @wangsa_suzuki
