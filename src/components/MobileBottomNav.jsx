import { Link, useLocation } from 'react-router-dom';
import { Home, LayoutGrid, Sparkles, User } from 'lucide-react';
import { useLenis } from 'lenis/react';
import './MobileBottomNav.css';

const MobileBottomNav = () => {
    const location = useLocation();
    const lenis = useLenis();
    const { pathname } = location;

    // Hide on private course routes
    if (pathname.startsWith('/vip-session')) {
        return null;
    }

    const handleHomeClick = (e) => {
        if (pathname === '/') {
            e.preventDefault();
            if (lenis) {
                lenis.scrollTo(0, { immediate: false });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    };

    const navItems = [
        {
            to: '/',
            label: 'الرئيسية',
            icon: Home,
            isActive: pathname === '/',
            onClick: handleHomeClick,
        },
        {
            to: '/services',
            label: 'الخدمات',
            icon: LayoutGrid,
            isActive: pathname === '/services' || pathname.startsWith('/program-details'),
        },
        {
            to: '/meditations',
            label: 'تأملات',
            icon: Sparkles,
            isActive: pathname === '/meditations' || pathname.startsWith('/meditations/'),
        },
        {
            to: '/about',
            label: 'من أنا',
            icon: User,
            isActive: pathname === '/about',
        },
    ];

    return (
        <nav className="mobile-bottom-nav" aria-label="التنقل السريع">
            <div className="mobile-bottom-nav-inner">
                {navItems.map((item) => {
                    const IconComponent = item.icon;
                    return (
                        <Link
                            key={item.to}
                            to={item.to}
                            onClick={item.onClick}
                            className={`mobile-bottom-nav-item ${item.isActive ? 'active' : ''}`}
                        >
                            <span className="mobile-bottom-nav-icon">
                                <IconComponent size={21} strokeWidth={item.isActive ? 2.2 : 1.75} />
                            </span>
                            <span className="mobile-bottom-nav-label">{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};

export default MobileBottomNav;
