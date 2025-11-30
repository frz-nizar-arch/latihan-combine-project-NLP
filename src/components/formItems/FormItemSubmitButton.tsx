import { useMemo } from "react";

import { Form } from "antd";
import { CustomButton } from "../CustomButton";

type TButtonPosition = 'left' | 'center' | 'right';

interface IFormItemSubmitButton extends ICustomButton {
  position?: TButtonPosition,
  isBlocked?: boolean,
}

export const FormItemSubmitButton: React.FC<IFormItemSubmitButton> = ({
  onClick,
  isBlocked = false,
  position = 'right',
}) => {
  const setPosition = useMemo(() => {
    switch (position) {
      case 'center':
        return 'center';
      case 'left':
        return 'flex-start';
      default:
        return 'flex-end';
    }
  }, [position]);

  return (
    <Form.Item style={{ display: 'flex', justifyContent: setPosition, marginTop: 16 }}>
      <CustomButton block={isBlocked} children='Submit' htmlType="submit" colorType="success" onClick={onClick} />
    </Form.Item>
  );
};