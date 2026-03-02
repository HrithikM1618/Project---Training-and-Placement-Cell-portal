import { motion } from 'framer-motion';

const Card = ({
    children,
    className = '',
    hover = true,
    gradient = false,
    ...props
}) => {
    const baseStyles = 'glass rounded-xl p-6 border border-white/10';
    const hoverStyles = hover ? 'card-hover cursor-pointer' : '';
    const gradientStyles = gradient ? 'gradient-border' : '';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`${baseStyles} ${hoverStyles} ${gradientStyles} ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
