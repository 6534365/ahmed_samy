      // تبديل الوضع الليلي/النهاري
        function toggleTheme() {
            const body = document.body;
            const currentTheme = body.getAttribute('data-theme');
            const themeToggle = document.querySelector('.theme-toggle');
            
            if (currentTheme === 'light') {
                body.setAttribute('data-theme', 'dark');
                themeToggle.innerHTML = '<i class="fas fa-sun"></i><span>الوضع النهاري</span>';
            } else {
                body.setAttribute('data-theme', 'light');
                themeToggle.innerHTML = '<i class="fas fa-moon"></i><span>الوضع الليلي</span>';
            }
        }

        // تشغيل الفيديوهات عند التمرير عليها
        document.addEventListener('DOMContentLoaded', function() {
            const videos = document.querySelectorAll('video');
            
            videos.forEach(video => {
                video.addEventListener('mouseenter', function() {
                    this.play();
                });
                
                video.addEventListener('mouseleave', function() {
                    this.pause();
                    this.currentTime = 0;
                });
                
                // للهواتف المحمولة
                video.addEventListener('click', function() {
                    if (this.paused) {
                        this.play();
                    } else {
                        this.pause();
                    }
                });
            });
        });

        // فتح الفيديو بحجم أكبر
        function openVideo(element) {
            const video = element.querySelector('video');
            const videoSrc = video.querySelector('source').src;
            
            // إنشاء نافذة منبثقة للفيديو
            const modal = document.createElement('div');
            modal.style.position = 'fixed';
            modal.style.top = '0';
            modal.style.left = '0';
            modal.style.width = '100%';
            modal.style.height = '100%';
            modal.style.backgroundColor = 'rgba(0,0,0,0.9)';
            modal.style.zIndex = '10000';
            modal.style.display = 'flex';
            modal.style.alignItems = 'center';
            modal.style.justifyContent = 'center';
            modal.style.cursor = 'pointer';
            
            const videoElement = document.createElement('video');
            videoElement.src = videoSrc;
            videoElement.controls = true;
            videoElement.autoplay = true;
            videoElement.style.maxWidth = '90%';
            videoElement.style.maxHeight = '90%';
            videoElement.style.aspectRatio = '9/16';
            
            modal.appendChild(videoElement);
            
            modal.onclick = function() {
                document.body.removeChild(modal);
            };
            
            document.body.appendChild(modal);
        }

        // إرسال رسالة عبر الواتساب
        function sendMessage(event) {
            event.preventDefault();
            
            const form = event.target;
            const name = form.querySelector('input[placeholder="الاسم"]').value;
            const email = form.querySelector('input[placeholder="البريد الإلكتروني"]').value;
            const subject = form.querySelector('input[placeholder="الموضوع"]').value;
            const message = form.querySelector('textarea').value;
            
            const whatsappMessage = `الاسم: ${name}%0aالبريد: ${email}%0aالموضوع: ${subject}%0aالرسالة: ${message}`;
            const whatsappUrl = `https://wa.me/201027698269?text=${whatsappMessage}`;
            
            window.open(whatsappUrl, '_blank');
        }

        // زر العودة للأعلى
        window.addEventListener('scroll', function() {
            const backToTop = document.querySelector('.back-to-top');
            if (window.scrollY > 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        });

        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // تفعيل التمرير السلس للروابط
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });