import { Amplify } from 'aws-amplify';

export function configureAmplify() {
  Amplify.configure({
    Auth: {
      Cognito: {
        identityPoolId: 'ap-southeast-2:42000573-2cf3-48ad-adc4-839219bd59cc',
        allowGuestAccess: true,
      },
    },
  });
}
