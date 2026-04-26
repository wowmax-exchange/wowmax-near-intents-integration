import DangerIcon from 'assets/icons/notifications/danger.svg';
import InfoIcon from 'assets/icons/notifications/info.svg';
import SuccessIcon from 'assets/icons/notifications/success.svg';
import WarningIcon from 'assets/icons/notifications/warning.svg';
import { MessageType } from 'types';

import * as S from './Message.styles';

const icons: Record<MessageType, React.ReactNode> = {
  success: <SuccessIcon />,
  info: <InfoIcon />,
  warning: <WarningIcon />,
  danger: <DangerIcon />,
};

type Props = {
  type: MessageType;
  iconSize?: 'large' | 'default';
  children: React.ReactNode;
};

export const Message = (props: Props) => {
  const { type, iconSize = 'default', children, ...otherProps } = props;

  return (
    <S.Root type={type} {...otherProps}>
      <S.Content>
        <S.Icon type={type} size={iconSize}>
          {icons[type]}
        </S.Icon>
        {children}
      </S.Content>
    </S.Root>
  );
};
