import type { ContentItem } from "../app/slice";
import { PricingOption } from "../constants";

interface ContentsListProps {
    contents: ContentItem[];
}

const ContentsList: React.FC<ContentsListProps> = ({ contents }) => {
    return (
        <div className="contents-grid">
            {contents.map((item) => (
                <div key={item.id} className="content-card">
                    <img src={item.imagePath} alt={item.title} />
                    <div className="content-info">
                        <div>
                            <div className="title">{item.title}</div>
                            <div className="title creator">{item.creator}</div>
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
        </div>
    );
};

export default ContentsList;
