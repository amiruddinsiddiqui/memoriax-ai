import FeatureSection from "../components/FeatureSection.jsx";
import {AuthPage} from "./AuthPage.jsx";

export function LandingPage(){
    return (
        <div className="flex flex-col lg:flex-row min-h-screen font-sans selection:bg-slate-200 selection:text-slate-900">
            <FeatureSection />
            <AuthPage />
        </div>
    )
}