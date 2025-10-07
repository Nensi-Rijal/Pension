import React from "react";
import { FaceLivenessDetector } from "@aws-amplify/ui-react-liveness";
import { Amplify } from "aws-amplify";
import "@aws-amplify/ui-react/styles.css";

// Configure Amplify with real Cognito credentials
Amplify.configure({
  Auth: {
    Cognito: {
      identityPoolId: "ap-southeast-2:42000573-2cf3-48ad-adc4-839219bd59cc",
      allowGuestAccess: true,
    },
  },
});

interface LivenessDetectorProps {
  sessionId: string;
  onAnalysisComplete: (results: any) => void;
  onError: (error: any) => void;
}

export const LivenessDetectorWrapper: React.FC<LivenessDetectorProps> = ({
  sessionId,
  onAnalysisComplete,
  onError,
}) => {
  const handleAnalysisComplete = async () => {
    try {
      // Notify parent that analysis is complete
      onAnalysisComplete({ sessionId, status: "SUCCESS" });
    } catch (error) {
      onError(error);
    }
  };

  const handleError = (livenessError: any) => {
    console.error("Liveness detection error:", livenessError);
    console.error("Error details:", JSON.stringify(livenessError, null, 2));
    const errorMessage =
      livenessError?.message ||
      livenessError?.error ||
      JSON.stringify(livenessError);
    onError(new Error(errorMessage));
  };

  return (
    <div style={{ width: "100%", maxWidth: "600px", margin: "0 auto" }}>
      <FaceLivenessDetector
        sessionId={sessionId}
        region="ap-south-1"
        onAnalysisComplete={handleAnalysisComplete}
        onError={handleError}
      />
    </div>
  );
};

export default LivenessDetectorWrapper;
