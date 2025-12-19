import { Alert } from "react-native";

export type ShowAlertProps = {
  title: string;
  message: string;
  onConfirm?: () => Promise<void> | void;
  cancelText?: string;
  okText?: string;
};

export const showAlert = ({
  title,
  message,
  onConfirm,
  cancelText = "Cancel",
  okText = "OK"
}: ShowAlertProps) => {
  Alert.alert(
    title,
    message,
    [
      {
        text: cancelText,
        style: "cancel"
      },
      {
        text: okText,
        onPress: async () => {
          if (onConfirm) {
            await onConfirm();
          }
        }
      }
    ],
    { cancelable: false }
  );
};

// Uses

// showAlert({
//   title: "Logout?",
//   message: "Do you really want to logout?",
//   onConfirm: () => logout(),
// });
