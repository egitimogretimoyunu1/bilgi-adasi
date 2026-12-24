const topics = [
  {
    "id": "t8-mat-1",
    "grade": 8,
    "subject": "Matematik",
    "theme": "Sayılar ve İşlemler",
    "name": "Çarpanlar ve Katlar"
  },
  {
    "id": "t8-mat-2",
    "grade": 8,
    "subject": "Matematik",
    "theme": "Sayılar ve İşlemler",
    "name": "Üslü İfadeler"
  },
  {
    "id": "t8-mat-3",
    "grade": 8,
    "subject": "Matematik",
    "theme": "Sayılar ve İşlemler",
    "name": "Kareköklü İfadeler"
  },
  {
    "id": "t8-mat-4",
    "grade": 8,
    "subject": "Matematik",
    "theme": "Veri İşleme",
    "name": "Olasılık ve Veri Analizi"
  },
  {
    "id": "t8-mat-5",
    "grade": 8,
    "subject": "Matematik",
    "theme": "Cebir",
    "name": "Cebirsel İfadeler ve Özdeşlikler"
  },
  {
    "id": "t8-mat-6",
    "grade": 8,
    "subject": "Matematik",
    "theme": "Denklemler",
    "name": "Doğrusal Denklemler"
  },
  {
    "id": "t8-mat-7",
    "grade": 8,
    "subject": "Matematik",
    "theme": "Geometri",
    "name": "Üçgenler ve Geometrik Cisimler"
  },
  {
    "id": "t8-mat-8",
    "grade": 8,
    "subject": "Matematik",
    "theme": "Eşitsizlikler ve Eğim",
    "name": "Eşitsizlikler ve Eğim"
  },
  {
    "id": "t8-fen-1",
    "grade": 8,
    "subject": "Fen Bilimleri",
    "theme": "Mevsimler ve İklim",
    "name": "Mevsimlerin Oluşumu ve İklim"
  },
  {
    "id": "t8-fen-2",
    "grade": 8,
    "subject": "Fen Bilimleri",
    "theme": "DNA ve Genetik Kod",
    "name": "DNA ve Genetik Kod"
  },
  {
    "id": "t8-fen-3",
    "grade": 8,
    "subject": "Fen Bilimleri",
    "theme": "Basınç",
    "name": "Katı, Sıvı ve Gaz Basıncı"
  },
  {
    "id": "t8-fen-4",
    "grade": 8,
    "subject": "Fen Bilimleri",
    "theme": "Madde ve Endüstri",
    "name": "Periyodik Sistem ve Kimyasal Tepkimeler"
  },
  {
    "id": "t8-fen-5",
    "grade": 8,
    "subject": "Fen Bilimleri",
    "theme": "Basit Makineler",
    "name": "Basit Makineler"
  },
  {
    "id": "t8-fen-6",
    "grade": 8,
    "subject": "Fen Bilimleri",
    "theme": "Enerji Dönüşümleri",
    "name": "Besin Zinciri ve Enerji Dönüşümleri"
  },
  {
    "id": "t8-fen-7",
    "grade": 8,
    "subject": "Fen Bilimleri",
    "theme": "Elektrik Yükleri",
    "name": "Elektrik Yükleri ve Elektrik Enerjisi"
  },
  {
    "id": "t8-fen-8",
    "grade": 8,
    "subject": "Fen Bilimleri",
    "theme": "Asitler ve Bazlar",
    "name": "Asitler ve Bazlar"
  },
  {
    "id": "t8-tur-1",
    "grade": 8,
    "subject": "Türkçe",
    "theme": "Sözcük ve Cümle",
    "name": "Fiilimsiler"
  },
  {
    "id": "t8-tur-2",
    "grade": 8,
    "subject": "Türkçe",
    "theme": "Anlam Bilgisi",
    "name": "Sözde ve Cümlede Anlam"
  },
  {
    "id": "t8-tur-3",
    "grade": 8,
    "subject": "Türkçe",
    "theme": "Dil Bilgisi",
    "name": "Cümlenin Ögeleri ve Çatı"
  },
  {
    "id": "t8-tur-4",
    "grade": 8,
    "subject": "Türkçe",
    "theme": "Yazım ve Noktalama",
    "name": "Yazım Kuralları ve Noktalama İşaretleri"
  },
  {
    "id": "t8-tur-5",
    "grade": 8,
    "subject": "Türkçe",
    "theme": "Paragraf ve Anlam",
    "name": "Sözcükte Anlam ve Paragraf"
  },
  {
    "id": "t8-ink-1",
    "grade": 8,
    "subject": "T.C. İnkılap Tarihi",
    "theme": "Bir Kahraman Doğuyor",
    "name": "Selanik'ten Mustafa Kemal"
  },
  {
    "id": "t8-ink-2",
    "grade": 8,
    "subject": "T.C. İnkılap Tarihi",
    "theme": "Milli Uyanış",
    "name": "Birinci Dünya Savaşı ve Mondros"
  },
  {
    "id": "t8-ink-3",
    "grade": 8,
    "subject": "T.C. İnkılap Tarihi",
    "theme": "Ya İstiklal Ya Ölüm",
    "name": "Kurtuluş Savaşı Cepheleri ve Lozan"
  },
  {
    "id": "t8-ink-4",
    "grade": 8,
    "subject": "T.C. İnkılap Tarihi",
    "theme": "Atatürkçülük",
    "name": "Atatürk İlkeleri ve İnkılapları"
  },
  {
    "id": "t8-ink-5",
    "grade": 8,
    "subject": "T.C. İnkılap Tarihi",
    "theme": "Dış Politika",
    "name": "Atatürk Dönemi Türk Dış Politikası"
  },
  {
    "id": "t8-ing-1",
    "grade": 8,
    "subject": "İngilizce",
    "theme": "Friendship & Teen Life",
    "name": "Friendship and Teen Life"
  },
  {
    "id": "t8-ing-2",
    "grade": 8,
    "subject": "İngilizce",
    "theme": "In the Kitchen",
    "name": "In the Kitchen"
  },
  {
    "id": "t8-ing-3",
    "grade": 8,
    "subject": "İngilizce",
    "theme": "On the Phone & Internet",
    "name": "On the Phone and Internet"
  },
  {
    "id": "t8-ing-4",
    "grade": 8,
    "subject": "İngilizce",
    "theme": "Tourism",
    "name": "Tourism"
  },
  {
    "id": "t8-din-1",
    "grade": 8,
    "subject": "Din Kültürü",
    "theme": "Kader İnancı",
    "name": "Kader ve Kaza İnancı"
  },
  {
    "id": "t8-din-2",
    "grade": 8,
    "subject": "Din Kültürü",
    "theme": "Zekat ve Sadaka",
    "name": "Zekat ve Sadaka İbadeti"
  },
  {
    "id": "t5-mat-1",
    "grade": 5,
    "subject": "Matematik",
    "theme": "Sayılar ve İşlemler",
    "name": "Doğal Sayılar ve Kesirler"
  },
  {
    "id": "t5-fen-1",
    "grade": 5,
    "subject": "Fen Bilimleri",
    "theme": "Canlılar Dünyası",
    "name": "Mikroskobik Canlılar ve Mantarlar"
  },
  {
    "id": "t5-sos-1",
    "grade": 5,
    "subject": "Sosyal Bilgiler",
    "theme": "Birey ve Toplum",
    "name": "Haklarımız ve Sorumluluklarımız"
  },
  {
    "id": "t6-mat-1",
    "grade": 6,
    "subject": "Matematik",
    "theme": "Sayılar",
    "name": "Kesirler ve Ondalık Gösterim"
  },
  {
    "id": "t6-fen-1",
    "grade": 6,
    "subject": "Fen Bilimleri",
    "theme": "Sistemler",
    "name": "Destek ve Hareket Sistemi"
  },
  {
    "id": "t6-sos-1",
    "grade": 6,
    "subject": "Sosyal Bilgiler",
    "theme": "Kültür ve Miras",
    "name": "İpek Yolu ve Türk Kültürü"
  },
  {
    "id": "t7-mat-1",
    "grade": 7,
    "subject": "Matematik",
    "theme": "Sayılar",
    "name": "Tam Sayılar ve Rasyonel Sayılar"
  },
  {
    "id": "t7-fen-1",
    "grade": 7,
    "subject": "Fen Bilimleri",
    "theme": "Kuvvet ve Enerji",
    "name": "Kütle, Ağırlık ve Enerji"
  },
  {
    "id": "t7-sos-1",
    "grade": 7,
    "subject": "Sosyal Bilgiler",
    "theme": "İletişim ve Teknoloji",
    "name": "İletişim ve Bilim Tarihi"
  }
];

const questions = [
  {
    "id": 1,
    "topic_id": "t8-mat-1",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 1,
    "text": "36 sayısının pozitif tam sayı çarpanlarının sayısı kaçtır?",
    "options": [
      "7",
      "8",
      "9",
      "10"
    ],
    "answer": "9",
    "explain": "36 = 2² × 3² olduğundan (2+1)×(2+1) = 9 pozitif çarpanı vardır."
  },
  {
    "id": 2,
    "topic_id": "t8-mat-1",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 1,
    "text": "12 ve 18 sayılarının EBOB değeri kaçtır?",
    "options": [],
    "answer": "6",
    "explain": "12 ve 18'i tam bölen en büyük sayı 6'dır."
  },
  {
    "id": 3,
    "topic_id": "t8-mat-1",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 1,
    "text": "Aralarında asal iki sayının EBOB değeri kaçtır?",
    "options": [
      "0",
      "1",
      "Sayıların çarpımı",
      "Büyük sayı"
    ],
    "answer": "1",
    "explain": "Aralarında asal sayıların ortak böleni yalnızca 1'dir."
  },
  {
    "id": 4,
    "topic_id": "t8-mat-1",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 1,
    "text": "8 ve 12 sayılarının EKOK değeri kaçtır?",
    "options": [],
    "answer": "24",
    "explain": "8 ve 12'nin en küçük ortak katı 24'tür."
  },
  {
    "id": 5,
    "topic_id": "t8-mat-1",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "tf",
    "level": 1,
    "text": "9 ile 14 sayıları aralarında asaldır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "9'un bölenleri 1, 3, 9; 14'ün bölenleri 1, 2, 7, 14'tür. Ortak bölenleri sadece 1'dir."
  },
  {
    "id": 6,
    "topic_id": "t8-mat-1",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 1,
    "text": "24 sayısının asal çarpanları hangileridir?",
    "options": [
      "2 ve 3",
      "2, 3 ve 4",
      "3 ve 4",
      "2 ve 6"
    ],
    "answer": "2 ve 3",
    "explain": "24 = 2³ × 3 olduğundan asal çarpanları 2 ve 3'tür."
  },
  {
    "id": 7,
    "topic_id": "t8-mat-1",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 1,
    "text": "Aşağıdaki sayılardan hangisi asal sayıdır?",
    "options": [
      "21",
      "27",
      "29",
      "33"
    ],
    "answer": "29",
    "explain": "29 yalnızca 1 ve kendisine bölündüğü için asal sayıdır."
  },
  {
    "id": 8,
    "topic_id": "t8-mat-1",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 1,
    "text": "En küçük asal sayı kaçtır?",
    "options": [],
    "answer": "2",
    "explain": "En küçük ve tek çift asal sayı 2'dir."
  },
  {
    "id": 9,
    "topic_id": "t8-mat-1",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "tf",
    "level": 1,
    "text": "1 sayısı asal bir sayıdır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Yanlış",
    "explain": "Asal sayılar 1'den büyük olmalıdır; 1 asal değildir."
  },
  {
    "id": 10,
    "topic_id": "t8-mat-1",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 1,
    "text": "30 sayısının en büyük asal çarpanı kaçtır?",
    "options": [
      "2",
      "3",
      "5",
      "6"
    ],
    "answer": "5",
    "explain": "30 = 2 × 3 × 5 olduğundan en büyük asal çarpanı 5'tir."
  },
  {
    "id": 11,
    "topic_id": "t8-mat-1",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 1,
    "text": "48 sayısının asal çarpanlarına ayrılmış biçimi hangisidir?",
    "options": [
      "2⁴ × 3",
      "2³ × 3²",
      "2² × 3 × 5",
      "2³ × 6"
    ],
    "answer": "2⁴ × 3",
    "explain": "16 × 3 = 48 olduğundan 2⁴ × 3 şeklindedir."
  },
  {
    "id": 12,
    "topic_id": "t8-mat-1",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 1,
    "text": "15 ve 20 sayılarının EKOK değeri kaçtır?",
    "options": [],
    "answer": "60",
    "explain": "15'in katları 15, 30, 45, 60; 20'nin katları 20, 40, 60'tır."
  },
  {
    "id": 13,
    "topic_id": "t8-mat-1",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "Aşağıdaki sayı çiftlerinden hangisi aralarında asaldır?",
    "options": [
      "12 ve 15",
      "8 ve 21",
      "14 ve 28",
      "9 ve 18"
    ],
    "answer": "8 ve 21",
    "explain": "8 = 2³ ve 21 = 3 × 7; ortak asal çarpanları yoktur."
  },
  {
    "id": 14,
    "topic_id": "t8-mat-1",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 1,
    "text": "20 sayısının kaç tane pozitif tam sayı çarpanı vardır?",
    "options": [],
    "answer": "6",
    "explain": "20'nin çarpanları: 1, 2, 4, 5, 10, 20 olmak üzere 6 tanedir."
  },
  {
    "id": 15,
    "topic_id": "t8-mat-1",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "tf",
    "level": 1,
    "text": "Ardışık iki pozitif tam sayı her zaman aralarında asaldır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Örneğin 7 ve 8, 12 ve 13 gibi ardışık sayıların ortak böleni sadece 1'dir."
  },
  {
    "id": 16,
    "topic_id": "t8-mat-1",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "24 ve 36 sayılarının EBOB değeri kaçtır?",
    "options": [
      "6",
      "8",
      "12",
      "18"
    ],
    "answer": "12",
    "explain": "Her iki sayıyı bölen en büyük sayı 12'dir."
  },
  {
    "id": 17,
    "topic_id": "t8-mat-1",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "72 sayısının asal çarpanlarının toplamı kaçtır?",
    "options": [
      "5",
      "6",
      "9",
      "10"
    ],
    "answer": "5",
    "explain": "72 = 2³ × 3²; asal çarpanları 2 ve 3 olup toplamları 5'tir."
  },
  {
    "id": 18,
    "topic_id": "t8-mat-1",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 2,
    "text": "50 sayısının en küçük iki basamaklı çarpanı kaçtır?",
    "options": [],
    "answer": "10",
    "explain": "50'nin çarpanları 1, 2, 5, 10, 25, 50'dir."
  },
  {
    "id": 19,
    "topic_id": "t8-mat-1",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "tf",
    "level": 2,
    "text": "İki farklı asal sayı her zaman aralarında asaldır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Farklı asal sayıların 1'den başka ortak böleni yoktur."
  },
  {
    "id": 20,
    "topic_id": "t8-mat-1",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "EBOB(a, 12) = 1 ise a aşağıdakilerden hangisi olabilir?",
    "options": [
      "9",
      "15",
      "25",
      "18"
    ],
    "answer": "25",
    "explain": "25 = 5² ve 12 = 2² × 3 aralarında asaldır."
  },
  {
    "id": 21,
    "topic_id": "t8-mat-1",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "Biri diğerinin katı olan iki doğal sayının EBOB'u hangisidir?",
    "options": [
      "Küçük sayı",
      "Büyük sayı",
      "Sayıların çarpımı",
      "1"
    ],
    "answer": "Küçük sayı",
    "explain": "Örneğin EBOB(6, 18) = 6 (küçük sayı)."
  },
  {
    "id": 22,
    "topic_id": "t8-mat-1",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 2,
    "text": "EBOB(15, 45) + EKOK(15, 45) işleminin sonucu kaçtır?",
    "options": [],
    "answer": "60",
    "explain": "EBOB = 15 ve EKOK = 45 olup toplamları 60'tır."
  },
  {
    "id": 23,
    "topic_id": "t8-mat-1",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "A = 2³ × 3² ve B = 2² × 3³ ise EBOB(A, B) kaçtır?",
    "options": [
      "2² × 3²",
      "2³ × 3³",
      "2 × 3",
      "2³ × 3²"
    ],
    "answer": "2² × 3²",
    "explain": "Ortak asal çarpanlardan üssü küçük olanların çarpımı alınır."
  },
  {
    "id": 24,
    "topic_id": "t8-mat-1",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "A = 2³ × 5 ve B = 2 × 3 × 5² ise EKOK(A, B) hangisidir?",
    "options": [
      "2³ × 3 × 5²",
      "2 × 5",
      "2³ × 5²",
      "2 × 3 × 5"
    ],
    "answer": "2³ × 3 × 5²",
    "explain": "Tüm asal çarpanlardan üssü büyük olanların çarpımı alınır."
  },
  {
    "id": 25,
    "topic_id": "t8-mat-1",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "tf",
    "level": 2,
    "text": "İki sayının çarpımı, bu iki sayının EBOB'u ile EKOK'unun çarpımına eşittir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "a × b = EBOB(a,b) × EKOK(a,b) temel kuraldır."
  },
  {
    "id": 26,
    "topic_id": "t8-mat-1",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 2,
    "text": "Aralarında asal iki sayının EKOK'u 35 ve sayılardan biri 5 ise diğeri kaçtır?",
    "options": [],
    "answer": "7",
    "explain": "Aralarında asal sayıların EKOK'u çarpımlarıdır: 5 × 7 = 35."
  },
  {
    "id": 27,
    "topic_id": "t8-mat-1",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "18 ve 24 litrelik iki zeytinyağı birbirine karıştırılmadan eşit hacimli en büyük şişelere doldurulacaktır. Bir şişe kaç litre olur?",
    "options": [
      "3",
      "4",
      "6",
      "12"
    ],
    "answer": "6",
    "explain": "EBOB(18, 24) = 6 litredir."
  },
  {
    "id": 28,
    "topic_id": "t8-mat-1",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 2,
    "text": "Bir önceki soruda (18 L ve 24 L yağ, 6 L şişe) toplam kaç şişe gerekir?",
    "options": [],
    "answer": "7",
    "explain": "18/6 = 3 şişe, 24/6 = 4 şişe; toplam 7 şişe gerekir."
  },
  {
    "id": 29,
    "topic_id": "t8-mat-1",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "İki zilden biri 15 dakikada bir, diğeri 20 dakikada bir çalmaktadır. Birlikte çaldıktan en az kaç dakika sonra tekrar birlikte çalarlar?",
    "options": [
      "30",
      "45",
      "60",
      "120"
    ],
    "answer": "60",
    "explain": "EKOK(15, 20) = 60 dakikadır."
  },
  {
    "id": 30,
    "topic_id": "t8-mat-1",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "tf",
    "level": 2,
    "text": "1 ile her pozitif tam sayı aralarında asaldır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "1 ile herhangi bir sayının ortak böleni sadece 1'dir."
  },
  {
    "id": 31,
    "topic_id": "t8-mat-1",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "Alanı 24 cm² ve kenar uzunlukları tam sayı olan bir dikdörtgenin çevresi en az kaç cm'dir?",
    "options": [
      "20",
      "22",
      "28",
      "50"
    ],
    "answer": "20",
    "explain": "Kenarlar 4 ve 6 seçildiğinde çevre = 2×(4+6) = 20 cm olur."
  },
  {
    "id": 32,
    "topic_id": "t8-mat-1",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 2,
    "text": "Alanı 24 cm² ve kenar uzunlukları tam sayı olan bir dikdörtgenin çevresi en çok kaç cm'dir?",
    "options": [],
    "answer": "50",
    "explain": "Kenarlar 1 ve 24 seçildiğinde çevre = 2×(1+24) = 50 cm olur."
  },
  {
    "id": 33,
    "topic_id": "t8-mat-1",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "Kenar uzunlukları 12 m ve 16 m olan dikdörtgen bir bahçenin etrafına köşelere de gelmek şartıyla eşit aralıklarla en az kaç ağaç dikilir?",
    "options": [
      "12",
      "14",
      "16",
      "28"
    ],
    "answer": "14",
    "explain": "EBOB(12,16)=4 m; çevre 56 m olduğundan 56/4 = 14 ağaç dikilir."
  },
  {
    "id": 34,
    "topic_id": "t8-mat-1",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "Eni 6 cm ve boyu 8 cm olan dikdörtgen kartonlardan en az kaç tanesi yan yana getirilerek bir kare elde edilir?",
    "options": [
      "6",
      "8",
      "12",
      "24"
    ],
    "answer": "12",
    "explain": "EKOK(6,8)=24; (24/6)×(24/8) = 4×3 = 12 karton gerekir."
  },
  {
    "id": 35,
    "topic_id": "t8-mat-1",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "tf",
    "level": 2,
    "text": "Bir doğal sayının pozitif çarpan sayısı tek ise o sayı tam kare bir sayıdır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Örneğin 9'un çarpanları 1, 3, 9 (3 tane); 16'nın 5 tanedir."
  },
  {
    "id": 36,
    "topic_id": "t8-mat-1",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 2,
    "text": "60 sayısının asal olmayan pozitif tam sayı çarpanlarının sayısı kaçtır?",
    "options": [],
    "answer": "9",
    "explain": "60 = 2²×3×5 olduğundan 12 pozitif çarpanı vardır; 3 tanesi (2,3,5) asaldır. 12 - 3 = 9."
  },
  {
    "id": 37,
    "topic_id": "t8-mat-1",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "100 sayısının pozitif çarpanlarından kaç tanesi çifttir?",
    "options": [
      "3",
      "6",
      "9",
      "5"
    ],
    "answer": "6",
    "explain": "100'ün çarpanları: 1, 2, 4, 5, 10, 20, 25, 50, 100. Çift olanlar 6 tanedir."
  },
  {
    "id": 38,
    "topic_id": "t8-mat-1",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 2,
    "text": "EBOB(14, 21) kaçtır?",
    "options": [],
    "answer": "7",
    "explain": "14 ve 21'in en büyük ortak böleni 7'dir."
  },
  {
    "id": 39,
    "topic_id": "t8-mat-1",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 2,
    "text": "İki basamaklı en büyük asal sayı kaçtır?",
    "options": [
      "91",
      "93",
      "97",
      "99"
    ],
    "answer": "97",
    "explain": "91=7×13, 93=3×31, 99=9×11; en büyük iki basamaklı asal 97'dir."
  },
  {
    "id": 40,
    "topic_id": "t8-mat-1",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "tf",
    "level": 2,
    "text": "91 sayısı asal bir sayıdır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Yanlış",
    "explain": "91 = 7 × 13 olduğundan asal değildir."
  },
  {
    "id": 41,
    "topic_id": "t8-mat-1",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 3,
    "text": "EBOB'u 6, EKOK'u 72 olan iki sayıdan biri 18 ise diğeri kaçtır?",
    "options": [
      "24",
      "36",
      "12",
      "48"
    ],
    "answer": "24",
    "explain": "6 × 72 = 18 × b ise 432 / 18 = 24 bulunur."
  },
  {
    "id": 42,
    "topic_id": "t8-mat-1",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 3,
    "text": "Bir sepetteki cevizler 4'erli ve 6'şarlı sayıldığında her seferinde 2 ceviz artıyor. Sepette en az kaç ceviz vardır?",
    "options": [],
    "answer": "14",
    "explain": "EKOK(4, 6) = 12; 12 + 2 = 14 ceviz vardır."
  },
  {
    "id": 43,
    "topic_id": "t8-mat-1",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 3,
    "text": "42 ve 56 metrelik iki çubuk eşit uzunlukta en büyük parçalara ayrılacaktır. Toplam kaç kesim işlemi yapılır?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "answer": "5",
    "explain": "EBOB(42,56)=14 m; 3 ve 4 parça oluşur. 2 + 3 = 5 kesim yapılır."
  },
  {
    "id": 44,
    "topic_id": "t8-mat-1",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 3,
    "text": "3a ve 25 sayıları aralarında asal ise 'a' rakamı aşağıdakilerden hangisi olamaz?",
    "options": [
      "0",
      "1",
      "2",
      "4"
    ],
    "answer": "0",
    "explain": "a=0 olursa sayı 30 olur ve 25 ile 5'e bölünür, aralarında asal olmaz."
  },
  {
    "id": 45,
    "topic_id": "t8-mat-1",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 3,
    "text": "2ᵃ × 3ᵇ = 72 eşitliğinde a + b toplamı kaçtır?",
    "options": [],
    "answer": "5",
    "explain": "72 = 2³ × 3² olduğundan a=3, b=2 ve toplamları 5'tir."
  },
  {
    "id": 46,
    "topic_id": "t8-mat-1",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 3,
    "text": "100 ile 200 arasında hem 12'ye hem 18'e tam bölünebilen kaç doğal sayı vardır?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answer": "3",
    "explain": "EKOK(12,18)=36; 100 ile 200 arasındakiler 108, 144 ve 180'dir (3 tane)."
  },
  {
    "id": 47,
    "topic_id": "t8-mat-1",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "tf",
    "level": 3,
    "text": "Aralarında asal iki sayının toplamı her zaman tek sayıdır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Yanlış",
    "explain": "Örneğin 3 ve 5 aralarında asaldır ama toplamları 8 (çift) olur."
  },
  {
    "id": 48,
    "topic_id": "t8-mat-1",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "fill",
    "level": 3,
    "text": "Çarpımları 60 olan iki pozitif tam sayının toplamı en az kaçtır?",
    "options": [],
    "answer": "16",
    "explain": "Birbirine en yakın çarpanlar 6 ve 10 olup toplamları 16'dır."
  },
  {
    "id": 49,
    "topic_id": "t8-mat-1",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 3,
    "text": "Aşağıdaki sayılardan hangisinin sadece 3 tane pozitif çarpanı vardır?",
    "options": [
      "16",
      "25",
      "36",
      "40"
    ],
    "answer": "25",
    "explain": "Asal sayıların karesinin 3 pozitif çarpanı vardır: 25 = 5² (1, 5, 25)."
  },
  {
    "id": 50,
    "topic_id": "t8-mat-1",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Çarpanlar ve Katlar",
    "type": "mc",
    "level": 3,
    "text": "EBOB(x, y) = 4 ve x + y = 20 olduğuna göre x ve y'nin çarpımı en çok kaçtır?",
    "options": [
      "64",
      "96",
      "84",
      "48"
    ],
    "answer": "96",
    "explain": "x=4a, y=4b ve a+b=5; en büyük çarpım a=2, b=3 için 8×12=96'dır."
  },
  {
    "id": 51,
    "topic_id": "t8-mat-2",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 1,
    "text": "2³ × 2⁴ işleminin sonucu hangi üslü ifadeye eşittir?",
    "options": [
      "2⁷",
      "2¹²",
      "4⁷",
      "2¹"
    ],
    "answer": "2⁷",
    "explain": "Tabanlar eşitse çarpma işleminde üsler toplanır: 3 + 4 = 7."
  },
  {
    "id": 52,
    "topic_id": "t8-mat-2",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 1,
    "text": "(-2)⁴ işleminin sonucu kaçtır?",
    "options": [],
    "answer": "16",
    "explain": "Negatif tabanın çift kuvveti pozitiftir: (-2)⁴ = 16."
  },
  {
    "id": 53,
    "topic_id": "t8-mat-2",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 1,
    "text": "5⁶ / 5² işleminin sonucu kaçtır?",
    "options": [
      "5⁴",
      "5³",
      "5⁸",
      "1⁴"
    ],
    "answer": "5⁴",
    "explain": "Tabanlar aynıysa bölmede payın üssünden paydanın üssü çıkarılır: 6 - 2 = 4."
  },
  {
    "id": 54,
    "topic_id": "t8-mat-2",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 1,
    "text": "7⁰ işleminin sonucu kaçtır?",
    "options": [],
    "answer": "1",
    "explain": "Sıfırdan farklı her tam sayının 0. kuvveti 1'dir."
  },
  {
    "id": 55,
    "topic_id": "t8-mat-2",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "tf",
    "level": 1,
    "text": "3⁻² ifadesi 1/9 değerine eşittir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Negatif üs tabanın çarpmaya göre tersini alır: 3⁻² = (1/3)² = 1/9."
  },
  {
    "id": 56,
    "topic_id": "t8-mat-2",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 1,
    "text": "(-3)³ işleminin sonucu kaçtır?",
    "options": [
      "-27",
      "27",
      "-9",
      "9"
    ],
    "answer": "-27",
    "explain": "Negatif sayının tek kuvveti negatiftir: (-3)³ = -27."
  },
  {
    "id": 57,
    "topic_id": "t8-mat-2",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 1,
    "text": "(2³)² işleminin sonucu aşağıdakilerden hangisidir?",
    "options": [
      "2⁶",
      "2⁵",
      "4⁵",
      "6²"
    ],
    "answer": "2⁶",
    "explain": "Üssün üssü alınırken üsler çarpılır: 3 × 2 = 6."
  },
  {
    "id": 58,
    "topic_id": "t8-mat-2",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 1,
    "text": "10³ ifadesinin değeri kaçtır?",
    "options": [],
    "answer": "1000",
    "explain": "10³ = 10 × 10 × 10 = 1000'dir."
  },
  {
    "id": 59,
    "topic_id": "t8-mat-2",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "tf",
    "level": 1,
    "text": "-2⁴ ifadesi ile (-2)⁴ ifadesi birbirine eşittir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Yanlış",
    "explain": "-2⁴ = -16 iken (-2)⁴ = +16'dır."
  },
  {
    "id": 60,
    "topic_id": "t8-mat-2",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 1,
    "text": "4³ ifadesi hangi çarpıma eşittir?",
    "options": [
      "4 × 4 × 4",
      "4 × 3",
      "3 × 3 × 3 × 3",
      "12"
    ],
    "answer": "4 × 4 × 4",
    "explain": "Üs, tabanın kendisiyle kaç kez çarpılacağını gösterir."
  },
  {
    "id": 61,
    "topic_id": "t8-mat-2",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "2⁵ × 5⁵ çarpımının sonucu aşağıdakilerden hangisidir?",
    "options": [
      "10⁵",
      "7⁵",
      "10¹⁰",
      "7¹⁰"
    ],
    "answer": "10⁵",
    "explain": "Üsler eşitse tabanlar çarpılır: (2 × 5)⁵ = 10⁵."
  },
  {
    "id": 62,
    "topic_id": "t8-mat-2",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 2,
    "text": "6⁴ / 2⁴ işleminin sonucu kaçtır?",
    "options": [],
    "answer": "81",
    "explain": "(6 / 2)⁴ = 3⁴ = 81'dir."
  },
  {
    "id": 63,
    "topic_id": "t8-mat-2",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "2⁻¹ ifadesinin değeri kaçtır?",
    "options": [
      "1/2",
      "-2",
      "-1/2",
      "2"
    ],
    "answer": "1/2",
    "explain": "2⁻¹ = 1/2¹ = 1/2'dir."
  },
  {
    "id": 64,
    "topic_id": "t8-mat-2",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "tf",
    "level": 2,
    "text": "0⁰ işleminin sonucu 1'dir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Yanlış",
    "explain": "0⁰ ifadesi tanımsızdır; kural sıfırdan farklı sayılar içindir."
  },
  {
    "id": 65,
    "topic_id": "t8-mat-2",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "8⁴ ifadesinin 2 tabanındaki eşiti nedir?",
    "options": [
      "2¹²",
      "2⁷",
      "2⁸",
      "2⁶"
    ],
    "answer": "2¹²",
    "explain": "8 = 2³ olduğundan (2³)⁴ = 2¹²'dir."
  },
  {
    "id": 66,
    "topic_id": "t8-mat-2",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 2,
    "text": "(-1)¹⁵ işleminin sonucu kaçtır?",
    "options": [],
    "answer": "-1",
    "explain": "-1'in tek kuvvetleri -1'e eşittir."
  },
  {
    "id": 67,
    "topic_id": "t8-mat-2",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "3⁴ + 3⁴ + 3⁴ işleminin sonucu hangisidir?",
    "options": [
      "3⁵",
      "3¹²",
      "9⁴",
      "9¹²"
    ],
    "answer": "3⁵",
    "explain": "3 tane 3⁴ toplanıyor: 3 × 3⁴ = 3⁵."
  },
  {
    "id": 68,
    "topic_id": "t8-mat-2",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "2⁷ / 2⁻² işleminin sonucu kaçtır?",
    "options": [
      "2⁹",
      "2⁵",
      "2⁻¹⁴",
      "2³"
    ],
    "answer": "2⁹",
    "explain": "7 - (-2) = 7 + 2 = 9 olduğundan 2⁹'dur."
  },
  {
    "id": 69,
    "topic_id": "t8-mat-2",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "tf",
    "level": 2,
    "text": "5⁻³ ifadesi negatif bir sayıdır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Yanlış",
    "explain": "5⁻³ = 1/125 pozitif bir kesirdir; negatif üs işareti eksi yapmaz."
  },
  {
    "id": 70,
    "topic_id": "t8-mat-2",
    "test": 2,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 2,
    "text": "(-5)² işleminin sonucu kaçtır?",
    "options": [],
    "answer": "25",
    "explain": "(-5) × (-5) = 25'tir."
  },
  {
    "id": 71,
    "topic_id": "t8-mat-2",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "0,00045 sayısının bilimsel gösterimi aşağıdakilerden hangisidir?",
    "options": [
      "4,5 × 10⁻⁴",
      "4,5 × 10⁻⁵",
      "45 × 10⁻⁶",
      "0,45 × 10⁻⁴"
    ],
    "answer": "4,5 × 10⁻⁴",
    "explain": "Virgül 4 basamak sağa kaydırıldığında 4,5 elde edilir; üs -4 olur."
  },
  {
    "id": 72,
    "topic_id": "t8-mat-2",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "320.000 sayısının bilimsel gösterimi hangisidir?",
    "options": [
      "3,2 × 10⁵",
      "3,2 × 10⁶",
      "32 × 10⁴",
      "0,32 × 10⁶"
    ],
    "answer": "3,2 × 10⁵",
    "explain": "Virgül 5 basamak sola kaydırıldığında 3,2 × 10⁵ bulunur."
  },
  {
    "id": 73,
    "topic_id": "t8-mat-2",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 2,
    "text": "10⁻² ondalık gösterim olarak nasıl yazılır?",
    "options": [],
    "answer": "0,01",
    "explain": "10⁻² = 1/100 = 0,01'dir."
  },
  {
    "id": 74,
    "topic_id": "t8-mat-2",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "tf",
    "level": 2,
    "text": "Bilimsel gösterimde katsayı (a) 1'e eşit veya 1'den büyük, 10'dan küçük olmalıdır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "a × 10ⁿ gösteriminde 1 ≤ |a| < 10 kuralı geçerlidir."
  },
  {
    "id": 75,
    "topic_id": "t8-mat-2",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "(4 × 10³) × (2 × 10⁴) işleminin sonucu nedir?",
    "options": [
      "8 × 10⁷",
      "8 × 10¹²",
      "6 × 10⁷",
      "8 × 10¹"
    ],
    "answer": "8 × 10⁷",
    "explain": "Katsayılar çarpılır (4×2=8), 10'un kuvvetleri toplanır (3+4=7)."
  },
  {
    "id": 76,
    "topic_id": "t8-mat-2",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "(9 × 10⁶) / (3 × 10²) işleminin sonucu hangisidir?",
    "options": [
      "3 × 10⁴",
      "3 × 10³",
      "6 × 10⁴",
      "3 × 10⁸"
    ],
    "answer": "3 × 10⁴",
    "explain": "9/3 = 3 ve 10⁶ / 10² = 10⁴ olur."
  },
  {
    "id": 77,
    "topic_id": "t8-mat-2",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 2,
    "text": "0,008 sayısı 10'un kuvveti kullanılarak 8 × 10ⁿ biçiminde yazılırsa n kaç olur?",
    "options": [],
    "answer": "-3",
    "explain": "0,008 = 8 / 1000 = 8 × 10⁻³ olduğundan n = -3'tür."
  },
  {
    "id": 78,
    "topic_id": "t8-mat-2",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "Aşağıdakilerden hangisi bilimsel gösterimdir?",
    "options": [
      "6,4 × 10⁻³",
      "0,7 × 10⁴",
      "12 × 10²",
      "10 × 10⁵"
    ],
    "answer": "6,4 × 10⁻³",
    "explain": "6,4 sayısı 1 ile 10 arasındadır; diğerlerinde katsayı kurala uymaz."
  },
  {
    "id": 79,
    "topic_id": "t8-mat-2",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "tf",
    "level": 2,
    "text": "25 × 10⁴ ifadesinin bilimsel gösterimi 2,5 × 10⁵ şeklindedir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "25 = 2,5 × 10¹ olduğundan 2,5 × 10¹ × 10⁴ = 2,5 × 10⁵ olur."
  },
  {
    "id": 80,
    "topic_id": "t8-mat-2",
    "test": 3,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 2,
    "text": "(2 × 10⁻³) × (5 × 10⁵) işleminin sonucunun katsayısı kaçtır?",
    "options": [],
    "answer": "10",
    "explain": "2 × 5 = 10'dur (bilimsel hale getirilirse 1 × 10³ olur)."
  },
  {
    "id": 81,
    "topic_id": "t8-mat-2",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "(1/2)⁻³ ifadesinin değeri kaçtır?",
    "options": [
      "8",
      "-8",
      "1/8",
      "-1/8"
    ],
    "answer": "8",
    "explain": "Negatif üs kesri ters çevirir: (2/1)³ = 2³ = 8."
  },
  {
    "id": 82,
    "topic_id": "t8-mat-2",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 2,
    "text": "2ˣ = 32 denkleminde x kaçtır?",
    "options": [],
    "answer": "5",
    "explain": "2⁵ = 32 olduğu için x = 5'tir."
  },
  {
    "id": 83,
    "topic_id": "t8-mat-2",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "3⁻² + 3⁻¹ işleminin sonucu kaçtır?",
    "options": [
      "4/9",
      "2/9",
      "4/3",
      "1/9"
    ],
    "answer": "4/9",
    "explain": "1/9 + 1/3 = 1/9 + 3/9 = 4/9'dur."
  },
  {
    "id": 84,
    "topic_id": "t8-mat-2",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "16² × 8³ çarpımı 2'nin hangi kuvvetine eşittir?",
    "options": [
      "2¹⁷",
      "2¹⁰",
      "2¹⁴",
      "2²⁴"
    ],
    "answer": "2¹⁷",
    "explain": "16² = (2⁴)² = 2⁸ ve 8³ = (2³)³ = 2⁹; 2⁸ × 2⁹ = 2¹⁷."
  },
  {
    "id": 85,
    "topic_id": "t8-mat-2",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "tf",
    "level": 2,
    "text": "4⁵ + 4⁵ işleminin sonucu 4¹⁰'dur.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Yanlış",
    "explain": "4⁵ + 4⁵ = 2 × 4⁵ = 2 × 2¹⁰ = 2¹¹'dir (4¹⁰ değildir)."
  },
  {
    "id": 86,
    "topic_id": "t8-mat-2",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 2,
    "text": "5³ × 2⁵ çarpımının sonunda kaç tane sıfır vardır?",
    "options": [],
    "answer": "3",
    "explain": "5³ × 2³ × 2² = 10³ × 4 = 4000 olduğundan sonunda 3 sıfır vardır."
  },
  {
    "id": 87,
    "topic_id": "t8-mat-2",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "Aşağıdaki sayılardan hangisi en büyüktür?",
    "options": [
      "2⁶",
      "3⁴",
      "4³",
      "8²"
    ],
    "answer": "3⁴",
    "explain": "2⁶=64, 3⁴=81, 4³=64, 8²=64; bunların içinde en büyüğü 3⁴=81'dir."
  },
  {
    "id": 88,
    "topic_id": "t8-mat-2",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "Bir bakterinin sayısı her 1 saatte 2 katına çıkmaktadır. Başlangıçta 1 bakteri varsa 5 saat sonra kaç bakteri olur?",
    "options": [
      "32",
      "16",
      "64",
      "10"
    ],
    "answer": "32",
    "explain": "5 saat sonunda 2⁵ = 32 bakteri olur."
  },
  {
    "id": 89,
    "topic_id": "t8-mat-2",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "tf",
    "level": 2,
    "text": "(-2)⁻² ifadesi -1/4 değerine eşittir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Yanlış",
    "explain": "(-2)⁻² = (-1/2)² = +1/4'tür; çift kuvvet sonucu pozitif yapar."
  },
  {
    "id": 90,
    "topic_id": "t8-mat-2",
    "test": 4,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 2,
    "text": "10⁴ / 10⁻² işleminin sonucu 10'un kaçıncı kuvvetidir?",
    "options": [],
    "answer": "6",
    "explain": "4 - (-2) = 6 olduğundan 10⁶'dır."
  },
  {
    "id": 91,
    "topic_id": "t8-mat-2",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 3,
    "text": "2ᵃ = 5 olduğuna göre 8ᵃ ifadesinin değeri kaçtır?",
    "options": [
      "125",
      "15",
      "25",
      "75"
    ],
    "answer": "125",
    "explain": "8ᵃ = (2³)ᵃ = (2ᵃ)³ = 5³ = 125'tir."
  },
  {
    "id": 92,
    "topic_id": "t8-mat-2",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 3,
    "text": "10⁸ sayısı kaç basamaklı bir doğal sayıdır?",
    "options": [],
    "answer": "9",
    "explain": "1'in yanında 8 tane sıfır vardır; toplam 9 basamaklıdır."
  },
  {
    "id": 93,
    "topic_id": "t8-mat-2",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 3,
    "text": "3ˣ⁺¹ = 81 denkleminde x kaçtır?",
    "options": [
      "3",
      "4",
      "2",
      "5"
    ],
    "answer": "3",
    "explain": "81 = 3⁴ olduğundan x + 1 = 4 ve x = 3'tür."
  },
  {
    "id": 94,
    "topic_id": "t8-mat-2",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 3,
    "text": "(2⁴ + 2⁴ + 2⁴ + 2⁴) / 2³ işleminin sonucu kaçtır?",
    "options": [
      "8",
      "4",
      "16",
      "2"
    ],
    "answer": "8",
    "explain": "Pay: 4 × 2⁴ = 2² × 2⁴ = 2⁶; 2⁶ / 2³ = 2³ = 8'dir."
  },
  {
    "id": 95,
    "topic_id": "t8-mat-2",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "tf",
    "level": 3,
    "text": "0,00000012 sayısının bilimsel gösterimi 1,2 × 10⁻⁷ şeklindedir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Virgül 7 basamak sağa kaydırılınca 1,2 × 10⁻⁷ elde edilir."
  },
  {
    "id": 96,
    "topic_id": "t8-mat-2",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 3,
    "text": "10⁻⁵ ifadesinde virgülden sonra kaçıncı basamakta 1 rakamı bulunur?",
    "options": [],
    "answer": "5",
    "explain": "10⁻¹ (1. basamak) ... 10⁻⁵ (5. basamak) olduğundan 5. basamakta 1 vardır."
  },
  {
    "id": 97,
    "topic_id": "t8-mat-2",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 3,
    "text": "Bir kenarı 2⁴ cm olan karenin alanı kaç cm²'dir?",
    "options": [
      "2⁸",
      "2⁶",
      "2¹⁶",
      "4⁸"
    ],
    "answer": "2⁸",
    "explain": "Karenin alanı (2⁴)² = 2⁸ cm²'dir."
  },
  {
    "id": 98,
    "topic_id": "t8-mat-2",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "mc",
    "level": 3,
    "text": "25³ × 4³ çarpımının değeri aşağıdakilerden hangisidir?",
    "options": [
      "10⁶",
      "100⁶",
      "29³",
      "100³"
    ],
    "answer": "10⁶",
    "explain": "(25 × 4)³ = 100³ = (10²)³ = 10⁶'dır."
  },
  {
    "id": 99,
    "topic_id": "t8-mat-2",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "tf",
    "level": 3,
    "text": "(-3)⁴ ifadesinin değeri 81'dir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "(-3) × (-3) × (-3) × (-3) = 81'dir."
  },
  {
    "id": 100,
    "topic_id": "t8-mat-2",
    "test": 5,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üslü İfadeler",
    "type": "fill",
    "level": 3,
    "text": "2⁻³ × 2⁵ çarpımının değeri kaçtır?",
    "options": [],
    "answer": "4",
    "explain": "2⁻³⁺⁵ = 2² = 4'tür."
  },
  {
    "id": 101,
    "topic_id": "t8-mat-3",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Kareköklü İfadeler",
    "type": "mc",
    "level": 1,
    "text": "√50 ifadesinin a√b biçimindeki eşiti hangisidir?",
    "options": [
      "5√2",
      "2√5",
      "10√5",
      "25√2"
    ],
    "answer": "5√2",
    "explain": "√50 = √(25 × 2) = 5√2."
  },
  {
    "id": 102,
    "topic_id": "t8-mat-3",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Kareköklü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "√70 sayısı hangi iki ardışık doğal sayı arasındadır?",
    "options": [
      "7 ile 8",
      "8 ile 9",
      "9 ile 10",
      "6 ile 7"
    ],
    "answer": "8 ile 9",
    "explain": "8² = 64 ve 9² = 81 olduğundan √70, 8 ile 9 arasındadır."
  },
  {
    "id": 103,
    "topic_id": "t8-mat-3",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Kareköklü İfadeler",
    "type": "fill",
    "level": 1,
    "text": "√144 işleminin sonucu kaçtır?",
    "options": [],
    "answer": "12",
    "explain": "12² = 144 olduğu için √144 = 12'dir."
  },
  {
    "id": 104,
    "topic_id": "t8-mat-3",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Kareköklü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "3√2 + 4√2 işleminin sonucu nedir?",
    "options": [
      "7√2",
      "7√4",
      "12√2",
      "12√4"
    ],
    "answer": "7√2",
    "explain": "Kök içleri eşit olduğu için katsayılar toplanır: 3 + 4 = 7."
  },
  {
    "id": 105,
    "topic_id": "t8-mat-3",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Kareköklü İfadeler",
    "type": "tf",
    "level": 1,
    "text": "√18 bir irrasyonel sayıdır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "18 tam kare sayı değildir; √18 = 3√2 irrasyoneldir."
  },
  {
    "id": 106,
    "topic_id": "t8-mat-3",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Kareköklü İfadeler",
    "type": "mc",
    "level": 2,
    "text": "2√3 × 5√2 işleminin sonucu hangisidir?",
    "options": [
      "10√6",
      "7√5",
      "10√5",
      "7√6"
    ],
    "answer": "10√6",
    "explain": "Katsayılar çarpılır (2×5=10), kök içleri çarpılır (3×2=6)."
  },
  {
    "id": 107,
    "topic_id": "t8-mat-4",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Olasılık ve Veri Analizi",
    "type": "mc",
    "level": 1,
    "text": "Bir zar atıldığında üst yüze asal sayı gelme olasılığı kaçtır?",
    "options": [
      "1/2",
      "1/3",
      "2/3",
      "1/6"
    ],
    "answer": "1/2",
    "explain": "Asal yüzler 2, 3 ve 5'tir; 3/6 = 1/2."
  },
  {
    "id": 108,
    "topic_id": "t8-mat-4",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Olasılık ve Veri Analizi",
    "type": "tf",
    "level": 1,
    "text": "İmkansız bir olayın olasılığı 0'dır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Olasılık değeri 0 ile 1 arasındadır; gerçekleşmesi mümkün olmayan olayın olasılığı 0'dır."
  },
  {
    "id": 109,
    "topic_id": "t8-mat-4",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Olasılık ve Veri Analizi",
    "type": "mc",
    "level": 2,
    "text": "İçinde 4 kırmızı ve 6 mavi bilye bulunan torbadan rastgele çekilen bilyenin mavi olma olasılığı kaçtır?",
    "options": [
      "3/5",
      "2/5",
      "6/4",
      "1/2"
    ],
    "answer": "3/5",
    "explain": "Toplam 10 bilye var; 6/10 = 3/5."
  },
  {
    "id": 110,
    "topic_id": "t8-mat-4",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Olasılık ve Veri Analizi",
    "type": "fill",
    "level": 1,
    "text": "Kesin olayın olasılık değeri kaçtır?",
    "options": [],
    "answer": "1",
    "explain": "Kesin olayın olasılığı 1'e eşittir."
  },
  {
    "id": 111,
    "topic_id": "t8-mat-4",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Olasılık ve Veri Analizi",
    "type": "mc",
    "level": 2,
    "text": "Daire grafiğinde toplam veri 360 ise %25'lik dilimin merkez açısı kaç derecedir?",
    "options": [
      "90",
      "45",
      "60",
      "120"
    ],
    "answer": "90",
    "explain": "360'ın %25'i (1/4'ü) 90 derecedir."
  },
  {
    "id": 112,
    "topic_id": "t8-mat-5",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Cebirsel İfadeler ve Özdeşlikler",
    "type": "mc",
    "level": 2,
    "text": "(x + 3)² özdeşliğinin açılımı aşağıdakilerden hangisidir?",
    "options": [
      "x² + 6x + 9",
      "x² + 3x + 9",
      "x² + 9",
      "x² + 6x + 6"
    ],
    "answer": "x² + 6x + 9",
    "explain": "(x + 3)² = x² + 2·x·3 + 3² = x² + 6x + 9."
  },
  {
    "id": 113,
    "topic_id": "t8-mat-5",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Cebirsel İfadeler ve Özdeşlikler",
    "type": "mc",
    "level": 2,
    "text": "x² - 16 ifadesinin çarpanlara ayrılmış biçimi hangisidir?",
    "options": [
      "(x - 4)(x + 4)",
      "(x - 8)(x + 2)",
      "(x - 4)²",
      "(x - 16)(x + 1)"
    ],
    "answer": "(x - 4)(x + 4)",
    "explain": "İki kare farkı: a² - b² = (a - b)(a + b)."
  },
  {
    "id": 114,
    "topic_id": "t8-mat-5",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Cebirsel İfadeler ve Özdeşlikler",
    "type": "fill",
    "level": 1,
    "text": "4a + 6b ifadesinde kaç terim vardır?",
    "options": [],
    "answer": "2",
    "explain": "Artı ile ayrılan kısımlar terimlerdir: 4a ve 6b olmak üzere 2 terim vardır."
  },
  {
    "id": 115,
    "topic_id": "t8-mat-5",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Cebirsel İfadeler ve Özdeşlikler",
    "type": "mc",
    "level": 2,
    "text": "(2x - 1)² açılımında x'li terimin katsayısı kaçtır?",
    "options": [
      "-4",
      "4",
      "-2",
      "1"
    ],
    "answer": "-4",
    "explain": "(2x - 1)² = 4x² - 4x + 1 olduğundan x'in katsayısı -4'tür."
  },
  {
    "id": 116,
    "topic_id": "t8-mat-5",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Cebirsel İfadeler ve Özdeşlikler",
    "type": "tf",
    "level": 1,
    "text": "3(x + 2) ile 3x + 6 cebirsel ifadeleri özdeştir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Dağılma özelliği uygulandığında 3·x + 3·2 = 3x + 6 elde edilir."
  },
  {
    "id": 117,
    "topic_id": "t8-mat-6",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Doğrusal Denklemler",
    "type": "fill",
    "level": 1,
    "text": "2x + 6 = 18 denkleminde x kaçtır?",
    "options": [],
    "answer": "6",
    "explain": "2x = 12 ise x = 6 bulunur."
  },
  {
    "id": 118,
    "topic_id": "t8-mat-6",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Doğrusal Denklemler",
    "type": "mc",
    "level": 2,
    "text": "3x - 5 = 16 denkleminin kökü kaçtır?",
    "options": [
      "7",
      "5",
      "6",
      "8"
    ],
    "answer": "7",
    "explain": "3x = 21 ise x = 7'dir."
  },
  {
    "id": 119,
    "topic_id": "t8-mat-6",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Doğrusal Denklemler",
    "type": "mc",
    "level": 2,
    "text": "y = 4x doğrusunun eğimi kaçtır?",
    "options": [
      "4",
      "0",
      "1/4",
      "-4"
    ],
    "answer": "4",
    "explain": "y = mx doğrusal denkleminde eğim m katsayısına eşittir."
  },
  {
    "id": 120,
    "topic_id": "t8-mat-6",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Doğrusal Denklemler",
    "type": "tf",
    "level": 1,
    "text": "Yatay doğruların (x eksenine paralel) eğimi 0'dır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Dikey değişim 0 olduğu için yatay doğrunun eğimi 0'dır."
  },
  {
    "id": 121,
    "topic_id": "t8-mat-6",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Doğrusal Denklemler",
    "type": "fill",
    "level": 2,
    "text": "x + 9 = 2x + 1 denkleminde x kaçtır?",
    "options": [],
    "answer": "8",
    "explain": "9 - 1 = 2x - x olduğundan x = 8'dir."
  },
  {
    "id": 122,
    "topic_id": "t8-mat-7",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üçgenler ve Geometrik Cisimler",
    "type": "mc",
    "level": 2,
    "text": "Dik kenarları 6 cm ve 8 cm olan bir dik üçgenin hipotenüsü kaç cm'dir?",
    "options": [
      "10",
      "12",
      "14",
      "9"
    ],
    "answer": "10",
    "explain": "6² + 8² = 10² olduğundan hipotenüs 10 cm'dir."
  },
  {
    "id": 123,
    "topic_id": "t8-mat-7",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üçgenler ve Geometrik Cisimler",
    "type": "mc",
    "level": 2,
    "text": "Taban yarıçapı 3 cm ve yüksekliği 10 cm olan dik silindirin hacmi kaç π cm³'tür?",
    "options": [
      "90",
      "30",
      "60",
      "180"
    ],
    "answer": "90",
    "explain": "Silindir hacmi πr²h = π × 3² × 10 = 90π cm³'tür."
  },
  {
    "id": 124,
    "topic_id": "t8-mat-7",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üçgenler ve Geometrik Cisimler",
    "type": "fill",
    "level": 1,
    "text": "Bir üçgenin iç açıları toplamı kaç derecedir?",
    "options": [],
    "answer": "180",
    "explain": "Tüm üçgenlerde iç açıların toplamı 180°'dir."
  },
  {
    "id": 125,
    "topic_id": "t8-mat-7",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üçgenler ve Geometrik Cisimler",
    "type": "tf",
    "level": 2,
    "text": "Koninin hacmi, aynı taban yarıçapı ve yüksekliğe sahip silindirin hacminin 1/3'üdür.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Koni hacmi (1/3)πr²h formülüyle hesaplanır."
  },
  {
    "id": 126,
    "topic_id": "t8-mat-7",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Üçgenler ve Geometrik Cisimler",
    "type": "mc",
    "level": 2,
    "text": "Kenar uzunlukları 5 cm ve 12 cm olan dik üçgenin hipotenüsü kaç cm'dir?",
    "options": [
      "13",
      "17",
      "7",
      "15"
    ],
    "answer": "13",
    "explain": "5² + 12² = 25 + 144 = 169 ve √169 = 13 cm."
  },
  {
    "id": 127,
    "topic_id": "t8-mat-8",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Eşitsizlikler ve Eğim",
    "type": "mc",
    "level": 1,
    "text": "2x + 3 > 11 eşitsizliğini sağlayan en küçük tam sayı kaçtır?",
    "options": [
      "5",
      "4",
      "6",
      "3"
    ],
    "answer": "5",
    "explain": "2x > 8 ise x > 4 olur; 4'ten büyük en küçük tam sayı 5'tir."
  },
  {
    "id": 128,
    "topic_id": "t8-mat-8",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Eşitsizlikler ve Eğim",
    "type": "tf",
    "level": 2,
    "text": "Bir eşitsizliğin her iki tarafı negatif bir sayıyla çarpılırsa eşitsizlik yön değiştirir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Örneğin -2x < 6 ifadesinde her iki taraf -2'ye bölününce x > -3 olur."
  },
  {
    "id": 129,
    "topic_id": "t8-mat-8",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Eşitsizlikler ve Eğim",
    "type": "mc",
    "level": 2,
    "text": "Dikey uzunluğu 12 cm, yatay uzunluğu 16 cm olan bir rampanın eğimi yüzde kaçtır?",
    "options": [
      "%75",
      "%50",
      "%25",
      "%80"
    ],
    "answer": "%75",
    "explain": "Eğim = Dikey / Yatay = 12 / 16 = 3 / 4 = %75'tir."
  },
  {
    "id": 130,
    "topic_id": "t8-mat-8",
    "test": 1,
    "grade": 8,
    "subject": "Matematik",
    "topic": "Eşitsizlikler ve Eğim",
    "type": "fill",
    "level": 1,
    "text": "x - 4 ≤ 6 eşitsizliğini sağlayan en büyük tam sayı kaçtır?",
    "options": [],
    "answer": "10",
    "explain": "x ≤ 10 olduğundan en büyük tam sayı 10'dur."
  },
  {
    "id": 131,
    "topic_id": "t8-fen-1",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Mevsimlerin Oluşumu ve İklim",
    "type": "mc",
    "level": 1,
    "text": "Mevsimlerin oluşmasının temel iki sebebi hangisidir?",
    "options": [
      "Eksen eğikliği ve Dünya'nın Güneş etrafında dolanması",
      "Dünya'nın günlük hareketi ve Ay'ın evreleri",
      "Güneş'e olan uzaklık ve rüzgarlar",
      "Eksen eğikliği ve Dünya'nın kendi ekseni etrafında dönmesi"
    ],
    "answer": "Eksen eğikliği ve Dünya'nın Güneş etrafında dolanması",
    "explain": "23° 27' eksen eğikliği ve yıllık dolanma hareketi mevsimleri oluşturur."
  },
  {
    "id": 132,
    "topic_id": "t8-fen-1",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Mevsimlerin Oluşumu ve İklim",
    "type": "tf",
    "level": 1,
    "text": "İklim, dar bir bölgede kısa sürede görülen atmosfer olaylarını inceler.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Yanlış",
    "explain": "Bu ifade hava olayına aittir; iklim geniş bölgede uzun yılların ortalamasıdır."
  },
  {
    "id": 133,
    "topic_id": "t8-fen-1",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Mevsimlerin Oluşumu ve İklim",
    "type": "mc",
    "level": 2,
    "text": "21 Haziran tarihinde Kuzey Yarım Küre'de hangi mevsim başlar?",
    "options": [
      "Yaz",
      "Kış",
      "İlkbahar",
      "Sonbahar"
    ],
    "answer": "Yaz",
    "explain": "21 Haziran'da güneş ışınları Kuzey Yarım Küre'ye daha dik düşer ve yaz mevsimi başlar."
  },
  {
    "id": 134,
    "topic_id": "t8-fen-1",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Mevsimlerin Oluşumu ve İklim",
    "type": "mc",
    "level": 2,
    "text": "21 Aralık tarihinde Güney Yarım Küre'de hangi mevsim yaşanır?",
    "options": [
      "Yaz",
      "Kış",
      "İlkbahar",
      "Sonbahar"
    ],
    "answer": "Yaz",
    "explain": "21 Aralık'ta Güney Yarım Küre Güneş'e dönüktür ve yaz mevsimi başlar."
  },
  {
    "id": 135,
    "topic_id": "t8-fen-1",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Mevsimlerin Oluşumu ve İklim",
    "type": "fill",
    "level": 1,
    "text": "İklim bilimi ile uğraşan bilim dalına ne denir?",
    "options": [],
    "answer": "Klimatoloji",
    "explain": "İklimi inceleyen bilim dalı klimatolojidir."
  },
  {
    "id": 136,
    "topic_id": "t8-fen-2",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "DNA ve Genetik Kod",
    "type": "mc",
    "level": 1,
    "text": "DNA molekülünde adenin (A) bazının karşısına hangi baz gelir?",
    "options": [
      "Timin (T)",
      "Guanin (G)",
      "Sitozin (C)",
      "Urasil (U)"
    ],
    "answer": "Timin (T)",
    "explain": "DNA'da A ile T, G ile C bazları eşleşir."
  },
  {
    "id": 137,
    "topic_id": "t8-fen-2",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "DNA ve Genetik Kod",
    "type": "mc",
    "level": 2,
    "text": "Melez döl (Aa) iki bezelyenin çaprazlanmasında çekinik fenotip (aa) görülme ihtimali yüzde kaçtır?",
    "options": [
      "%25",
      "%50",
      "%75",
      "%100"
    ],
    "answer": "%25",
    "explain": "Aa × Aa çaprazlamasında 1/4 (%25) oranında aa oluşur."
  },
  {
    "id": 138,
    "topic_id": "t8-fen-2",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "DNA ve Genetik Kod",
    "type": "tf",
    "level": 1,
    "text": "Mutasyonların tamamı canlılara zarar verir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Yanlış",
    "explain": "Mutasyonlar yararlı, zararlı veya etkisiz olabilir."
  },
  {
    "id": 139,
    "topic_id": "t8-fen-2",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "DNA ve Genetik Kod",
    "type": "mc",
    "level": 2,
    "text": "DNA'nın yapı birimi aşağıdakilerden hangisidir?",
    "options": [
      "Nükleotit",
      "Gen",
      "Kromozom",
      "Ribozom"
    ],
    "answer": "Nükleotit",
    "explain": "Nükleotitler birleşerek DNA'yı, DNA'nın anlamlı parçaları genleri oluşturur."
  },
  {
    "id": 140,
    "topic_id": "t8-fen-2",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "DNA ve Genetik Kod",
    "type": "tf",
    "level": 2,
    "text": "Modifikasyonlar kalıtsal değildir ve çevre etkisiyle ortaya çıkar.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Modifikasyonlarda gen dizilimi değişmez, yavrulara aktarılmaz."
  },
  {
    "id": 141,
    "topic_id": "t8-fen-3",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Katı, Sıvı ve Gaz Basıncı",
    "type": "mc",
    "level": 1,
    "text": "Katı basıncı nelere bağlıdır?",
    "options": [
      "Ağırlığa ve yüzey alanına",
      "Sıvı derinliğine ve yoğunluğuna",
      "Yalnızca yüksekliğe",
      "Yalnızca hacme"
    ],
    "answer": "Ağırlığa ve yüzey alanına",
    "explain": "Katı basıncı ağırlıkla doğru, yüzey alanıyla ters orantılıdır."
  },
  {
    "id": 142,
    "topic_id": "t8-fen-3",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Katı, Sıvı ve Gaz Basıncı",
    "type": "tf",
    "level": 2,
    "text": "Kapalı kaptaki sıvıya uygulanan basınç her yöne eşit iletilir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Bu durum Pascal prensibidir."
  },
  {
    "id": 143,
    "topic_id": "t8-fen-3",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Katı, Sıvı ve Gaz Basıncı",
    "type": "mc",
    "level": 2,
    "text": "Sıvı basıncı hangi değişkenlere bağlıdır?",
    "options": [
      "Derinlik ve yoğunluk",
      "Kabın şekli ve genişliği",
      "Sıvının miktarı",
      "Taban alanı"
    ],
    "answer": "Derinlik ve yoğunluk",
    "explain": "Sıvı basıncı derinlik (h) ve yoğunluk (d) arttıkça artar."
  },
  {
    "id": 144,
    "topic_id": "t8-fen-3",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Katı, Sıvı ve Gaz Basıncı",
    "type": "fill",
    "level": 1,
    "text": "Açık hava basıncını ölçen alete ne ad verilir?",
    "options": [],
    "answer": "Barometre",
    "explain": "Açık hava basıncı barometre ile ölçülür."
  },
  {
    "id": 145,
    "topic_id": "t8-fen-3",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Katı, Sıvı ve Gaz Basıncı",
    "type": "tf",
    "level": 1,
    "text": "Yükseklere çıkıldıkça açık hava basıncı azalır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Yukarı çıkıldıkça hava tabakasının kalınlığı ve yoğunluğu azalır."
  },
  {
    "id": 146,
    "topic_id": "t8-fen-4",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Periyodik Sistem ve Kimyasal Tepkimeler",
    "type": "mc",
    "level": 2,
    "text": "Periyodik tabloda yatay sıralara ne ad verilir?",
    "options": [
      "Periyot",
      "Grup",
      "Metal",
      "Ametal"
    ],
    "answer": "Periyot",
    "explain": "Yatay sıralar periyot, düşey sütunlar gruptur."
  },
  {
    "id": 147,
    "topic_id": "t8-fen-4",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Periyodik Sistem ve Kimyasal Tepkimeler",
    "type": "mc",
    "level": 1,
    "text": "Asitlerin sulu çözeltilerinde hangi iyon bulunur?",
    "options": [
      "H⁺ (Hidrojen)",
      "OH⁻ (Hidroksit)",
      "Na⁺",
      "Cl⁻"
    ],
    "answer": "H⁺ (Hidrojen)",
    "explain": "Asitler suda H⁺ iyonu, bazlar OH⁻ iyonu verir."
  },
  {
    "id": 148,
    "topic_id": "t8-fen-4",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Periyodik Sistem ve Kimyasal Tepkimeler",
    "type": "tf",
    "level": 1,
    "text": "Kimyasal tepkimelerde toplam kütle korunur.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Kütlenin korunumu kanununa göre girenlerin kütlesi ürünlerin kütlesine eşittir."
  },
  {
    "id": 149,
    "topic_id": "t8-fen-4",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Periyodik Sistem ve Kimyasal Tepkimeler",
    "type": "fill",
    "level": 1,
    "text": "pH değeri 7'den büyük olan çözeltiler nasıl özellik gösterir?",
    "options": [],
    "answer": "Bazik",
    "explain": "0-7 arası asidik, 7 nötr, 7-14 arası baziktir."
  },
  {
    "id": 150,
    "topic_id": "t8-fen-4",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Periyodik Sistem ve Kimyasal Tepkimeler",
    "type": "mc",
    "level": 2,
    "text": "Metallerin genel özellikleri arasında hangisi yer alır?",
    "options": [
      "Isı ve elektriği iyi iletme",
      "Kırılgan olma",
      "Mat görünüm",
      "Tel ve levha haline gelememe"
    ],
    "answer": "Isı ve elektriği iyi iletme",
    "explain": "Metaller parlaktır, tel ve levha haline getirilebilir, ısı ve elektriği iyi iletir."
  },
  {
    "id": 151,
    "topic_id": "t8-fen-5",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Basit Makineler",
    "type": "mc",
    "level": 1,
    "text": "Sabit makaralar için hangisi doğrudur?",
    "options": [
      "Kuvvet kazancı sağlamaz, kuvvetin yönünü değiştirir",
      "Kuvveti yarıya indirir",
      "İşten kazanç sağlar",
      "Yoldan kazanç sağlar"
    ],
    "answer": "Kuvvet kazancı sağlamaz, kuvvetin yönünü değiştirir",
    "explain": "Sabit makarada kuvvet kolu ve yük kolu eşit olduğu için kuvvet kazancı 1'dir."
  },
  {
    "id": 152,
    "topic_id": "t8-fen-5",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Basit Makineler",
    "type": "tf",
    "level": 1,
    "text": "Hiçbir basit makine işten kazanç sağlamaz.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Basit makineler iş kolaylığı sağlar; kuvvetten kazanç varsa yoldan kayıp olur."
  },
  {
    "id": 153,
    "topic_id": "t8-fen-5",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Basit Makineler",
    "type": "mc",
    "level": 2,
    "text": "Eğik düzlemde boy uzatıldığında kuvvet kazancı nasıl değişir?",
    "options": [
      "Artar",
      "Azalır",
      "Değişmez",
      "Sıfır olur"
    ],
    "answer": "Artar",
    "explain": "Eğik düzlem boyu (L) / yükseklik (h) oranı arttıkça kuvvet kazancı artar."
  },
  {
    "id": 154,
    "topic_id": "t8-fen-5",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Basit Makineler",
    "type": "mc",
    "level": 2,
    "text": "Kuvvetin ortada olduğu kaldıraçlara hangisi örnektir?",
    "options": [
      "Maşa",
      "Tahterevalli",
      "El arabası",
      "Makas"
    ],
    "answer": "Maşa",
    "explain": "Maşada kuvvet ortadadır; bu kaldıraçlarda her zaman yoldan kazanç, kuvvetten kayıp vardır."
  },
  {
    "id": 155,
    "topic_id": "t8-fen-5",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Basit Makineler",
    "type": "fill",
    "level": 1,
    "text": "Hareketli makarada kuvvetten kaç kat kazanç sağlanır?",
    "options": [],
    "answer": "2",
    "explain": "İdeal hareketli makarada yük iki ipe paylaştırıldığı için 2 kat kuvvet kazancı olur."
  },
  {
    "id": 156,
    "topic_id": "t8-fen-6",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Besin Zinciri ve Enerji Dönüşümleri",
    "type": "mc",
    "level": 1,
    "text": "Besin zincirinin ilk basamağında hangi canlılar bulunur?",
    "options": [
      "Üreticiler",
      "Etçiller",
      "Ayrıştırıcılar",
      "Otçullar"
    ],
    "answer": "Üreticiler",
    "explain": "Fotosentezle besin üreten canlılar zincirin temelidir."
  },
  {
    "id": 157,
    "topic_id": "t8-fen-6",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Besin Zinciri ve Enerji Dönüşümleri",
    "type": "mc",
    "level": 2,
    "text": "Fotosentez sırasında hangi gaz açığa çıkar?",
    "options": [
      "Oksijen",
      "Karbondioksit",
      "Azot",
      "Metan"
    ],
    "answer": "Oksijen",
    "explain": "Bitkiler su ve karbondioksit kullanarak besin ve oksijen üretir."
  },
  {
    "id": 158,
    "topic_id": "t8-fen-6",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Besin Zinciri ve Enerji Dönüşümleri",
    "type": "tf",
    "level": 1,
    "text": "Ayrıştırıcılar (çürükçüller) doğadaki madde döngüsünde görev alır.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Organik atıkları parçalayarak inorganik maddelere dönüştürürler."
  },
  {
    "id": 159,
    "topic_id": "t8-fen-6",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Besin Zinciri ve Enerji Dönüşümleri",
    "type": "mc",
    "level": 2,
    "text": "Oksijenli solunum hangi organelde gerçekleşir?",
    "options": [
      "Mitokondri",
      "Kloroplast",
      "Koful",
      "Golgi"
    ],
    "answer": "Mitokondri",
    "explain": "Besinlerin oksijenle parçalanarak ATP üretilmesi mitokondride gerçekleşir."
  },
  {
    "id": 160,
    "topic_id": "t8-fen-6",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Besin Zinciri ve Enerji Dönüşümleri",
    "type": "tf",
    "level": 2,
    "text": "Fotosentez yalnızca gündüz gerçekleşir, solunum ise hem gece hem gündüz devam eder.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Fotosentez için ışık gerekir; hücresel solunum ise sürekli sürer."
  },
  {
    "id": 161,
    "topic_id": "t8-fen-7",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Elektrik Yükleri ve Elektrik Enerjisi",
    "type": "tf",
    "level": 1,
    "text": "Aynı cins elektrik yükleri birbirini iter, zıt cins yükler birbirini çeker.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "(+) ile (+) veya (-) ile (-) iter; (+) ile (-) çeker."
  },
  {
    "id": 162,
    "topic_id": "t8-fen-7",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Elektrik Yükleri ve Elektrik Enerjisi",
    "type": "mc",
    "level": 1,
    "text": "Bir cismin elektrik yükünü belirlemeye yarayan araca ne denir?",
    "options": [
      "Elektroskop",
      "Ampermetre",
      "Voltmetre",
      "Dinamometre"
    ],
    "answer": "Elektroskop",
    "explain": "Cisimlerin elektrikle yüklü olup olmadığını ve yük cinsini elektroskop gösterir."
  },
  {
    "id": 163,
    "topic_id": "t8-fen-7",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Elektrik Yükleri ve Elektrik Enerjisi",
    "type": "mc",
    "level": 2,
    "text": "Yün kumaşa sürtülen ebonit (plastik) çubuk hangi yükle yüklenir?",
    "options": [
      "Negatif (-)",
      "Pozitif (+)",
      "Nötr",
      "Hem + hem -"
    ],
    "answer": "Negatif (-)",
    "explain": "Yün kumaştan ebonit çubuğa elektron geçişi olur ve çubuk negatif yüklenir."
  },
  {
    "id": 164,
    "topic_id": "t8-fen-7",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Elektrik Yükleri ve Elektrik Enerjisi",
    "type": "fill",
    "level": 1,
    "text": "Elektrik enerjisinin ısı enerjisine dönüştüğü ev aletlerine bir örnek yazın.",
    "options": [],
    "answer": "Ütü",
    "explain": "Ütü, elektrikli ısıtıcı ve fırın elektrik enerjisini ısı enerjisine dönüştürür."
  },
  {
    "id": 165,
    "topic_id": "t8-fen-7",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Elektrik Yükleri ve Elektrik Enerjisi",
    "type": "tf",
    "level": 2,
    "text": "Topraklama, elektrik çarpmalarına karşı güvenlik önlemidir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Kaçak akımı toprağa aktararak elektrik çarpması riskini azaltır."
  },
  {
    "id": 166,
    "topic_id": "t8-fen-8",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Asitler ve Bazlar",
    "type": "mc",
    "level": 1,
    "text": "Turnusol kağıdını kırmızıya çeviren maddeler aşağıdakilerden hangisidir?",
    "options": [
      "Asitler",
      "Bazlar",
      "Tuzlar",
      "Soy gazlar"
    ],
    "answer": "Asitler",
    "explain": "Asitler mavi turnusolu kırmızıya, bazlar kırmızı turnusolu maviye çevirir."
  },
  {
    "id": 167,
    "topic_id": "t8-fen-8",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Asitler ve Bazlar",
    "type": "mc",
    "level": 2,
    "text": "Asit ve bazların tepkimeye girerek su ve tuz oluşturmasına ne denir?",
    "options": [
      "Nötrleşme tepkimesi",
      "Buharlaşma",
      "Hal değişimi",
      "Çözünme"
    ],
    "answer": "Nötrleşme tepkimesi",
    "explain": "Asit + Baz → Tuz + Su tepkimesi nötrleşme tepkimesidir."
  },
  {
    "id": 168,
    "topic_id": "t8-fen-8",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Asitler ve Bazlar",
    "type": "tf",
    "level": 1,
    "text": "Sabun ve çamaşır suyu bazik özellik gösterir.",
    "options": [
      "Doğru",
      "Yanlış"
    ],
    "answer": "Doğru",
    "explain": "Temizlik ürünlerinin çoğu bazik özellik gösterir ve ele kayganlık hissi verir."
  },
  {
    "id": 169,
    "topic_id": "t8-fen-8",
    "test": 1,
    "grade": 8,
    "subject": "Fen Bilimleri",
    "topic": "Asitler ve Bazlar",
    "type": "fill",
    "level": 1,
    "text": "Saf suyun oda sıcaklığındaki pH değeri kaçtır?",
    "options": [],
    "answer": "7",
    "explain": "Saf su nötrdür ve pH değeri 7'dir."
  }
];

module.exports = { topics, questions };