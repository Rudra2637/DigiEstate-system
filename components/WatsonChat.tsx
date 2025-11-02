"use client";
import { useEffect } from "react";

interface WatsonAssistantChatOptions {
  integrationID: string;
  region: string;
  serviceInstanceID: string;
  clientVersion?: string;
  onLoad: (instance: any) => Promise<void>;
}

declare global {
  interface Window {
    watsonAssistantChatOptions?: WatsonAssistantChatOptions;
  }
}

export default function WatsonChat() {
  useEffect(() => {
    // Prevent multiple initializations
    if (window.watsonAssistantChatOptions) return;

    // Set Watson options
    window.watsonAssistantChatOptions = {
      integrationID: String(import.meta.env.VITE_WATSON_INTEGRATION_ID),
      region: String(import.meta.env.VITE_WATSON_REGION),
      serviceInstanceID: String(import.meta.env.VITE_WATSON_SERVICE_ID),
      onLoad: async (instance) => { await instance.render(); },
    };

    

    // Add Watson script only once
    if (!document.getElementById("watson-chat-script")) {
      const script = document.createElement("script");
      script.id = "watson-chat-script";
      script.src = `https://web-chat.global.assistant.watson.appdomain.cloud/versions/${window.watsonAssistantChatOptions.clientVersion || 'latest'}/WatsonAssistantChatEntry.js`;
      document.head.appendChild(script);
    }
  }, []);

  return null;
}
