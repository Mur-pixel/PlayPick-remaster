
const deps = require("./package.json").dependencies;

export const mfConfig = {
  name: "choicesOfASpringDay",
  filename: "remoteEntry.js",
  dts: false,
  exposes: {
    "./App": "./src/App",
  },
  shared: {
    react: { singleton: true, requiredVersion: deps.react },
    "react-dom": { singleton: true, requiredVersion: deps["react-dom"] },
    "@mui/material": { singleton: true, requiredVersion: deps["@mui/material"] },
    "@mui/icons-material": { singleton: true, requiredVersion: deps["@mui/icons-material"] },
    "react-router-dom": { singleton: true, requiredVersion: deps["react-router-dom"] },
  },
};
