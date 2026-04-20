import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import loadRemoteComponent from "./loadRemoteComponent";

const LandingPageApp = loadRemoteComponent(() => import("LandingPageApp/App"), "LandingPageApp");
const NavigationBar = loadRemoteComponent(() => import("NavigationBar/App"), "NavigationBar");
const VersusGame = loadRemoteComponent(() => import("VersusGame/App"), "VersusGame");
const PersonQuizGame = loadRemoteComponent(() => import("PersonQuizGame/App"), "PersonQuizGame");
const ChoicesOfASpringDay = loadRemoteComponent(() => import("choicesOfASpringDay/App"), "choicesOfASpringDay");
const SpotTheDifference = loadRemoteComponent(() => import("spotTheDifference/App"), "spotTheDifference");
const AuthenticationApp = loadRemoteComponent(() => import("AuthenticationApp/App"), "AuthenticationApp");

const AppRoutes = () => {
    const location = useLocation();
    const isLoginRoute = location.pathname.startsWith("/login");

    return (
        <>
            {!isLoginRoute && <NavigationBar />}
            <Routes>
                <Route path="/" element={<LandingPageApp />} />
                <Route path="/versus-game" element={<VersusGame />} />
                <Route path="/person-quiz-game" element={<PersonQuizGame />} />
                <Route path="/choices-of-a-spring-day" element={<ChoicesOfASpringDay />} />
                <Route path="/spot-the-difference" element={<SpotTheDifference />} />
                <Route path="/login/*" element={<AuthenticationApp />} />
            </Routes>
        </>
    );
};

export default AppRoutes;
