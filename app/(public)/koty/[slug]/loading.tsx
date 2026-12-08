export default function Loading() {
    return (
        <main className="cat-page" aria-busy="true" aria-label="Wczytywanie profilu kota">
            <section className="cat-profile-section" aria-hidden="true">
                <div className="container">
                    <div className="cat-profile-banner">
                        <div className="cat-profile-banner__image-wrap">
                            <div className="cat-profile-loading-block cat-profile-banner__image" />
                        </div>

                        <div className="cat-profile-banner__content">
                            <div className="cat-profile-banner__heading">
                                <div>
                                    <div className="cat-profile-loading-block cat-profile-loading-name" />
                                    <div className="cat-profile-loading-block cat-profile-loading-line" />
                                </div>
                                <div className="cat-profile-loading-block cat-profile-loading-badge" />
                            </div>

                            <div className="cat-actions cat-actions--2 cat-profile-banner__actions">
                                <div className="cat-profile-loading-block cat-profile-loading-button" />
                                <div className="cat-profile-loading-block cat-profile-loading-share" />
                            </div>

                            <div className="cat-profile-banner__facts">
                                {[0, 1, 2].map((item) => (
                                    <div className="cat-profile-fact cat-profile-loading-fact" key={item}>
                                        <div className="cat-profile-loading-block cat-profile-loading-line" />
                                    </div>
                                ))}
                            </div>

                            <div className="cat-profile-loading-block cat-profile-loading-badge" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="section section--alt cat-section" aria-hidden="true">
                <div className="container">
                    <div className="cat-main">
                        <div className="cat-health card-base">
                            <div className="cat-profile-loading-block cat-profile-loading-title" />
                            <div className="cat-health__grid">
                                {[0, 1, 2, 3, 4].map((item) => (
                                    <div className="cat-health__item cat-profile-loading-fact" key={item}>
                                        <div className="cat-profile-loading-block cat-profile-loading-line" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="cat-story card-base">
                            <div className="cat-profile-loading-block cat-profile-loading-title" />
                            <div className="cat-profile-loading-block cat-profile-loading-copy" />
                            <div className="cat-profile-loading-block cat-profile-loading-copy" />
                        </div>

                        <div className="cat-media card-base">
                            <div className="cat-profile-loading-block cat-profile-loading-title" />
                            <div className="cat-media__grid cat-media__grid--loading">
                                {[0, 1, 2].map((item) => <div className="cat-media__item" key={item} />)}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
