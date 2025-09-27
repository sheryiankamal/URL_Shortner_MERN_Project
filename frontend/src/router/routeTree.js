import { createRootRoute } from "@tanstack/react-router";
import App from "../App.jsx";
import { homepageRoute } from "./homePage.js";
import { authRoute } from "./auth.route.js";
import { dashboardRoute } from "./dashBoard.js";

export const rootRoute = createRootRoute({
    component : App,
});

export const routeTree =rootRoute.addChildren([
    homepageRoute, authRoute, dashboardRoute,
])