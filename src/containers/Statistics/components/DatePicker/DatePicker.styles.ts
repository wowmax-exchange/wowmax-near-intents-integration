import styled from 'styled-components';

import arrowIcon from 'assets/icons/arrow-right3.svg?url';
import calendarIcon from 'assets/icons/calendar.svg?url';

export const Root = styled.div`
  width: 100%;

  .react-datepicker {
    border: none;
    border-radius: 16px;
    box-shadow: 0px 10px 32px 0px rgba(61, 87, 154, 0.2);
  }

  .react-datepicker__input-container {
    &:after {
      content: '';
      display: block;
      width: 18px;
      height: 18px;
      position: absolute;
      top: 11px;
      right: 11px;
      background: ${(props) => props.theme.colors.gradient};
      mask-image: url(${calendarIcon.src});
      mask-size: contain;
    }
  }

  .react-datepicker__input-container input {
    width: 290px;
    height: 40px;
    padding: 8px 39px 6px 16px;
    border-radius: 16px;
    border: none;
    outline: 1px solid #b9cefc;
    font-size: 16px;
    font-family: 'Adam', 'Roboto', sans-serif;
    color: ${(props) => props.theme.colors.title};

    &::placeholder {
      color: ${(props) => props.theme.colors.text};
    }

    &:focus {
      outline: 2px solid #7ba0ff;
      outline-offset: -1px;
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
    background-color: #fff;
    border-bottom: none;
  }

  .react-datepicker__current-month {
    font-size: 18px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.title};
    letter-spacing: -0.408px;
  }

  .react-datepicker__day-names {
    margin-bottom: -10px;
  }

  .react-datepicker__day-name,
  .react-datepicker__day {
    width: 40px;
    height: 40px;
    line-height: 40px;
    margin: 3px 4px;
  }

  .react-datepicker__day-name {
    font-size: 13px;
    font-weight: 600;
    color: #b0b6c9;
    letter-spacing: -0.078px;
    text-transform: uppercase;
  }

  .react-datepicker__day {
    position: relative;
    background-color: transparent;

    &-content {
      border-radius: 99px;
      font-size: 20px;
      color: ${(props) => props.theme.colors.title};
      position: relative;
      z-index: 1;
    }

    &:hover {
      background-color: transparent;

      .react-datepicker__day-content {
        outline: 2px solid ${(props) => props.theme.colors.accent};
        outline-offset: -2px;
      }
    }

    &--disabled {
      opacity: 0.4;
      pointer-events: none;

      .react-datepicker__day-content {
        color: ${(props) => props.theme.colors.text};
      }
    }

    &--outside-month {
      .react-datepicker__day-content {
        color: ${(props) => props.theme.colors.text};
      }
    }

    &--today {
      .react-datepicker__day-content {
        color: ${(props) => props.theme.colors.accent};
      }
    }

    &--in-selecting-range,
    &--in-range {
      &:before,
      &:after {
        content: '';
        display: block;
        position: absolute;
        height: 100%;
        width: 28px;
        top: 0;
        background-color: #ecf3ff;
        z-index: 0;
      }

      &:before {
        left: -8px;
      }

      &:after {
        right: -8px;
      }
    }

    &--selected,
    &--selecting-range-start,
    &--range-start,
    &--selecting-range-end,
    &--range-end {
      .react-datepicker__day-content {
        background: ${(props) => props.theme.colors.gradient};
        color: #fff;
      }
    }

    &--selecting-range-start,
    &--range-start {
      &::before {
        display: none;
      }
    }

    &--selecting-range-end,
    &--range-end {
      &::after {
        display: none;
      }
    }
  }

  .react-datepicker__navigation {
    top: 14px;
  }

  .react-datepicker__navigation-icon {
    &:before {
      border: none;
      transform: none;
      width: 18px;
      height: 18px;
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
`;

export const Input = styled.input``;
