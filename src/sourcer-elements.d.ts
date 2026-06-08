import type React from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "sourcer-icon": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        name?: string;
        size?: number;
        label?: string;
      };
      "sourcer-search": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        authToken?: string;
        env?: string;
        apiBaseUrl?: string;
        jobId?: string;
        sourcerBaseUrl?: string;
      };
      "sourcer-profile-card": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        profile?: string;
        sourcerBaseUrl?: string;
        jobId?: string;
        utmMedium?: string;
        utmCampaign?: string;
      };
      "sourcer-profile-list": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        apiBaseUrl?: string;
        authToken?: string;
        currentEnv?: string;
        jobId?: string;
        sourcerBaseUrl?: string;
        utmMedium?: string;
        utmCampaign?: string;
        resultLimit?: number;
      };
    }
  }
}
