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
                    description: 'Spring Boot와 JPA를 활용한 RESTful API 서버 및 결제 시스템',
                    tags: ['Java', 'Spring Boot', 'MySQL', 'JPA'],
                    link: '#',
                    color: '#667eea',
                    emoji: '🖥️',
                    hovered: false
                },
                {
                    title: 'Task 관리 앱',
                    description: 'Spring WebSocket 기반 실시간 백엔드 시스템 및 데이터베이스 설계',
                    tags: ['Java', 'Spring Boot', 'SQL', 'WebSocket'],
                    link: '#',
                    color: '#f093fb',
                    emoji: '⚙️',
                    hovered: false
                },
                {
                    title: '날씨 정보 대시보드',
                    description: '외부 API 연동 및 SQL 기반 데이터 처리 백엔드 시스템',
                    tags: ['Java', 'SQL', 'REST API', 'Spring'],
                    link: '#',
                    color: '#4facfe',
                    emoji: '☁️',
                    hovered: false
                },
                {
                    title: '포트폴리오 웹사이트',
                    description: 'Java 서버 배포 및 인프라 구축 프로젝트',
                    tags: ['Java', 'Spring Boot', 'SQL', 'Tomcat'],
                    link: '#',
                    color: '#43e97b',
                    emoji: '🚀',
                    hovered: false
                },
                {
                    title: '음악 플레이어',
                    description: 'Java 기반 스트리밍 서버 및 미디어 처리 백엔드',
                    tags: ['Java', 'SQL', 'Spring Boot', 'REST API'],
                    link: '#',
                    color: '#fa709a',
                    emoji: '🔌',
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

