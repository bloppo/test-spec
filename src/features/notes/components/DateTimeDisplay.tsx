import { useEffect, useState } from 'react';
import { formatLocalDate, formatLocalTime } from '../utils/dateTime';

export const DateTimeDisplay = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section className="date-time-display" aria-label="Current date and time">
      <div className="date-time-display__item">
        <span className="date-time-display__label">Local date</span>
        <time className="date-time-display__value" aria-label="Current local date" dateTime={now.toISOString()}>
          {formatLocalDate(now)}
        </time>
      </div>
      <div className="date-time-display__item">
        <span className="date-time-display__label">Local time</span>
        <time className="date-time-display__value" aria-label="Current local time" dateTime={now.toISOString()}>
          {formatLocalTime(now)}
        </time>
      </div>
    </section>
  );
};

