import React, { lazy } from "react";
import RemoteUnavailable from "./RemoteUnavailable";

type RemoteModule = {
  default: React.ComponentType;
};

const loadRemoteComponent = (
  loader: () => Promise<RemoteModule>,
  appName: string,
) =>
  lazy(async () => {
    try {
      return await loader();
    } catch (error) {
      console.error(`[Module Federation] Failed to load ${appName}`, error);

      return {
        default: () => <RemoteUnavailable appName={appName} />,
      };
    }
  });

export default loadRemoteComponent;
