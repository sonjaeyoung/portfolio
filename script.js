const { createApp } = Vue;

createApp({
    data() {
        return {
            isScrolled: false,
            menuOpen: false,
            isSubmitting: false,
            form: {
                name: '',
                email: '',
                message: ''
            },
            projects: [
                {
                    title: 'E-Commerce 플랫폼',
                    description: 'Vue3와 Node.js를 활용한 모던한 전자상거래 플랫폼',
                    tags: ['Vue3', 'Node.js', 'Express', 'MongoDB'],
                    link: '#',
                    color: '#667eea',
                    emoji: '🛒',
                    hovered: false
                },
                {
                    title: 'Task 관리 앱',
                    description: '실시간 협업을 위한 태스크 관리 애플리케이션',
                    tags: ['Vue3', 'Firebase', 'Real-time'],
                    link: '#',
                    color: '#f093fb',
                    emoji: '📋',
                    hovered: false
                },
                {
                    title: '날씨 정보 대시보드',
                    description: '실시간 날씨 정보와 통계를 제공하는 대시보드',
                    tags: ['Vue3', 'API', 'Chart.js'],
                    link: '#',
                    color: '#4facfe',
                    emoji: '🌤️',
                    hovered: false
                },
                {
                    title: '포트폴리오 웹사이트',
                    description: '개인 포트폴리오를 위한 반응형 웹사이트',
                    tags: ['Vue3', 'HTML', 'CSS', 'Responsive'],
                    link: '#',
                    color: '#43e97b',
                    emoji: '💼',
                    hovered: false
                },
                {
                    title: '음악 플레이어',
                    description: '모던한 UI의 웹 기반 음악 플레이어',
                    tags: ['Vue3', 'Web Audio API', 'UI/UX'],
                    link: '#',
                    color: '#fa709a',
                    emoji: '🎵',
                    hovered: false
                }
            ]
        };
    },
    mounted() {
        window.addEventListener('scroll', this.handleScroll);
    },
    beforeUnmount() {
        window.removeEventListener('scroll', this.handleScroll);
    },
    methods: {
        handleScroll() {
            this.isScrolled = window.scrollY > 50;
        },
        toggleMenu() {
            this.menuOpen = !this.menuOpen;
        },
        scrollToSection(sectionId) {
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                this.menuOpen = false;
            }
        },
        async handleSubmit() {
            this.isSubmitting = true;
            // 실제 구현 시 여기에 API 호출 로직을 추가하세요
            await new Promise(resolve => setTimeout(resolve, 1500));
            alert('메시지가 성공적으로 전송되었습니다!');
            this.form = { name: '', email: '', message: '' };
            this.isSubmitting = false;
        }
    }
}).mount('#app');

