import React from 'react';
import { motion } from 'framer-motion';

// ✅ رابط Bunny بنفس إعدادات الموقع
const BUNNY_IFRAME_SRC = "https://player.mediadelivery.net/embed/707960/585a4b3d-5d28-4bb3-bd89-e623dce1d145?autoplay=false&loop=false&muted=false&preload=true&responsive=true";

const FreeCourseVideo = () => {
    return (
        <motion.section
            className="fcp-video-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
        >
            <div className="fcp-video-wrapper">
                <div className="fcp-iframe-container">
                    <iframe
                        src={BUNNY_IFRAME_SRC}
                        title="ورشة مجانية - حرر طفلك الداخلي"
                        className="fcp-video-iframe"
                        loading="lazy"
                        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen;"
                        allowFullScreen={true}
                    ></iframe>
                </div>
            </div>
        </motion.section>
    );
};

export default FreeCourseVideo;

