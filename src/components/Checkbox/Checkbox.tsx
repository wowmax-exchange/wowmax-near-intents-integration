import CheckedIcon from 'assets/icons/tick.svg';

import * as S from './Checkbox.styles';

type Props = {
  checked: boolean;
  onChange: () => void;
  text?: React.ReactNode;
  size?: number;
};

export const Checkbox = (props: Props) => {
  const { checked, onChange, text, size = 24 } = props;

  return (
    <S.Label>
      <S.InputCheckbox type="checkbox" checked={checked} onChange={onChange} />
      <S.Checkbox size={size}>
        <CheckedIcon />
      </S.Checkbox>
      {text && <S.Text>{text}</S.Text>}
    </S.Label>
  );
};
