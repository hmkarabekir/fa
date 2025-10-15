# 🏋️ Fitness & Diyet Takip Uygulaması

Kapsamlı bir fitness ve beslenme takip uygulaması. Kalori takibi, antrenman yönetimi ve diyet planlaması için modern ve kullanıcı dostu bir çözüm.

## ✨ Özellikler

### 📊 Kalori Takibi
- **Günlük kalori hedefi** ve gerçek zamanlı takip
- **Makro besin dağılımı** (Protein, Karbonhidrat, Yağ)
- **BMR ve TDEE hesaplama** (Bazal Metabolizma Hızı ve Toplam Günlük Enerji Harcaması)
- **Kalori açığı/fazlası** gösterimi
- **Hedef kiloya ulaşma tahmini** (gün ve tarih bazında)
- Detaylı öğün kayıt sistemi (Kahvaltı, Öğle, Akşam, Atıştırmalık)
- 35+ hazır besin veritabanı

### 💪 Antrenman Modülü
- **20+ egzersiz kütüphanesi** (Kardio, Kuvvet, Esneklik, Spor)
- Egzersiz türüne göre **otomatik kalori hesaplama**
- Zorluk seviyesi göstergeleri (Başlangıç, Orta, İleri)
- Kas grupları etiketleme sistemi
- Günlük antrenman özeti
- Toplam yakılan kalori ve süre takibi

### 🍽️ Diyet ve Tarifler
- **12+ yemek tarifi** 6 farklı diyet türü için
- Beslenme türleri:
  - Dengeli
  - Ketojenik
  - Vegan
  - Vejetaryen
  - Paleo
  - Akdeniz Diyeti
- Her tarif için:
  - Detaylı malzeme listesi
  - Adım adım yapılış talimatları
  - Besin değerleri (Kalori, Protein, Karbonhidrat, Yağ)
  - Pişirme süresi ve porsiyon bilgisi
  - Zorluk seviyesi

## 🚀 Başlangıç

### Gereksinimler
- Node.js (v16 veya üzeri)
- npm veya yarn
- Expo CLI
- iOS Simulator (Mac için) veya Android Emulator

### Kurulum

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

2. Uygulamayı başlatın:
   ```bash
   npx expo start
   ```

3. Açılan ekranda şunlardan birini seçin:
   - `i` - iOS Simulator'da aç
   - `a` - Android Emulator'da aç
   - `w` - Web tarayıcısında aç
   - QR kod ile Expo Go uygulamasında aç (fiziksel cihaz)

## 📱 Kullanım

### Kalori Takibi
1. Ana ekranda "Yemek Ekle" butonuna tıklayın
2. Öğün tipini seçin (Kahvaltı, Öğle, Akşam, Atıştırmalık)
3. Listeden bir besin seçin
4. Porsiyon miktarını girin
5. "Ekle" butonuna basın

### Antrenman Ekleme
1. "Antrenman" sekmesine gidin
2. "Antrenman Ekle" butonuna tıklayın
3. Egzersiz listesinden birini seçin
4. Süreyi (dakika) girin
5. Tahmini yakılan kaloriyi görün ve ekleyin

### Diyet ve Tarifler
1. "Diyet" sekmesine gidin
2. Beslenme türünüzü seçin
3. İlgilendiğiniz tarife tıklayın
4. Detaylı tarif bilgilerini görüntüleyin

## 🎨 Teknik Özellikler

### Teknolojiler
- **React Native** (v0.81.4)
- **Expo** (v54.0.13)
- **TypeScript** (v5.9.2)
- **Expo Router** (File-based routing)
- **React Context API** (State management)

### Hesaplamalar
- **BMR Hesaplama**: Mifflin-St Jeor formülü
- **TDEE**: Aktivite seviyesine göre çarpanlar
- **Hedef Tarihi**: 1 kg = 7700 kalori kuralı
- **Makro Dağılımı**: Diyet tipine göre otomatik hesaplama

### Mimari
```
fitnessapp/
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx      # Kalori takip ekranı
│   │   ├── workout.tsx    # Antrenman ekranı
│   │   ├── diet.tsx       # Diyet ve tarifler ekranı
│   │   └── _layout.tsx    # Tab navigasyon
│   └── _layout.tsx        # Root layout
├── components/            # Yeniden kullanılabilir bileşenler
├── context/
│   └── AppContext.tsx     # Global state management
├── data/
│   ├── exercises.ts       # Egzersiz veritabanı
│   ├── foods.ts          # Besin veritabanı
│   └── recipes.ts        # Tarif veritabanı
├── types/
│   └── index.ts          # TypeScript türleri
└── utils/
    └── calculations.ts    # Hesaplama fonksiyonları
```

## 🌙 Dark Mode
Uygulama otomatik olarak sistem temasını algılar ve dark/light mode destekler.

## 📝 Notlar
- Tüm veriler şu an için local state'te tutulmaktadır
- Gerçek üretim ortamı için AsyncStorage veya bir backend entegrasyonu önerilir
- Kullanıcı profili varsayılan değerlerle başlar, ayarlar ekranı eklenebilir

## 🤝 Katkıda Bulunma
Bu proje açık kaynaklıdır ve geliştirmeye açıktır. Pull request'ler memnuniyetle karşılanır!

## 📄 Lisans
MIT

---

**Not**: Bu uygulama eğitim amaçlıdır. Tıbbi tavsiye yerine geçmez. Ciddi sağlık hedefleri için bir uzmana danışın.
