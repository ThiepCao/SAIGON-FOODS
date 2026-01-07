import React from 'react';
import { MapPin, Clock, DollarSign, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import '../index.css';

const FoodCard = ({ item, onClick }) => {
  const { t } = useTranslation();

  // Determine badge color based on category
  const getCategoryColor = (cat) => {
    const colors = {
      'Ăn Vặt': '#f97316', // Orange
      'Món Hàn': '#ef4444', // Red
      'Món Nhật': '#ec4899', // Pink
      'Cafe': '#8b5cf6', // Violet
      'Món Việt': '#10b981', // Emerald
      'Món Âu': '#3b82f6', // Blue
      'Chè': '#eab308', // Yellow
    };
    return colors[cat] || '#6b7280'; // Default gray
  };

  return (
    <div
      className="glass-panel food-card animate-fade-in"
      onClick={onClick}
      style={{
        padding: '1.5rem',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        height: '100%'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span
          style={{
            fontSize: '0.75rem',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: getCategoryColor(item.category),
            backgroundColor: `${getCategoryColor(item.category)}20`,
            padding: '0.25rem 0.75rem',
            borderRadius: '999px'
          }}
        >
          {t(`categories.${item.category}`, item.category)}
        </span>
        <span style={{ fontSize: '0.875rem', color: '#9ca3af', display: 'flex', alignItems: 'center', gap: '4px' }}>
          Q{item.district}
        </span>
      </div>

      <h3 style={{ fontSize: '1.25rem', fontWeight: '700', lineHeight: '1.4' }}>
        {item.name}
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: 'auto' }}>
        {item.price && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4b5563', fontSize: '0.9rem' }}>
            <DollarSign size={16} />
            <span>{item.price}</span>
          </div>
        )}

        {item.address && (
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: '#6b7280', fontSize: '0.85rem' }}>
            <MapPin size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span style={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
              {item.address}
            </span>
          </div>
        )}
      </div>

      {item.review && (
        <div style={{
          marginTop: '0.75rem',
          paddingTop: '0.75rem',
          borderTop: '1px solid var(--glass-border)',
          fontSize: '0.85rem',
          color: '#4b5563',
          fontStyle: 'italic'
        }}>
          "{item.review.length > 80 ? item.review.substring(0, 80) + '...' : item.review}"
        </div>
      )}
    </div>
  );
};

export default FoodCard;
