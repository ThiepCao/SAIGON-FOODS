import React, { useState, useMemo, useEffect } from 'react';
import { Search, MapPin, X, Shuffle, Utensils, DollarSign, Clock, Star } from 'lucide-react';
import { useTranslation, Trans } from 'react-i18next';
import FoodCard from './components/FoodCard';
import FilterBar from './components/FilterBar';
import LanguageSwitcher from './components/LanguageSwitcher';
import foodData from './data/food_locations.json';
import './index.css';

function App() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null); // For Modal
  const [isRandomizing, setIsRandomizing] = useState(false);

  // Extract unique categories and districts
  const categories = useMemo(() => {
    const cats = new Set(foodData.map(item => item.category).filter(Boolean));
    return Array.from(cats).sort();
  }, []);

  const districts = useMemo(() => {
    // Sort districts numerically if possible
    const dists = new Set(foodData.map(item => item.district).filter(Boolean));
    return Array.from(dists).sort((a, b) => {
      const numA = parseInt(a);
      const numB = parseInt(b);
      if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
      return a.localeCompare(b);
    });
  }, []);

  // Filter Logic
  const filteredData = useMemo(() => {
    return foodData.filter(item => {
      const matchesSearch = (item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.address?.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesDistrict = selectedDistrict === 'All' || item.district === selectedDistrict;

      return matchesSearch && matchesCategory && matchesDistrict;
    });
  }, [searchTerm, selectedCategory, selectedDistrict]);

  // Handle Random Pick
  const handleRandomPick = () => {
    setIsRandomizing(true);
    let count = 0;
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * filteredData.length);
      setSelectedItem(filteredData[randomIndex]);
      count++;
      if (count > 10) {
        clearInterval(interval);
        setIsRandomizing(false);
      }
    }, 100);
  };

  return (
    <div className="container">
      {/* Header */}
      <header style={{
        marginBottom: '3rem',
        textAlign: 'center',
        paddingTop: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative'
      }}>
        <div style={{ position: 'absolute', top: '1rem', right: 0 }}>
          <LanguageSwitcher />
        </div>

        <h1 style={{
          fontSize: '3rem',
          fontWeight: '800',
          background: 'linear-gradient(to right, #ff6b6b, #4ecdc4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '1rem',
          lineHeight: 1.2
        }}>
          {t('app.title')}
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#4b5563', maxWidth: '600px' }}>
          {t('app.subtitle')}
        </p>
      </header>

      {/* Search & Actions */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <div className="glass-panel" style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          padding: '0.75rem 1rem',
          gap: '0.75rem'
        }}>
          <Search color="#9ca3af" size={20} />
          <input
            type="text"
            placeholder={t('app.search_placeholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              border: 'none',
              background: 'transparent',
              outline: 'none',
              width: '100%',
              fontSize: '1rem',
              color: 'var(--text-color)'
            }}
          />
        </div>

        <button
          onClick={handleRandomPick}
          disabled={filteredData.length === 0}
          className="glass-panel"
          style={{
            padding: '0 1.5rem',
            fontWeight: '600',
            color: 'white',
            background: 'linear-gradient(135deg, #ff6b6b, #ff8e53)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'transform 0.1s',
            whiteSpace: 'nowrap'
          }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <Shuffle size={20} />
          <span>{t('app.surprise_me')}</span>
        </button>
      </div>

      {/* Filters */}
      <FilterBar
        categories={categories}
        districts={districts}
        itemCount={filteredData.length}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedDistrict={selectedDistrict}
        setSelectedDistrict={setSelectedDistrict}
      />

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.5rem',
        paddingBottom: '4rem'
      }}>
        {filteredData.map((item, index) => (
          <FoodCard
            key={index}
            item={item}
            onClick={() => setSelectedItem(item)}
          />
        ))}
        {filteredData.length === 0 && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem', color: '#6b7280' }}>
            <Utensils size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <p>{t('app.no_locations_found')}</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedItem && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50,
          padding: '1rem'
        }} onClick={() => !isRandomizing && setSelectedItem(null)}>
          <div
            className="glass-panel animate-fade-in"
            style={{
              width: '100%',
              maxWidth: '600px',
              maxHeight: '90vh',
              overflowY: 'auto',
              background: 'var(--bg-color)', // Solid bg for readability
              position: 'relative'
            }}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.5rem', background: 'transparent' }}
            >
              <X size={24} />
            </button>

            <div style={{ padding: '2rem' }}>
              <span
                style={{
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  color: 'var(--primary-color)',
                  backgroundColor: '#ffe5e5',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '999px',
                  display: 'inline-block',
                  marginBottom: '1rem'
                }}
              >
                {t(`categories.${selectedItem.category}`, selectedItem.category)}
              </span>
              <h2 style={{ fontSize: '2rem', fontWeight: '800', lineHeight: 1.2, marginBottom: '1.5rem' }}>
                {selectedItem.name}
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {selectedItem.address && (
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <MapPin className="text-gray-400" />
                    <div>
                      <p style={{ fontWeight: 500 }}>{t('app.address')}</p>
                      <p style={{ color: '#4b5563' }}>{selectedItem.address}, Quận {selectedItem.district}</p>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedItem.name + ' ' + selectedItem.address)}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: 'inline-block',
                          marginTop: '0.5rem',
                          color: 'var(--primary-color)',
                          textDecoration: 'underline',
                          fontSize: '0.9rem'
                        }}
                      >
                        {t('app.open_in_maps')}
                      </a>
                    </div>
                  </div>
                )}

                {selectedItem.price && (
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <DollarSign className="text-gray-400" />
                    <div>
                      <p style={{ fontWeight: 500 }}>{t('app.price')}</p>
                      <p style={{ color: '#4b5563' }}>{selectedItem.price}</p>
                    </div>
                  </div>
                )}
                {selectedItem.time && (
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <Clock className="text-gray-400" />
                    <div>
                      <p style={{ fontWeight: 500 }}>{t('app.time')}</p>
                      <p style={{ color: '#4b5563' }}>{selectedItem.time}</p>
                    </div>
                  </div>
                )}

                {selectedItem.review && (
                  <div style={{ marginTop: '1rem', padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <Star fill="#fbbf24" stroke="#fbbf24" size={18} />
                      <span style={{ fontWeight: 600 }}>{t('app.review')}</span>
                    </div>
                    <p style={{ fontStyle: 'italic', lineHeight: 1.6, color: '#374151' }}>
                      "{selectedItem.review}"
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
