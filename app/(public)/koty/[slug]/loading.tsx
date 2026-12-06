export default function Loading() {
    return (
        <main className="cat-page" aria-busy="true">
            <section className="cat-profile-section">
                <div className="container">
                    <div className="cat-profile-banner">
                        <div className="cat-profile-banner__image-wrap">
                            <div className="skeleton cat-profile-banner__image" />
                        </div>

                        <div className="cat-profile-banner__content">
                            <div className="cat-profile-banner__heading">
                                <div>
                                    <div className="skeleton skeleton-cat-name" />
                                    <div className="skeleton skeleton-age" />
                                </div>
                                <div className="skeleton skeleton-status" />
                            </div>

                            <div className="cat-profile-banner__facts">
                                {[0, 1, 2].map((item) => (
                                    <div className="cat-profile-fact" key={item}>
                                        <div className="skeleton skeleton-fact-icon" />
                                        <div className="skeleton-fact-copy">
                                            <div className="skeleton skeleton-row short" />
                                            <div className="skeleton skeleton-row" />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="cat-actions cat-actions--2 cat-profile-banner__actions">
                                <div className="skeleton skeleton-button" />
                                <div className="skeleton skeleton-share" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section section--alt cat-section">
                <div className="container">
                    <div className="cat-main">
                        <div className="cat-health card-base">
                            <div className="skeleton skeleton-section-title" />
                            <div className="cat-health__grid">
                                {[0, 1, 2, 3, 4].map((item) => (
                                    <div className="cat-health__item" key={item}>
                                        <div className="skeleton skeleton-row short" />
                                        <div className="skeleton skeleton-row" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="cat-story card-base">
                            <div className="skeleton skeleton-section-title" />
                            <div className="skeleton skeleton-paragraph" />
                            <div className="skeleton skeleton-paragraph" />
                            <div className="skeleton skeleton-paragraph short" />
                        </div>

                        <div className="cat-media card-base">
                            <div className="skeleton skeleton-section-title" />
                            <div className="skeleton-media-grid">
                                <div className="skeleton skeleton-media" />
                                <div className="skeleton skeleton-media" />
                                <div className="skeleton skeleton-media" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
