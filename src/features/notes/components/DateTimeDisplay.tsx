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
    <section className="date-time-display" aria-label="Current date and time" data-testid="date-time-display">
      <div className="date-time-display__grid">
        <div className="date-time-display__item date-time-display__item--date">
          <span className="date-time-display__label">Date</span>
          <time
            className="date-time-display__value"
            aria-label="Current local date"
            dateTime={now.toISOString()}
            data-testid="local-date-time"
          >
            {formatLocalDate(now)}
          </time>
        </div>
        <div className="date-time-display__item date-time-display__item--time">
          <span className="date-time-display__label">Time</span>
          <time
            className="date-time-display__value"
            aria-label="Current local time"
            dateTime={now.toISOString()}
            data-testid="local-time-time"
          >
            {formatLocalTime(now)}
          </time>
        </div>
      </div>
    </section>
  );
};

