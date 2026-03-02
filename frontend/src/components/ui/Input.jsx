import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const Input = forwardRef(
    (
        {
            label,
            error,
            icon: Icon,
            className = '',
            containerClassName = '',
            ...props
        },
        ref
    ) => {
        return (
            <div className={`space-y-2 ${containerClassName}`}>
                {label && (
                    <label className="block text-sm font-medium text-gray-300">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {Icon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <Icon className="w-5 h-5" />
                        </div>
                    )}
                    <motion.input
                        ref={ref}
                        whileFocus={{ scale: 1.01 }}
                        className={`
              w-full px-4 py-3 ${Icon ? 'pl-11' : ''}
              glass text-white placeholder-gray-400
              rounded-lg border border-white/10
              focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20
              transition-all duration-300
              disabled:opacity-50 disabled:cursor-not-allowed
              ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}
              ${className}
            `}
                        {...props}
                    />
                </div>
                {error && (
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-sm text-red-400"
                    >
                        {error}
                    </motion.p>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

export default Input;
