// GÖREV 1: Sayfa Yüklenme Olayı (DOMContentLoaded)
document.addEventListener('DOMContentLoaded', () => {
    
    // Sayfa yüklendiğinde alert ver
    alert("PortCity Tanıtım Sitesine Hoş Geldiniz");

    // --- GÖREV 2 & 3: Menü Etkileşimleri ---
    const menuLinks = document.querySelectorAll('.menu-link');

    menuLinks.forEach(link => {
        // GÖREV 2: Mouseover (Renk değiştir)
        link.addEventListener('mouseover', () => {
            // Eğer aktif değilse rengini değiştir (örneğin sarı)
            if (!link.classList.contains('active')) {
                link.style.color = '#f1c40f';
            }
        });

        // GÖREV 2: Mouseout (Eski haline dön)
        link.addEventListener('mouseout', () => {
            // CSS'teki varsayılan rengine dönmesi için boşaltıyoruz
            if (!link.classList.contains('active')) {
                link.style.color = ''; 
            }
        });

        // GÖREV 3: Click (Aktif class yönetimi)
        link.addEventListener('click', (e) => {
            // Tüm linklerden active class'ını kaldır
            menuLinks.forEach(item => item.classList.remove('active'));
            // Tıklanan linke active class'ını ekle
            e.target.classList.add('active');
            
            // Not: Normalde linke tıklayınca sayfa yenilenir ve JS sıfırlanır.
            // Bu ödevde "click event + classList kullanımı" istendiği için bu kod yazılmıştır.
        });
    });

    // --- GÖREV 4: Tema Değiştirme ---
    const themeBtn = document.getElementById('theme-btn');
    
    themeBtn.addEventListener('click', () => {
        // Body'ye "dark-theme" class'ını ekle/çıkar (toggle)
        document.body.classList.toggle('dark-theme');
    });


    // --- GÖREV 6: Dinamik Aktivite Listesi (Sadece services.html'de çalışır) ---
    const activityListContainer = document.getElementById('activity-list');
    
    if (activityListContainer) { // Sadece bu element varsa çalış
        const activities = [
            "Tekne Turu",
            "Dalış Deneyimi",
            "Marina Restoranları",
            "Gün Batımı Yürüyüşü"
        ];

        // Açıklamaları da bir obje gibi düşünebiliriz veya switch-case kullanabiliriz.
        // GÖREV 5 için basit bir eşleşme yapısı kuralım:
        const descriptions = {
            "Tekne Turu": "PortCity koylarını keşfedin.",
            "Dalış Deneyimi": "Su altı dünyasının gizemlerini görün.",
            "Marina Restoranları": "Eşsiz lezzetleri deniz manzarasıyla tadın.",
            "Gün Batımı Yürüyüşü": "Romantik ve huzurlu bir akşam yürüyüşü."
        };
        
        const infoBox = document.getElementById('info-box');

        // Loop ile listeyi oluşturma
        activities.forEach(activity => {
            const div = document.createElement('div');
            div.textContent = activity;
            div.classList.add('activity-item');
            
            // --- GÖREV 5: Mouseover Bilgi Kutusu ---
            div.addEventListener('mouseover', () => {
                infoBox.style.display = 'block';
                infoBox.textContent = `→ ${descriptions[activity]}`;
            });

            div.addEventListener('mouseout', () => {
                infoBox.style.display = 'none';
                infoBox.textContent = '';
            });

            activityListContainer.appendChild(div);
        });
    }

    // --- GÖREV 7: Beğeni Sayacı (Sadece index.html'de çalışır) ---
    const likeBtn = document.getElementById('like-btn');
    const likeCountSpan = document.getElementById('like-count');
    let count = 0; // Global değişken

    if (likeBtn) {
        likeBtn.addEventListener('click', () => {
            count++; // Sayacı artır
            likeCountSpan.textContent = count; // DOM güncelle
        });
    }

    // --- GÖREV 8: İletişim Formu Kontrolü (Sadece contact.html'de çalışır) ---
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Sayfanın yenilenmesini engelle

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name === "" || email === "" || message === "") {
                alert("Lütfen tüm alanları doldurunuz!");
            } else {
                alert("Mesajınız başarıyla gönderildi!");
                contactForm.reset(); // Formu temizle
            }
        });
    }

    // --- GÖREV 9: Görsel Etkileşimi (Sadece index.html'de çalışır) ---
    const interactiveImg = document.getElementById('interactive-img');

    if (interactiveImg) {
        interactiveImg.addEventListener('click', () => {
            // "zoomed" class'ını toggle et (varsa siler, yoksa ekler)
            interactiveImg.classList.toggle('zoomed');
        });
    }

});