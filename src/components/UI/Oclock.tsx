import React, { useEffect, useState } from 'react'

            const Oclock = () => {
    const [days, setDays] = useState<number>(0);
    const [hours, setHours] = useState<number>(0);
    const [minutes, setMinutes] = useState<number>(0);
    const [seconds, setSeconds] = useState<number>(0);
    useEffect(() => {
        const destination = new Date("January 30,2026").getTime();
            const interval = setInterval(() => {
                const now = new Date().getTime();
                const different = destination - now;
                const days = Math.floor(different / (1000 * 60 * 60 * 24));
                const hours = Math.floor((different % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((different % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((different % (1000 * 60)) / 1000);

                if (different < 0) {
                    clearInterval(interval);
                } else {
                    setDays(days);
                    setHours(hours);        
                    setMinutes(minutes);
                    setSeconds(seconds);
                }
            }, 1000);
            
            // return () => clearInterval(interval);
        },[])
    return (
        <div className='text-center'>
            <span>{days}:</span>
            <span>{hours}:</span>
            <span>{minutes}:</span>
            <span>{seconds}</span>
        </div>
    )
}

export default Oclock