import { useRef, useEffect } from 'react';

const InfiniteScroll = ({ onIntersect, hasMore, loading }) => {
  const sentinelRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          onIntersect();
        }
      },
      { threshold: 0.1 }
    );

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }

    return () => observer.disconnect();
  }, [onIntersect, hasMore, loading]);

  return <div ref={sentinelRef} className="scroll-sentinel" />;
};

export default InfiniteScroll;
