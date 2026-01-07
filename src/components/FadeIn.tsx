
'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface FadeInProps {
    children: React.ReactNode;
    delay?: number;
    direction?: 'up' | 'down' | 'left' | 'right';
    fullWidth?: boolean;
    className?: string;
}

const FadeIn = ({ children, delay = 0, direction = 'up', fullWidth = false, className = '' }: FadeInProps) => {
    const getDirectionOffset = () => {
        switch (direction) {
            case 'up': return { y: 40, x: 0 };
            case 'down': return { y: -40, x: 0 };
            case 'left': return { x: 40, y: 0 };
            case 'right': return { x: -40, y: 0 };
            default: return { y: 0, x: 0 };
        }
    };

    const initial = { opacity: 0, ...getDirectionOffset() };

    return (
        <div style={{ width: fullWidth ? '100%' : 'auto', position: 'relative' }} className={className}>
            <motion.div
                initial={initial}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                    duration: 0.8,
                    delay: delay,
                    ease: [0.21, 0.47, 0.32, 0.98] // Custom easing for premium feel
                }}
            >
                {children}
            </motion.div>
        </div>
    );
};

export default FadeIn;
