import { useState, useEffect, useRef, useCallback } from "react";
import { PricingOption } from "../constants";
import useContentFilter from "../hooks/useContentFilter";
import { Skeleton } from "@mui/material";

const PAGE_SIZE = 10;
const LOAD_DELAY = 800;

const ContentsList = () => {
    const [contents] = useContentFilter();
    const [visibleContents, setVisibleContents] = useState<any[]>([]);
    const [page, setPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const loaderRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (contents && contents.length > 0) {
            setVisibleContents(contents.slice(0, PAGE_SIZE));
            setPage(1);
        } else {
            setVisibleContents([]);
            setPage(1);
        }
    }, [contents]);

    const loadMore = useCallback(() => {
        if (isLoading) return;
        setIsLoading(true);

        setTimeout(() => {
            const nextPage = page + 1;
            const nextItems = contents.slice(0, nextPage * PAGE_SIZE);
            setVisibleContents(nextItems);
            setPage(nextPage);
            setIsLoading(false);
        }, LOAD_DELAY);
    }, [page, contents, isLoading]);

    const handleObserver = useCallback(
        (entries: IntersectionObserverEntry[]) => {
            const target = entries[0];
            if (
                target.isIntersecting &&
                contents.length > visibleContents.length
            ) {
                loadMore();
            }
        },
        [loadMore, contents, visibleContents]
    );

    useEffect(() => {
        const observer = new IntersectionObserver(handleObserver, {
            root: null,
            rootMargin: "200px",
            threshold: 0,
        });

        if (loaderRef.current) observer.observe(loaderRef.current);
        return () => observer.disconnect();
    }, [handleObserver]);

    if (!contents || contents.length < 1) return null;

    return (
        <>
            <div className="contents-grid">
                {visibleContents.map((item) => (
                    <div key={item.id} className="content-card">
                        <img src={item.imagePath} alt={item.title} />
                        <div className="content-info">
                            <div>
                                <div className="title">{item.title}</div>
                                <div className="title creator">
                                    {item.creator}
                                </div>
                            </div>
                            <p className="price">
                                {item.pricingOption === PricingOption.PAID
                                    ? `$${item.price}`
                                    : item.pricingOption === PricingOption.FREE
                                    ? "Free"
                                    : "View Only"}
                            </p>
                        </div>
                    </div>
                ))}

                {isLoading &&
                    Array.from({ length: 4 }).map((_, i) => (
                        <div key={`skeleton-${i}`} className="content-card">
                            <Skeleton
                                variant="rounded"
                                width="100%"
                                height="100%"
                            />
                            <div className="info-skeleton">
                                <div className="line shimmer" />
                                <div className="line short shimmer" />
                            </div>
                        </div>
                    ))}
            </div>

            <div ref={loaderRef} style={{ height: "1px" }} />
        </>
    );
};

export default ContentsList;
