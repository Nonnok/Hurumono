import { openBrowserAsync, WebBrowserPresentationStyle } from 'expo-web-browser';
import { type ComponentProps } from 'react';
import { Linking, Text } from 'react-native';

type Props = Omit<ComponentProps<typeof Text>, 'onPress'> & { href: string };

export function ExternalLink({ href, ...rest }: Props) {
  return (
    <Text
      {...rest}
      accessibilityRole="link"
      onPress={async () => {
        if (process.env.EXPO_OS === 'web') {
          await Linking.openURL(href);
        } else {
          // Open the link in an in-app browser.
          await openBrowserAsync(href, {
            presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
          });
        }
      }}
    />
  );
}
