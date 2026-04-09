import React, { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isWithinInterval } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles.css';

const MONTH_THEMES = {
  0: { name: 'January', color: '#2698d6', light: '#eef7fd', query: 'snow,winter,mountain' },
  1: { name: 'February', color: '#2698d6', light: '#eef7fd', query: 'valentine,pink,blossom' },
  2: { name: 'March', color: '#2698d6', light: '#eef7fd', query: 'spring,green,clover' },
  3: { name: 'April', color: '#2698d6', light: '#eef7fd', query: 'flowers,garden,rain' },
  4: { name: 'May', color: '#2698d6', light: '#eef7fd', query: 'forest,nature,leaf' },
  5: { name: 'June', color: '#2698d6', light: '#eef7fd', query: 'ocean,beach,summer' },
  6: { name: 'July', color: '#2698d6', light: '#eef7fd', query: 'sun,sunset,flare' },
  7: { name: 'August', color: '#2698d6', light: '#eef7fd', query: 'wheat,field,harvest' },
  8: { name: 'September', color: '#2698d6', light: '#eef7fd', query: 'autumn,leaves,fall' },
  9: { name: 'October', color: '#2698d6', light: '#eef7fd', query: 'halloween,mystic,night' },
  10: { name: 'November', color: '#2698d6', light: '#eef7fd', query: 'cabin,wood,cozy' },
  11: { name: 'December', color: '#2698d6', light: '#eef7fd', query: 'christmas,pine,celebration' }
};

const HOLIDAYS = {
  '0-1': 'New Year\'s Day',
  '1-14': 'Valentine\'s Day',
  '2-17': 'St. Patrick\'s Day',
  '4-1': 'May Day',
  '9-31': 'Halloween',
  '11-25': 'Christmas'
};


const HERO_POOL = [
  '1470074126330-4613c585d564',
  '1441974231531-1e23e4fb0961',
  '1501785888041-af3ef285b470',
  '1472214103451-9374bd1c798e',
  '1506744038136-46273834b3fb'
];

const CalendarApp = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [rangeStart, setRangeStart] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [hoverDay, setHoverDay] = useState(null);
  const [imgIndex, setImgIndex] = useState(0);
  const [notes, setNotes] = useState({});
  const [imgError, setImgError] = useState(false);

  // Slideshow Effect
  useEffect(() => {
    const timer = setInterval(() => {
      setImgIndex(prev => (prev + 1) % HERO_POOL.length);
      setImgError(false); // Reset error state on change
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const monthIdx = currentDate.getMonth();

  const monthKey = format(currentDate, 'yyyy-MM');
  const theme = MONTH_THEMES[monthIdx];

  // Apply Theme Colors
  useEffect(() => {
    document.documentElement.style.setProperty('--primary', theme.color);
    document.documentElement.style.setProperty('--primary-light', theme.light);
  }, [theme]);

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = localStorage.getItem('calendar-notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    if (Object.keys(notes).length > 0) {
      localStorage.setItem('calendar-notes', JSON.stringify(notes));
    }
  }, [notes]);

  const currentMonthlyNote = notes[monthKey] || '';
  
  const rangeKey = rangeStart && rangeEnd 
    ? `${format(rangeStart, 'yyyy-MM-dd')}_${format(rangeEnd, 'yyyy-MM-dd')}`
    : null;
  
  const currentRangeNote = rangeKey ? (notes[rangeKey] || '') : '';

  const handleNotesChange = (e) => {
    const val = e.target.value;
    const key = rangeKey || monthKey;
    setNotes(prev => ({ ...prev, [key]: val }));
  };

  const handleDateClick = (day) => {
    if (!rangeStart || (rangeStart && rangeEnd)) {
      setRangeStart(day);
      setRangeEnd(null);
    } else if (day < rangeStart) {
      setRangeStart(day);
      setRangeEnd(null);
    } else {
      setRangeEnd(day);
    }
  };

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  return (
    <div className="calendar-root">
      {/* Spiral Binder Detail */}
      <div className="spiral-binder">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="spiral-eye" />
        ))}
      </div>

      {/* Hero Section */}
      <div className="hero-section">
        <motion.img 
          key={`${format(currentDate, 'MMM')}-${imgIndex}`}
          initial={{ opacity: 0, filter: 'blur(10px)', scale: 1.1 }}
          animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
          transition={{ duration: 1.2 }}
          src={imgError 
            ? `https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1470`
            : `https://images.unsplash.com/photo-${HERO_POOL[imgIndex]}?auto=format&fit=crop&q=80&w=1470`
          } 
          onError={() => setImgError(true)}
          className="hero-image" 
          alt={theme.name} 
        />
        <div className="hero-overlay">
          <div className="hero-year">{format(currentDate, 'yyyy')}</div>
          <motion.div 
            key={format(currentDate, 'MMMM')}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="hero-month"
          >
            {format(currentDate, 'MMMM')}
          </motion.div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button onClick={prevMonth} className="nav-btn" aria-label="Previous Month">
              <ChevronLeft size={20} />
            </button>
            <button onClick={nextMonth} className="nav-btn" aria-label="Next Month">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="content-area">
        {/* Notes Section */}
        <div className="notes-container">
          <div className="notes-label">
            {rangeKey ? `Notes for ${format(rangeStart, 'MMM d')} - ${format(rangeEnd, 'MMM d')}` : `Notes for ${format(currentDate, 'MMMM')}`}
          </div>
          <textarea 
            className="notes-paper"
            placeholder={rangeKey ? "Specific plans for this range..." : "General plans for the month..."}
            value={rangeKey ? currentRangeNote : currentMonthlyNote}
            onChange={handleNotesChange}
          />
          {rangeKey && (
            <button 
              className="clear-range-btn"
              onClick={() => { setRangeStart(null); setRangeEnd(null); }}
            >
              Clear Selection
            </button>
          )}
        </div>

        {/* Calendar Grid */}
        <div className="calendar-grid-container">
          <div className="grid-header">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <div key={day} className="day-name">{day}</div>
            ))}
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={format(currentDate, 'yyyy-MM')}
              initial={{ rotateX: 90, opacity: 0 }}
              animate={{ rotateX: 0, opacity: 1 }}
              exit={{ rotateX: -90, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="grid-body"
            >
              {renderDays(currentDate, rangeStart, rangeEnd, hoverDay, handleDateClick, setHoverDay)}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const renderDays = (currentDate, rangeStart, rangeEnd, hoverDay, onClick, onHover) => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  return days.map(day => {
    const isCurrentMonth = isSameMonth(day, monthStart);
    const isStart = rangeStart && isSameDay(day, rangeStart);
    const isEnd = rangeEnd && isSameDay(day, rangeEnd);
    const isRange = rangeStart && rangeEnd && isWithinInterval(day, { start: rangeStart, end: rangeEnd });
    
    // Preview range when hovering
    const isHoverRange = rangeStart && !rangeEnd && hoverDay && day > rangeStart && day <= hoverDay;

    const isToday = isSameDay(day, new Date());

    let cellClass = "day-cell";
    if (!isCurrentMonth) cellClass += " other-month";
    if (isToday) cellClass += " is-today";
    if (isStart) cellClass += " range-start";
    if (isEnd) cellClass += " range-end";
    if (isRange && !isStart && !isEnd) cellClass += " range-btw";
    if (isHoverRange) cellClass += " range-btw preview";
    if (isStart && isEnd) cellClass += " range-single";
    
    cellClass += ` weekday-${day.getDay()}`;

    const holiday = HOLIDAYS[`${day.getMonth()}-${day.getDate()}`];

    return (
      <div 
        key={day.toString()} 
        className={cellClass}
        onClick={() => isCurrentMonth && onClick(day)}
        onMouseEnter={() => isCurrentMonth && onHover(day)}
        onMouseLeave={() => onHover(null)}
        title={holiday}
      >
        {format(day, 'd')}
        {holiday && <div className="holiday-dot" />}
      </div>
    );
  });
};


export default CalendarApp;
