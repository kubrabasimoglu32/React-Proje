import type { Level } from "../types";

export const LEVELS: Level[] = [
  {
    label: "Temel",
    color: "#1D9E75",
    light: "#E1F5EE",
    dark: "#085041",
    nodes: [
      {
  id: "react",
  icon: "⚛️",
  title: "React Nedir?",
  desc: "React, kullanıcı arayüzleri (UI) oluşturmak için kullanılan, Facebook tarafından geliştirilmiş bir JavaScript kütüphanesidir. Bileşen tabanlı yapısı sayesinde tekrar kullanılabilir, bağımsız ve bakımı kolay arayüzler oluşturmanı sağlar. React, sanal DOM (Virtual DOM) teknolojisi ile sayfada sadece değişen kısımları günceller, böylece hızlı ve performanslı uygulamalar geliştirmene olanak tanır.\n\nReact'in Temel Özellikleri:\n• Bileşen Tabanlı: Arayüzü küçük, bağımsız parçalara böler\n• Deklaratif: Ne yapılacağını söylersin, nasıl yapılacağını React halleder\n• Sanal DOM: Gerçek DOM'u optimize ederek yüksek performans sağlar\n• JSX: JavaScript içinde HTML benzeri sözdizimi yazmanı sağlar\n• Tek Yönlü Veri Akışı: Veri yukarıdan aşağıya doğru akar",
  code: `function SelamBilesen() {
  const [sayac, setSayac] = useState(0);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Merhaba React! ⚛️</h1>
      <p>React ile tanışmaya hoş geldin!</p>
      <button 
        onClick={() => setSayac(sayac + 1)}
        style={{
          padding: "10px 20px",
          background: "#61dafb",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        🖱️ Tıklandı: {sayac} kez
      </button>
    </div>
  );
}`,
  unlocked: true,
},



      {
  id: "propsnedir",
  icon: "🎁",
  title: "Props Nedir?",
  desc: "Props (properties), React'te bir bileşenden diğerine veri aktarmanın temel yoludur. Props sayesinde üst bileşen, alt bileşene veri gönderebilir.\n\n📌 Temel Özellikleri:\n• Salt Okunur (Read-only): Props değiştirilemez, sadece okunur\n• Tek Yönlü Veri Akışı: Veri üstten alta doğru akar\n• Her Türde Veri Gönderilebilir: String, number, boolean, array, object, function\n• Varsayılan Değer Atanabilir: defaultProps ile\n\n🎯 Kullanım Alanları:\n• Dinamik içerik göstermek\n• Bileşenleri özelleştirmek\n• Callback fonksiyonları göndermek\n• Stil ve class isimleri geçmek",
  code: `// 1. TEMEL PROPS KULLANIMI
function Karsilama(props: { isim: string; yas: number }) {
  return (
    <div>
      <h1>Merhaba, {props.isim}!</h1>
      <p>Yaşın: {props.yas}</p>
    </div>
  );
}

// Kullanımı
<Karsilama isim="Ahmet" yas={25} />

// 2. DESTRUCTURING ile PROPS
function Buton({ renk, metin, onClick }: { 
  renk: string; 
  metin: string; 
  onClick: () => void 
}) {
  return (
    <button 
      style={{ backgroundColor: renk }}
      onClick={onClick}
    >
      {metin}
    </button>
  );
}

// 3. CHILDREN PROPS (içerik aktarma)
function Kart({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", borderRadius: "8px" }}>
      {children}
    </div>
  );
}

// Kullanımı
<Kart>
  <h2>Başlık</h2>
  <p>Bu kartın içeriği</p>
</Kart>

// 4. VARSAYILAN PROPS (defaultProps)
function Kullanici({ isim = "Misafir", rol = "ziyaretçi" }: { 
  isim?: string; 
  rol?: string 
}) {
  return <div>{isim} - {rol}</div>;
}`,
  unlocked: true,
},
{
  id: "proptypes",
  icon: "📐",
  title: "TypeScript ile Props",
  desc: "TypeScript, React bileşenlerine gönderilen props'ların tiplerini belirleyerek daha güvenli ve hatasız kod yazmanı sağlar.\n\n📌 TypeScript ile Props Tanımlama:\n• Tip güvenliği sağlar\n• IDE'de otomatik tamamlama sunar\n• Hataları daha geliştirme aşamasında yakalar\n\n🎯 Temel Kullanımlar:\n• Basit Props Tanımı\n• Destructuring ile Props\n• Birden Fazla Props\n• Optional Props (? ile)\n• Default Props (varsayılan değerler)\n• Function Props (callback)\n• Children Props",
  code: `// 1. BASIT PROPS TANIMI
type GreetingProps = {
  name: string;
};

function Greeting(props: GreetingProps) {
  return <h1>Merhaba, {props.name}</h1>;
}

// Kullanim: <Greeting name="Emel" />

// 2. DESTRUCTURING ILE PROPS
type GreetingProps = {
  name: string;
};

function Greeting({ name }: GreetingProps) {
  return <h1>Merhaba, {name}</h1>;
}

// 3. BIRDEN FAZLA PROPS
type UserProps = {
  name: string;
  age: number;
  isStudent: boolean;
};

function UserCard({ name, age, isStudent }: UserProps) {
  return (
    <div>
      <p>Isim: {name}</p>
      <p>Yas: {age}</p>
      <p>Ogrenci mi: {isStudent ? "Evet" : "Hayir"}</p>
    </div>
  );
}

// 4. OPTIONAL PROPS (? ile)
type ProfileProps = {
  name: string;
  bio?: string;  // ? istege bagli demek
};

function Profile({ name, bio }: ProfileProps) {
  return (
    <div>
      <h2>{name}</h2>
      {bio && <p>{bio}</p>}  // bio varsa goster
    </div>
  );
}

// 5. DEFAULT PROPS (varsayilan deger)
type ButtonProps = {
  text?: string;
};

function Button({ text = "Tikla" }: ButtonProps) {
  return <button>{text}</button>;
}

// 6. FUNCTION PROPS (callback)
type ButtonProps = {
  onClick: () => void;
};

function Button({ onClick }: ButtonProps) {
  return <button onClick={onClick}>Tikla</button>;
}

// Kullanim: <Button onClick={() => alert("Butona basildi")} />

// 7. CHILDREN PROPS
type CardProps = {
  children: React.ReactNode;
};

function Card({ children }: CardProps) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", borderRadius: "8px" }}>
      {children}
    </div>
  );
}

// Kullanim:
// <Card>
//   <h2>Baslik</h2>
//   <p>Icerik</p>
// </Card>`,
  unlocked: true,
},

      {
  id: "jsxdetay",
  icon: "🧬",
  title: "JSX Nedir?",
  desc: "JSX (JavaScript XML), React ile birlikte kullanılan, JavaScript içinde HTML benzeri sözdizimi yazmanı sağlayan bir sentaks uzantısıdır. JSX, React'in deklaratif yapısının temelini oluşturur.\n\n📌 JSX'in Özellikleri:\n• HTML benzeri sözdizimi: JavaScript içinde doğrudan HTML yazabilirsin\n• Dinamik veri: {} süslü parantezler ile JavaScript ifadeleri çalıştırabilirsin\n• Babel dönüşümü: JSX, arka planda React.createElement() çağrılarına dönüşür\n• XSS koruması: Otomatik olarak değerleri escape eder, güvenlidir\n\n🎯 JSX Kuralları:\n• Tek bir kapsayıcı element döndürmelisin (<>...</> fragment kullanabilirsin)\n• className kullan (class yerine)\n• Tüm etiketler kapanmalı (<img /> gibi)\n• CamelCase: onClick, onChange, tabIndex\n• Yorumlar: {/* yorum */} şeklinde yazılır",
  code: `// 1. TEMEL JSX KULLANIMI
function Merhaba() {
  const isim = "Ahmet";
  const yas = 25;
  
  return (
    <div className="kart">
      <h1>Merhaba, {isim}!</h1>
      <p>Yaşın: {yas}</p>
    </div>
  );
}

// 2. JSX IÇINDE JAVASCRIPT IŞLEMLERI
function KullaniciListesi() {
  const kullanicilar = ["Ali", "Ayşe", "Mehmet"];
  const aktif = true;
  
  return (
    <div>
      {/* Dizileri map ile listeleme */}
      <ul>
        {kullanicilar.map((isim, index) => (
          <li key={index}>{isim}</li>
        ))}
      </ul>
      
      {/* Koşullu render (ternary) */}
      <p>Durum: {aktif ? "Çevrimiçi" : "Çevrimdışı"}</p>
      
      {/* Koşullu render (&& ile) */}
      {aktif && <span>🟢 Aktif</span>}
    </div>
  );
}

// 3. JSX IÇINDE FONKSIYON ÇAĞRISI
function Selamla() {
  const kullanici = {
    ad: "Zeynep",
    soyad: "Demir"
  };
  
  const tamAd = () => {
    return \`\${kullanici.ad} \${kullanici.soyad}\`;
  };
  
  return <h1>Hoş geldin, {tamAd()}!</h1>;
}

// 4. FRAGMENT KULLANIMI (birden fazla element döndürmek için)
function Bilesen() {
  return (
    <>
      <h1>Başlık</h1>
      <p>Paragraf</p>
      <button>Buton</button>
    </>
  );
}

// 5. JSX IÇINDE STIL KULLANIMI
function StilOrnek() {
  const kartStili = {
    backgroundColor: "#f0f0f0",
    padding: "20px",
    borderRadius: "10px"
  };
  
  return (
    <div style={kartStili}>
      <p style={{ color: "blue", fontSize: "18px" }}>Stilli yazı</p>
    </div>
  );
}

// 6. JSX'IN ARKA PLANDAKI DÖNÜŞÜMÜ
// Yazdığın JSX:
// <div className="kart">Merhaba</div>
//
// Babel'in dönüştürdüğü:
// React.createElement("div", { className: "kart" }, "Merhaba")`,
  unlocked: true,
},


     {
  id: "comp",
  icon: "🧩",
  title: "Component (Bileşen)",
  desc: "Bileşenler, React uygulamalarının yapı taşlarıdır. Arayüzü bağımsız, yeniden kullanılabilir ve bakımı kolay parçalara ayırmanı sağlar.\n\n📌 Bileşen Türleri:\n• Fonksiyon Bileşenleri: En yaygın kullanılan, modern React yöntemi\n• Class Bileşenleri: Eski yöntem, günümüzde pek tercih edilmez\n\n📌 Bileşen Kuralları:\n• İsimleri BÜYÜK harfle başlamalı (PascalCase)\n• Tek bir JSX elementi döndürmeli\n• Props alabilir (veri girişi)\n• State tutabilir (kendi hafızası)\n• Kendi içinde diğer bileşenleri kullanabilir\n\n🎯 Bileşenler Neden Önemli?\n• Tekrar Kullanılabilirlik: Aynı bileşeni farklı yerlerde kullan\n• Bakım Kolaylığı: Tek bir yerde değiştir, her yerde güncellensin\n• Okunabilirlik: Karmaşık arayüzü küçük parçalara böl\n• Test Edilebilirlik: Her bileşen bağımsız test edilebilir",
  code: `// 1. TEMEL FONKSIYON BILESENI
function Karsilama() {
  return <h1>Merhaba Dünya!</h1>;
}

// 2. PROPS ALAN BILESEN
interface ButonProps {
  renk: string;
  metin: string;
  tiklama?: () => void;  // opsiyonel
}

function Buton({ renk, metin, tiklama }: ButonProps) {
  return (
    <button 
      style={{ 
        backgroundColor: renk,
        padding: "10px 20px",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
      }}
      onClick={tiklam}
    >
      {metin}
    </button>
  );
}

// Kullanim:
// <Buton renk="purple" metin="Tıkla" />
// <Buton renk="teal" metin="Gönder" tiklama={() => alert("Gönderildi!")} />

// 3. BILESEN IÇINDE BILESEN KULLANIMI
function Kart({ baslik, cocuk }: { baslik: string; cocuk: React.ReactNode }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", borderRadius: "12px" }}>
      <h3>{baslik}</h3>
      {cocuk}
    </div>
  );
}

// 4. BÜYÜK BIR UYGULAMA ICIN BILESEN YAPISI
// App.jsx (ana bileşen)
function App() {
  return (
    <div>
      <Header />
      <AnaIcerik />
      <Footer />
    </div>
  );
}

// Header.jsx (alt bileşen)
function Header() {
  return (
    <header>
      <Logo />
      <Navigasyon />
      <KullaniciMenusu />
    </header>
  );
}

// 5. CLASS BILESEN (ESKI YONTEM - MODERN REACT'TA PEK KULLANILMAZ)
import { Component } from 'react';

class Sayac extends Component {
  state = { sayi: 0 };
  
  render() {
    return (
      <button onClick={() => this.setState({ sayi: this.state.sayi + 1 })}>
        Tiklandi: {this.state.sayi}
      </button>
    );
  }
}`,
  unlocked: false,
},



    ],
  },
  {
    label: "State & Olay",
    color: "#7F77DD",
    light: "#EEEDFE",
    dark: "#3C3489",
    nodes: [
      
   {
  id: "stateyönetimi",
  icon: "🏪",
  title: "State Yönetimi (Redux/Zustand)",
  desc: "Büyük React uygulamalarında prop drilling olmadan global state yönetimi sağlar. Zustand ve Redux sayesinde her bileşen merkezi store'a erişip veriyi okuyup güncelleyebilir. Prop drilling (her bileşene sırayla props geçirme) sorununu ortadan kaldırır. Zustand hafif ve az kodla çalışırken, Redux daha yapılı ve katı kurallara sahiptir. Ortak kullanım alanları: kullanıcı bilgisi, tema, sepet, yetkilendirme durumu.",
  code: `// Zustand ile basit state yönetimi
// npm install zustand

import { create } from 'zustand';

const useKullaniciStore = create((set) => ({
  kullanici: null,
  girisYap: (kullanici) => set({ kullanici }),
  cikisYap: () => set({ kullanici: null }),
}));

function Profil() {
  const { kullanici, girisYap, cikisYap } = useKullaniciStore();

  return (
    <div>
      {kullanici ? (
        <div>
          <p>Hoş geldin, {kullanici.isim}</p>
          <button onClick={cikisYap}>Çıkış</button>
        </div>
      ) : (
        <button onClick={() => girisYap({ isim: "Ahmet" })}>Giriş</button>
      )}
    </div>
  );
}`,
  unlocked: false,
},
      
      
      {
  id: "state",
  icon: "🧠",
  title: "useState",
  desc: "useState, React bileşenlerine state (durum/hafıza) eklemenizi sağlayan temel bir Hook'tur. State değiştiğinde React bileşeni otomatik olarak yeniden render eder ve ekranı günceller.\n\n📌 Kullanımı:\nconst [deger, setDeger] = useState(baslangicDegeri)\n\n📌 Önemli Kurallar:\n• State asla doğrudan değiştirilmez (setDeger kullanılır)\n• State değişince bileşen yeniden render olur\n• Sadece bileşenin en üst seviyesinde kullanılır\n\n📌 Farklı State Türleri:\n• Sayı: useState(0)\n• Metin: useState(\"\")\n• Boolean: useState(false)\n• Dizi: useState([])\n• Obje: useState({})",
  code: `// 1. TEMEL SAYAÇ ÖRNEĞİ
function Sayac() {
  const [sayi, setSayi] = React.useState(0);

  return (
    <div>
      <p>Değer: {sayi}</p>
      <button onClick={() => setSayi(sayi + 1)}>Artır</button>
      <button onClick={() => setSayi(0)}>Sıfırla</button>
    </div>
  );
}

// 2. INPUT STATE (Metin)
function IsimOrnegi() {
  const [isim, setIsim] = React.useState("");

  return (
    <div>
      <input 
        value={isim}
        onChange={(e) => setIsim(e.target.value)}
        placeholder="İsminizi yazın"
      />
      <p>Merhaba, {isim || "Misafir"}!</p>
    </div>
  );
}

// 3. TOGGLE STATE (Aç/Kapa)
function AcilirMenu() {
  const [acik, setAcik] = React.useState(false);

  return (
    <div>
      <button onClick={() => setAcik(!acik)}>
        {acik ? "Kapat" : "Aç"}
      </button>
      {acik && <p>Gizli içerik burada! 🎉</p>}
    </div>
  );
}`,
  unlocked: false,
},
      {
  id: "event",
  icon: "🖱️",
  title: "Event Handling (Olay Yönetimi)",
  desc:  "React'te olaylar, normal HTML/DOM olaylarına benzer ancak bazı önemli farklılıklar vardır. Olay isimleri camelCase yazılır ve olay işleyicilere fonksiyon olarak aktarılır.\n\n📌 React vs HTML Olay Farkları:\n• HTML: onclick → React: onClick\n• HTML: onsubmit → React: onSubmit\n• HTML: onchange → React: onChange\n\n📌 Temel Olay Türleri:\n• onClick: Tıklama olayları\n• onChange: Input/Select/Textarea değişiklikleri\n• onSubmit: Form gönderme\n• onMouseEnter/onMouseLeave: Fare olayları\n• onKeyDown/onKeyUp: Klavye olayları\n• onFocus/onBlur: Odaklanma olayları\n\n📌 Önemli Noktalar:\n• preventDefault(): Varsayılan davranışı engeller\n• stopPropagation(): Olayın yayılmasını durdurur\n• Olay nesnesi (event) otomatik olarak iletilir\n• TypeScript ile olay türleri belirtilebilir\n• Arrow function ile parametre gönderilebilir",
  code: `// 1. TEMEL TIKLAMA
function TiklamaButonu() {
  return (
    <button onClick={() => alert("Tıklandı! 🎉")}>
      Bana Tıkla
    </button>
  );
}

// 2. INPUT DEĞİŞİMİ (onChange)
function InputOrnegi() {
  const [deger, setDeger] = React.useState("");

  return (
    <div>
      <input 
        value={deger}
        onChange={(e) => setDeger(e.target.value)}
        placeholder="Bir şeyler yaz..."
      />
      <p>Yazdığın: {deger}</p>
    </div>
  );
}

// 3. FORM GÖNDERME (preventDefault ile)
function FormOrnegi() {
  const [email, setEmail] = React.useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Gönderildi: " + email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <button type="submit">Gönder</button>
    </form>
  );
}

// 4. PARAMETRE GÖNDERME
function ParametreliTiklama() {
  return (
    <div>
      <button onClick={() => alert("Merhaba!")}>
        Selamla
      </button>
      <button onClick={() => alert("Hoşça kal!")}>
        Veda et
      </button>
    </div>
  );
}

// 5. FARE OLAYI (hover efekti)
function FareOrnegi() {
  const [renk, setRenk] = React.useState("#f0f0f0");

  return (
    <div 
      onMouseEnter={() => setRenk("#ffcccc")}
      onMouseLeave={() => setRenk("#f0f0f0")}
      style={{
        width: "200px",
        height: "100px",
        backgroundColor: renk,
        transition: "0.3s",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      Üzerime gel! 🖱️
    </div>
  );
}

// 6. KLAVYE OLAYI (Enter tuşu)
function KlavyeOrnegi() {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      alert("Enter'a bastın! 🎯");
    }
  };

  return (
    <input 
      onKeyDown={handleKeyDown}
      placeholder="Enter'a bas..."
    />
  );
}`,
  unlocked: false,
},
      {
  id: "cond",
  icon: "🔀",
  title: "Koşullu Render",
  desc: "React'te koşullu render, belirli bir duruma göre farklı UI (kullanıcı arayüzü) göstermektir. Tıpkı JavaScript'teki if/else gibi çalışır.\n\n📌 Koşullu Render Yöntemleri:\n• if/else: En temel yöntem\n• Ternary operatör (?:): Kısa if/else\n• && (ve) operatörü: Sadece true durumunda göster\n• switch-case: Çoklu durumlar için\n\n📌 Kullanım Alanları:\n• Kullanıcı giriş yaptıysa panel göster\n• Veri yüklenirken \"Yükleniyor...\" yazısı\n• Hata varsa hata mesajı\n• Liste boşsa \"Sonuç yok\" mesajı",
  code: `// 1. IF/ELSE İLE KOŞULLU RENDER
function KullaniciPanel({ girisYapti, isim }) {
  if (girisYapti) {
    return <h1>Hoş geldin, {isim}! 👋</h1>;
  } else {
    return <button>Giriş Yap</button>;
  }
}

// 2. TERNARY OPERATÖR (?:)
function DurumMesaji({ yukleniyor }) {
  return (
    <div>
      {yukleniyor ? "Yükleniyor..." : "Yüklendi! ✅"}
    </div>
  );
}

// 3. && OPERATÖRÜ (Sadece true iken göster)
function UyariMesaji({ hata }) {
  return (
    <div>
      {hata && <p style={{ color: "red" }}>Hata: {hata}</p>}
    </div>
  );
}

// 4. ÇOKLU KOŞUL (ternary zinciri)
function SiparisDurumu({ durum }) {
  return (
    <p>
      {durum === "hazirlaniyor" && "🍔 Hazırlanıyor..."}
      {durum === "yolda" && "🚚 Yolda..."}
      {durum === "teslim" && "✅ Teslim edildi!"}
      {!durum && "❓ Bilinmiyor"}
    </p>
  );
}

// 5. KOMPLE ÖRNEK (Yükleniyor + Hata + Veri)
function VeriPaneli({ yukleniyor, hata, veri }) {
  if (yukleniyor) return <p>⏳ Yükleniyor...</p>;
  if (hata) return <p>❌ Hata: {hata}</p>;
  if (veri.length === 0) return <p>📭 Sonuç bulunamadı.</p>;
  
  return (
    <ul>
      {veri.map((item, index) => (
        <li key={index}>✅ {item}</li>
      ))}
    </ul>
  );
}`,
  unlocked: false,
},
    ],
  },
  {
    label: "Hooks",
    color: "#D85A30",
    light: "#FAECE7",
    dark: "#712B13",
    nodes: [
      {
  id: "effect",
  icon: "⚡",
  title: "useEffect",
  desc: "useEffect, React bileşenlerinde yan etkileri (side effects) yönetmek için kullanılan bir Hook'tur. Bileşen render edildikten sonra çalışır.\n\n📌 Yan Etki Nedir?\n• API'den veri çekme (fetch)\n• DOM'u manuel değiştirme\n• Timer (setTimeout, setInterval)\n• Konsola log yazma\n• Event listener ekleme/çıkarma\n\n📌 Dependency Array (Bağımlılık Dizisi):\n• [] (boş): Sadece ilk render'da çalışır\n• [degisken]: degisken değiştiğinde çalışır\n• [x, y]: x veya y değiştiğinde çalışır\n• (yok): Her render'da çalışır\n\n📌 Temizlik (Cleanup):\n• return () => { ... } ile yapılır\n• Timer'ları, listener'ları temizler\n• Bellek sızıntısını önler",
  code: `// 1. SADECE İLK RENDER'DA ÇALIŞIR ([])
function IlkRender() {
  React.useEffect(() => {
    console.log("Bileşen ilk kez render edildi!");
  }, []); // Boş dizi = sadece 1 kere

  return <p>Konsolu aç (F12) ve bak!</p>;
}

// 2. HER RENDER'DA ÇALIŞIR (dizi yok)
function HerRender() {
  const [sayac, setSayac] = React.useState(0);

  React.useEffect(() => {
    console.log("Her render'da çalışırım!");
  }); // Dependency array YOK

  return (
    <button onClick={() => setSayac(sayac + 1)}>
      Tıkla ({sayac})
    </button>
  );
}

// 3. BAĞIMLILIK DEĞİŞİNCE ÇALIŞIR
function BagimlilikOrnegi() {
  const [isim, setIsim] = React.useState("");
  const [yas, setYas] = React.useState(0);

  React.useEffect(() => {
    console.log("İsim değişti:", isim);
  }, [isim]); // Sadece isim değişince çalışır

  return (
    <div>
      <input onChange={(e) => setIsim(e.target.value)} />
      <button onClick={() => setYas(yas + 1)}>Yaş: {yas}</button>
    </div>
  );
}

// 4. TEMİZLİK (cleanup) - Timer örneği
function TemizlikOrnegi() {
  const [saniye, setSaniye] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setSaniye(s => s + 1);
    }, 1000);

    // Temizlik: Bileşen kaldırılınca interval durur
    return () => clearInterval(interval);
  }, []); // Sadece 1 kere çalışır

  return <p>Geçen süre: {saniye} saniye</p>;
}

// 5. API'DEN VERİ ÇEKME (fetch)
function ApiOrnegi() {
  const [kullanicilar, setKullanicilar] = React.useState([]);
  const [yukleniyor, setYukleniyor] = React.useState(true);

  React.useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => {
        setKullanicilar(data);
        setYukleniyor(false);
      });
  }, []);

  if (yukleniyor) return <p>⏳ Yükleniyor...</p>;

  return (
    <ul>
      {kullanicilar.slice(0, 5).map(user => (
        <li key={user.id}>📌 {user.name}</li>
      ))}
    </ul>
  );
}

// 6. EVENT LISTENER ÖRNEĞİ
function ScrollOrnegi() {
  const [scrollY, setScrollY] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    
    // Temizlik: Listener'ı kaldır
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <p>📜 Scroll pozisyonu: {scrollY}px</p>;
}`,
  unlocked: false,
},
     {
  id: "ref",
  icon: "📡",
  title: "useRef",
  desc: "useRef, React'te DOM elemanlarına doğrudan erişmek veya render tetiklemeden değer saklamak için kullanılan bir Hook'tur.\n\n📌 useRef'in Kullanım Alanları:\n• DOM elemanlarına erişmek (focus, scroll, value)\n• Render tetiklemeden değer saklamak\n• Timer ID'lerini saklamak\n\n📌 useState vs useRef Farkı:\n• useState değişince RENDER eder\n• useRef değişince RENDER etmez",
  code: `// 1. DOM ELEMANINA ERİŞME (focus)
function Odaklanma() {
  const inputRef = React.useRef(null);

  const odaklan = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} placeholder="Bana odaklan..." />
      <button onClick={odaklan}>Odaklan</button>
    </div>
  );
}

// 2. RENDER TETİKLEMEDEN DEĞER SAKLAMA
function SayacRef() {
  const [sayac, setSayac] = React.useState(0);
  const refSayac = React.useRef(0);

  return (
    <div>
      <p>useState: {sayac} (render olur)</p>
      <p>useRef: {refSayac.current} (render olmaz)</p>
      <button onClick={() => setSayac(sayac + 1)}>State +1</button>
      <button onClick={() => refSayac.current++}>Ref +1</button>
    </div>
  );
}

// 3. INPUT DEĞERİNİ OKUMA (state olmadan)
function FormRef() {
  const isimRef = React.useRef(null);
  const emailRef = React.useRef(null);

  const gonder = () => {
    alert("Isim: " + isimRef.current.value + " - Email: " + emailRef.current.value);
  };

  return (
    <div>
      <input ref={isimRef} placeholder="İsim" />
      <input ref={emailRef} placeholder="Email" />
      <button onClick={gonder}>Gönder</button>
    </div>
  );
}

// 4. TIMER ID'LERİNİ SAKLAMA
function TimerRef() {
  const [saniye, setSaniye] = React.useState(0);
  const intervalRef = React.useRef(null);

  const baslat = () => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setSaniye(s => s + 1);
    }, 1000);
  };

  const durdur = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  return (
    <div>
      <p>Süre: {saniye} saniye</p>
      <button onClick={baslat}>Başlat</button>
      <button onClick={durdur}>Durdur</button>
    </div>
  );
}`,
  unlocked: false,
},

      {
  id: "memo",
  icon: "🗄️",
  title: "useMemo",
  desc: "useMemo, pahalı hesaplamaların sonucunu önbelleğe alan (memoize) bir Hook'tur. Bağımlılıklar (dependencies) değişmediği sürece hesaplama tekrar yapılmaz.\n\n📌 useMemo Ne Zaman Kullanılır?\n• Büyük dizilerde filtreleme/sıralama\n• Karmaşık matematiksel hesaplamalar\n• JSON.parse ile büyük veri işleme\n• Pahalı dönüşüm işlemleri\n\n📌 Neden useMemo?\n• Gereksiz hesaplamaları önler\n• Performansı artırır\n• Render'ları hızlandırır\n\n📌 useMemo vs useEffect:\n• useMemo: Hesaplama SONUCU döndürür\n• useEffect: Yan etki çalıştırır (sonuç döndürmez)\n\n📌 Önemli:\n• Her yerde kullanma! Sadece gerçekten pahalı işlemlerde\n• Bağımlılık dizisine dikkat et",
  code: `// 1. TEMEL useMemo KULLANIMI (Büyük liste filtreleme)
function BuyukListe() {
  const [arama, setArama] = React.useState("");
  
  // Büyük bir dizi oluşturalım
  const tumSayilar = Array.from({ length: 10000 }, (_, i) => i);
  
  // Pahalı hesaplama - sadece arama değişince çalışır
  const filtrelenmis = React.useMemo(() => {
    console.log("Ağır hesaplama yapılıyor...");
    return tumSayilar.filter(sayi => 
      sayi.toString().includes(arama)
    );
  }, [arama]);

  return (
    <div>
      <input 
        value={arama}
        onChange={(e) => setArama(e.target.value)}
        placeholder="Sayı ara..."
      />
      <p>Bulunan: {filtrelenmis.length} sayı</p>
    </div>
  );
}

// 2. FAKTÖRİYEL HESAPLAMA (Karmaşık matematik)
function Faktoriyel() {
  const [sayi, setSayi] = React.useState(5);
  const [renk, setRenk] = React.useState("kırmızı");

  // Sadece sayi değişince hesaplanır (renk değişince hesaplanmaz)
  const faktoriyel = React.useMemo(() => {
    console.log("Faktöriyel hesaplanıyor...");
    let sonuc = 1;
    for (let i = 1; i <= sayi; i++) {
      sonuc *= i;
    }
    return sonuc;
  }, [sayi]);

  return (
    <div>
      <p>{sayi}! = {faktoriyel}</p>
      <button onClick={() => setSayi(sayi + 1)}>Sayıyı Artır</button>
      <button onClick={() => setRenk(renk === "kırmızı" ? "mavi" : "kırmızı")}>
        Rengi Değiştir (Renk: {renk})
      </button>
    </div>
  );
}

// 3. useMemo OLMADAN (Performans sorunu)
function OlmadanOrnek() {
  const [sayac, setSayac] = React.useState(0);
  const [isim, setIsim] = React.useState("");
  
  // Her render'da çalışır (sayac değişince bile!)
  const yavasIslem = () => {
    console.log("Yavaş işlem çalıştı!");
    let toplam = 0;
    for (let i = 0; i < 100000000; i++) {
      toplam += i;
    }
    return toplam;
  };

  return (
    <div>
      <p>Sayaç: {sayac}</p>
      <p>İsim: {isim}</p>
      <button onClick={() => setSayac(sayac + 1)}>Sayacı Artır</button>
      <input onChange={(e) => setIsim(e.target.value)} />
      {/* yavasIslem() her render'da çalışır - KÖTÜ! */}
    </div>
  );
}

// 4. useMemo İLE (Performans iyi)
function MemoOrnek() {
  const [sayac, setSayac] = React.useState(0);
  const [isim, setIsim] = React.useState("");
  
  // Sadece sayac değişince hesaplanır
  const yavasIslem = React.useMemo(() => {
    console.log("Yavaş işlem çalıştı!");
    let toplam = 0;
    for (let i = 0; i < 100000000; i++) {
      toplam += i;
    }
    return toplam;
  }, [sayac]);

  return (
    <div>
      <p>Sayaç: {sayac}</p>
      <p>İsim: {isim}</p>
      <p>Hesaplama: {yavasIslem}</p>
      <button onClick={() => setSayac(sayac + 1)}>Sayacı Artır</button>
      <input onChange={(e) => setIsim(e.target.value)} />
    </div>
  );
}

// 5. OBJE SIRALAMA ÖRNEĞİ
function SiralamaOrnegi() {
  const [kullanicilar, setKullanicilar] = React.useState([
    { id: 1, isim: "Zeynep", yas: 25 },
    { id: 2, isim: "Ahmet", yas: 30 },
    { id: 3, isim: "Mehmet", yas: 20 },
    { id: 4, isim: "Ayşe", yas: 28 }
  ]);
  const [siralamaTipi, setSiralamaTipi] = React.useState("isim");

  const siraliKullanicilar = React.useMemo(() => {
    console.log("Sıralama yapılıyor...");
    const yeniListe = [...kullanicilar];
    
    if (siralamaTipi === "isim") {
      yeniListe.sort((a, b) => a.isim.localeCompare(b.isim));
    } else if (siralamaTipi === "yas") {
      yeniListe.sort((a, b) => a.yas - b.yas);
    }
    
    return yeniListe;
  }, [kullanicilar, siralamaTipi]);

  return (
    <div>
      <button onClick={() => setSiralamaTipi("isim")}>İsme Göre Sırala</button>
      <button onClick={() => setSiralamaTipi("yas")}>Yaşa Göre Sırala</button>
      
      <ul>
        {siraliKullanicilar.map(k => (
          <li key={k.id}>{k.isim} - {k.yas} yaş</li>
        ))}
      </ul>
    </div>
  );
}`,
  unlocked: false,
},

 {
  id: "reducer",
  icon: "🎮",
  title: "useReducer",
  desc: "useReducer, karmaşık state mantığını merkezi bir reducer fonksiyonunda toplar. Özellikle birden fazla alt değere sahip state'ler için kullanışlıdır.\n\n📌 useState vs useReducer:\n• useState: Basit state'ler için\n• useReducer: Karmaşık state'ler için",
  code: `// useReducer ile sayaç örneği
function reducer(state, action) {
  switch (action.type) {
    case "ARTIR":
      return { sayi: state.sayi + 1 };
    case "AZALT":
      return { sayi: state.sayi - 1 };
    case "SIFIRLA":
      return { sayi: 0 };
    default:
      return state;
  }
}

function Sayac() {
  const [state, dispatch] = React.useReducer(reducer, { sayi: 0 });

  return (
    <div>
      <p>Değer: {state.sayi}</p>
      <button onClick={() => dispatch({ type: "ARTIR" })}>Artır (+)</button>
      <button onClick={() => dispatch({ type: "AZALT" })}>Azalt (-)</button>
      <button onClick={() => dispatch({ type: "SIFIRLA" })}>Sıfırla</button>
    </div>
  );
}`,
  unlocked: false,
},
    ],
  },
  {
    label: "İleri Seviye",
    color: "#378ADD",
    light: "#E6F1FB",
    dark: "#0C447C",
    nodes: [
      {
  id: "ctx",
  icon: "🔗",
  title: "Context (Bağlam)",
  desc: "Context, React'te prop drilling (prop geçirme zinciri) sorununu çözmek için kullanılır. Veriyi, bileşen ağacında manuel olarak her seviyeye prop geçirmeden paylaşmayı sağlar.\n\n📌 Context Ne Zaman Kullanılır?\n• Tema (koyu/açık mod)\n• Kullanıcı oturum bilgileri\n• Dil/yerelleştirme ayarları\n• Global uygulama ayarları\n\n📌 Context vs Props:\n• Props: Veriyi her bileşene tek tek geçmen gerekir\n• Context: Veriyi doğrudan ihtiyacı olan bileşene ulaştırır\n\n📌 Context Yapısı:\n• createContext(): Context oluşturur\n• Provider: Veriyi sağlayan bileşen\n• useContext(): Veriyi tüketen Hook",
  code: `// 1. TEMEL CONTEXT KULLANIMI (Tema değiştirme)
const TemaContext = React.createContext();

function App() {
  const [tema, setTema] = React.useState("açık");

  return (
    <TemaContext.Provider value={{ tema, setTema }}>
      <div style={{ 
        background: tema === "açık" ? "#fff" : "#333",
        color: tema === "açık" ? "#000" : "#fff",
        minHeight: "100vh"
      }}>
        <Toolbar />
      </div>
    </TemaContext.Provider>
  );
}

function Toolbar() {
  return <Butonlar />;
}

function Butonlar() {
  const { tema, setTema } = React.useContext(TemaContext);
  
  return (
    <div>
      <p>Şu anki tema: {tema}</p>
      <button onClick={() => setTema("açık")}>Açık Tema</button>
      <button onClick={() => setTema("koyu")}>Koyu Tema</button>
    </div>
  );
}

// 2. KULLANICI OTURUM CONTEXT
const KullaniciContext = React.createContext();

function Uygulama() {
  const [kullanici, setKullanici] = React.useState(null);

  const girisYap = () => {
    setKullanici({ isim: "Ahmet", email: "ahmet@email.com" });
  };

  const cikisYap = () => {
    setKullanici(null);
  };

  return (
    <KullaniciContext.Provider value={{ kullanici, girisYap, cikisYap }}>
      <AnaSayfa />
    </KullaniciContext.Provider>
  );
}

function AnaSayfa() {
  const { kullanici, girisYap, cikisYap } = React.useContext(KullaniciContext);

  return (
    <div>
      {kullanici ? (
        <div>
          <p>Hoş geldin, {kullanici.isim}!</p>
          <p>Email: {kullanici.email}</p>
          <button onClick={cikisYap}>Çıkış Yap</button>
        </div>
      ) : (
        <div>
          <p>Lütfen giriş yapın</p>
          <button onClick={girisYap}>Giriş Yap</button>
        </div>
      )}
    </div>
  );
}

// 3. ÇOKLU CONTEXT KULLANIMI
const TemaContext2 = React.createContext();
const DilContext = React.createContext();

function Uygulama2() {
  const [tema, setTema] = React.useState("açık");
  const [dil, setDil] = React.useState("tr");

  return (
    <TemaContext2.Provider value={tema}>
      <DilContext.Provider value={dil}>
        <Icerik />
      </DilContext.Provider>
    </TemaContext2.Provider>
  );
}

function Icerik() {
  const tema = React.useContext(TemaContext2);
  const dil = React.useContext(DilContext);
  
  const metinler = {
    tr: { merhaba: "Merhaba" },
    en: { merhaba: "Hello" }
  };

  return (
    <div>
      <p>Tema: {tema}</p>
      <p>{metinler[dil].merhaba} Dünya!</p>
    </div>
  );
}

// 4. CONTEXT ILE STATE YÖNETİMİ (Basit global state)
const GlobalContext = React.createContext();

function GlobalProvider({ children }) {
  const [sayac, setSayac] = React.useState(0);
  const [isim, setIsim] = React.useState("");

  return (
    <GlobalContext.Provider value={{ sayac, setSayac, isim, setIsim }}>
      {children}
    </GlobalContext.Provider>
  );
}

function BilesenA() {
  const { sayac, setSayac } = React.useContext(GlobalContext);
  return (
    <div>
      <p>Bileşen A - Sayaç: {sayac}</p>
      <button onClick={() => setSayac(sayac + 1)}>Artır</button>
    </div>
  );
}

function BilesenB() {
  const { sayac, isim, setIsim } = React.useContext(GlobalContext);
  return (
    <div>
      <p>Bileşen B - Sayaç: {sayac}</p>
      <input 
        value={isim}
        onChange={(e) => setIsim(e.target.value)}
        placeholder="İsminizi yazın"
      />
    </div>
  );
}

function AppFinal() {
  return (
    <GlobalProvider>
      <div>
        <h1>Context ile Global State</h1>
        <BilesenA />
        <BilesenB />
      </div>
    </GlobalProvider>
  );
}`,
  unlocked: false,
},
    
      {
  id: "perf",
  icon: "🚀",
  title: "Performans Optimizasyonu",
  desc: "React performansını artırmak için çeşitli teknikler vardır. Gereksiz render'ları önlemek, büyük bileşenleri ihtiyaç halinde yüklemek ve pahalı hesaplamaları önbelleğe almak uygulamayı hızlandırır.\n\n📌 Performans Teknikleri:\n• React.memo: Gereksiz render'ları önler\n• useMemo: Pahalı hesaplamaları önbelleğe alır\n• useCallback: Fonksiyonları önbelleğe alır\n• lazy + Suspense: Kod bölme (code splitting)\n\n📌 React.memo Ne Zaman Kullanılır?\n• Bileşen aynı props ile sık sık render oluyorsa\n• Bileşen render'ı pahalıysa\n\n📌 lazy + Suspense:\n• Büyük bileşenleri sadece ihtiyaç duyulduğunda yükler\n• İlk yükleme süresini azaltır",
  code: `// 1. REACT.MEMO İLE GEREKSİZ RENDER'LARI ÖNLEME
const AgirBilesen = React.memo(function AgirBilesen({ isim, sayac }) {
  console.log("AgirBilesen render edildi!");
  
  // Pahalı hesaplama simülasyonu
  const pahaliHesapla = () => {
    let toplam = 0;
    for (let i = 0; i < 1000000; i++) {
      toplam += i;
    }
    return toplam;
  };

  return (
    <div style={{ padding: "10px", background: "#f0f0f0", borderRadius: "8px" }}>
      <p>İsim: {isim}</p>
      <p>Pahalı hesaplama: {pahaliHesapla()}</p>
    </div>
  );
});

// Memo olmadan - her render'da çalışır
function AgirBilesenMemoYok({ isim }) {
  console.log("Memo yok - her zaman render olur!");
  return <div>{isim}</div>;
}

function AppMemo() {
  const [sayac, setSayac] = React.useState(0);
  const [isim, setIsim] = React.useState("Ahmet");

  return (
    <div>
      <p>Sayaç: {sayac}</p>
      <p>İsim: {isim}</p>
      <button onClick={() => setSayac(sayac + 1)}>Sayacı Artır</button>
      <button onClick={() => setIsim("Mehmet")}>İsim Değiştir</button>
      
      <AgirBilesen isim={isim} sayac={sayac} />
      {/* AgirBilesen sadece isim değişince render olur */}
    </div>
  );
}

// 2. USECALLBACK İLE FONKSİYON ÖNBELLEĞE ALMA
function Ebeveyn() {
  const [sayac, setSayac] = React.useState(0);
  const [renk, setRenk] = React.useState("mavi");

  // useCallback ile fonksiyon önbelleğe alındı
  const handleClick = React.useCallback(() => {
    console.log("Butona tıklandı!");
  }, []); // [] sayesinde fonksiyon asla değişmez

  return (
    <div>
      <p>Sayaç: {sayac}</p>
      <p>Renk: {renk}</p>
      <button onClick={() => setSayac(sayac + 1)}>Sayacı Artır</button>
      <button onClick={() => setRenk(renk === "mavi" ? "kırmızı" : "mavi")}>
        Rengi Değiştir
      </button>
      <Cocuk onClick={handleClick} />
    </div>
  );
}

const Cocuk = React.memo(function Cocuk({ onClick }) {
  console.log("Cocuk render edildi!");
  return <button onClick={onClick}>Tıkla</button>;
});

// 3. REACT.LAZY + SUSPENSE (Kod bölme)
// Normalde farklı dosyalarda olurlar, burada simüle ediyoruz
const GecikenBilesen = React.lazy(() => {
  console.log("Bileşen yükleniyor...");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        default: function GecikenBilesen() {
          return <div>🎉 Geciken bileşen yüklendi!</div>;
        }
      });
    }, 2000);
  });
});

const AgirGrafik = React.lazy(() => {
  console.log("Grafik yükleniyor...");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        default: function AgirGrafik() {
          return (
            <div style={{ padding: "20px", background: "#e0e7ff", borderRadius: "8px" }}>
              <h3>📊 Ağır Grafik Bileşeni</h3>
              <p>Bu bileşen sadece ihtiyaç duyulduğunda yüklenir!</p>
              <p>İlk yükleme süresini azaltır.</p>
            </div>
          );
        }
      });
    }, 1500);
  });
});

function AppLazy() {
  const [goster, setGoster] = React.useState(false);

  return (
    <div>
      <button onClick={() => setGoster(!goster)}>
        {goster ? "Gizle" : "Ağır Grafiği Göster"}
      </button>
      
      {goster && (
        <React.Suspense fallback={<div>⏳ Yükleniyor...</div>}>
          <AgirGrafik />
        </React.Suspense>
      )}
    </div>
  );
}

// 4. USEMEMO İLE PAHALI HESAPLAMALARI ÖNBELLEKLEME
function PahaliHesaplama() {
  const [sayi, setSayi] = React.useState(10);
  const [renk, setRenk] = React.useState("kırmızı");

  // Pahalı hesaplama - sadece sayi değişince çalışır
  const faktoriyel = React.useMemo(() => {
    console.log("Faktöriyel hesaplanıyor...");
    let sonuc = 1;
    for (let i = 1; i <= sayi; i++) {
      sonuc *= i;
    }
    return sonuc;
  }, [sayi]);

  return (
    <div>
      <p>{sayi}! = {faktoriyel}</p>
      <p>Renk: {renk}</p>
      <button onClick={() => setSayi(sayi + 1)}>Sayıyı Artır</button>
      <button onClick={() => setRenk(renk === "kırmızı" ? "mavi" : "kırmızı")}>
        Rengi Değiştir (renk değişince faktoriyel hesaplanmaz!)
      </button>
    </div>
  );
}

// 5. KARŞILAŞTIRMA: Memo kullanımı öncesi ve sonrası
function MemoKarsilastirma() {
  const [sayac, setSayac] = React.useState(0);
  const [isim, setIsim] = React.useState("Ali");

  // Normal bileşen - her render'da yeniden oluşur
  const NormalCocuk = function({ isim }) {
    console.log("Normal bileşen render edildi!");
    return <div>Merhaba {isim}</div>;
  };

  // Memo ile bileşen - sadece props değişince render olur
  const MemoluCocuk = React.memo(function({ isim }) {
    console.log("Memolu bileşen render edildi!");
    return <div>Merhaba {isim}</div>;
  });

  return (
    <div>
      <p>Sayaç: {sayac}</p>
      <button onClick={() => setSayac(sayac + 1)}>Sayacı Artır</button>
      <button onClick={() => setIsim(isim === "Ali" ? "Veli" : "Ali")}>
        İsim Değiştir
      </button>
      
      <h4>Normal Bileşen (her render'da çalışır):</h4>
      <NormalCocuk isim={isim} />
      
      <h4>Memolu Bileşen (sadece isim değişince çalışır):</h4>
      <MemoluCocuk isim={isim} />
    </div>
  );
}`,
  unlocked: false,
},



{
  id: "customhooks",
  icon: "🪝",
  title: "Custom Hooks",
  desc: "Kendi Hook'larını oluşturarak mantığı tekrar kullanılabilir hale getirebilirsin.",
  code: `// useLocalStorage Hook'u
function useLocalStorage(key, baslangicDeger) {
  const [deger, setDeger] = React.useState(() => {
    const kayitli = localStorage.getItem(key);
    return kayitli ? JSON.parse(kayitli) : baslangicDeger;
  });

  React.useEffect(() => {
    localStorage.setItem(key, JSON.stringify(deger));
  }, [key, deger]);

  return [deger, setDeger];
}

// Kullanımı
function App() {
  const [isim, setIsim] = useLocalStorage("isim", "Ahmet");
  return <input value={isim} onChange={(e) => setIsim(e.target.value)} />;
}`,
  unlocked: false,
},

{
  id: "forms",
  icon: "📝",
  title: "Form Yönetimi",
  desc: "Formları yönetmek, validasyon yapmak ve hata mesajlarını göstermek için kullanılır.",
  code: `function BasitForm() {
  const [form, setForm] = React.useState({ email: "", sifre: "" });
  const [hatalar, setHatalar] = React.useState({});

  const validate = () => {
    const yeniHatalar = {};
    if (!form.email.includes("@")) yeniHatalar.email = "Geçersiz email";
    if (form.sifre.length < 6) yeniHatalar.sifre = "Şifre çok kısa";
    setHatalar(yeniHatalar);
    return Object.keys(yeniHatalar).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) alert("Gönderildi!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={form.email}
        onChange={(e) => setForm({...form, email: e.target.value})}
        placeholder="Email"
      />
      {hatalar.email && <p style={{color:"red"}}>{hatalar.email}</p>}
      
      <input 
        type="password"
        value={form.sifre}
        onChange={(e) => setForm({...form, sifre: e.target.value})}
        placeholder="Şifre"
      />
      {hatalar.sifre && <p style={{color:"red"}}>{hatalar.sifre}</p>}
      
      <button type="submit">Gönder</button>
    </form>
  );
}`,
  unlocked: false,
},

{
  id: "api",
  icon: "🌐",
  title: "API İstekleri",
  desc: "Backend'den veri çekmek, göndermek, güncellemek ve silmek için kullanılır.",
  code: `function KullaniciListesi() {
  const [kullanicilar, setKullanicilar] = React.useState([]);
  const [yukleniyor, setYukleniyor] = React.useState(true);
  const [hata, setHata] = React.useState(null);

  React.useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => {
        if (!res.ok) throw new Error("API hatası");
        return res.json();
      })
      .then(data => {
        setKullanicilar(data);
        setYukleniyor(false);
      })
      .catch(err => {
        setHata(err.message);
        setYukleniyor(false);
      });
  }, []);

  if (yukleniyor) return <p>Yükleniyor...</p>;
  if (hata) return <p>Hata: {hata}</p>;

  return (
    <ul>
      {kullanicilar.map(user => (
        <li key={user.id}>{user.name} - {user.email}</li>
      ))}
    </ul>
  );
}`,
  unlocked: false,
},

    ],
  },
];

export const PREREQS: Record<string, string[]> = {
  state:   ["jsxdetay", "comp","react","propsnedir","proptypes"],
  event:   ["jsxdetay", "comp","react","propsnedir","proptypes"],
  cond:    ["jsxdetay", "comp","react","propsnedir","proptypes"],
  stateyönetimi:  ["jsxdetay", "comp","react","propsnedir","proptypes"],
  effect:  ["state", "event", "cond","stateyönetimi"],
  ref:     ["state", "event", "cond","stateyönetimi"],
  memo:    ["state", "event", "cond","stateyönetimi"],
  reducer: ["state", "event", "cond","stateyönetimi"],
  ctx:     ["effect", "ref", "memo","reducer"],
  perf:    ["effect", "ref", "memo","reducer"],
  api:    ["effect", "ref", "memo","reducer"],
  customhooks:    ["effect", "ref", "memo","reducer"],
  forms:    ["effect", "ref", "memo","reducer"],
};