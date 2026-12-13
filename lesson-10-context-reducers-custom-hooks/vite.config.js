import shared from "../vite.config.js"

// a router app needs the history fallback: refreshing /cars/42 must still serve index.html
export default { ...shared, appType: "spa" }
