// src/pages/Home.jsx
import React from "react";
import CommunityShowcase from "../component/CommunityShowcase";
import FeaturesHighlight from "../component/FeaturesHighlight";
import TrendingProjects from "../component/TrendingProjects";
import Hero from "../component/Hero";
import GoodFirstIssuesSpotlight from "../component/GoodFirstIssuesSpotlight";
import ExploreByTechStack from "../component/ExploreByTechStack";
import ContributionStats from "../component/ContributionStats";
import GetStartedCTA from "../component/GetStartedCTA";
import MaintainerCTA from "../component/MaintainerCTA";
import NewsletterFooter from "../component/NewsletterFooter";

const Home = () => {
    return (
        <div>

            <Hero />
            <FeaturesHighlight />
            <GoodFirstIssuesSpotlight />
            <TrendingProjects />
            <ExploreByTechStack />
            <ContributionStats />
            <CommunityShowcase />
            <GetStartedCTA />
            <MaintainerCTA />
            <NewsletterFooter />
        </div>


    );
};

export default Home;
