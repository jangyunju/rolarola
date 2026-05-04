tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                'serif-brand': ['Adamina', 'serif'],
            },
        }
    },
    plugins: [
        function ({ addBase }) {
            addBase({
                /* Swiper 버튼 & 페이지네이션 스타일 */
                '.visual-swiper .swiper-button-prev, .visual-swiper .swiper-button-next': {
                    color: '#fff',
                    background: 'rgba(0,0,0,0.25)',
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    backdropFilter: 'blur(4px)',
                    transition: 'background 0.3s',
                },
                '.visual-swiper .swiper-button-prev:hover, .visual-swiper .swiper-button-next:hover': {
                    background: 'rgba(0,0,0,0.5)',
                },
                '.visual-swiper .swiper-button-prev::after, .visual-swiper .swiper-button-next::after': {
                    fontSize: '16px',
                    fontWeight: '700',
                },
                '.visual-swiper .swiper-pagination-bullet': {
                    background: '#fff',
                    opacity: '0.6',
                    width: '8px',
                    height: '8px',
                    transition: 'width 0.3s',
                },
                '.visual-swiper .swiper-pagination-bullet-active': {
                    opacity: '1',
                    width: '24px',
                    borderRadius: '4px',
                },
                /* NEW ARRIVALS Swiper 네비게이션 */
                '.new .swiper-button-prev, .new .swiper-button-next': {
                    color: '#111',
                    width: '40px',
                    height: '40px',
                    top: '50%',
                    marginTop: '-40px',
                    transition: 'opacity 0.3s',
                },
                '.new .swiper-button-prev': {
                    left: '0px',
                },
                '.new .swiper-button-next': {
                    right: '0px',
                },
                '.new .swiper-button-prev:hover, .new .swiper-button-next:hover': {
                    opacity: '0.5',
                },
                '.new .swiper-button-prev::after, .new .swiper-button-next::after': {
                    fontSize: '18px',
                    fontWeight: '300',
                },
            })
        }
    ]
}
