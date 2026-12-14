import { Alert } from 'react-native';

type ConfirmOptions = {
  title: string;
  message: string;
  cancelLabel?: string;
  onCancel?: () => void;
  okLabel?: string;
  onOk: () => void;
}

export const confirm = ({
  title,
  message,
  cancelLabel="キャンセル",
  onCancel,
  okLabel="OK",
  onOk,
}: ConfirmOptions) =>
  Alert.alert(title, message, [
    {
      text: cancelLabel,
      onPress: onCancel,
    },
    {
      text: okLabel,
      onPress: onOk,
    },
  ]);
