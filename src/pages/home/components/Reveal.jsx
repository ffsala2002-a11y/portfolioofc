import { useEffect, useRef } from 'react';
import './Reveal.css'


function Reavel({ children }) {
    const elementRef = useRef(null);


    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                } else {
                    entry.target.classList.remove('active');
                }
            },
            {
                threshold: 0.2
            }
        );


        const element = elementRef.current;


        if (element) {
            observer.observe(element);
        }


        return () => observer.disconnect();
    }, []);


    return (
        <div ref={elementRef} className="reveal">
            {children}
        </div>
    );
}


export default Reavel;

