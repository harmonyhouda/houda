import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Sparkles, ArrowLeft } from 'lucide-react';

const PromoPopup = () => {
    // تشغيل / إيقاف العرض: غير القيمة إلى true لتفعيل العرض على الموقع
    const isPromoEnabled = true;
    const location = useLocation();

    // إخفاء الـ Popup في صفحة الكورس الخاص
    const isVipSession = location.pathname.startsWith('/vip-session/');

    const [isVisible, setIsVisible] = useState(false);
    const [showFloatingBadge, setShowFloatingBadge] = useState(false);

    const program = {
        image: '/فك التعلق.png',
        alt: 'ورشة فك التعلّق | التحرر من ألم التعلّق',
        badge: '✨ ورشة مكثفة • 21 و22 يناير 2027',
        title: 'فك التعلّق | التحرر من ألم التعلّق',
        desc: 'هل تعبتِ من التعلّق بشخص، ومن الخوف من فقدانه، ومن العودة إلى نفس الألم رغم محاولاتكِ للتجاوز؟لقاءان عميقان مع الكوتش هدى لفهم جذور التعلّق، والعمل على جروح الطفولة واستعادة الأمان الداخلي. لأنكِ تستحقين أن تحبّي دون أن تفقدي نفسكِ. 🤍',
        link: '/program-details/فك-التعلق',
        btnText: 'اكتشفي تفاصيل الورشة'
    };

    useEffect(() => {
        if (!isPromoEnabled || isVipSession) return;

        // Show the popup after a 2-second delay
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 2000);

        return () => clearTimeout(timer);
    }, [isPromoEnabled, isVipSession]);

    if (!isPromoEnabled || isVipSession) return null;

    const handleClose = () => {
        setIsVisible(false);
        setShowFloatingBadge(true);
    };

    const handleOpen = () => {
        setIsVisible(true);
        setShowFloatingBadge(false);
    };

    return (
        <>
            {/* Main Modal */}
            {isVisible && (
                <div className="promo-overlay" onClick={handleClose}>
                    <div className="promo-container" onClick={(e) => e.stopPropagation()}>
                        {/* Close Button */}
                        <button className="promo-close-btn" onClick={handleClose} aria-label="إغلاق">
                            <X size={20} />
                        </button>

                        {/* Promo Layout */}
                        <div className="promo-layout">
                            {/* Image Section */}
                            <div className="promo-image-sec">
                                <img 
                                    src={program.image} 
                                    alt={program.alt} 
                                    className="promo-image"
                                    loading="eager" 
                                />
                            </div>

                            {/* Content Section */}
                            <div className="promo-content-sec">
                                <span className="promo-badge">{program.badge}</span>
                                <h3 className="promo-title">{program.title}</h3>
                                <p className="promo-desc" style={{ whiteSpace: 'pre-line' }}>
                                    {program.desc}
                                </p>

                                <div className="promo-actions">
                                    <button className="promo-secondary-btn" onClick={handleClose}>
                                        تصفح الموقع أولاً
                                    </button>
                                    <Link 
                                        to={program.link} 
                                        className="promo-cta-btn"
                                        onClick={handleClose}
                                    >
                                        <span>{program.btnText}</span>
                                        <ArrowLeft size={18} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Floating Badge */}
            {showFloatingBadge && !isVisible && (
                <button 
                    className="promo-floating-badge" 
                    onClick={handleOpen}
                    aria-label="عرض ورشة فك التعلّق"
                >
                    <Sparkles size={20} className="promo-badge-icon" />
                    <span className="promo-badge-text">ورشة فك التعلّق ✨</span>
                </button>
            )}
        </>
    );
};

export default PromoPopup;
