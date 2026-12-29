# ARKIN AI — Vercel-ready

## Deploy
1. Upload folder ini ke GitHub sebagai repository.
2. Di Vercel pilih **Add New → Project**, lalu import repository.
3. Framework Preset: **Other**. Root Directory: `./`.
4. Tambahkan Environment Variable `OPENAI_API_KEY` dengan API key milikmu.
5. Deploy, lalu buka domain Vercel.

## Fitur
- `public/index.html`: editor HTML, live preview, chat UI, image UI, 3D UI.
- `api/chat.js`: serverless chat endpoint.
- `api/image.js`: image generation endpoint.
- `api/model3d.js`: adaptor untuk provider text-to-3D.
- `api/status.js`: status konfigurasi.

## Catatan
- API key hanya disimpan di Vercel Environment Variables, jangan di frontend.
- Setelah menambah/mengubah environment variable, lakukan redeploy.
- File upload di versi ini diproses lokal di browser supaya tidak gagal akibat filesystem serverless yang sementara. Untuk penyimpanan cloud permanen, hubungkan object storage.
- Edit gambar dan generate GLB perlu provider/API yang mendukung fitur tersebut. Endpoint 3D ini mengharapkan provider mengembalikan `{ "url": "https://..." }`.
- Vercel deployment tidak bisa dilakukan dari chat tanpa akses ke akun/repository Vercel pengguna.
