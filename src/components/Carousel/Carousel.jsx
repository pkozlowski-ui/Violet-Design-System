import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import '../../styles/violet-global.css';
import './Carousel.css';

/**
 * Violet Design System Carousel
 * 
 * Carousels contain a collection of items that can be scrolled horizontally.
 */
export const Carousel = ({
    items,
    variant = 'multi-browse',
    itemWidth = 200,
    itemHeight = 250,
    gap = 16,
    className = '',
    ...props
}) => {
    const scrollContainerRef = useRef(null);

    const getVariantClass = () => {
        switch (variant) {
            case 'hero':
                return 'violet-carousel--hero';
            case 'full-screen':
                return 'violet-carousel--full-screen';
            case 'multi-browse':
            default:
                return 'violet-carousel--multi-browse';
        }
    };

    return (
        <div
            className={`violet-carousel ${getVariantClass()} ${className}`}
            {...props}
        >
            <div
                ref={scrollContainerRef}
                className="violet-carousel__container"
                style={{ gap: `${gap}px` }}
            >
                {items.map((item, index) => (
                    <div
                        key={index}
                        className="violet-carousel__item"
                        style={{
                            width: variant === 'full-screen' ? '100%' : `${itemWidth}px`,
                            height: variant === 'full-screen' ? '100%' : `${itemHeight}px`,
                        }}
                    >
                        {/* Image or Content */}
                        {item.image && (
                            <img
                                src={item.image}
                                alt={item.title || `Carousel item ${index + 1}`}
                                className="violet-carousel__image"
                            />
                        )}

                        {/* Overlay/Content if needed */}
                        {(item.title || item.description) && (
                            <div className="violet-carousel__overlay">
                                {item.title && <h3 className="violet-carousel__title">{item.title}</h3>}
                                {item.description && <p className="violet-carousel__description">{item.description}</p>}
                            </div>
                        )}

                        {/* Custom content fallback */}
                        {!item.image && item.content}
                    </div>
                ))}
            </div>
        </div>
    );
};

Carousel.propTypes = {
    /** Array of items to display. Each item can have image, title, description, or content. */
    items: PropTypes.arrayOf(
        PropTypes.shape({
            image: PropTypes.string,
            title: PropTypes.string,
            description: PropTypes.string,
            content: PropTypes.node,
        })
    ).isRequired,
    /** Carousel variant */
    variant: PropTypes.oneOf(['multi-browse', 'hero', 'full-screen']),
    /** Width of each item in px (not used for full-screen) */
    itemWidth: PropTypes.number,
    /** Height of each item in px */
    itemHeight: PropTypes.number,
    /** Gap between items in px */
    gap: PropTypes.number,
    /** Additional CSS classes */
    className: PropTypes.string,
};

Carousel.defaultProps = {
    variant: 'multi-browse',
    itemWidth: 280,
    itemHeight: 350,
    gap: 16,
    className: '',
};
