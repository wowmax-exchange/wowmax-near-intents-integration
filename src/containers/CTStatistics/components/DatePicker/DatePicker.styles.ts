import styled, { css } from 'styled-components';

import arrowIcon from 'assets/icons/arrow-right3.svg?url';
import calendarIcon from 'assets/icons/calendar.svg?url';
import clearIcon from 'assets/icons/close-small2.svg?url';

export const Root = styled.div`
  height: fit-content;
  display: flex;
  position: relative;
  z-index: 2;
`;

export const Date = styled.div`
  margin-right: 16px;
  display: flex;
  align-items: center;
  font-family: 'Roboto';
`;

export const Caption = styled.div`
  margin-right: 8px;
  color: ${(props) => props.theme.colors.text2};
`;

export const Buttons = styled.div`
  margin: 8px 16px 16px;
  display: flex;

  > :first-child {
    margin-right: 8px;
  }

  button {
    font-family: 'Adam', 'Roboto', sans-serif;
    font-size: 16px;
  }
`;

const ROUND_PX = 30;

export const Day = styled.div<{ isSelected: boolean }>`
  width: ${ROUND_PX}px;
  height: ${ROUND_PX}px;
  line-height: ${ROUND_PX}px;
  border-radius: 99px;
  font-size: 14px;
  color: ${(props) => props.theme.colors.title};
  position: relative;
  z-index: 1;
  outline: 2px solid transparent;
  outline-offset: -1px;
  transition: outline 0.15s;

  ${(props) =>
    props.isSelected &&
    css`
      opacity: 0.6;
      background: ${props.theme.colors.gradient};
      color: #fff;
    `}
`;

export const DatePicker = styled.div<{ hasValue: boolean }>`
  position: relative;
  z-index: 2;

  .react-datepicker {
    padding: 0px 8px;
    display: flex;
    flex-direction: column;
    border: none;
    border-radius: 16px;
    border: 1px solid ${(props) => props.theme.colors.border};
    background: ${(props) =>
      props.theme.mode === 'light'
        ? '#f6f7ff'
        : 'linear-gradient(292deg, rgb(5 8 62 / 88%) 1.08%, rgb(41 15 96 / 88%) 99.55%)'};
    backdrop-filter: blur(16px);
    box-shadow: ${(props) => props.theme.colors.modal.shadow};
  }

  .react-datepicker__input-container {
    &:after {
      content: '';
      display: ${(props) => (props.hasValue ? 'none' : 'block')};
      width: 18px;
      height: 18px;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      right: 11px;
      /* background: ${(props) => props.theme.colors.gradient}; */
      background: #6570f6;
      mask-image: url(${calendarIcon.src});
      mask-size: contain;
    }
  }

  .react-datepicker__close-icon {
    height: 24px;
    width: 24px;
    top: 50%;
    transform: translateY(-50%);
    right: 6px;
    border-radius: 8px;
    background: transparent;
    transition: 0.15s;
    ${(props) => !props.hasValue && 'display: none;'}

    &:after {
      display: none;
    }

    &:before {
      content: '';
      display: block;
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0;
      left: 0;
      background: ${(props) => props.theme.colors.text};
      mask-image: url(${clearIcon.src});
      mask-size: 20px;
      mask-position: center;
    }

    &:hover {
      background: ${(props) => props.theme.colors.input.resetHovered};

      &:before {
        background: ${(props) => props.theme.colors.title};
      }
    }
  }

  .react-datepicker__input-container input {
    width: 150px;
    height: 36px;
    padding: 2px 20px 0px 12px;
    border-radius: 8px;
    border: none;
    background: transparent;
    outline: 1px solid ${(props) => props.theme.colors.border};
    outline-offset: -1px;
    font-size: 16px;
    font-family: 'Adam', 'Roboto', sans-serif;
    color: ${(props) => props.theme.colors.title};
    -webkit-text-fill-color: ${(props) => props.theme.colors.title};

    &::placeholder {
      color: ${(props) => props.theme.colors.text};
      -webkit-text-fill-color: ${(props) => props.theme.colors.text};
    }

    :not(:placeholder-shown) {
      background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#000')};
    }

    :focus {
      outline-color: #6570f6;
    }

    @media (max-width: 600px) {
      height: 32px;
    }
  }

  .react-datepicker__month-container {
    padding: 8px;

    * {
      font-family: 'Roboto';
    }
  }

  .react-datepicker__triangle {
    display: none;
  }

  .react-datepicker__header {
    padding: 14px 0px 0px;
    background-color: transparent;
    border-bottom: none;
  }

  .react-datepicker__current-month {
    margin-bottom: 8px;
    font-size: 16px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.title};
  }

  .react-datepicker__day-names {
    /* margin-bottom: -10px; */
  }

  .react-datepicker__day,
  .react-datepicker__day-name {
    width: ${ROUND_PX}px;
    height: ${ROUND_PX}px;
    line-height: ${ROUND_PX}px;
    margin: 3px 4px;
  }

  .react-datepicker__day-name {
    font-size: 12px;
    font-weight: 600;
    color: #6570f6;
    text-transform: uppercase;
  }

  .react-datepicker__day {
    position: relative;
    background-color: transparent !important;

    &:hover {
      ${Day} {
        outline-color: ${(props) => props.theme.colors.accent};
      }
    }

    &--disabled {
      opacity: 0.4;
      pointer-events: none;

      ${Day} {
        color: ${(props) => props.theme.colors.text};
      }
    }

    &--outside-month {
      ${Day} {
        color: ${(props) => props.theme.colors.text};
      }
    }

    &--in-range {
      &:before,
      &:after {
        content: '';
        display: block;
        position: absolute;
        height: 100%;
        width: 19px;
        top: 0;
        background-color: ${(props) => (props.theme.mode === 'light' ? '#dde1ff' : '#29357a')};
        z-index: 0;
      }

      &:before {
        left: -4px;
      }

      &:after {
        right: -4px;
      }
    }

    &--selected,
    &--range-start,
    &--range-end {
      ${Day} {
        background: ${(props) => props.theme.colors.gradient};
        color: #fff;
      }
    }

    &--range-start {
      &::before {
        background: transparent;
      }
    }

    &--range-end {
      &::after {
        background: transparent;
      }
    }
  }

  .react-datepicker__navigation {
    top: 14px;

    &--previous {
      left: 16px;
    }

    &--next {
      right: 16px;
    }
  }

  .react-datepicker__navigation-icon {
    &:before {
      border: none;
      transform: none;
      width: 14px;
      height: 14px;
      position: absolute;
      background: ${(props) => props.theme.colors.gradient};
      mask-image: url(${arrowIcon.src});
      mask-size: contain;
      mask-repeat: no-repeat;
    }

    &--previous {
      &:before {
        transform: rotate(180deg);
      }
    }
  }

  .react-datepicker__input-time-container {
    margin: 0px 16px 16px 24px;
    width: auto;
    display: flex;
    align-items: center;
  }

  .react-datepicker-time__caption {
    font-size: 15px;
    color: ${(props) => props.theme.colors.text2};
  }

  .react-datepicker-time__input {
    margin-left: 12px !important;
  }

  input.react-datepicker-time__input {
    margin-left: 0px !important;
    min-width: 100px;
    height: 36px;
    padding: 2px 8px 0px 12px;
    border-radius: 8px;
    border: none;
    background: transparent;
    outline: 1px solid ${(props) => props.theme.colors.border};
    outline-offset: -1px;
    font-size: 16px;
    font-family: 'Roboto', sans-serif;

    &::placeholder {
      color: ${(props) => props.theme.colors.text};
      -webkit-text-fill-color: ${(props) => props.theme.colors.text};
    }

    :not(:placeholder-shown) {
      background: ${(props) => (props.theme.mode === 'light' ? '#fff' : '#0b0f28')};
    }

    :focus {
      outline-color: #6570f6;
    }

    &::-webkit-datetime-edit-text {
      margin: 0px 2px;
    }

    &::-webkit-calendar-picker-indicator {
      border-radius: 4px;
      filter: brightness(0) saturate(100%) invert(41%) sepia(81%) saturate(527%) hue-rotate(198deg)
        brightness(98%) contrast(97%);
      cursor: pointer;

      &:hover {
        outline: 1px solid #000;
      }
    }
  }

  .react-datepicker__children-container {
    width: 100%;
    margin: 0;
    padding: 0;
  }
`;
