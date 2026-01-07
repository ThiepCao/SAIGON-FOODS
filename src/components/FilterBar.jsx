import React from 'react';
import { useTranslation, Trans } from 'react-i18next';

const FilterBar = ({
    categories,
    districts,
    itemCount,
    selectedCategory,
    setSelectedCategory,
    selectedDistrict,
    setSelectedDistrict
}) => {
    const { t } = useTranslation();

    return (
        <div className="glass-panel" style={{ padding: '1rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Categories */}
            <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.5rem', scrollbarWidth: 'thin' }}>
                <button
                    onClick={() => setSelectedCategory('All')}
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '0.75rem',
                        backgroundColor: selectedCategory === 'All' ? 'var(--primary-color)' : 'transparent',
                        color: selectedCategory === 'All' ? 'white' : 'var(--text-color)',
                        border: selectedCategory === 'All' ? 'none' : '1px solid var(--glass-border)',
                        fontWeight: '500',
                        whiteSpace: 'nowrap',
                        transition: 'all 0.2s'
                    }}
                >
                    {t('filters.category_all')}
                </button>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '0.75rem',
                            backgroundColor: selectedCategory === cat ? 'var(--primary-color)' : 'transparent',
                            color: selectedCategory === cat ? 'white' : 'var(--text-color)',
                            border: selectedCategory === cat ? 'none' : '1px solid var(--glass-border)',
                            fontWeight: '500',
                            whiteSpace: 'nowrap',
                            transition: 'all 0.2s'
                        }}
                    >
                        {t(`categories.${cat}`, cat)}
                    </button>
                ))}
            </div>

            {/* Districts & Count */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: '600', marginRight: '0.5rem' }}>{t('filters.district')}:</span>
                    <select
                        value={selectedDistrict}
                        onChange={(e) => setSelectedDistrict(e.target.value)}
                        style={{
                            padding: '0.5rem 2rem 0.5rem 1rem',
                            borderRadius: '0.5rem',
                            border: '1px solid var(--glass-border)',
                            backgroundColor: 'rgba(255,255,255,0.5)',
                            fontFamily: 'inherit',
                            cursor: 'pointer'
                        }}
                    >
                        <option value="All">{t('filters.district_all')}</option>
                        {districts.map(d => (
                            <option key={d} value={d}>{t('filters.district')} {d}</option>
                        ))}
                    </select>
                </div>

                <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>
                    <Trans i18nKey="app.found_locations" count={itemCount}>
                        Found <strong>{{ itemCount }}</strong> locations
                    </Trans>
                </div>
            </div>
        </div>
    );
};

export default FilterBar;
