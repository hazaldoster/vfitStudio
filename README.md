# VFit Studio

🎨 AI-powered virtual fashion fitting desktop application

VFit Studio, yapay zeka destekli bir sanal manken giydirme uygulamasıdır. Domain-Driven Design (DDD) prensipleriyle geliştirilmiş, modern ve ölçeklenebilir bir mimari sunar.

## ✨ Özellikler

- 🖼️ **Manken Görseli Yükleme**: Kendi manken fotoğrafınızı yükleyin
- 👕 **Kategori Bazlı Ürünler**: Kıyafet, Ayakkabı, Aksesuar, Saç
- 🎯 **Sürükle-Bırak**: Kolay görsel yükleme sistemi
- 🤖 **AI Entegrasyonu**: Pose-aware yapay zeka modelleri için hazır
- 💾 **Görsel Kaydetme**: Oluşturduğunuz görselleri kaydedin
- 🖥️ **Cross-Platform**: Windows, macOS, Linux desteği

## 📁 Proje Yapısı (Domain-Driven Design)

```
src/
├── features/              # Feature-based domains
│   ├── model/            # Model/Manken yönetimi
│   │   ├── components/
│   │   │   ├── ModelCanvas.tsx
│   │   │   └── ModelUpload.tsx
│   │   └── index.ts
│   │
│   ├── wardrobe/         # Gardırop/Ürün yönetimi
│   │   ├── components/
│   │   │   ├── WardrobeSidebar.tsx
│   │   │   ├── CategoryTabs.tsx
│   │   │   ├── ItemUpload.tsx
│   │   │   ├── ItemCard.tsx
│   │   │   └── ItemsGrid.tsx
│   │   └── index.ts
│   │
│   └── generation/       # AI görsel üretimi
│       ├── components/
│       │   └── GenerationHeader.tsx
│       └── index.ts
│
├── shared/               # Paylaşılan kaynak kodları
│   ├── ui/              # Genel UI bileşenleri
│   ├── api.ts           # API servisleri
│   ├── store.ts         # Global state (Zustand)
│   ├── types.ts         # TypeScript tipleri
│   └── index.ts
│
├── App.tsx              # Ana uygulama
├── main.tsx             # Entry point
└── index.css            # Global styles
```

### 🎯 Domain Yapısı

| Domain | Sorumluluk |
|--------|-----------|
| **model** | Manken görseli yönetimi, canvas görüntüleme |
| **wardrobe** | Ürün kategorileri, yükleme, seçim |
| **generation** | AI üretim süreçleri, header işlemleri |
| **shared** | Ortak servisler, state, tipler |

## 🚀 Kurulum ve Çalıştırma

### Frontend

```bash
# Bağımlılıkları yükle
npm install

# Development modunda çalıştır
npm run dev
```

### Backend

```bash
# Backend dizinine git
cd backend

# Virtual environment oluştur ve aktif et
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Bağımlılıkları yükle
pip install -r requirements.txt

# Sunucuyu başlat
uvicorn main:app --reload --port 8000
```

## 🔧 Teknoloji Stack

### Frontend
- **Electron**: Cross-platform desktop
- **React 18**: UI framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Zustand**: State management
- **Vite**: Build tool

### Backend
- **FastAPI**: Python API framework
- **Uvicorn**: ASGI server
- **Pillow**: Image processing

### Mimari
- **Domain-Driven Design (DDD)**: Feature-based modüler yapı
- **Path Aliases**: `@/` ile temiz import'lar
- **Separation of Concerns**: Domain, shared, UI katmanları

## 📝 Geliştirme

### Path Aliases

```typescript
// ❌ Eski yöntem
import { useStore } from '../../../shared/store'

// ✅ Yeni yöntem
import { useAppStore } from '@/shared/store'
```

### Yeni Feature Ekleme

1. `src/features/` altında yeni klasör oluştur
2. `components/` klasörüne bileşenleri ekle
3. `index.ts` ile export et
4. `App.tsx`'de kullan

## 🎯 Kullanım

1. **Manken Yükle**: Sağ taraftaki alana manken görselinizi yükleyin
2. **Ürün Ekle**: Sol panelden kategori seçip ürün görselleri yükleyin
3. **Seç**: Kullanmak istediğiniz ürünleri seçin
4. **Oluştur**: "AI ile Oluştur" butonuna tıklayın
5. **Kaydet**: Sonucu kaydedin

## 🤖 AI Model Entegrasyonu

Backend, AI model entegrasyonu için hazırdır:

- **Pose Detection**: MediaPipe, OpenPose
- **Background Removal**: U²-Net, MODNet
- **Virtual Try-On**: IDM-VTON, HR-VITON
- **Image Generation**: Stable Diffusion XL, ControlNet

Entegrasyon: `backend/main.py` içindeki `TODO` bölümlerine bakın.

## 📄 Lisans

MIT
