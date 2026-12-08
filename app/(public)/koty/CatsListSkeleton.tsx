import { CatCardSkeleton } from "@/app/components/koty/CatCard";

const filterGroups = [
    { name: "status", options: 4 },
    { name: "gender", options: 2 },
    { name: "age", options: 4 },
];

export default function CatsListSkeleton() {
    return (
        <div className="public-cats public-cats--loading" role="status" aria-label="Wczytywanie listy kotów">
            <div className="public-cats__toolbar" aria-hidden="true">
                <div className="public-cats__search">
                    <span className="cat-list-placeholder cat-list-placeholder--icon" />
                    <span className="cat-list-placeholder cat-list-placeholder--search" />
                </div>
                <div className="public-cats__mobile-filter-button">
                    <span className="cat-list-placeholder cat-list-placeholder--icon" />
                    <span className="cat-list-placeholder cat-list-placeholder--summary" />
                </div>
            </div>
            <div className="public-cats__desktop-filters" aria-hidden="true">
                <span className="cat-list-placeholder cat-list-placeholder--heading" />
                {filterGroups.map(({ name, options }) => (
                    <div className={`public-cats__filter-group public-cats__filter-group--${name}`} key={name}>
                        <div className="cat-list-placeholder--label">
                            <span className="cat-list-placeholder" />
                        </div>
                        <div className="public-cats__filters">
                            {Array.from({ length: options }, (_, index) => (
                                <span className="public-cats__filter" key={index} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <div className="public-cats__results" aria-hidden="true">
                <div className="public-cats__summary">
                    <span className="cat-list-placeholder cat-list-placeholder--summary" />
                </div>
                <div className="public-cats__grid">
                    {Array.from({ length: 3 }, (_, index) => <CatCardSkeleton key={index} />)}
                </div>
            </div>
        </div>
    );
}
